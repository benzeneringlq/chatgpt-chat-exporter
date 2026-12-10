const { test, expect } = require('@playwright/test');
const fs = require('node:fs/promises');
const path = require('node:path');
const { readZip } = require('../test-support/read-zip');
const root = path.resolve(__dirname, '..');
const png = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR4nGMwmHnmPwAFJwKVhZG1WQAAAABJRU5ErkJggg==';
const answer = `<h2>Compatibility fixture</h2><p>OK</p>
    <pre><code class="language-javascript">console.log("hello");</code></pre>
    <table><thead><tr><th>Item</th><th>Value</th></tr></thead><tbody><tr><td>Price</td><td>$10</td></tr></tbody></table>
    <span data-math="x^2 + y^2 = z^2"><span class="katex">formula</span></span>
    <p><a href="https://example.com">Example source</a></p>`;

function fixture(provider, extra = '', turnsOverride) {
    const user = `<p>Synthetic prompt 👍</p><button aria-label="Preview image"><img alt="Fixture image" src="${png}"></button>`;
    const turns = provider === 'gemini'
        ? `<user-query><div class="query-text">${user}</div></user-query><model-response><message-content>${answer}</message-content></model-response><user-query><div class="query-text">OK</div></user-query>`
        : `<section data-testid="conversation-turn-1"><div data-message-author-role="user" data-message-id="u">${user}</div></section>
           <section data-testid="conversation-turn-2"><div data-message-author-role="assistant" data-message-id="a">${answer}</div></section>
           <section data-testid="conversation-turn-3"><div data-message-author-role="user" data-message-id="r">OK</div></section>`;
    return `<!doctype html><html><head><meta charset="utf-8"><title>Compatibility fixture${provider === 'gemini' ? ' - Google Gemini' : ''}</title></head><body><main>${turnsOverride ?? turns}</main>${extra}<script src="/__bundle.js"></script></body></html>`;
}

// Every request is intercepted: CI has no provider account, live chat, or token.
async function mount(page, { provider = 'chatgpt', script = 'src/extraction-engine.js', extra = '', strict = false, payload, turns, html } = {}) {
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    const body = html
        ? html.replace('</body>', `${extra}<script src="/__bundle.js"></script></body>`)
        : fixture(provider, extra, turns);
    let bundle = await fs.readFile(path.join(root, script), 'utf8');
    if (script === 'src/extraction-engine.js') {
        bundle = 'globalThis.ChatExporterMarkdownIt = (() => { const module = {exports: {}}; const exports = module.exports;\n' +
            (await fs.readFile(path.join(root, 'node_modules/markdown-it/dist/markdown-it.min.js'), 'utf8')) + '\nreturn module.exports; })();\n' +
            (await fs.readFile(path.join(root, 'src/image-archive.js'), 'utf8')) + '\n' +
            (await fs.readFile(path.join(root, 'src/pandoc-writer.js'), 'utf8')) + '\n' + bundle;
    }
    await page.route('**/*', async route => {
        const url = new URL(route.request().url());
        if (url.pathname === '/__bundle.js') return route.fulfill({ contentType: 'application/javascript', body: bundle });
        if (url.pathname === '/api/auth/session') return route.fulfill({ json: { accessToken: 'synthetic-fixture-token' } });
        if (url.pathname.startsWith('/backend-api/conversation/') && payload) return route.fulfill({ json: payload });
        if (route.request().isNavigationRequest() && url.pathname !== '/export.html') {
            return route.fulfill({ contentType: 'text/html', body, headers: strict ? {
                'content-security-policy': "script-src 'self'; require-trusted-types-for 'script'; trusted-types 'none'"
            } : {} });
        }
        return route.fulfill({ status: 404, body: '' });
    });
    await page.goto(provider === 'gemini' ? 'https://gemini.google.com/app/fixture'
        : payload ? 'https://chatgpt.com/c/fixture' : 'https://chatgpt.com/?temporary-chat=true');
    return errors;
}

