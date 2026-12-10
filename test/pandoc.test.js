const test = require('node:test');
const assert = require('node:assert/strict');
const { spawnSync } = require('node:child_process');
const { JSDOM } = require('jsdom');
const engine = require('../src/extraction-engine');
const writer = require('../src/pandoc-writer');
const { readZip } = require('../test-support/read-zip');

const png = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR4nGMwmHnmPwAFJwKVhZG1WQAAAABJRU5ErkJggg==';
function nodes(value, type) {
    if (Array.isArray(value)) return value.flatMap(item => nodes(item, type));
    if (!value || typeof value !== 'object') return [];
    return [...(value.t === type ? [value] : []), ...nodes(value.c || value.blocks, type)];
}
const message = (content, senderType = 'assistant') => ({ content: writer.fromMarkdown(content),
    senderType, sender: senderType === 'user' ? 'You' : 'ChatGPT' });
const conversation = messages => ({ title: '研究记录', date: '2026-11-15', sourceLabel: 'chatgpt.com', complete: true, messages });
const docOf = messages => writer.document(conversation(messages));

test('native Markdown SVG data images become resources while data links remain inert', () => {
    const source = 'data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22/%3E';
    const blocks = writer.fromMarkdown(`![Diagram](${source})\n\n[unsafe](${source})`);
    assert.equal(nodes(blocks, 'Image').length, 1);
    assert.equal(nodes(blocks, 'Image')[0].c[2][0], source);
    assert.equal(nodes(blocks, 'Link').length, 0);
});

test('a fenced SVG diagram becomes an image resource instead of printed source', () => {
    const svg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 340 220"><rect width="340" height="220"/></svg>';
    const blocks = writer.fromMarkdown('Before\n\n```svg\n' + svg + '\n```\n\nAfter');
    assert.equal(nodes(blocks, 'CodeBlock').length, 0);
    const diagram = nodes(blocks, 'Image')[0];
    assert.ok(diagram, 'the diagram is an Image node');
    assert.equal(decodeURIComponent(diagram.c[2][0].replace(/^data:image\/svg\+xml;charset=utf-8,/, '')), svg);
    assert.deepEqual(diagram.c[0][2], [['width', '100%']], 'the figure is told its width, so neither writer lets it overflow');
    assert.deepEqual(blocks.map(item => item.t), ['Para', 'Para', 'Para']);
});

test('only a complete SVG document in an svg fence is a diagram', () => {
    const partial = writer.fromMarkdown('```svg\n<svg viewBox="0 0 1 1">\n```');
    assert.equal(nodes(partial, 'Image').length, 0);
    assert.equal(nodes(partial, 'CodeBlock').length, 1);
    const html = writer.fromMarkdown('```html\n<svg xmlns="http://www.w3.org/2000/svg"/>');
    assert.equal(nodes(html, 'Image').length, 0);
    assert.equal(nodes(html, 'CodeBlock').length, 1);
    const prolog = writer.fromMarkdown('```SVG\n<?xml version="1.0"?>\n<!-- chart -->\n<svg xmlns="http://www.w3.org/2000/svg"><g/></svg>\n```');
    assert.equal(nodes(prolog, 'Image').length, 1);
});

test('message headings are H1, body headings shift once, code and source messages stay unchanged', () => {
    const messages = [message('# Question', 'user'), message('# Result\n\n## Detail\n\n###### Deep\n\n```python\n# comment\nprint("# Heading")\n```')];
    const before = JSON.stringify(messages);
    const ast = docOf(messages);
    assert.deepEqual(nodes(ast, 'Header').map(item => item.c[0]), [1, 2, 1, 2, 3, 7]);
    assert.equal(nodes(ast, 'CodeBlock')[0].c[1], '# comment\nprint("# Heading")');
    assert.equal(JSON.stringify(messages), before);
    assert.equal(ast.meta.title.t, 'MetaInlines', 'document title is metadata, not an extra H1');
});

