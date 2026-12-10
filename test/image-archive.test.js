const test = require('node:test');
const assert = require('node:assert/strict');
const { JSDOM } = require('jsdom');
const { create } = require('../src/image-archive');
const engine = require('../src/extraction-engine');
const { readZip } = require('../test-support/read-zip');

const image = source => ({ t: 'Image', c: [['', [], []], [{ t: 'Str', c: 'Picture' }], [source, '']] });
const message = (...sources) => ({ sender: 'ChatGPT', senderType: 'assistant', content: [{ t: 'Para', c: sources.map(image) }] });
const bytes = Uint8Array.from([137, 80, 78, 71, 13, 10, 26, 10]);
const sleep = ms => new Promise(resolve => setTimeout(resolve, ms));
function allImages(value) {
    if (Array.isArray(value)) return value.flatMap(allImages);
    if (!value || typeof value !== 'object') return [];
    return [...(value.t === 'Image' ? [value] : []), ...allImages(value.c || value.blocks)];
}

test('two-entry pipeline downloads unique sources once, retains raw bytes and commits in document order', async () => {
    const archive = create({ total: 100, perImage: 20 });
    const messages = [message('https://cdn.test/a', 'https://cdn.test/b', 'https://cdn.test/a'), message('https://cdn.test/c')];
    const originals = new Map(); const loaded = [];
    let active = 0; let peak = 0;
    await archive.prepare(messages, async descriptor => {
        loaded.push(descriptor.source);
        peak = Math.max(peak, ++active);
        await sleep(descriptor.source.endsWith('/a') ? 20 : 1);
        active--;
        const data = Uint8Array.from([loaded.indexOf(descriptor.source) + 1, 2, 3]);
        originals.set(descriptor.source, data);
        return { data, mimeType: 'image/png' };
    });
    assert.equal(peak, 2);
    assert.equal(loaded.length, 3);
    assert.deepEqual(archive.files.map(file => file.path), ['images/image-001.png', 'images/image-002.png', 'images/image-003.png']);
    assert.equal(archive.files[0].data, originals.get('https://cdn.test/a'), 'original Uint8Array is retained, not encoded and decoded');
    const manifest = archive.manifest({ messages, complete: true }, 'conversation.json');
    assert.equal(manifest.images.referenceCount, 4);
    assert.equal(manifest.images.uniqueCount, 3);
    assert.deepEqual(manifest.images.items[0].messageIndices, [1]);
    assert.deepEqual(allImages(messages[0].content).map(node => node.c[2][0]), ['images/image-001.png', 'images/image-002.png', 'images/image-001.png']);
});

test('ordered commits make byte-budget outcomes independent of which request finishes first', async () => {
    const archive = create({ total: 9, perImage: 8 });
    const messages = [message('https://cdn.test/slow', 'https://cdn.test/fast')];
    await archive.prepare(messages, async descriptor => {
        await sleep(descriptor.source.endsWith('/slow') ? 12 : 1);
        return { data: bytes, mimeType: 'image/png' };
    });
    const report = archive.manifest({ messages, complete: true }, 'doc.json');
    assert.equal(archive.files.length, 1);
    assert.equal(report.images.items[0].status, 'saved');
    assert.equal(report.images.items[1].reason.code, 'TOTAL_LIMIT');
    assert.equal(report.messages.complete, true);
    assert.equal(report.images.complete, false);
    assert.equal(report.complete, false);
});

test('manifest separates failed resources from missing messages and omits private source details', async () => {
    const archive = create({ total: 100, perImage: 20 });
    const token = archive.register({ fileId: 'private-file', source: 'https://cdn.test/private?sig=secret', name: 'A picture' });
    const messages = [message(token)];
    await archive.prepare(messages, async () => { throw new Error('Bearer secret-token and signed URL'); });
    const report = archive.manifest({ messages, complete: false, unreachedMessages: 2 }, 'doc.json');
    assert.equal(report.messages.unreachedCount, 2);
    assert.equal(report.messages.complete, false);
    assert.equal(report.images.items[0].reason.code, 'NETWORK_ERROR');
    assert.equal(allImages(messages[0].content).length, 0);
    assert.doesNotMatch(JSON.stringify(report), /secret|Bearer|private-file|cdn\.test/);
    assert.doesNotMatch(JSON.stringify(messages), /__CHAT_IMAGE|sig=secret/);
});

