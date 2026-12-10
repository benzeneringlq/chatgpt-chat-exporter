const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const { version } = require('../package.json');
const root = path.resolve(__dirname, '..');
const destination = path.join(root, 'dist', `chatgpt-chat-exporter-v${version}`);
// Package every doc and release note, plus the images the README shows: the
// packaged Markdown links to them, so leaving one out leaves a broken link.
const markdown = directory => fs.readdirSync(path.join(root, directory))
    .filter(name => name.endsWith('.md')).sort().map(name => `${directory}/${name}`);
const images = directory => fs.readdirSync(path.join(root, directory))
    .filter(name => /\.(gif|png|jpe?g|svg|webp)$/i.test(name)).sort().map(name => `${directory}/${name}`);
const files = [
    'exporter-markdown.js', 'exporter-html.js', 'exporter-pdf.js', 'exporter-pandoc.js',
    'gemini-exporter-markdown.js', 'selector-doctor.js',
    'chatgpt-markdown-exporter.user.js', 'chatgpt-pdf-exporter.user.js', 'chatgpt-pandoc-exporter.user.js',
    'README.md', 'LICENSE', 'THIRD_PARTY_NOTICES.md', 'SECURITY.md', 'CONTRIBUTING.md', 'CLAUDE.md',
    ...markdown('docs'), ...images('demo'), ...markdown('temporal'),
    'public/bookmarklets/index.html',
    ...fs.readdirSync(path.join(root, 'public/bookmarklets')).filter(name => name.endsWith('.txt')).sort().map(name => `public/bookmarklets/${name}`)
];
// Read the entire manifest before replacing the previous staging directory.
// A failed/missing source must not erase the last usable package.
const sources = files.map(file => ({ file, bytes: fs.readFileSync(path.join(root, file)) }));
fs.rmSync(destination, { recursive: true, force: true });
fs.mkdirSync(destination, { recursive: true });
const sums = [];
for (const { file, bytes } of sources) {
    const target = path.join(destination, file);
    fs.mkdirSync(path.dirname(target), { recursive: true });
    fs.writeFileSync(target, bytes);
    sums.push(`${crypto.createHash('sha256').update(bytes).digest('hex')}  ${file}`);
}
fs.writeFileSync(path.join(destination, 'SHA256SUMS'), `${sums.join('\n')}\n`);
console.log(`Prepared ${files.length} files and SHA256SUMS in ${destination}`);
