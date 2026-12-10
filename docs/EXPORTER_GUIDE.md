# ChatGPT Chat Exporter - Format Guide

## Available Exporters

All shipped exporters are generated from the shared engine in `src/extraction-engine.js`. The console scripts remain self-contained and pasteable; the userscripts embed the same engine plus the native ChatGPT menu integration from `src/userscript-ui.js` at build time.

### 1. **exporter-markdown.js** - Markdown Export
- **Output:** `.md` for text-only conversations; `.zip` when image bytes are available
- **Best for:** Text editors, GitHub, documentation
- **File naming:** `{ConversationTitle} (YYYY-MM-DD).md` or `.zip`
- **Features:**
  - Clean markdown formatting
  - Preserves code blocks with syntax highlighting
  - Converts rendered tables to Markdown tables
  - Exports MathJax/KaTeX equations as `$...$` and `$$...$$`
  - Saves available raster images as files in an `images/` folder, referenced by relative Markdown links
  - Downloads the document and images together as a ZIP; repeated images share one file
  - Keeps remote links or readable placeholders when image bytes are unavailable
  - Lightweight text format
  - Easy to edit and share

### 2. **exporter-pdf.js** - PDF Export
- **Output:** HTML file optimized for PDF conversion
- **Best for:** Archiving, printing, sharing as professional documents
- **File naming:** `{ConversationTitle} (YYYY-MM-DD) - PrintToPDF.html`
- **Features:**
  - Works without external runtime libraries; site CSP still applies
  - Professional formatting with blue/gray message boxes
  - Preserves printable code blocks, tables, and equations
  - Keeps available raster images and readable file/artifact references
  - Automatic page break handling
  - Clear on-screen instructions (hidden in PDF)
  - One-click conversion to PDF via browser print

### 3. **exporter-html.js** - HTML Export
- **Output:** `.html` files
- **Best for:** Web viewing, custom styling, print-to-PDF
- **File naming:** `{ConversationTitle} (YYYY-MM-DD).html`
- **Features:**
  - Styled HTML with CSS
  - Keeps code blocks and tables as structured HTML
  - Keeps links, media placeholders, and file/artifact placeholders
  - Can be opened in any browser
  - Print to PDF using browser (Ctrl+P / Cmd+P)
  - Includes formatting and structure

## How to Use

### Pandoc JSON AST → Typst → PDF

Use **Export to Pandoc JSON** in either userscript, or paste `exporter-pandoc.js`
into the ChatGPT console. For a separate local userscript, use
`chatgpt-pandoc-exporter.user.js`; it has its own name/namespace and no upstream
auto-update URLs. Replace the contents of an existing local install to update it.
The output is a Pandoc document, not ChatGPT's raw
conversation JSON. One export always downloads a ZIP containing the Pandoc
JSON, `manifest.json`, and any saved images in `images/`. This also applies to
text-only conversations and exports where every image failed. Extract the ZIP
and run from its directory:

```sh
pandoc "conversation.json" --from=json --pdf-engine=typst \
  --resource-path=. --toc --toc-depth=2 -o "conversation.pdf"
```

Use the actual downloaded JSON filename. Install Pandoc and Typst locally.
For Chinese text, set `-V mainfont="Noto Sans CJK SC"` (or another installed
Chinese font); `-V codefont="Noto Sans CJK SC"` also covers Chinese in code.
Typography, page breaks, and long-line wrapping belong in the Typst template.
[Pandoc & Typst recipes](PANDOC_RECIPES.md) lists the fonts, the page-setup
flags that work and those that fail on pandoc 3.x, the math rewrites a Typst
conversion needs, and the xelatex alternative.

The manifest reports message completeness separately from image completeness.
`messages` records message counts, unresolved content, and whether the capture
was verified against the stored record. `images` records reference/unique/saved/
failed counts and each image's message indices. Saved entries include path,
MIME type, and byte size; failed entries include a stable reason code and plain
description (and HTTP status where available). The overall `complete` flag is
true only when both parts are complete. The AST carries matching
`messages-complete`, `images-complete`, and `export-complete` metadata. Failed
images become readable placeholders, with an incomplete notice in the document;
they never prevent the remaining conversation from being archived.