test('page URL and file pointer aliases share one resource and track every referencing message', async () => {
    const archive = create();
    const pageToken = archive.register({ source: 'blob:https://chatgpt.com/page', name: 'Page image' });
    const fileToken = archive.register({ fileId: 'file-a', name: 'File image' });
    archive.associate(pageToken, { fileId: 'file-a', mimeType: 'image/png' });
    const messages = [message(pageToken), message(fileToken)];
    let reads = 0;
    await archive.prepare(messages, async descriptor => {
        reads++;
        assert.equal(descriptor.fileId, 'file-a');
        return { data: bytes, mimeType: 'image/png' };
    });
    const report = archive.manifest({ messages, complete: true }, 'doc.json');
    assert.equal(reads, 1);
    assert.equal(report.images.uniqueCount, 1);
    assert.deepEqual(report.images.items[0].messageIndices, [1, 2]);
});

test('oversized, invalid and zero-budget resources fail without aborting the document', async () => {
    const archive = create({ perImage: 4, total: 100, decode: atob });
    const messages = [message('data:image/png;base64,MTIzNDU2', 'https://cdn.test/invalid')];
    await archive.prepare(messages, async () => ({ data: new Uint8Array(), mimeType: 'image/png' }));
    const report = archive.manifest({ messages, complete: true }, 'doc.json');
    assert.deepEqual(report.images.items.map(item => item.reason.code), ['IMAGE_TOO_LARGE', 'INVALID_IMAGE']);
    const disabled = create({ total: 0 });
    await disabled.prepare([message('https://cdn.test/no-request')], () => { assert.fail('zero budget must not issue a request'); });
    assert.equal(disabled.failedCount, 1);
});

function fixture(t, texts, customFetch) {
    const dom = new JSDOM('<title>Image archive</title><main></main>', { url: 'https://chatgpt.com/c/archive' });
    t.after(() => dom.window.close());
    const mapping = {};
    texts.forEach((content, index) => {
        mapping[`n${index}`] = { parent: index ? `n${index - 1}` : null, children: index + 1 < texts.length ? [`n${index + 1}`] : [],
            message: { id: `m${index}`, author: { role: index % 2 ? 'assistant' : 'user' }, metadata: {}, status: 'finished_successfully',
                content: typeof content === 'string' ? { content_type: 'text', parts: [content] } : content } };
    });
    const json = body => new Response(JSON.stringify(body), { headers: { 'content-type': 'application/json' } });
    const requests = [];
    dom.window.fetch = async (url, init) => {
        requests.push({ url: String(url), init });
        if (url === '/api/auth/session') return json({ accessToken: 'private-token' });
        if (String(url).startsWith('/backend-api/conversation/')) return json({ current_node: `n${texts.length - 1}`, mapping });
        return customFetch(url, init, json);
    };
    return { dom, requests };
}
function exportFull(dom, options = {}) {
    return engine.exportConversationFull({ document: dom.window.document, format: 'pandoc', download: false,
        scroll: false, awaitStreaming: false, notify: false, ...options });
}
const attachments = ids => ({ content_type: 'multimodal_text', parts: ['Pictures', ...ids.map(id => ({ content_type: 'image_asset_pointer', asset_pointer: `sediment://${id}` }))] });

test('payload images bypass Base64 entirely, use two concurrent downloads, and preserve credentials boundaries', async t => {
    let active = 0; let peak = 0;
    const { dom, requests } = fixture(t, ['Question', attachments(['file-a', 'file-b', 'file-c']), 'Again', attachments(['file-a'])], async (url, init, json) => {
        if (String(url).startsWith('/backend-api/files/')) {
            assert.equal(init.headers.Authorization, 'Bearer private-token');
            const id = String(url).split('/').at(-1).split('?')[0];
            return json({ download_url: `https://cdn.test/${id}?sig=secret` });
        }
        assert.equal(init.credentials, 'omit');
        assert.equal(init.headers?.Authorization, undefined);
        assert.equal(init.referrerPolicy, 'no-referrer');
        peak = Math.max(peak, ++active);
        await sleep(String(url).includes('file-a') ? 12 : 1);
        active--;
        return new Response(bytes, { headers: { 'content-type': 'image/png' } });
    });
    dom.window.btoa = () => { assert.fail('raw downloads must not be encoded'); };
    dom.window.atob = () => { assert.fail('raw downloads must not be decoded'); };
    const result = await exportFull(dom);
    assert.equal(peak, 2);
    assert.equal(requests.filter(item => item.url.startsWith('/backend-api/files/')).length, 3);
    assert.equal(result.manifest.messages.count, 4);
    assert.equal(result.manifest.images.savedCount, 3);
    assert.equal(result.manifest.images.referenceCount, 4);
    assert.equal(result.conversation.complete, true);
    assert.deepEqual(result.files.filter(file => file.path.startsWith('images/')).map(file => file.path), ['images/image-001.png', 'images/image-002.png', 'images/image-003.png']);
    assert.deepEqual(result.files.find(file => file.path === 'images/image-001.png').data, bytes);
    assert.doesNotMatch(result.content, /data:image|sig=secret|__CHAT_EXPORTER/);
    assert.doesNotMatch(JSON.stringify(result.manifest), /private-token|sig=secret|backend-api|"fileId"|"source"/);
});