test('message-local heading anchors are unique and links follow their own section', () => {
    const messages = [message('# Intro\n\n[Jump](#intro)\n\n# Intro'), message('# Intro\n\n[Jump](#intro)\n\n# 你好\n\n[跳转](#你好)')];
    const ast = docOf(messages);
    const ids = nodes(ast, 'Header').map(item => item.c[1][0]);
    assert.equal(new Set(ids).size, ids.length);
    assert.deepEqual(nodes(ast, 'Link').map(item => item.c[2][0]), ['#message-1-intro', '#message-2-intro', '#message-2-你好']);
});

test('optional turn sections group one prompt and its replies without inventing a user turn', () => {
    const messages = [message('Greeting'), message('Question', 'user'), message('# Answer'), message('Follow-up answer'), message('Next', 'user')];
    const ast = writer.document(conversation(messages), { sectionMode: 'turn' });
    assert.equal(nodes(ast, 'Header').filter(item => item.c[0] === 1).length, 3);
    assert.equal(nodes(ast, 'Div').length, 5);
    assert.throws(() => writer.document(conversation(messages), { sectionMode: 'unknown' }), /sectionMode/);
});

test('native Markdown becomes semantic code, math, links, tables, quotes and lists', () => {
    const blocks = writer.fromMarkdown('**Bold *nested*** and ~~removed~~ `x < y` [file](attachments/data.csv).\n\n' +
        '$x^2$ and \\(a+b\\)\n\n$$\n\\frac{1}{2}\n$$\n\n' +
        '> quoted\n\n- item\n  - nested\n\n3. third\n\n| A | B |\n|---|---:|\n| 1 | 2 |');
    for (const type of ['Strong', 'Emph', 'Strikeout', 'Code', 'Link', 'Math', 'BlockQuote', 'BulletList', 'OrderedList', 'Table']) assert.ok(nodes(blocks, type).length, type);
    assert.deepEqual(nodes(blocks, 'Math').map(item => item.c[1]), ['x^2', 'a+b', '\\frac{1}{2}']);
    assert.equal(nodes(blocks, 'Link')[0].c[2][0], 'attachments/data.csv');
    assert.equal(nodes(blocks, 'OrderedList')[0].c[0][0], 3);
    assert.equal(nodes(blocks, 'RawBlock').length, 0);
});

test('literal code is not mistaken for images, formulas, headings or executable Typst', () => {
    const source = '# heading\n![image](' + png + ')\n$x$\n#read("private.txt")\n\n    indentation';
    const ast = docOf([message('````html\n' + source + '\n````')]);
    assert.equal(nodes(ast, 'CodeBlock')[0].c[1], source);
    assert.equal(nodes(ast, 'Image').length, 0);
    assert.equal(nodes(ast, 'Math').length, 0);
    assert.equal(nodes(ast, 'RawBlock').length, 0);
    assert.equal(nodes(ast, 'Header').length, 1);
});

function page(t, html, url = 'https://chatgpt.com/?temporary-chat=true') {
    const dom = new JSDOM(`<title>研究记录</title><main>${html}</main>`, { url });
    t.after(() => dom.window.close());
    return dom;
}
const turn = (role, id, content) => `<div data-message-author-role="${role}" data-message-id="${id}">${content}</div>`;
function exportAst(dom, options = {}) {
    return engine.exportConversationFull({ document: dom.window.document, provider: 'chatgpt', format: 'pandoc',
        scroll: false, awaitStreaming: false, download: false, notify: false, ...options });
}