async function downloadedText(download) {
    expect(await download.failure()).toBeNull();
    if (download.suggestedFilename().endsWith('.zip')) {
        const files = readZip(await fs.readFile(await download.path()));
        const markdown = [...files].find(([name]) => name.endsWith('.md'));
        expect(markdown).toBeTruthy();
        return markdown[1].toString('utf8');
    }
    return fs.readFile(await download.path(), 'utf8');
}

for (const provider of ['chatgpt', 'gemini']) {
    for (const format of ['markdown', 'html', 'pdf']) {
        test(`${provider} ${format}: real download preserves rich content, images, math and repeated turns`, async ({ page }) => {
            const errors = await mount(page, { provider });
            const downloading = page.waitForEvent('download');
            const result = await page.evaluate(async ({ provider, format }) => {
                const output = await window.ChatExporterEngine.exportConversationFull({
                    provider, format, scroll: false, awaitStreaming: false, chatGptMetadata: false, notify: false
                });
                return { count: output.conversation.messages.length, complete: output.conversation.complete, content: output.content };
            }, { provider, format });
            const download = await downloading;
            const text = await downloadedText(download);
            expect(text).toBe(result.content);
            expect(result.count).toBe(3);
            expect(result.complete).toBe(true);
            expect(download.suggestedFilename()).toMatch(format === 'markdown' ? /\.zip$/ : /\.html$/);
            for (const expected of ['Synthetic prompt', '👍', 'console.log', 'Price', 'x^2 + y^2 = z^2', 'https://example.com']) expect(text).toContain(expected);
            if (format === 'markdown') {
                const files = readZip(await fs.readFile(await download.path()));
                expect(files.size).toBe(2);
                expect(files.get('images/image-001.png')).toEqual(Buffer.from(png.split(',')[1], 'base64'));
                expect(text).toContain('![Fixture image](images/image-001.png)');
                expect(text).not.toContain('data:image');
            }
            if (format !== 'markdown') {
                expect(text).toContain('data:image/png');
                await page.route('**/export.html', route => route.fulfill({ contentType: 'text/html', body: text }));
                await page.goto('https://chatgpt.com/export.html');
                await expect(page.locator('table')).toHaveCount(1);
                await expect(page.locator('img.exported-media')).toHaveCount(1);
                await expect.poll(() => page.locator('img.exported-media').evaluate(image => image.naturalWidth)).toBe(1);
                await expect(page.locator('script')).toHaveCount(0);
            }
            expect(errors).toEqual([]);
        });
    }
}

test('text-only Markdown still downloads a plain file', async ({ page }) => {
    const errors = await mount(page, { turns: '<div data-message-author-role="user">Text only 👍</div>' });
    const downloading = page.waitForEvent('download');
    await page.evaluate(() => window.ChatExporterEngine.exportConversationFull({
        format: 'markdown', scroll: false, awaitStreaming: false, chatGptMetadata: false, notify: false
    }));
    const download = await downloading;
    expect(download.suggestedFilename()).toMatch(/\.md$/);
    expect(await downloadedText(download)).toContain('Text only 👍');
    expect(errors).toEqual([]);
});

const runners = [
    ['chatgpt-markdown', 'exporter-markdown.js'], ['chatgpt-html', 'exporter-html.js'],
    ['chatgpt-pdf', 'exporter-pdf.js'], ['gemini-markdown', 'gemini-exporter-markdown.js']
];
for (const [id, script] of runners) {
    test(`${id}: shipped console bundle downloads`, async ({ page }) => {
        const downloading = page.waitForEvent('download');
        const errors = await mount(page, { provider: id.startsWith('gemini') ? 'gemini' : 'chatgpt', script });
        const text = await downloadedText(await downloading);
        expect(text).toContain('Synthetic prompt');
        expect(text).toContain('Compatibility fixture');
        expect(errors).toEqual([]);
    });
    test(`${id}: full bookmarklet URL executes without replacing the page`, async ({ page }) => {
        const uri = (await fs.readFile(path.join(root, 'public/bookmarklets', `${id}.txt`), 'utf8')).trim();
        const errors = await mount(page, { provider: id.startsWith('gemini') ? 'gemini' : 'chatgpt',
            extra: `<a id="bookmark" href="${uri.replaceAll('&', '&amp;').replaceAll('"', '&quot;')}">Run bookmarklet</a>` });
        const downloading = page.waitForEvent('download');
        await page.locator('#bookmark').click();
        expect(await downloadedText(await downloading)).toContain('Synthetic prompt');
        await expect(page.locator('#bookmark')).toHaveText('Run bookmarklet');
        expect(errors).toEqual([]);
    });
}