Pandoc images use original byte arrays directly in the ZIP, without encoding
downloads as Base64 and decoding them again. Only data URLs already present in
the source need a single decode. Canvas snapshots use `toBlob`. Downloads have
a two-entry lookahead, are deduplicated by source/file ID, and are committed in
document order regardless of response timing. The existing 20 MiB per-image,
50 MiB total image, pixel, request-timeout and overall image-time budgets still
apply. These are data budgets, not a measurement of total JavaScript heap.
No signed image source URLs, request headers, or session tokens are added to
the manifest. The original user-authored text and code remain unchanged.

The conversation title is document metadata. Each message is a level-1 heading
(`1 · You`, `2 · ChatGPT`, …); body headings shift down exactly one level.
Code blocks are separate AST nodes, so `#` inside code never becomes a heading.
Each message and body heading has a unique anchor. In-message links are updated
to the renamed heading anchors. Message bodies retain semantic code, math,
lists, quotes, links, tables, and images. DOM tables retain row/column spans.

For one question and its following replies per section, use the engine API:

```js
ChatExporterEngine.exportConversationFull({
    format: 'pandoc',
    sectionMode: 'turn' // default: 'message'
});
```

The userscript also exposes `ChatExporter.pandoc()` for the default export.
`engine.serializers.pandoc(conversation, options)` returns the AST object when
the conversation was extracted with `format: 'pandoc'`. The extracted messages
carry block arrays; no intermediate Markdown or HTML document is generated.
`exportConversationFull` returns the prepared `manifest` and archive entries in
`files`; `download: false` prepares the same export without saving it.
Native Markdown is parsed into nodes with bundled markdown-it; rendered page
content is read directly from the DOM. The JSON schema targets pandoc-types
1.23.1, supported by modern Pandoc 3.x. Tests optionally verify the actual
Pandoc JSON reader and Typst writer when Pandoc is installed.

SVG image resources are rasterized to static PNG in an isolated image context;
SVG scripts are not executed. Explicit citation favicons and presentation images
are excluded from the image manifest. Ordinary linked figures remain images.
Network/CORS failures still appear in the manifest; browser export cannot always
read external images even when the page can display them.

This does not add a universal renderer for animation, inline SVG, or iframe apps.
Existing media limits and incomplete-content notices still apply. Unsupported
raw HTML in native Markdown remains visible code rather than disappearing as
raw HTML during PDF conversion. Third-party licenses are in
`THIRD_PARTY_NOTICES.md`.

1. **Open ChatGPT conversation** in your browser
2. **Open Developer Console** (F12 or right-click → Inspect → Console)
3. **Copy the entire contents** of your chosen exporter file
4. **Paste in console** and press Enter
5. **File will download automatically**

## Google Gemini

Use `gemini-exporter-markdown.js` from a conversation at `gemini.google.com/app`. The Gemini adapter looks for current `user-query`, `model-response`, `message-content`, and `code-block` structures before falling back to broader selectors.

## Quick Comparison

| Format | File Size | Editability | Formatting | Best Use Case |
|--------|-----------|-------------|------------|---------------|
| Markdown (.md / .zip) | Small text; separate image bytes | Easy | Basic | Documentation, GitHub |
| PDF (.pdf) | Medium | No | Professional | Archiving, Sharing |
| HTML (.html) | Small | Yes (with editor) | Rich | Web viewing, Custom styling |

## Notes

- **PDF Exporter:** Downloads an HTML file with clear instructions. Open it and press Ctrl+P to save as PDF
- **Userscripts:** Add Markdown and PDF actions beneath Share in conversation menus and replace the header Share dialog with Copy link, Markdown, and PDF actions
- **HTML Exporter:** Basic HTML for web viewing. Can also be printed to PDF but without special formatting
- **File Names:** All exporters now use the conversation title for better organization
- **Math:** Markdown exports use common MathJax delimiters so compatible viewers can render equations
- **Markdown images:** Extract the ZIP before opening the `.md` file. Keep its `images/` folder beside it so local image links work. Image files can be opened and copied independently. HTML/PDF-ready output continues to embed images.
- **Compatibility:** synthetic regression tests cover ChatGPT and Gemini shapes. Current live browser validation is tracked in [RELEASE_AUDIT.md](RELEASE_AUDIT.md); historical live observations are not a current compatibility guarantee.
- **Development:** Run `npm run build` after editing `src/extraction-engine.js`; `npm test` verifies generated scripts are up to date and runs jsdom fixture coverage.