test('DOM extraction preserves merged tables and inline math without flattening adjacent prose', async t => {
    const dom = page(t, turn('user', 'u', '<p>Explain</p>') + turn('assistant', 'a', `
      <h1 id="result">Result</h1><p>Before <span data-math="x^2">formula</span> after.</p>
      <table><caption>Data</caption><thead><tr><th colspan="2">Group</th></tr></thead><tbody>
        <tr><td rowspan="2">A</td><td>B</td></tr><tr><td>C</td></tr></tbody></table>
      <p><a href="#result">Jump</a></p><pre><code class="language-js">const x = "#";</code></pre>`));
    const result = await exportAst(dom, { chatGptMetadata: false });
    const ast = JSON.parse(result.content);
    assert.equal(result.conversation.complete, true);
    assert.match(result.filename, /\.zip$/);
    assert.equal(result.manifest.messages.complete, true);
    assert.equal(result.manifest.images.uniqueCount, 0);
    assert.match(writer.plainText(nodes(ast, 'Para')), /Before x\^2 after\./);
    assert.equal(nodes(ast, 'Math')[0].c[1], 'x^2');
    const table = nodes(ast, 'Table')[0].c;
    assert.equal(table[2].length, 2);
    assert.equal(table[3][1][0][1][0][3], 2, 'header colspan survives');
    assert.equal(table[4][0][3][0][1][0][2], 2, 'body rowspan survives');
    assert.equal(nodes(ast, 'Link')[0].c[2][0], '#message-2-result');
});

test('DOM citations and static choices survive UI cleanup', async t => {
    const dom = page(t, turn('assistant', 'a', `<p>Source <button data-assistant-sources-payload='[{"url":"https://example.com","title":"Evidence"}]'>Sources</button></p>
      <button role="radio" aria-checked="true">Selected</button><button>Copy</button>`));
    const { content } = await exportAst(dom, { chatGptMetadata: false });
    const ast = JSON.parse(content);
    assert.equal(nodes(ast, 'Link').filter(item => item.c[2][0] === 'https://example.com').length, 2);
    assert.match(writer.plainText(ast.blocks), /● Selected/);
    assert.doesNotMatch(content, /"Copy"/);
});

test('a pre-wrap prompt keeps explicit line breaks in AST', async t => {
    const dom = page(t, turn('user', 'u', '<div class="whitespace-pre-wrap">First line\nSecond line\nThird line</div>'));
    const result = await exportAst(dom, { chatGptMetadata: false });
    assert.equal(nodes(JSON.parse(result.content), 'LineBreak').length, 2);
});

test('images are bundled by AST identity and code examples remain untouched', async t => {
    const dom = page(t, turn('user', 'u', `<p>Images</p><img alt="One" src="${png}"><img alt="Two" src="${png}"><pre><code>![literal](${png})</code></pre>`));
    const result = await exportAst(dom, { chatGptMetadata: false });
    assert.match(result.filename, /\.zip$/);
    assert.equal(result.files.filter(file => file.path.startsWith('images/')).length, 1);
    const ast = JSON.parse(result.content);
    assert.deepEqual(nodes(ast, 'Image').map(item => item.c[2][0]), ['images/image-001.png', 'images/image-001.png']);
    assert.equal(nodes(ast, 'CodeBlock')[0].c[1], `![literal](${png})`);
    assert.equal(result.conversation.messages[0].content.filter(item => item.t === 'Para').flatMap(item => nodes(item, 'Image'))[0].c[2][0], 'images/image-001.png');
    assert.equal(result.manifest.images.referenceCount, 2);
    assert.equal(result.manifest.images.savedCount, 1);
});

function backend(dom, parts, role = 'assistant') {
    const mapping = {};
    parts.forEach((content, i) => { mapping[`n${i}`] = { parent: i ? `n${i - 1}` : null, children: i + 1 < parts.length ? [`n${i + 1}`] : [],
        message: { id: `m${i}`, status: 'finished_successfully', author: { role: i ? role : 'user' }, metadata: {}, create_time: 1790000000 + i,
            content: { content_type: 'text', parts: [content] } } }; });
    const requests = [];
    dom.window.fetch = async url => {
        requests.push(url);
        const body = url === '/api/auth/session' ? { accessToken: 'fixture-token' } : { current_node: `n${parts.length - 1}`, mapping };
        return { ok: true, status: 200, json: async () => body };
    };
    return { requests, mapping };
}

