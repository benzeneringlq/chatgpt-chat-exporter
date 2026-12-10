// Synthetic page/record pairs based on the GenUI syntax visible in issue #47.
// These are not a capture of ChatGPT's private component DOM.
//
// Two rules are pinned here, and they belong to different layers:
//   1. The record's own Markdown fallback or its source, converted to readable
//      Markdown (upstream v1.2.5, `renderDilSource`), is the export's source —
//      the page is not needed and the program is never evaluated.
//   2. A program the converter cannot read back — one whose parts hold no
//      prose at all — leaves the rendered page as the only source. That is the
//      one case where a sweep matters, and when no page content exists the
//      turn says so instead of vanishing or leaking its source.
const test = require('node:test');
const assert = require('node:assert/strict');
const { JSDOM } = require('jsdom');
const engine = require('../src/extraction-engine');

const component = `Choose the next step:

{@body const [choice,setChoice] = DIL.useState("md")}
<box gap={3}>
  <radio-group value={choice} onChange={setChoice}>
    <radio value="md">Export Markdown</radio>
    <radio value="pdf">Export PDF</radio>
  </radio-group>
  <button onClick={()=>GenUI.issueNewTurn(choice)}>Continue</button>
</box>`;

// Interface source with no prose in it: every part the converter reads is
// empty, so the record describes nothing a reader could have read.
const proseFree = `<box gap={3}>
  <AsyncImage src={chart}/>
</box>`;

const rendered = `<p>Choose the next step:</p>
    <div role="radiogroup">
      <button role="radio" aria-checked="true"><span>Export Markdown</span></button>
      <button role="radio" aria-checked="false"><span>Export PDF</span></button>
    </div><button>Continue</button>
    <p><a href="https://example.com/exporter">ChatGPT Markdown Exporter</a></p>
    <div><h3>Example file</h3><p>Rendered card content</p>
      <span data-math="x^2"><span class="katex">formula</span></span>
      <table><tr><th>Tool</th><th>Score</th></tr><tr><td>Exporter</td><td>1</td></tr></table>
      <pre><code class="language-python">print("hello")</code></pre>
      <img alt="Chart" src="data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7">
    </div>`;

function page(t, { text = component, role = 'assistant', mounted = true } = {}) {
    const dom = new JSDOM(`<title>Interactive answer</title><main>
      <div data-message-author-role="user" data-message-id="u"><p>Help me export</p></div>
      ${mounted ? `<div data-message-author-role="${role}" data-message-id="a">${rendered}</div>` : ''}
    </main>`, { url: 'https://chatgpt.com/c/interactive-fixture' });
    t.after(() => dom.window.close());
    const mapping = {
        u: { parent: null, children: ['a'], message: { id: 'u', author: { role: 'user' },
            content: { content_type: 'text', parts: ['Help me export'] }, metadata: {} } },
        a: { parent: 'u', children: [], message: { id: 'a', author: { role },
            content: { content_type: 'text', parts: [text] }, metadata: {} } }
    };
    const requests = [];
    dom.window.fetch = async url => {
        requests.push(url);
        const body = url === '/api/auth/session' ? { accessToken: 'fixture-token' }
            : { current_node: 'a', mapping };
        return { ok: true, status: 200, json: async () => body };
    };
    return { dom, requests, mapping };
}

function extract(dom, options = {}) {
    return engine.extractConversationFull({ document: dom.window.document, provider: 'chatgpt',
        format: 'markdown', awaitStreaming: false, scroll: false, ...options });
}

