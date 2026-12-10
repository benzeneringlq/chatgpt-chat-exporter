(function initPandocWriter(root, factory) {
    const writer = factory(() => root?.ChatExporterMarkdownIt || (typeof require === 'function' ? require('markdown-it') : null));
    if (root) root.ChatExporterPandoc = writer;
    if (typeof module !== 'undefined' && module.exports) module.exports = writer;
})(typeof globalThis !== 'undefined' ? globalThis : this, function buildPandocWriter(getMarkdownParser) {
    'use strict';

    const attr = (id = '', classes = [], pairs = []) => [id, classes, pairs];
    const node = (t, c) => c === undefined ? { t } : { t, c };
    const text = value => String(value || '').split(/(\s+)/).filter(Boolean)
        .map(part => /^\s+$/.test(part) ? node('Space') : node('Str', part));
    const para = value => node('Para', typeof value === 'string' ? text(value) : value);
    // An answer can draw its figure as a fenced SVG document. Only a whole,
    // closed <svg> element in an `svg` fence is a diagram; code that merely
    // mentions SVG stays code. The data URL is rasterized by the image
    // archive (fetchArchiveImage), so both Typst and LaTeX get real pixels.
    const svgDocument = /^\s*(?:<\?xml[\s\S]*?\?>\s*)?(?:<!--[\s\S]*?-->\s*)*(?:<!DOCTYPE[^>]*>\s*)?<svg[\s>][\s\S]*<\/svg>\s*$/i;
    function svgDiagram(value, language) {
        if (!/^svg$/i.test(language) || !svgDocument.test(value)) return null;
        try {
            const source = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(value)}`;
            // Half the text width keeps a diagram from taking over the page;
            // both writers honour the attribute, so it cannot overflow either.
            return node('Para', [node('Image', [attr('', [], [['width', '50%']]), text('Diagram'), [source, '']])]);
        } catch { return null; }
    }
    const code = (value, language = '') => svgDiagram(value, language) ||
        node('CodeBlock', [attr('', language ? [language] : []), value]);
    const safeLink = value => {
        const normalized = String(value || '').replace(/[\s\u0000-\u001f]/g, '');
        return Boolean(normalized) && (!/^[a-z][a-z0-9+.-]*:/i.test(normalized) || /^(?:https?:|mailto:|sandbox:)/i.test(normalized));
    };
    const link = (label, href, title = '') => safeLink(href) ? node('Link', [attr(), label, [href, title]]) : node('Span', [attr(), label]);
    const image = (label, source, title = '') => source
        ? node('Image', [attr(), text(label || 'Image'), [source, title]]) : node('Str', `[Image: ${label || 'unavailable'}]`);
    const plainText = value => {
        if (Array.isArray(value)) return value.map(plainText).join('');
        if (!value || typeof value !== 'object') return '';
        if (value.t === 'Str') return value.c;
        if (['Space', 'SoftBreak', 'LineBreak'].includes(value.t)) return ' ';
        if (['Code', 'CodeBlock', 'Math'].includes(value.t)) return value.c[1];
        if (['Link', 'Image', 'Span'].includes(value.t)) return plainText(value.c[1]);
        if (value.t === 'Header') return plainText(value.c[2]);
        if (value.t === 'Div') return plainText(value.c[1]);
        if (['Para', 'Plain'].includes(value.t)) return plainText(value.c) + '\n';
        return plainText(value.c);
    };
    const walk = (value, visit) => {
        if (Array.isArray(value)) return value.map(item => walk(item, visit));
        if (!value || typeof value !== 'object') return value;
        const result = { ...value };
        if ('c' in value) result.c = walk(value.c, visit);
        return value.t ? visit(result) : result;
    };

    let parser;
    function markdownParser() {
        if (parser) return parser;
        const MarkdownIt = getMarkdownParser();
        if (!MarkdownIt) throw new Error('The Pandoc exporter requires its bundled Markdown parser. Use exporter-pandoc.js.');
        parser = MarkdownIt({ html: true, breaks: false, linkify: false, typographer: false });
        const validateLink = parser.validateLink;
        parser.validateLink = url => /^data:image\/(?:png|jpe?g|gif|webp|avif|bmp);base64,[a-z0-9+/=\s]+$/i.test(url) ||
            /^data:image\/svg\+xml(?:;[^,]*)?,/i.test(url) || validateLink(url);
        parser.inline.ruler.before('escape', 'math', (state, silent) => {
            const start = state.pos;
            const bracket = state.src.startsWith('\\(', start);
            if (!bracket && (state.src[start] !== '$' || state.src[start + 1] === '$' || /\s/.test(state.src[start + 1] || ' '))) return false;
            const opener = bracket ? 2 : 1;
            const closer = bracket ? '\\)' : '$';
            let end = state.src.indexOf(closer, start + opener);
            while (end >= 0 && state.src[end - 1] === '\\') end = state.src.indexOf(closer, end + closer.length);
            if (end < 0 || (!bracket && (/\s/.test(state.src[end - 1]) || /\d/.test(state.src[end + 1] || '')))) return false;
            if (!silent) {
                const token = state.push('math_inline', 'math', 0);
                token.content = state.src.slice(start + opener, end);
            }
            state.pos = end + closer.length;
            return true;
        });
        parser.block.ruler.before('fence', 'math', (state, startLine, endLine, silent) => {
            const start = state.bMarks[startLine] + state.tShift[startLine];
            const line = state.src.slice(start, state.eMarks[startLine]).trim();
            const delimiter = line.startsWith('$$') ? '$$' : line.startsWith('\\[') ? '\\]' : null;
            if (!delimiter || state.sCount[startLine] - state.blkIndent >= 4) return false;
            let body = line.slice(2);
            let last = startLine;
            if (body.endsWith(delimiter)) body = body.slice(0, -2);
            else {
                const parts = [body];
                let closed = false;
                while (++last < endLine) {
                    const next = state.src.slice(state.bMarks[last] + state.tShift[last], state.eMarks[last]);
                    if (next.trimEnd().endsWith(delimiter)) {
                        parts.push(next.trimEnd().slice(0, -2)); closed = true; break;
                    }
                    parts.push(next);
                }
                if (!closed) return false;
                body = parts.join('\n');
            }
            if (silent) return true;
            const token = state.push('math_block', 'math', 0);
            token.content = body.trim();
            token.map = [startLine, last + 1];
            state.line = last + 1;
            return true;
        }, { alt: ['paragraph', 'reference', 'blockquote', 'list'] });
        return parser;
    }

    function tokenTree(tokens) {
        const root = { children: [] };
        const stack = [root];
        for (const token of tokens || []) {
            if (token.nesting === -1) { stack.pop(); continue; }
            const entry = { token, children: [] };
            stack.at(-1).children.push(entry);
            if (token.nesting === 1) stack.push(entry);
        }
        return root.children;
    }

    function inlineTokens(tokens) { return inlineNodes(tokenTree(tokens)); }
    function inlineNodes(entries) {
        return entries.flatMap(({ token, children }) => {
            const body = () => inlineNodes(children);
            switch (token.type) {
                case 'text': return text(token.content);
                case 'softbreak': return [node('SoftBreak')];
                case 'hardbreak': return [node('LineBreak')];
                case 'code_inline': return [node('Code', [attr(), token.content])];
                case 'math_inline': return [node('Math', [node('InlineMath'), token.content])];
                case 'strong_open': return [node('Strong', body())];
                case 'em_open': return [node('Emph', body())];
                case 's_open': return [node('Strikeout', body())];
                case 'link_open': return [link(body(), token.attrGet('href'), token.attrGet('title') || '')];
                case 'image': return [image(plainText(inlineTokens(token.children)), token.attrGet('src'), token.attrGet('title') || '')];
                case 'html_inline': return /^<br\s*\/?\s*>$/i.test(token.content) ? [node('LineBreak')] : [node('Code', [attr('', ['html']), token.content])];
                default: return token.content ? text(token.content) : body();
            }
        });
    }
    function table(rows, headerCount = 0, caption = [], footer = []) {
        const widths = [];
        let columns = 0;
        rows.forEach((cells, rowIndex) => {
            let column = 0;
            cells.forEach(cell => {
                while ((widths[column] || 0) > rowIndex) column++;
                const span = cell[3];
                for (let i = 0; i < span; i++) widths[column + i] = rowIndex + cell[2];
                column += span;
            });
            columns = Math.max(columns, column, widths.length);
        });
        const row = cells => [attr(), cells];
        return node('Table', [attr(), [null, caption],
            Array.from({ length: columns }, () => [node('AlignDefault'), node('ColWidthDefault')]),
            [attr(), rows.slice(0, headerCount).map(row)],
            [[attr(), 0, [], rows.slice(headerCount).map(row)]], [attr(), footer.map(row)]]);
    }
    const cell = (blocks, rowspan = 1, colspan = 1, alignment = 'AlignDefault') =>
        [attr(), node(alignment), rowspan, colspan, blocks];

    function markdownBlocks(entries) {
        return entries.flatMap(({ token, children }) => {
            const blocks = () => markdownBlocks(children);
            const inlines = () => children.flatMap(entry => entry.token.type === 'inline' ? inlineTokens(entry.token.children) : []);
            switch (token.type) {
                case 'paragraph_open': return [node(token.hidden ? 'Plain' : 'Para', inlines())];
                case 'heading_open': return [node('Header', [Number(token.tag.slice(1)), attr(), inlines()])];
                case 'blockquote_open': return [node('BlockQuote', blocks())];
                case 'bullet_list_open': return [node('BulletList', children.map(entry => markdownBlocks(entry.children)))];
                case 'ordered_list_open': return [node('OrderedList', [[Number(token.attrGet('start') || 1), node('Decimal'), node('Period')], children.map(entry => markdownBlocks(entry.children))])];
                case 'fence': case 'code_block': return [code(token.content.replace(/\n$/, ''), token.info?.trim().split(/\s+/)[0] || '')];
                case 'math_block': return [para([node('Math', [node('DisplayMath'), token.content])])];
                case 'hr': return [node('HorizontalRule')];
                case 'table_open': {
                    const rows = []; let headers = 0;
                    children.forEach(section => section.children.forEach(row => {
                        rows.push(row.children.map(entry => cell(entry.children.flatMap(item => item.token.type === 'inline' ? [para(inlineTokens(item.token.children))] : []), 1, 1,
                            /text-align:center/.test(entry.token.attrGet('style') || '') ? 'AlignCenter'
                                : /text-align:right/.test(entry.token.attrGet('style') || '') ? 'AlignRight' : 'AlignDefault')));
                        if (section.token.type === 'thead_open') headers++;
                    }));
                    return [table(rows, headers)];
                }
                // Unsupported raw HTML remains visible source, never RawBlock
                // that a non-HTML writer could silently discard or execute.
                case 'html_block': return [code(token.content.replace(/\n$/, ''), 'html')];
                default: return token.type === 'inline' ? [para(inlineTokens(token.children))] : blocks();
            }
        });
    }
    function fromMarkdown(value) { return markdownBlocks(tokenTree(markdownParser().parse(String(value || ''), {}))); }

    function fromDom(root, options = {}) {
        const children = element => Array.from(element.childNodes || []);
        const tex = element => options.isMathElement?.(element) ? options.texFromNode?.(element) || '' : '';
        const verbatim = element => para(String(options.preWrapText(element)).split('\n')
            .flatMap((line, i) => [...(i ? [node('LineBreak')] : []), ...text(line)]));
        function inline(current) {
            if (current.nodeType === 3) return text(current.nodeValue);
            if (current.nodeType !== 1) return [];
            const tag = current.tagName.toLowerCase();
            const formula = tex(current);
            if (formula) return [node('Math', [node(options.isDisplayMath?.(current) ? 'DisplayMath' : 'InlineMath'), formula])];
            if (['script', 'style', 'button', 'svg'].includes(tag)) return [];
            if (tag === 'br') return [node('LineBreak')];
            if (tag === 'code') return [node('Code', [attr(), current.textContent || ''])];
            if (['img', 'canvas'].includes(tag)) {
                const source = options.mediaSources?.get(current);
                if (source && typeof source !== 'string') return [];
                return [image(current.getAttribute('alt') || current.getAttribute('aria-label') || (tag === 'canvas' ? 'Canvas or chart' : 'Image'), source)];
            }
            if (['video', 'audio', 'iframe'].includes(tag)) return text(`[${tag}: content requires the original conversation]`);
            const sources = options.sourceReferenceItems?.(current) || [];
            if (sources.length) return sources.map(item => link(text(item.label || item.href), item.href));
            const content = children(current).flatMap(inline);
            if (tag === 'a') return [link(content, current.getAttribute('href'), current.getAttribute('title') || '')];
            const style = { strong: 'Strong', b: 'Strong', em: 'Emph', i: 'Emph', del: 'Strikeout', s: 'Strikeout', sup: 'Superscript', sub: 'Subscript', u: 'Underline' }[tag];
            if (style) return [node(style, content)];
            return content;
        }
        function blocks(parent) {
            const result = []; let pending = [];
            const flush = () => { if (plainText(pending).trim() || pending.some(item => ['Image', 'Math'].includes(item.t))) result.push(para(pending)); pending = []; };
            for (const current of children(parent)) {
                const tag = current.nodeType === 1 ? current.tagName.toLowerCase() : '';
                if (tag === 'pre' || tag === 'code-block') {
                    flush(); const extracted = options.extractCodeBlock(current); result.push(code(extracted.code, extracted.lang));
                } else if (/^h[1-6]$/.test(tag)) {
                    flush(); result.push(node('Header', [Number(tag[1]), attr(current.id || ''), children(current).flatMap(inline)]));
                } else if (tag === 'ul' || tag === 'ol') {
                    flush(); const items = Array.from(current.children).filter(item => item.tagName.toLowerCase() === 'li').map(blocks);
                    result.push(tag === 'ul' ? node('BulletList', items) : node('OrderedList', [[Number(current.getAttribute('start') || 1), node('Decimal'), node('Period')], items]));
                } else if (tag === 'table') {
                    flush(); const all = Array.from(current.rows || []);
                    const heads = all.filter(row => row.parentElement.tagName.toLowerCase() === 'thead');
                    if (!heads.length && all[0] && Array.from(all[0].cells).every(item => item.tagName.toLowerCase() === 'th')) heads.push(all[0]);
                    const feet = all.filter(row => row.parentElement.tagName.toLowerCase() === 'tfoot');
                    const body = all.filter(row => !heads.includes(row) && !feet.includes(row));
                    const rowCells = row => Array.from(row.cells).map(item => cell(blocks(item), Math.max(1, item.rowSpan || 1), Math.max(1, item.colSpan || 1)));
                    result.push(table([...heads, ...body].map(rowCells), heads.length, current.caption ? blocks(current.caption) : [], feet.map(rowCells)));
                } else if (tag === 'blockquote') {
                    flush(); result.push(node('BlockQuote', blocks(current)));
                } else if (tag === 'hr') {
                    flush(); result.push(node('HorizontalRule'));
                } else if (tag === 'p' || (tag && /^(?:div|section|article|main|figure|figcaption|li|td|th|details|summary|message-content|model-response|user-query)$/.test(tag))) {
                    flush(); const formula = tex(current);
                    if (formula) result.push(para([node('Math', [node(options.isDisplayMath?.(current) ? 'DisplayMath' : 'InlineMath'), formula])]));
                    else if (options.isVerbatimTextElement?.(current)) {
                        result.push(verbatim(current));
                    } else result.push(...blocks(current));
                } else pending.push(...inline(current));
            }
            flush(); return result;
        }
        if (tex(root)) return [para([node('Math', [node(options.isDisplayMath?.(root) ? 'DisplayMath' : 'InlineMath'), tex(root)])])];
        if (options.isVerbatimTextElement?.(root)) return [verbatim(root)];
        return blocks(root);
    }

    function references(citations) {
        if (!citations.length) return [];
        return [para([node('Strong', text('References:'))]), node('OrderedList', [[1, node('Decimal'), node('Period')],
            citations.map(item => [para([link(text(item.label), item.href)])])])];
    }

    function document(conversation, options = {}) {
        const blocks = [];
        if (conversation.complete === false) blocks.push(node('BlockQuote', [para(options.incompleteNotice || 'This export may be incomplete.')]));
        const mode = options.sectionMode || 'message';
        if (!['message', 'turn'].includes(mode)) throw new Error('sectionMode must be "message" or "turn".');
        let turn = 0;
        conversation.messages.forEach((message, index) => {
            const id = `message-${index + 1}`;
            const isStart = mode === 'message' || index === 0 || message.senderType === 'user';
            if (isStart) {
                turn++;
                const label = mode === 'turn' ? `Turn ${turn}` : `${index + 1} · ${message.sender}`;
                blocks.push(node('Header', [1, attr(id, ['chat-message'], [['role', message.senderType || 'assistant']]), text(label)]));
            }
            if (mode === 'turn' || message.timestamp) blocks.push(para([node('Strong', text(message.sender)), ...text(message.timestamp ? ` · ${message.timestamp}` : '')]));
            const localIds = new Map(); const used = new Set();
            let body = walk(message.content, current => {
                if (current.t !== 'Header') return current;
                const original = current.c[1][0] || plainText(current.c[2]).toLowerCase().replace(/[^\p{L}\p{N}_-]+/gu, '-').replace(/^-|-$/g, '') || 'section';
                let unique = `${id}-${original}`; let suffix = 1;
                while (used.has(unique)) unique = `${id}-${original}-${++suffix}`;
                used.add(unique); if (!localIds.has(original)) localIds.set(original, unique);
                return node('Header', [current.c[0] + 1, [unique, current.c[1][1], current.c[1][2]], current.c[2]]);
            });
            body = walk(body, current => {
                if (current.t === 'Link' && current.c[2][0].startsWith('#')) {
                    const original = current.c[2][0].slice(1);
                    let decoded = original;
                    try { decoded = decodeURIComponent(original); } catch (error) { /* Preserve malformed literal anchors. */ }
                    const target = localIds.get(decoded) || localIds.get(original);
                    if (target) current.c[2][0] = `#${target}`;
                }
                return current;
            });
            blocks.push(node('Div', [attr(`${id}-body`, ['chat-message-body'], [['role', message.senderType || 'assistant']]), body]));
        });
        const metadata = {
            title: node('MetaInlines', text(conversation.title)),
            date: node('MetaString', conversation.date || ''),
            'export-complete': node('MetaBool', conversation.complete !== false),
            'messages-complete': node('MetaBool', conversation.messagesComplete ?? conversation.complete !== false),
            'images-complete': node('MetaBool', conversation.imagesComplete !== false),
            'source-label': node('MetaString', conversation.sourceLabel || '')
        };
        if (conversation.sourceUrl) metadata['source-url'] = node('MetaString', conversation.sourceUrl);
        return {
            'pandoc-api-version': [1, 23, 1],
            meta: metadata, blocks
        };
    }

    function replaceMedia(blocks, sources) {
        return walk(blocks, current => current.t === 'Image' && sources.has(current.c[2][0])
            ? image(plainText(current.c[1]), sources.get(current.c[2][0])) : current);
    }
    function embeddedImageCount(blocks) {
        let count = 0;
        walk(blocks, current => {
            if (current.t === 'Image') count++;
            return current;
        });
        return count;
    }

    function imageSources(blocks) {
        const sources = [];
        walk(blocks, current => { if (current.t === 'Image') sources.push(current.c[2][0]); return current; });
        return sources;
    }

    return { fromMarkdown, fromDom, references, document, replaceMedia, embeddedImageCount, imageSources, plainText,
        imageBlocks: (label, source) => [para([image(label, source)])] };
});
