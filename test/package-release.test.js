const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const { execFileSync } = require('node:child_process');
const { version } = require('../package.json');

test('release packaging removes stale files and checksums every distributed file', () => {
    const root = path.resolve(__dirname, '..');
    const destination = path.join(root, 'dist', `chatgpt-chat-exporter-v${version}`);
    fs.mkdirSync(destination, { recursive: true });
    fs.writeFileSync(path.join(destination, 'stale-fixture.txt'), 'must not ship');
    execFileSync(process.execPath, ['scripts/package-release.js'], { cwd: root });
    assert.equal(fs.existsSync(path.join(destination, 'stale-fixture.txt')), false);
    const sums = fs.readFileSync(path.join(destination, 'SHA256SUMS'), 'utf8');
    const manifest = sums.trim().split('\n').map(line => {
        const [expected, file] = line.split('  ');
        const bytes = fs.readFileSync(path.join(destination, file));
        assert.equal(crypto.createHash('sha256').update(bytes).digest('hex'), expected, file);
        return file;
    });
    const actual = fs.readdirSync(destination, { recursive: true, withFileTypes: true })
        .filter(entry => entry.isFile())
        .map(entry => path.relative(destination, path.join(entry.parentPath, entry.name)).split(path.sep).join('/'))
        .filter(file => file !== 'SHA256SUMS');
    assert.deepEqual(actual.sort(), manifest.sort());
    execFileSync(process.execPath, ['scripts/package-release.js'], { cwd: root });
    assert.equal(fs.readFileSync(path.join(destination, 'SHA256SUMS'), 'utf8'), sums);
});

function relativeLinks(markdown) {
    const withoutCode = markdown
        .replace(/^```[^\n]*\n[\s\S]*?^```\s*$/gm, '')
        .replace(/^~~~[^\n]*\n[\s\S]*?^~~~\s*$/gm, '')
        .replace(/`+[^`]*`+/g, '');
    const targets = [];
    for (const match of withoutCode.matchAll(/!?\[[^\]]*\]\(\s*(<[^>]*>|[^)\s]+)(?:\s+["'][^"']*["'])?\s*\)/g)) {
        targets.push(match[1].replace(/^<|>$/g, ''));
    }
    for (const match of withoutCode.matchAll(/^\[[^\]]+\]:\s*(\S+)/gm)) targets.push(match[1]);
    return targets.filter(target => target && !target.startsWith('#') && !target.startsWith('//')
        && !/^[a-z][a-z0-9+.-]*:/i.test(target));
}

test('packaged Markdown keeps every relative link inside the package', () => {
    const root = path.resolve(__dirname, '..');
    const destination = path.join(root, 'dist', `chatgpt-chat-exporter-v${version}`);
    execFileSync(process.execPath, ['scripts/package-release.js'], { cwd: root });
    const markdownFiles = fs.readdirSync(destination, { recursive: true, withFileTypes: true })
        .filter(entry => entry.isFile() && entry.name.endsWith('.md'))
        .map(entry => path.relative(destination, path.join(entry.parentPath, entry.name)).split(path.sep).join('/'));
    assert.ok(markdownFiles.includes('README.md'), 'README.md is packaged');
    for (const file of markdownFiles) {
        for (const link of relativeLinks(fs.readFileSync(path.join(destination, file), 'utf8'))) {
            let target = link.split('#')[0];
            try { target = decodeURIComponent(target); } catch { /* keep the raw target */ }
            target = path.posix.normalize(path.posix.join(path.posix.dirname(file), target));
            assert.ok(fs.existsSync(path.join(destination, target)), `${file} links to missing ${link}`);
        }
    }
});