test('payload AST preserves native Markdown without any scroll or HTML intermediate', async t => {
    const dom = page(t, '', 'https://chatgpt.com/c/ast');
    const { requests } = backend(dom, ['Question', '# Answer\n\n**Bold** and $x$\n\n```python\n# source\n```']);
    const progress = [];
    const { content, conversation: captured } = await exportAst(dom, { onProgress: event => progress.push(event) });
    const ast = JSON.parse(content);
    assert.equal(captured.source, 'payload');
    assert.equal(captured.complete, true);
    assert.ok(captured.messages.every(item => Array.isArray(item.content)));
    assert.deepEqual(nodes(ast, 'Header').map(item => item.c[0]), [1, 1, 2]);
    assert.equal(nodes(ast, 'CodeBlock')[0].c[1], '# source');
    assert.equal(nodes(ast, 'Math')[0].c[1], 'x');
    assert.equal(requests.filter(url => url.startsWith('/backend-api/conversation/')).length, 1);
    assert.match(progress.at(-1).lastPreview, /Answer/);
    assert.doesNotMatch(progress.at(-1).lastPreview, /object Object/);
});

test('a payload SVG diagram is rasterized at 2x and saved with the export', async t => {
    const dom = page(t, '', 'https://chatgpt.com/c/diagram');
    const svg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 340 220"><rect width="340" height="220"/></svg>';
    backend(dom, ['Draw it', 'Here:\n\n```svg\n' + svg + '\n```']);
    const drawn = [];
    const bytes = Buffer.from(png.split(',')[1], 'base64');
    const create = dom.window.document.createElement.bind(dom.window.document);
    dom.window.URL.createObjectURL = () => 'blob:svg';
    dom.window.URL.revokeObjectURL = () => {};
    dom.window.Image = class {
        get tagName() { return 'IMG'; }
        get naturalWidth() { return 232; }
        get naturalHeight() { return 150; }
        set src(value) { dom.window.setTimeout(() => this.onload?.(), 0); }
    };
    dom.window.document.createElement = name => name === 'canvas'
        ? { tagName: 'CANVAS', width: 0, height: 0,
            getContext: () => ({ drawImage: (_image, x, y, width, height) => drawn.push(x, y, width, height) }),
            toBlob: callback => callback({ size: bytes.length, arrayBuffer: async () => bytes }) }
        : create(name);
    const result = await exportAst(dom);
    assert.deepEqual(drawn, [0, 0, 680, 440], 'the 340x220 viewBox is drawn at 2x');
    assert.equal(result.files.filter(file => file.path === 'images/image-001.png').length, 1);
    assert.deepEqual(Buffer.from(result.files.find(file => file.path === 'images/image-001.png').data), bytes);
    assert.equal(nodes(JSON.parse(result.content), 'Image')[0].c[2][0], 'images/image-001.png');
    assert.doesNotMatch(result.content, /<svg|CodeBlock/);
});

test('a readable interface reply reaches the AST from the record, with no page and no program', async t => {
    for (const mounted of [true, false]) {
        const dom = page(t, turn('user', 'm0', 'Question') + (mounted ? turn('assistant', 'm1', '<h1>Card</h1><p>Visible answer</p>') : ''), 'https://chatgpt.com/c/widget');
        backend(dom, ['Question', '<box gap={2}>Visible answer</box>']);
        const result = await exportAst(dom);
        const ast = JSON.parse(result.content);
        assert.equal(result.conversation.source, 'payload');
        assert.equal(result.conversation.complete, true);
        assert.equal(result.manifest.messages.complete, true);
        assert.equal(ast.meta['export-complete'].c, true);
        assert.doesNotMatch(result.content, /<box|gap=|RawBlock/);
        assert.match(writer.plainText(ast.blocks), /Visible answer/);
    }
});