## Troubleshooting

### PDF not working?
- The PDF exporter creates an HTML file optimized for printing
- Open the downloaded HTML file in your browser
- Press Ctrl+P (Cmd+P on Mac) and choose "Save as PDF"

### No messages found?
- Make sure you're on a ChatGPT conversation page
- Try refreshing the page and running the script again
- Check console for error messages

### Duplicate messages?
- Duplicate copies of one message on the page collapse by identity: ChatGPT's message id, its numbered turn, or its position in the conversation
- Repeated identical turns — two "OK" replies, say — are separate messages and are kept

## Bookmarklets and large conversations

Copy the text of a [bookmarklet file](https://github.com/rashidazarang/chatgpt-chat-exporter/tree/master/public/bookmarklets) into a new bookmark's URL, or open `public/bookmarklets/index.html` from a downloaded repository and drag a format link to the bookmarks bar. The entire program is embedded, with no remote code loader; replace the bookmark to upgrade. Each one is over 100,000 characters: Chromium-based browsers store that, while Firefox rejects bookmark URLs longer than 65,536 characters — use the userscript or console there.

For ChatGPT Markdown, `conversationFetchTimeout` defaults to 60000 ms and `conversationMaxDuration` to 120000 ms. Optional enrichment uses a separate 5000 ms request timeout and 15000 ms budget. Existing explicit `metadataFetchTimeout` / `metadataMaxDuration` overrides still apply to the primary read unless the new conversation options are set. A supplied `metadataDeadline` remains an outer bound. HTML/PDF remain DOM-first: after scrolling, they read the stored conversation with the same primary budget, check the capture against it, and render any turn the sweep missed from it — including after the sweep ran out of `maxDuration`. Temporary chats have no stored copy, so there the page is the only source.

Completed Deep Research reports can be recovered from app metadata and task streams. An unavailable report makes the export incomplete and leaves a visible warning in the saved file. Recovered HTML/PDF text is escaped; it preserves content and sources, not the original iframe’s rendered layout.

Downloaded images get time in proportion to their number: 15 seconds plus 3 per image, up to 3 minutes, with 15 seconds per download. Set `attachmentMaxDuration` / `attachmentFetchTimeout` to change that; an explicit `metadataMaxDuration` / `metadataFetchTimeout` also bounds it. Generated images and code-execution charts are read from the stored conversation in Markdown exports, and from the page in HTML/PDF — as the page's own copy of the file where it has one (a `blob:` URL), otherwise drawn through a canvas. A turn the scroll missed, and an upload the page had not loaded, are filled from the stored conversation.

Signed-in ChatGPT scrolls its transcript in reverse and loads older history only while it is held at the top, in batches seconds apart. The export climbs from the newest message and holds the top for `historyWait` (default 8000 ms) before taking it for the start of the conversation. `maxScrollSteps` (default 2000) only stops a scroll that costs no time; `maxDuration` bounds it.

Embedded DOM images and downloaded attachments share `maxTotalEmbeddedImageBytes` (default 50 MiB) and `maxEmbeddedImageBytes` (default 20 MiB). `maxCanvasPixels` defaults to 16,777,216 and is checked before canvas allocation or serialization. Set a byte budget to zero to disable embedding; remote URLs or readable placeholders remain. These limits do not rewrite data URLs already contained in the provider’s native Markdown text.

At download time, Markdown image data URLs are moved into the ZIP as raster files; code examples remain verbatim. The engine's `exportConversation` and `exportConversationFull` return the rewritten Markdown as `content`, the download name as `filename`, and the archive entries as `files` (each has `path` and `data`). Passing `download: false` prepares the same entries without saving them. Set `bundleImages: false` to retain the previous inline-data-URL Markdown behavior. The low-level Markdown serializer remains a text serializer.