test('markdown: an interface reply exports as readable text from the record, with no sweep', async t => {
    for (const mounted of [true, false]) {
        const { dom, requests } = page(t, { mounted });
        const result = await extract(dom);
        assert.equal(result.source, 'payload', 'the record is enough; the page is not read');
        assert.equal(result.complete, true);
        assert.equal(result.messages.length, 2);
        const content = result.messages[1].content;
        assert.match(content, /Choose the next step:/);
        assert.match(content, /- Export Markdown/);
        assert.match(content, /- Export PDF/);
        assert.match(content, /\*\*Continue\*\*/);
        assert.doesNotMatch(content, /DIL|GenUI|onClick|useState|<box|<radio|\{@body|gap=/);
        assert.equal(requests.filter(url => url.startsWith('/backend-api/conversation/')).length, 1);
    }
});

for (const format of ['html', 'pdf']) {
    test(`${format}: the rendered page is still what a page export reads`, async t => {
        const { dom, requests } = page(t);
        const result = await extract(dom, { format });
        assert.equal(result.source, 'dom');
        assert.equal(result.complete, true);
        assert.equal(result.messages.length, 2);
        const content = result.messages[1].content;
        assert.match(content, /Choose the next step:/);
        assert.match(content, /Export Markdown/);
        assert.match(content, /Export PDF/);
        assert.match(content, /https:\/\/example.com\/exporter/);
        assert.match(content, /Rendered card content/);
        assert.match(content, /<table>/);
        assert.match(content, /<h3>Example file<\/h3>/);
        assert.doesNotMatch(content, /DIL|GenUI|onClick|<box|<radio-group/);
        assert.equal(requests.filter(url => url.startsWith('/backend-api/conversation/')).length, 1);
    });
}

test('a component-only reply the record cannot read uses the page it was rendered on', async t => {
    const { dom } = page(t, { text: proseFree });
    const result = await extract(dom);
    assert.equal(result.source, 'dom');
    assert.equal(result.complete, true);
    assert.match(result.messages[1].content, /Rendered card content/);
    assert.doesNotMatch(result.messages[1].content, /AsyncImage|<box|chart=/);
});

for (const format of ['markdown', 'html', 'pdf']) {
    test(`${format}: a component-only reply with no page content is marked incomplete, never recovered as source`, async t => {
        const { dom } = page(t, { text: proseFree, mounted: false });
        const result = await extract(dom, { format });
        assert.equal(result.complete, false);
        assert.equal(result.unreachedMessages, 1);
        assert.equal(result.unresolvedRenderedContent, 1);
        assert.equal(result.recoveredMessages, 0);
        assert.equal(result.messages.length, 2);
        assert.match(result.messages[1].content, /Interactive content could not be captured/);
        assert.doesNotMatch(result.messages[1].content, /AsyncImage|<box|src=\{/);
        const document = format === 'markdown' ? engine.serializers.markdown(result) : engine.serializers.html(result);
        assert.match(document, /1 interactive message\(s\) could not be captured/);
    });
}

for (const text of [
    'Ordinary **Markdown** with `DIL.useState("md")` and `<box gap={3}>` examples.',
    'Example:\n\n```jsx\n' + component + '\n```',
    'Example:\n\n~~~jsx\n' + component + '\n~~~',
    'Indented example:\n\n    <box gap={3}>\n      <row>Example</row>\n    </box>',
    'Example:\n\n````jsx\n```\n' + component + '\n```\n````'
]) {
    test(`code stays verbatim on the fast payload path: ${text.slice(0, 30)}`, async t => {
        const { dom } = page(t, { text });
        const result = await extract(dom);
        assert.equal(result.source, 'payload');
        assert.equal(result.complete, true);
        assert.equal(result.messages[1].content, text);
    });
}

test('a stored Markdown fallback wins over the source, citations included', async t => {
    const { dom, mapping } = page(t, { mounted: false });
    mapping.a.message.metadata = { model_dil_v2: { fallbackMarkdown: 'Pick **one**: [source](https://example.com/x)' } };
    const result = await extract(dom);
    assert.equal(result.source, 'payload');
    assert.equal(result.complete, true);
    assert.match(result.messages[1].content, /Pick \*\*one\*\*: \[source\]\(https:\/\/example\.com\/x\)/);
    assert.doesNotMatch(result.messages[1].content, /<box|DIL/);
});

test('user messages containing component source stay verbatim', async t => {
    const { dom } = page(t, { text: component, role: 'user' });
    const result = await extract(dom);
    assert.equal(result.source, 'payload');
    assert.equal(result.messages[1].content, component);
});

test('ordinary missing Markdown is still recovered from the record', async t => {
    const { dom } = page(t, { text: 'A regular **answer**', mounted: false });
    const result = await extract(dom, { sourceFromPayload: false });
    assert.equal(result.complete, true);
    assert.equal(result.recoveredMessages, 1);
    assert.equal(result.messages[1].content, 'A regular **answer**');
});

test('an earlier version holding a component is readable when the record can be read', async t => {
    const { dom, mapping } = page(t, { text: 'Current answer' });
    mapping.u.children.push('old');
    mapping.old = { parent: 'u', children: [], message: { id: 'old', author: { role: 'assistant' },
        content: { content_type: 'text', parts: [component] }, metadata: {} } };
    const result = await extract(dom, { includeVariants: true });
    assert.equal(result.source, 'payload');
    assert.equal(result.variantMessages, 1);
    assert.equal(result.complete, true);
    assert.equal(result.messages[2].variant, true);
    assert.match(result.messages[2].content, /Earlier version[\s\S]*Continue/);
    assert.doesNotMatch(result.messages[2].content, /DIL|GenUI|<box|onClick/);
});

test('an earlier version the record cannot read stays explicitly incomplete', async t => {
    const { dom, mapping } = page(t, { text: 'Current answer' });
    mapping.u.children.push('old');
    mapping.old = { parent: 'u', children: [], message: { id: 'old', author: { role: 'assistant' },
        content: { content_type: 'text', parts: [proseFree] }, metadata: {} } };
    const result = await extract(dom, { includeVariants: true });
    assert.equal(result.source, 'payload');
    assert.equal(result.complete, false);
    assert.equal(result.unresolvedRenderedContent, 1);
    assert.match(result.messages[2].content, /Earlier version[\s\S]*Interactive content could not be captured/);
    assert.doesNotMatch(result.messages[2].content, /AsyncImage|<box/);
});