for (const script of ['chatgpt-markdown-exporter.user.js', 'chatgpt-pdf-exporter.user.js']) {
    for (const label of ['Export to Markdown', 'Export to PDF']) {
        test(`${script}: ${label} without Share under strict CSP and Trusted Types`, async ({ page, browserName }) => {
            const errors = await mount(page, { script, strict: true });
            if (browserName === 'chromium') {
                expect(await page.evaluate(() => {
                    try { new DOMParser().parseFromString('<svg/>', 'image/svg+xml'); return false; }
                    catch (error) { return error instanceof TypeError; }
                })).toBe(true);
            }
            await expect(page.locator('#chat-exporter-launcher svg')).toBeVisible();
            await page.locator('#chat-exporter-launcher').click();
            await expect(page.locator('#chat-exporter-share-menu svg')).toHaveCount(4);
            const downloading = page.waitForEvent('download');
            await page.getByRole('menuitem', { name: label, exact: true }).click();
            expect(await downloadedText(await downloading)).toContain('Synthetic prompt');
            expect(errors).toEqual([]);
        });
    }
}

function conversation(count) {
    const mapping = {};
    for (let i = 0; i < count; i++) mapping[`n${i}`] = {
        parent: i ? `n${i - 1}` : null, children: i + 1 < count ? [`n${i + 1}`] : [],
        message: { id: `m${i}`, status: 'finished_successfully', author: { role: i % 2 ? 'assistant' : 'user' },
            content: { content_type: 'text', parts: [`Synthetic turn ${i}`] }, metadata: {}, create_time: 1789800000 + i }
    };
    return { current_node: `n${count - 1}`, mapping };
}

for (const script of ['src/extraction-engine.js', 'exporter-pandoc.js', 'chatgpt-markdown-exporter.user.js', 'chatgpt-pandoc-exporter.user.js']) {
    test(`${script}: Pandoc AST downloads under strict CSP with message sections and local images`, async ({ page }) => {
        await page.addInitScript(() => { window.markdownit = 'provider-owned-parser'; });
        const turns = `<div data-message-author-role="user"><p>Question</p></div>
          <div data-message-author-role="assistant"><h1>Answer</h1><p>Body <strong>bold</strong></p>
            <pre><code class="language-js"># code remains code</code></pre><img alt="Figure" src="${png}"></div>`;
        const downloading = page.waitForEvent('download');
        const errors = await mount(page, { script, turns, strict: true });
        if (script.endsWith('.user.js')) {
            await page.locator('#chat-exporter-launcher').click();
            await page.getByRole('menuitem', { name: 'Export to Pandoc JSON', exact: true }).click();
        } else if (script === 'src/extraction-engine.js') {
            await page.evaluate(() => window.ChatExporterEngine.exportConversationFull({ format: 'pandoc', scroll: false, awaitStreaming: false, chatGptMetadata: false }));
        }
        const download = await downloading;
        expect(await download.failure()).toBeNull();
        const files = readZip(await fs.readFile(await download.path()));
        const json = [...files].find(([name]) => name.endsWith('.json'));
        expect(json).toBeTruthy();
        const ast = JSON.parse(json[1]);
        const manifest = JSON.parse(files.get('manifest.json'));
        expect(manifest.messages.complete).toBe(true);
        expect(manifest.images.complete).toBe(true);
        expect(manifest.images.savedCount).toBe(1);
        expect(manifest.images.items[0].size).toBe(Buffer.from(png.split(',')[1], 'base64').length);
        const found = [];
        const walk = value => {
            if (Array.isArray(value)) value.forEach(walk);
            else if (value && typeof value === 'object') { if (value.t) found.push(value); Object.values(value).forEach(walk); }
        };
        walk(ast.blocks);
        expect(found.filter(item => item.t === 'Header').map(item => item.c[0])).toEqual([1, 1, 2]);
        expect(found.find(item => item.t === 'CodeBlock').c[1]).toBe('# code remains code');
        expect(found.find(item => item.t === 'Image').c[2][0]).toBe('images/image-001.png');
        expect(files.get('images/image-001.png')).toEqual(Buffer.from(png.split(',')[1], 'base64'));
        expect(errors).toEqual([]);
        expect(await page.evaluate(() => window.markdownit)).toBe('provider-owned-parser');
    });
}