for (const scenario of ['http', 'timeout', 'abort-timeout', 'oversize', 'type']) {
    test(`${scenario} image failure produces a usable archive with accurate message/image completeness`, async t => {
        const { dom } = fixture(t, ['Question', 'Readable answer.\n\n![Picture](https://cdn.test/picture?sig=private)'], async (url, init) => {
            if (scenario === 'http') return new Response('', { status: 403 });
            if (scenario === 'timeout') return new Promise(() => {});
            if (scenario === 'abort-timeout') return new Promise((resolve, reject) => init.signal.addEventListener('abort', () => reject(new Error('Aborted')), { once: true }));
            if (scenario === 'type') return new Response('not an image', { headers: { 'content-type': 'text/plain' } });
            return new Response(bytes, { headers: { 'content-type': 'image/png', 'content-length': '9999' } });
        });
        const events = [];
        const result = await exportFull(dom, { attachmentFetchTimeout: 20, maxEmbeddedImageBytes: 100, onProgress: event => events.push(event) });
        assert.match(result.filename, /\.zip$/);
        assert.equal(result.manifest.messages.complete, true);
        assert.equal(result.manifest.images.complete, false);
        assert.equal(result.manifest.images.failedCount, 1);
        assert.equal(result.conversation.complete, false);
        const reason = result.manifest.images.items[0].reason;
        assert.equal(reason.code, { http: 'HTTP_ERROR', timeout: 'TIMEOUT', 'abort-timeout': 'TIMEOUT', oversize: 'IMAGE_TOO_LARGE', type: 'UNSUPPORTED_TYPE' }[scenario]);
        if (scenario === 'http') assert.equal(reason.status, 403);
        const ast = JSON.parse(result.content);
        assert.equal(ast.meta['messages-complete'].c, true);
        assert.equal(ast.meta['images-complete'].c, false);
        assert.equal(ast.meta['export-complete'].c, false);
        assert.match(result.content, /Readable/);
        assert.match(result.content, /Image unavailable/);
        assert.doesNotMatch(result.content, /sig=private|__CHAT_EXPORTER/);
        assert.equal(events.at(-1).complete, false);
        assert.equal(events.at(-1).failedImages, 1);
        assert.equal(result.files.length, 2, 'the document and manifest are saved even if every image failed');
    });
}

test('streamed image bodies are capped even when content-length is absent', async t => {
    let cancelled = false;
    const { dom } = fixture(t, ['Question', '![Stream](https://cdn.test/stream)'], async () => new Response(new ReadableStream({
        pull(controller) { controller.enqueue(new Uint8Array(6)); },
        cancel() { cancelled = true; }
    }), { headers: { 'content-type': 'image/png' } }));
    const result = await exportFull(dom, { maxEmbeddedImageBytes: 10 });
    assert.equal(result.manifest.images.items[0].reason.code, 'IMAGE_TOO_LARGE');
    assert.equal(cancelled, true);
});

test('DOM remote images and canvas snapshots use byte/Blob reads instead of data URLs', async t => {
    const dom = new JSDOM('<title>DOM</title><main><div data-message-author-role="assistant"><p>Answer</p><img src="https://cdn.test/a" alt="Original"><canvas width="10" height="10" aria-label="Chart"></canvas></div></main>', { url: 'https://chatgpt.com/?temporary-chat=true' });
    t.after(() => dom.window.close());
    dom.window.fetch = async () => new Response(bytes, { headers: { 'content-type': 'image/png' } });
    dom.window.HTMLCanvasElement.prototype.toDataURL = () => { assert.fail('do not encode a canvas as Base64'); };
    dom.window.HTMLCanvasElement.prototype.toBlob = function (callback) { callback(new Blob([bytes], { type: 'image/png' })); };
    dom.window.btoa = dom.window.atob = () => { assert.fail('no Base64 conversion'); };
    const result = await exportFull(dom, { chatGptMetadata: false });
    assert.equal(result.manifest.images.savedCount, 2);
    assert.equal(result.manifest.complete, true);
    assert.ok(result.files.filter(file => file.path.startsWith('images/')).every(file => file.data instanceof Uint8Array));
});