test('a component-only reply uses the page it was rendered on, and is incomplete without one', async t => {
    const source = '<box gap={2}><AsyncImage src={chart}/></box>';
    const mounted = page(t, turn('user', 'm0', 'Question') + turn('assistant', 'm1', '<h1>Card</h1><p>Visible answer</p>'), 'https://chatgpt.com/c/widget');
    backend(mounted, ['Question', source]);
    const rendered = await exportAst(mounted);
    assert.equal(rendered.conversation.source, 'dom');
    assert.equal(rendered.conversation.complete, true);
    assert.match(writer.plainText(JSON.parse(rendered.content).blocks), /Visible answer/);

    const bare = page(t, turn('user', 'm0', 'Question'), 'https://chatgpt.com/c/widget');
    backend(bare, ['Question', source]);
    const missing = await exportAst(bare);
    const ast = JSON.parse(missing.content);
    assert.equal(missing.conversation.complete, false);
    assert.equal(missing.manifest.messages.complete, false);
    assert.equal(ast.meta['export-complete'].c, false);
    assert.doesNotMatch(missing.content, /AsyncImage|src=\{|<box/);
    assert.match(writer.plainText(ast.blocks), /Interactive content could not be captured/);
});

test('reasoning, interrupted responses and earlier versions remain structured nodes', async t => {
    const dom = page(t, '', 'https://chatgpt.com/c/states');
    const { mapping } = backend(dom, ['Question', 'Draft summary', '# Partial answer']);
    mapping.n2.message.status = 'in_progress';
    mapping.n0.children.push('old');
    mapping.old = { parent: 'n0', children: [], message: { id: 'old', author: { role: 'assistant' }, metadata: {},
        content: { content_type: 'text', parts: ['# Earlier answer'] } } };
    const result = await exportAst(dom, { includeVariants: true });
    const ast = JSON.parse(result.content);
    assert.equal(result.conversation.complete, false);
    assert.ok(nodes(ast, 'BlockQuote').length >= 2, 'incomplete notice and reasoning are semantic blocks');
    assert.match(writer.plainText(ast.blocks), /Draft summary/);
    assert.match(writer.plainText(ast.blocks), /not finished/);
    assert.match(writer.plainText(ast.blocks), /Earlier version/);
    assert.equal(nodes(ast, 'RawBlock').length, 0);
});

test('deferred page images resolve inside AST Image nodes', async t => {
    const dom = page(t, turn('assistant', 'a', '<img alt="Deferred" src="blob:https://chatgpt.com/image">'));
    dom.window.fetch = async () => new Response(Buffer.from(png.split(',')[1], 'base64'), { headers: { 'content-type': 'image/png' } });
    const result = await exportAst(dom, { chatGptMetadata: false });
    assert.equal(nodes(JSON.parse(result.content), 'Image')[0].c[2][0], 'images/image-001.png');
    assert.doesNotMatch(result.content, /__CHAT_EXPORTER|blob:/);
});

test('downloaded ZIP is a usable AST and its image bytes match the source', async t => {
    const dom = page(t, turn('assistant', 'a', `<img alt="Image" src="${png}">`));
    let parts;
    dom.window.Blob = class { constructor(value) { parts = value; } };
    dom.window.URL.createObjectURL = () => 'blob:download';
    dom.window.URL.revokeObjectURL = () => {};
    dom.window.HTMLAnchorElement.prototype.click = () => {};
    const result = await exportAst(dom, { chatGptMetadata: false, download: true, filename: '../../report.json' });
    assert.equal(result.filename, 'report.zip');
    const zip = readZip(Buffer.concat(parts.map(part => typeof part === 'string' ? Buffer.from(part) : Buffer.from(part))));
    assert.ok(zip.has('report.json'));
    assert.deepEqual(zip.get('images/image-001.png'), Buffer.from(png.split(',')[1], 'base64'));
    assert.equal(JSON.parse(zip.get('report.json')).blocks[0].t, 'Header');
});

test('the emitted AST is accepted by real Pandoc and its Typst writer', t => {
    if (spawnSync('pandoc', ['--version']).status !== 0) return t.skip('Pandoc is not installed');
    const ast = docOf([message('Prompt', 'user'), message('# Heading\n\n$E=mc^2$\n\n| A | B |\n|---|---|\n| 1 | 2 |\n\n```js\nconst answer = 42;\n```')]);
    const result = spawnSync('pandoc', ['-f', 'json', '-t', 'typst', '--standalone', '--toc'], { input: JSON.stringify(ast), encoding: 'utf8' });
    assert.equal(result.status, 0, result.stderr);
    assert.match(result.stdout, /const answer = 42/);
    assert.match(result.stdout, /^== Heading$/m);
    assert.doesNotMatch(result.stderr, /Error|Could not convert/);
});
