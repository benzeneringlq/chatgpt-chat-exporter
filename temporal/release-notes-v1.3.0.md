# v1.3.0 — Pandoc JSON export, one ZIP with document, images and manifest

Markdown, HTML and print-ready HTML each answer one question. A reader who
wants a book, a paper or a PDF of a long conversation wants the document
structure, not a flattened page — and every tool that produces PDF from
Markdown has its own idea of what a heading, a table or a formula is. Pandoc's
JSON AST sidesteps that: the exporter writes the document model, and the
reader's own Pandoc and Typst do the typography.

This release adds that export, on top of v1.2.5's interface-reply fix. It was
developed beside v1.2.4 and rebased onto v1.2.5, so both fixes are present:
interface replies are read from the record, and that same text is what lands in
the AST.

## Export to Pandoc JSON

- Available in both userscripts (menu, Share menu, floating launcher),
  `exporter-pandoc.js` in the console, `ChatExporter.pandoc()`, and
  `exportConversationFull({ format: 'pandoc' })`.
- The output is always a ZIP: the Pandoc JSON document, `manifest.json`, and
  every saved image in `images/` with its original bytes. Text-only
  conversations still produce the ZIP, so the reader never has to guess whether
  a manifest exists.
- The conversation title is document metadata; each message is an H1
  (`1 · You`, `2 · ChatGPT`, …); body headings shift down exactly one level, so a
  message's `# ` heading never collides with its own section. Anchors are unique
  per section and in-message links follow their renamed anchor.
- Code is a separate AST node, so `#` inside a fence never becomes a heading.
  Math, tables (including DOM row/column spans), lists, quotes, links and images
  stay semantic; unsupported raw HTML stays visible text instead of vanishing.
- `sectionMode: 'turn'` groups one prompt and its replies per section for
  readers who want the conversation's shape rather than one section per message.

## Images and completeness

- Images are collected as resources, deduplicated by source/file ID, and
  committed in document order regardless of response timing, with a two-entry
  download lookahead.
- No fetched image passes through Base64: original byte arrays go straight into
  the ZIP. Only data URLs already in the source need a single decode.
- `manifest.json` reports messages and images separately, each with counts and a
  `complete` flag, plus one entry per failed image with a stable reason code.
  The overall `complete` flag is true only when both are complete. Failed images
  become readable placeholders and never stop the rest of the conversation from
  being archived.
- SVG is rasterized to static PNG in an isolated context; scripts are never run.
  No signed URLs, tokens or request headers are written to the manifest.

## Interface replies in the AST

- The record's own Markdown fallback is used when present; otherwise the stored
  source is converted: options become a list in the order offered, a button keeps
  its label, links and citations become links, and state, handlers and layout
  attributes are dropped. Nothing is evaluated.
- **Indented code is code.** CommonMark starts an indented block after a blank
  line, and the converter read it as interface source: a `<box>` example in a
  four-space block was rewritten and its indentation flattened. Indentation
  *inside* an element is layout and stays convertible.
- **A program with no prose is not a reply the record can read.** For a part that
  holds only components (`<box gap={3}><AsyncImage src={chart}/></box>`) the
  export reads the rendered page; without a page the turn keeps its position with
  an explicit "could not be captured" note, and never exports the program or an
  empty section. That note counts as incomplete, not recovered.

## Documentation

- `docs/PANDOC_RECIPES.md` records the flags that work and those that fail on
  pandoc 3.10.1 / typst 0.15.1, verified against a real export: Chinese fonts,
  `-V lang=zh -V region=CN` (the combined form is rejected), margins that must go
  through `--metadata-file` (`-V margin`, `header-includes` and `-A` do not set
  them), a `\centernot` → `\not` math filter, and the xelatex alternative.

## Validation

- The full suite passes: 270 tests, including the AST emitted for a real
  conversation being accepted by the installed Pandoc and its Typst writer.
- Exports were converted end to end with `pandoc --from=json --pdf-engine=typst`
  on pandoc 3.10.1 / typst 0.15.1: document title, table of contents, Chinese
  text, code, tables and formulas.
- Not done: a live check against a signed-in conversation with generated and
  uploaded images in this format, and the browser matrix for the new menu item.