test('Pandoc rasterizes data, Blob and downloaded SVG images without executing SVG scripts', async ({ page }) => {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="32" height="16"><script>window.svgExecuted=true</script><rect width="32" height="16" fill="red"/><image href="https://external.test/should-not-load" width="1" height="1"/></svg>`;
    const errors = await mount(page, { strict: true, turns: `<div data-message-author-role="assistant">
      <img alt="URL encoded SVG" src="data:image/svg+xml,${encodeURIComponent(svg)}">
      <img alt="Base64 SVG" src="data:image/svg+xml;base64,${Buffer.from(svg).toString('base64')}">
      <img alt="Remote SVG" src="https://cdn.test/figure.svg">
      <span data-testid="source-pill"><img src="https://cdn.test/favicon.ico">Reference</span>
      </div>` });
    await page.route('https://cdn.test/figure.svg', route => route.fulfill({ contentType: 'image/svg+xml', body: svg, headers: { 'access-control-allow-origin': '*' } }));
    let externalRequests = 0;
    await page.route('https://external.test/**', route => { externalRequests++; return route.abort(); });
    const result = await page.evaluate(async svg => {
        const img = document.createElement('img');
        const url = URL.createObjectURL(new Blob([svg], { type: 'image/svg+xml' }));
        img.src = url;
        document.querySelector('[data-message-author-role]').append(img);
        try {
            const output = await window.ChatExporterEngine.exportConversationFull({ format: 'pandoc', scroll: false, awaitStreaming: false, chatGptMetadata: false, download: false, notify: false });
            const pixels = [];
            for (const file of output.files.filter(file => file.path.startsWith('images/'))) {
                const bitmap = await createImageBitmap(new Blob([file.data], { type: 'image/png' }));
                const canvas = document.createElement('canvas');
                canvas.width = bitmap.width; canvas.height = bitmap.height;
                const context = canvas.getContext('2d');
                context.drawImage(bitmap, 0, 0);
                pixels.push({ width: bitmap.width, height: bitmap.height, pixel: [...context.getImageData(8, 8, 1, 1).data] });
                bitmap.close();
            }
            return { manifest: output.manifest, pixels, executed: Boolean(window.svgExecuted) };
        } finally { URL.revokeObjectURL(url); }
    }, svg);
    expect(result.manifest.images.savedCount).toBe(4);
    expect(result.manifest.images.failedCount).toBe(0);
    expect(result.manifest.images.items.every(item => item.mimeType === 'image/png')).toBe(true);
    expect(result.pixels).toEqual(Array.from({ length: 4 }, () => ({ width: 32, height: 16, pixel: [255, 0, 0, 255] })));
    expect(result.executed).toBe(false);
    expect(externalRequests).toBe(0);
    expect(errors).toEqual([]);
});

test('Pandoc rasterizes SVG images from native Markdown and authenticated file downloads', async ({ page }) => {
    const svg = '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="10"><rect width="20" height="10" fill="blue"/></svg>';
    const payload = conversation(2);
    payload.mapping.n1.message.content = { content_type: 'multimodal_text', parts: [
        `![SVG](data:image/svg+xml,${encodeURIComponent(svg)})`,
        { content_type: 'image_asset_pointer', asset_pointer: 'sediment://file-svg' }
    ] };
    await mount(page, { payload, strict: true });
    await page.route('**/backend-api/files/download/file-svg**', route => route.fulfill({ contentType: 'image/svg+xml', body: svg }));
    const report = await page.evaluate(async () => {
        const output = await window.ChatExporterEngine.exportConversationFull({ format: 'pandoc', scroll: false, awaitStreaming: false, download: false, notify: false });
        return output.manifest;
    });
    expect(report.images.savedCount).toBe(2);
    expect(report.images.failedCount).toBe(0);
    expect(report.images.items.every(item => item.mimeType === 'image/png')).toBe(true);
});

test('Pandoc archive keeps the entire conversation and reports missing images under strict CSP', async ({ page }) => {
    const payload = conversation(2);
    payload.mapping.n1.message.content.parts = ['# Answer\n\nReadable body.\n\n' +
        '![One](https://cdn.example.test/one?sig=private)\n\n![Missing](https://cdn.example.test/missing?sig=private)\n\n' +
        '![Repeat](https://cdn.example.test/one?sig=private)\n\n```md\n![literal](https://cdn.example.test/code-only)\n```'];
    const errors = await mount(page, { payload, strict: true });
    const requests = [];
    await page.route('https://cdn.example.test/**', async route => {
        requests.push(route.request().url());
        expect(route.request().headers().authorization).toBeUndefined();
        if (route.request().url().includes('/missing')) return route.fulfill({ status: 404, body: '' });
        return route.fulfill({ contentType: 'image/png', body: Buffer.from(png.split(',')[1], 'base64') });
    });
    const downloading = page.waitForEvent('download');
    const result = await page.evaluate(async () => {
        window.btoa = window.atob = () => { throw new Error('Raw image export must not convert Base64'); };
        return window.ChatExporterEngine.exportConversationFull({ format: 'pandoc', scroll: false, awaitStreaming: false, notify: false });
    });
    const download = await downloading;
    const files = readZip(await fs.readFile(await download.path()));
    const manifest = JSON.parse(files.get('manifest.json'));
    const ast = JSON.parse(files.get(manifest.document));
    expect(manifest.messages.count).toBe(2);
    expect(manifest.messages.complete).toBe(true);
    expect(manifest.images.complete).toBe(false);
    expect(manifest.images.referenceCount).toBe(3);
    expect(manifest.images.savedCount).toBe(1);
    expect(manifest.images.failedCount).toBe(1);
    expect(manifest.images.items[1].reason.code).toBe('HTTP_ERROR');
    expect(manifest.images.items[1].reason.status).toBe(404);
    expect(JSON.stringify(manifest)).not.toMatch(/sig=private|cdn\.example|Authorization/);
    expect(ast.meta['messages-complete'].c).toBe(true);
    expect(ast.meta['images-complete'].c).toBe(false);
    expect(ast.meta['export-complete'].c).toBe(false);
    expect(result.conversation.messages).toHaveLength(2);
    expect(result.content).toContain('Readable');
    expect(result.content).toContain('Image unavailable');
    expect(result.content).toContain('code-only');
    expect(requests).toHaveLength(2);
    expect(errors).toEqual([]);
});

for (const format of ['markdown', 'html', 'pdf']) {
    test(`${format}: GenUI exports rendered choices and cards under strict CSP (#47)`, async ({ page }) => {
        const payload = conversation(2);
        payload.mapping.n1.message.content.parts = [
            'Choose:\n\n{@body const [choice,setChoice] = DIL.useState("md")}\n' +
            '<box gap={3}><radio-group value={choice}><radio>Markdown</radio></radio-group></box>'
        ];
        // A synthetic accessible rendering, not a claim about private DOM classes.
        const turns = `<div data-message-author-role="user" data-message-id="m0"><p>Synthetic turn 0</p></div>
            <div data-message-author-role="assistant" data-message-id="m1"><p>Choose:</p>
              <button role="radio" aria-checked="true">Markdown</button>
              <button role="radio" aria-checked="false">PDF</button>
              <button onclick="throw new Error('must not run')">Continue</button>
              <div><h3>Example file</h3><p>Static card content</p>
                <p><a href="https://example.com/exporter">Exporter</a></p></div>
            </div>`;
        const errors = await mount(page, { payload, turns, strict: true });
        const downloading = page.waitForEvent('download');
        const result = await page.evaluate(format => window.ChatExporterEngine.exportConversationFull({
            provider: 'chatgpt', format, scroll: false, awaitStreaming: false, notify: false
        }), format);
        const text = await downloadedText(await downloading);
        expect(result.conversation.complete).toBe(true);
        expect(result.conversation.source).toBe('dom');
        expect(text).toContain('● Markdown');
        expect(text).toContain('○ PDF');
        expect(text).toContain('Static card content');
        expect(text).toContain('https://example.com/exporter');
        expect(text).not.toMatch(/DIL|GenUI|<box|radio-group|Continue|must not run/);
        expect(errors).toEqual([]);
    });
}

test('1,243-message payload preserves every turn, order and timestamps without scrolling', async ({ page }) => {
    await mount(page, { payload: conversation(1243) });
    const result = await page.evaluate(async () => {
        const value = await window.ChatExporterEngine.extractConversationFull({ provider: 'chatgpt', format: 'markdown' });
        return { source: value.source, complete: value.complete, messages: value.messages.map(m => ({ content: m.content, timestamp: m.timestampIso })) };
    });
    expect(result.source).toBe('payload');
    expect(result.complete).toBe(true);
    expect(result.messages).toHaveLength(1243);
    result.messages.forEach((message, index) => {
        expect(message.content).toBe(`Synthetic turn ${index}`);
        expect(message.timestamp).toBe(new Date((1789800000 + index) * 1000).toISOString());
    });
});

for (const format of ['markdown', 'html', 'pdf']) {
    test(`${format}: app-backed research report recovers independently of an iframe`, async ({ page }) => {
        const payload = conversation(2);
        payload.mapping.n1.message = { id: 'research', author: { role: 'tool', name: 'research' },
            content: { content_type: 'text', parts: [] }, metadata: { chatgpt_sdk: { widget_state: { report_message: {
                id: 'report', author: { role: 'assistant' }, content: { content_type: 'text', parts: ['# Synthetic research\n\nVerified report body.'] }, metadata: {}
            } } } } };
        await mount(page, { payload, turns: '<div data-message-author-role="user" data-message-id="m0">Synthetic turn 0</div>' });
        const result = await page.evaluate(async format => window.ChatExporterEngine.extractConversationFull({
            provider: 'chatgpt', format, scroll: false, awaitStreaming: false
        }), format);
        expect(result.messages.some(message => message.content.includes('Verified report body.'))).toBe(true);
        expect(result.unresolvedReports).toBe(0);
        expect(result.messages).toHaveLength(2);
        expect(result.complete).toBe(true);
    });
}

// ChatGPT's second transcript layout, as served live on 2026-09-25: turns are
// li[data-message-role], prompts sit inside buttons, sources are buttons
// carrying JSON. Nothing in it matched before v1.2.0.
const transcript2026 = () => fs.readFile(path.join(root, 'test/fixtures/chatgpt-transcript-2026.html'), 'utf8');

for (const format of ['markdown', 'html', 'pdf']) {
    test(`chatgpt 2026 transcript ${format}: every turn, prompt and source is exported`, async ({ page }) => {
        const errors = await mount(page, { html: await transcript2026() });
        const result = await page.evaluate(async format => {
            const output = await window.ChatExporterEngine.exportConversationFull({
                provider: 'chatgpt', format, awaitStreaming: false, download: false, notify: false
            });
            return { count: output.conversation.messages.length, complete: output.conversation.complete, content: output.content };
        }, format);
        expect(result.count).toBe(6);
        expect(result.complete).toBe(true);
        for (const expected of ['Hi! How can I help?', 'keep this indent', 'print(', 'Official Node.js releases', 'References']) expect(result.content).toContain(expected);
        expect(result.content).not.toContain('said:');
        if (format === 'markdown') {
            expect(result.content).toContain('### **You**\n\nHi\n');
            expect(result.content).toContain('```python');
            expect(result.content).toContain('$$a+b$$');
        }
        expect(errors).toEqual([]);
    });
}

// Signed-in ChatGPT scrolls its transcript in a flex-direction: column-reverse
// container (verified live 2026-09-27): scrollTop is 0 at the newest turn and
// negative above it, in every engine. A virtualizer mounts one screenful.
function reversedTranscript(total) {
    return `<!doctype html><html><head><meta charset="utf-8"><title>Reversed transcript - ChatGPT</title></head><body style="margin:0">
<main><div id="scroller" data-app-action-timeline-scroll role="presentation" style="display:flex;flex-direction:column-reverse;overflow-y:auto;height:300px">
<div id="inner" style="position:relative;flex:none;height:${total * 100}px"></div></div></main>
<script>
(() => {
    const scroller = document.getElementById('scroller');
    const inner = document.getElementById('inner');
    const mounted = new Map();
    const render = () => {
        const offset = scroller.scrollTop + scroller.scrollHeight - scroller.clientHeight;
        for (let i = 0; i < ${total}; i++) {
            const visible = i * 100 < offset + scroller.clientHeight && i * 100 + 100 > offset;
            if (visible && !mounted.has(i)) {
                const role = i % 2 ? 'assistant' : 'user';
                const turn = document.createElement('div');
                turn.setAttribute('data-turn-key', 'turn-' + i);
                turn.style.cssText = 'position:absolute;left:0;right:0;height:100px;top:' + i * 100 + 'px';
                const unit = document.createElement('div');
                unit.setAttribute('data-chatgpt-search-unit-key', 'turn-' + i + ':' + (i % 2 ? 2 : 0) + ':' + role);
                unit.setAttribute('data-chatgpt-search-message-ids', 'm-' + i);
                const text = document.createElement('p');
                text.textContent = 'Message number ' + i + ' of the reversed transcript.';
                unit.appendChild(text);
                turn.appendChild(unit);
                inner.appendChild(turn);
                mounted.set(i, turn);
            } else if (!visible && mounted.has(i)) {
                mounted.get(i).remove();
                mounted.delete(i);
            }
        }
    };
    scroller.addEventListener('scroll', render);
    render();
})();
</script></body></html>`;
}

test('signed-in ChatGPT: a sweep reads a column-reverse transcript from its oldest turn', async ({ page }) => {
    const total = 40;
    const errors = await mount(page, { html: reversedTranscript(total) });
    const result = await page.evaluate(async () => {
        const scroller = document.getElementById('scroller');
        const before = scroller.scrollTop;
        const mountedAtStart = document.querySelectorAll('[data-turn-key]').length;
        const output = await window.ChatExporterEngine.extractConversationFull({
            provider: 'chatgpt', format: 'markdown', scrollDelay: 80, historyWait: 300, awaitStreaming: false, chatGptMetadata: false
        });
        return { before, mountedAtStart, after: scroller.scrollTop, complete: output.complete,
            senders: output.messages.map(message => message.senderType),
            order: output.messages.map(message => Number((message.content.match(/Message number (\d+)/) || [])[1])) };
    });
    expect(result.before).toBe(0);
    expect(result.mountedAtStart).toBeLessThan(total);
    expect(result.order).toEqual(Array.from({ length: total }, (unused, index) => index));
    expect(result.senders).toEqual(Array.from({ length: total }, (unused, index) => index % 2 ? 'assistant' : 'user'));
    expect(result.complete).toBe(true);
    expect(result.after).toBe(0);
    expect(errors).toEqual([]);
});

test('chatgpt 2026 transcript: the userscript launcher exports it under strict CSP', async ({ page }) => {
    const errors = await mount(page, { html: await transcript2026(), script: 'chatgpt-markdown-exporter.user.js', strict: true });
    await expect(page.locator('#chat-exporter-launcher')).toBeVisible();
    await page.locator('#chat-exporter-launcher').click();
    const downloading = page.waitForEvent('download');
    await page.getByRole('menuitem', { name: 'Export to Markdown', exact: true }).click();
    const text = await downloadedText(await downloading);
    expect(text).toContain('### **You**\n\nHi\n');
    expect(text).toContain('[Official Node.js releases](https://nodejs.org/en/about/previous-releases)');
    expect(errors).toEqual([]);
});
