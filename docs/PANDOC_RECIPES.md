# Pandoc & Typst recipes

Practical flags for turning this exporter's document into a PDF, verified on
**2026-12-11** with `pandoc 3.10.1`, `typst 0.15.1` and macOS fonts. Every
command below was run against a real export of this project's AST, not a
hand-written Markdown file.

The starting point is always the ZIP the exporter downloads: extract it and run
pandoc from the directory that holds `conversation.json`, `images/` and
`manifest.json`.

## Standard conversion

```sh
pandoc conversation.json --from=json --pdf-engine=typst \
  --resource-path=. --toc --toc-depth=2 \
  -V mainfont="Noto Sans CJK SC" -V lang=zh -V region=CN \
  -o conversation.pdf
```

- `--from=json` is the exporter's format. Markdown extensions
  (`tex_math_single_backslash`, …) belong to a Markdown source file, not here;
  the AST already carries math, code and links as nodes.
- `--resource-path=.` resolves image targets the archive wrote into `images/`.
  Without it those images are dropped and Typst reports missing files.
- `--toc` uses the document title the exporter put in metadata; each message is
  an H1 (`1 · You`, `2 · ChatGPT`), so `--toc-depth=2` gives a compact outline.
- `-V lang=zh -V region=CN` — Typst rejects the combined form. `-V lang=zh-CN`
  fails with *"expected two or three letter language code (ISO 639-1/2/3)"*.

## Fonts

```sh
fc-list :lang=zh family | sort -u     # Linux / MacPorts / Homebrew
```

- Chinese body text: `-V mainfont="Noto Sans CJK SC"`. Fonts that ship with
  macOS and also work: `PingFang SC`, `Hiragino Sans GB`, `Heiti SC`.
- Chinese inside code spans or fences: `-V codefont="Noto Sans CJK SC"`.
- Math font override: `-V mathfont="…"` (a list, e.g. `-V mathfont="STIX Two Math"`).
- `-V fontsize=11pt` — Typst wants a number with a unit, not `11`.
- A single missing font makes Typst fall back silently, so check the PDF, not
  just the exit code.

## Page setup: what works and what does not

These were all tried in the same session; the failures are recorded so they are
not attempted again.

| Attempt | Result |
|---|---|
| `-V margin=1cm` | **Fails.** Pandoc emits `margin: (: ,)` → Typst `error: unexpected comma`. |
| `-V margin:x=1cm -V margin:y=1cm` | **Fails.** Typst `error: unknown variable: x` — the map arrives as a list. |
| `--metadata-file=typst-meta.yaml` with `margin: {x: 1cm, y: 1cm}` | **Works.** Text starts 28.3 pt from the page edge, matching 1 cm. |
| `-V header-includes='#set page(margin: 0cm)'` | **No effect on margins.** Accepted, but the template's `conf` sets the page again; text still starts 90 pt in. |
| `-A zero-margin.typ` containing `#set page(margin: 0cm)` | **No effect.** `-A` appends *after* the body, so page setup there changes nothing. |
| `-V papersize=a4` | Works (`paper: "a4"`). |

So margins live in a metadata file:

```yaml
# typst-meta.yaml
margin: {x: 1cm, y: 1cm}
```

```sh
pandoc conversation.json --from=json --pdf-engine=typst --resource-path=. \
  --metadata-file=typst-meta.yaml -V mainfont="Noto Sans CJK SC" \
  -o conversation.pdf
```

For anything beyond margins — running headers, page numbering style, title-page
layout — pass a Typst template: `-V template=my-template.typ`, where that module
exports `conf` and is applied as `#show: doc => conf(...)`. Read
`pandoc --print-default-template=typst` first; its `conf(` call lists every
variable this writer supports (`margin`, `paper`, `font`, `codefont`,
`mathfont`, `fontsize`, `lang`, `region`, `linestretch`, …).

## User messages and diagrams

A fenced code block whose language is `svg` and whose content is a complete
`<svg>…</svg>` document is a diagram, not source: the exporter rewrites it to an
Image node and the image archive rasterizes it to `images/image-NNN.png`, at up
to 2× its `viewBox` so labels stay readable in print, and places it at half the
text width. Both engines then draw the figure. A fence that only mentions SVG, or an unclosed one, stays a code block.

Every message body is a `Div` with `role="user"` or `role="assistant"` (the H1
above it carries the same role). A Lua filter can style prompts without touching
the AST; this one uses ChatGPT's `#EAF3FD` background and shrinks the images a
user sent to 45%:

```lua
function Div(el)
  if el.attributes.role ~= 'user' then return nil end
  el = el:walk({ Image = function(img) img.attributes.width = '45%'; return img end })
  if FORMAT:match 'typst' then
    local out = pandoc.Blocks({ pandoc.RawBlock('typst',
      '#block(width: 100%, fill: rgb("#EAF3FD"), inset: (x: 10pt, y: 8pt), radius: 6pt, stroke: none)[') })
    out:extend(el.content)
    out:insert(pandoc.RawBlock('typst', ']'))
    return out
  end
  local out = pandoc.Blocks({ pandoc.RawBlock('latex', '\\begin{chatprompt}') })
  out:extend(el.content)
  out:insert(pandoc.RawBlock('latex', '\\end{chatprompt}'))
  return out
end
```

For xelatex, define the `chatprompt` environment in a header file
(`--include-in-header=user-style.tex`):

```tex
\usepackage[most]{tcolorbox}
\definecolor{chatpromptbg}{RGB}{234,243,253}
\newtcolorbox{chatprompt}{enhanced, breakable, colback=chatpromptbg,
  colframe=chatpromptbg, boxrule=0pt, arc=2mm, left=3mm, right=3mm,
  top=2mm, bottom=2mm}
```

## Emitting Typst or LaTeX source

`--pdf-engine` compiles in one step. To keep editable source instead, ask for the
writer and a standalone document. Image targets in the AST are already relative
(`images/image-NNN.png`), so copy `images/` beside the source and compile from
that directory:

```sh
mkdir -p out/images
cp -R images/. out/images/
pandoc conversation.json --from=json --resource-path=. -t typst -s \
  --lua-filter=style-user.lua -o out/conversation.typ
```

For LaTeX, use `-t latex -s` together with the `chatprompt` header file above:

```sh
pandoc conversation.json --from=json --resource-path=. -t latex -s \
  --lua-filter=style-user.lua --include-in-header=user-style.tex \
  -V CJKmainfont="PingFang SC" -V monofont="PingFang SC" \
  -V geometry:margin=0.5cm -o out/conversation.tex
```

The result is a directory, not a file: `conversation.typ` (or `.tex`) plus
`images/`. Typst compiles it with `typst compile conversation.typ`; LaTeX needs
`xelatex conversation.tex` twice, and its `.aux`/`.log` stay in that directory.

## Math

Typst knows `\not` but not LaTeX's `\centernot`. Pandoc does not stop: it warns
`Could not convert TeX math … rendering as TeX` and the formula reaches the PDF
as literal TeX text. **Check pandoc's stderr for that warning**, not the exit
code.

```lua
-- fix-math.lua — map the LaTeX command to the Typst one
function Math(el)
  el.text = el.text:gsub('\\centernot', '\\not')
  return el
end
```

```sh
pandoc conversation.json --from=json --pdf-engine=typst --resource-path=. \
  --lua-filter=fix-math.lua -V mainfont="Noto Sans CJK SC" -o conversation.pdf
```

Add further rewrites to the same filter as new warnings appear; keep the filter
beside the ZIP or pass an absolute path.

## xelatex instead of Typst

Still supported, with different variables:

```sh
pandoc conversation.json --from=json --pdf-engine=xelatex \
  -V CJKmainfont="Noto Sans CJK SC" \
  -V header-includes="\usepackage{amsmath,centernot}" \
  -V geometry:margin=1cm -V papersize=a4 \
  -o conversation.pdf
```

- `CJKmainfont`, not `mainfont`; `-V mainfont` does nothing on this route.
- `\centernot` needs the `centernot` package — `amsmath` alone leaves
  `\centernot` undefined and TeX stops with an error.
- `geometry:margin` is the margin variable here; `-V margin:` means nothing to
  this engine.
- Typst's `region`, `codefont`, `mathfont` have no xelatex equivalents.

## Diagnosing a failed run

- Exit code **43** is a Typst compile error; the message names the temporary
  `.typ` file and the line, which is usually a flag from the tables above.
- `pandoc … -t typst -o -` prints the document handed to Typst, so a bad
  variable shows up as a literal `margin:`/`paper:` line.
- `pdftotext -bbox out.pdf -` prints the first text block's coordinates: a
  margin change that had no effect is visible as an unchanged `xMin`. This is
  how the "no effect" rows above were established.
- An export is a document, not a chat log: if a message is missing from the PDF,
  read `manifest.json` (`messages.complete`, `images.complete`, `failed[]`)
  before blaming pandoc.

These recipes come from a real session converting Chinese math notes; if a new
pandoc release fixes `-V margin`, re-verify instead of trusting this table.