test('citation icons are excluded without discarding small or linked conversation figures', async t => {
    const dom = new JSDOM(`<main><div data-message-author-role="assistant">
      <span data-testid="source-pill"><img src="https://cdn.test/source">Source label</span>
      <img src="https://cdn.test/favicon.ico"><img alt="site-icon" src="https://cdn.test/icon">
      <img role="presentation" src="https://cdn.test/ui">
      <img width="16" height="16" alt="Small diagram" src="https://cdn.test/small">
      <a href="https://example.test/figure"><img src="https://cdn.test/figure">Figure caption</a>
      <a href="https://example.test/photo"><img src="https://cdn.test/photo"></a>
      </div></main>`, { url: 'https://chatgpt.com/?temporary-chat=true' });
    t.after(() => dom.window.close());
    const reads = [];
    dom.window.fetch = async url => { reads.push(String(url)); return new Response(bytes, { headers: { 'content-type': 'image/png' } }); };
    const result = await exportFull(dom, { chatGptMetadata: false });
    assert.deepEqual(reads.sort(), ['https://cdn.test/figure', 'https://cdn.test/photo', 'https://cdn.test/small']);
    assert.equal(result.manifest.images.savedCount, 3);
    const text = require('../src/pandoc-writer').plainText(result.conversation.messages[0].content);
    assert.match(text, /Source label/);
    assert.match(text, /Figure caption/);
});

test('SVG data images reach the image loader instead of being rejected as unsupported raster data', async () => {
    const archive = create();
    const source = 'data:image/svg+xml,%3Csvg%2F%3E';
    let loaded = false;
    await archive.prepare([message(source)], descriptor => {
        loaded = true;
        assert.equal(descriptor.source, source);
        return { data: bytes, mimeType: 'image/png' };
    });
    assert.equal(loaded, true);
    assert.equal(archive.files[0].path, 'images/image-001.png');
});

test('zero-image exports include a manifest and ZIP entries validate independently', async t => {
    const { dom } = fixture(t, ['Question', 'Answer'], () => { assert.fail('no image requests'); });
    let parts;
    dom.window.Blob = class { constructor(value) { parts = value; } };
    dom.window.URL.createObjectURL = () => 'blob:fixture';
    dom.window.URL.revokeObjectURL = () => {};
    dom.window.HTMLAnchorElement.prototype.click = () => {};
    const result = await exportFull(dom, { download: true, filename: 'Manifest.json' });
    assert.equal(result.manifest.document, 'conversation.json', 'the document must not overwrite manifest.json');
    const files = readZip(Buffer.concat(parts.map(part => Buffer.from(part))));
    assert.deepEqual(Array.from(files.keys()), ['conversation.json', 'manifest.json']);
    const manifest = JSON.parse(files.get('manifest.json'));
    assert.equal(manifest.complete, true);
    assert.equal(manifest.images.uniqueCount, 0);
    assert.equal(manifest.images.complete, true);
    assert.equal(JSON.parse(files.get('conversation.json')).meta['export-complete'].c, true);
});

test('an expired DOM image falls back to the authenticated stored file, with one manifest entry', async t => {
    let resolverCalls = 0;
    const { dom } = fixture(t, ['Question', attachments(['file-a'])], async (url, init, json) => {
        if (String(url).startsWith('blob:')) throw new Error('Expired page blob');
        if (String(url).startsWith('/backend-api/files/')) {
            resolverCalls++;
            assert.equal(init.headers.Authorization, 'Bearer private-token');
            return json({ download_url: 'https://cdn.test/original' });
        }
        return new Response(bytes, { headers: { 'content-type': 'image/png' } });
    });
    dom.window.document.querySelector('main').innerHTML = '<div data-message-author-role="user" data-message-id="m0">Question</div>' +
        '<div data-message-author-role="assistant" data-message-id="m1"><p>Picture</p><img alt="Image" src="blob:https://chatgpt.com/expired"></div>';
    const result = await exportFull(dom, { sourceFromPayload: false });
    assert.equal(result.conversation.source, 'dom');
    assert.equal(result.manifest.complete, true);
    assert.equal(result.manifest.images.uniqueCount, 1);
    assert.equal(resolverCalls, 1);
});

test('relative same-origin image URLs authenticate without allowing credentialed redirects', async t => {
    const { dom } = fixture(t, ['Question', '![Relative](/images/picture.png)'], async (url, init) => {
        assert.equal(url, 'https://chatgpt.com/images/picture.png');
        assert.equal(init.credentials, 'include');
        assert.equal(init.redirect, 'error');
        assert.equal(init.headers.Authorization, 'Bearer private-token');
        return new Response(bytes, { headers: { 'content-type': 'image/png' } });
    });
    const result = await exportFull(dom);
    assert.equal(result.manifest.images.savedCount, 1);
});

test('image resolver JSON has a separate streamed size cap and cannot consume unlimited memory', async t => {
    let cancelled = false;
    const { dom } = fixture(t, ['Question', attachments(['file-a'])], async () => new Response(new ReadableStream({
        pull(controller) { controller.enqueue(new Uint8Array(128 * 1024)); },
        cancel() { cancelled = true; }
    }), { headers: { 'content-type': 'application/json' } }));
    const result = await exportFull(dom);
    assert.equal(result.manifest.images.items[0].reason.code, 'INVALID_IMAGE');
    assert.equal(cancelled, true);
});
