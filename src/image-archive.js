(function initImageArchive(root, factory) {
    const api = factory();
    if (root) root.ChatExporterImageArchive = api;
    if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function buildImageArchive() {
    'use strict';

    const REASONS = {
        HTTP_ERROR: 'The image server refused the request.',
        TIMEOUT: 'The image request timed out.',
        NETWORK_ERROR: 'The image could not be read over the network (including CORS restrictions).',
        IMAGE_TOO_LARGE: 'The image exceeds the per-image byte limit.',
        TOTAL_LIMIT: 'The export has reached its total image byte limit.',
        DEADLINE: 'The image download time budget was exhausted.',
        UNSUPPORTED_SOURCE: 'The image source cannot be downloaded.',
        UNSUPPORTED_TYPE: 'The server did not return a supported raster image.',
        INVALID_IMAGE: 'The image data is empty or invalid.',
        CANVAS_UNAVAILABLE: 'A static image could not be read from this canvas.',
        PIXEL_LIMIT: 'The canvas exceeds the allowed pixel count.',
        NOT_DOWNLOADED: 'This synchronous capture did not download the remote image.'
    };
    const limit = (value, fallback) => Number.isFinite(value) ? Math.max(0, value) : fallback;
    const walk = (value, visit) => {
        if (Array.isArray(value)) return value.map(item => walk(item, visit));
        if (!value || typeof value !== 'object') return value;
        const copy = { ...value };
        if ('c' in value) copy.c = walk(value.c, visit);
        return value.t ? visit(copy) : copy;
    };
    const imageName = inlines => (inlines || []).map(item => item.t === 'Str' ? item.c
        : ['Space', 'SoftBreak', 'LineBreak'].includes(item.t) ? ' ' : '').join('') || 'Image';

    function create(options = {}) {
        const perImage = limit(options.perImage, 20 * 1024 * 1024);
        const totalLimit = limit(options.total, 50 * 1024 * 1024);
        const prefix = options.prefix || `__CHAT_IMAGE_${Math.random().toString(36).slice(2)}_`;
        const byKey = new Map();
        const byToken = new Map();
        let records = [];
        let files = [];
        let remaining = totalLimit;
        let prepared = false;

        function register(descriptor) {
            const key = descriptor.fileId ? `file:${descriptor.fileId}` : descriptor.source || descriptor.element;
            let entry = key ? byKey.get(key) : null;
            if (!entry) {
                const token = `${prefix}${byToken.size}__`;
                entry = { token, descriptor: { ...descriptor }, name: descriptor.name || 'Image', messages: new Set(), references: 0 };
                if (key) byKey.set(key, entry);
                byToken.set(token, entry);
            }
            return entry.token;
        }

        function associate(token, descriptor) {
            const entry = byToken.get(token);
            if (!entry || !descriptor.fileId) return;
            const key = `file:${descriptor.fileId}`;
            const existing = byKey.get(key);
            if (existing && existing !== entry) {
                byToken.set(token, existing);
                if (entry.descriptor.source) {
                    byKey.set(entry.descriptor.source, existing);
                    existing.descriptor.source ||= entry.descriptor.source;
                }
                existing.descriptor.element ||= entry.descriptor.element;
            } else {
                Object.assign(entry.descriptor, { fileId: descriptor.fileId, mimeType: descriptor.mimeType });
                byKey.set(key, entry);
            }
        }

        function collect(messages) {
            records = [];
            const seen = new Set();
            messages.forEach((message, index) => {
                walk(message.content, current => {
                    if (current.t !== 'Image') return current;
                    const source = current.c[2][0];
                    const token = byToken.has(source) ? source : register({ source, name: imageName(current.c[1]) });
                    const entry = byToken.get(token);
                    entry.messages.add(index + 1);
                    entry.references++;
                    if (!seen.has(entry)) {
                        entry.order = records.length + 1;
                        records.push(entry); seen.add(entry);
                    }
                    return current;
                });
            });
        }

        function inlineData(descriptor) {
            const source = descriptor.source || '';
            const match = /^data:image\/(png|jpe?g|gif|webp|avif|bmp);base64,([a-z0-9+/=\s]+)$/i.exec(source);
            if (!match) return { error: 'UNSUPPORTED_TYPE' };
            const encoded = match[2].replace(/\s/g, '');
            const size = encoded.length * 3 / 4 - (encoded.endsWith('==') ? 2 : encoded.endsWith('=') ? 1 : 0);
            if (size > perImage) return { error: 'IMAGE_TOO_LARGE' };
            if (!encoded.length || encoded.length % 4 || !/^[a-z0-9+/]+={0,2}$/i.test(encoded)) return { error: 'INVALID_IMAGE' };
            try {
                const binary = options.decode(encoded);
                const data = Uint8Array.from(binary, character => character.charCodeAt(0));
                return { data, size: data.byteLength, mimeType: `image/${match[1].toLowerCase()}` };
            } catch { return { error: 'INVALID_IMAGE' }; }
        }

        function commit(entry, result) {
            const data = result?.data;
            let error = result?.error;
            if (!error && (Object.prototype.toString.call(data) !== '[object Uint8Array]' || data.byteLength <= 0)) error = 'INVALID_IMAGE';
            if (!error && data.byteLength > perImage) error = 'IMAGE_TOO_LARGE';
            if (!error && data.byteLength > remaining) error = 'TOTAL_LIMIT';
            const subtype = /^image\/(png|jpe?g|gif|webp|avif|bmp)$/i.exec(result?.mimeType || '')?.[1]?.toLowerCase();
            if (!error && !subtype) error = 'UNSUPPORTED_TYPE';
            if (error) {
                entry.status = 'failed';
                entry.reason = { code: REASONS[error] ? error : 'NETWORK_ERROR', message: REASONS[error] || REASONS.NETWORK_ERROR };
                if (Number.isInteger(result?.status) && result.status >= 100 && result.status <= 599) entry.reason.status = result.status;
            } else {
                entry.status = 'saved';
                entry.path = `images/image-${String(entry.order).padStart(3, '0')}.${/^jpe?g$/.test(subtype) ? 'jpg' : subtype}`;
                entry.mimeType = result.mimeType;
                entry.size = data.byteLength;
                remaining -= data.byteLength;
                files.push({ path: entry.path, data });
            }
        }

        function finish(messages) {
            messages.forEach(message => {
                message.content = walk(message.content, current => {
                    if (current.t !== 'Image') return current;
                    const source = current.c[2][0];
                    const entry = byToken.get(source) || byKey.get(source);
                    if (!entry) return current;
                    if (entry.status === 'saved') {
                        current.c[2][0] = entry.path;
                        return current;
                    }
                    return { t: 'Span', c: [['', ['missing-image'], []], [{ t: 'Str', c: `[Image unavailable: ${entry.name}. ${entry.reason.message}]` }]] };
                });
            });
            // Signed URLs and DOM elements are no longer needed. Keep neither
            // in the prepared export nor in its public manifest.
            byKey.clear();
            for (const entry of byToken.values()) delete entry.descriptor;
            prepared = true;
        }

        async function prepare(messages, load) {
            if (prepared) return;
            collect(messages);
            let next = 0;
            const pending = [];
            const launch = () => {
                // A two-entry lookahead bounds both requests and downloaded
                // results waiting to be committed in document order.
                while (pending.length < 2 && next < records.length) {
                    const entry = records[next++];
                    const promise = Promise.resolve().then(() => {
                        if (remaining <= 0 || perImage <= 0) return { error: perImage <= 0 ? 'IMAGE_TOO_LARGE' : 'TOTAL_LIMIT' };
                        if (/^data:/i.test(entry.descriptor.source || '') && !/^data:image\/svg\+xml(?:[;,])/i.test(entry.descriptor.source)) return inlineData(entry.descriptor);
                        return load(entry.descriptor, perImage);
                    }).catch(() => ({ error: 'NETWORK_ERROR' }));
                    pending.push({ entry, promise });
                }
            };
            launch();
            let completed = 0;
            while (pending.length) {
                const { entry, promise } = pending.shift();
                const result = await promise;
                commit(entry, result);
                completed++;
                try { options.onProgress?.(completed, records.length, messages.length); } catch { /* Observers cannot fail an export. */ }
                launch();
            }
            finish(messages);
        }

        function prepareInline(messages) {
            if (prepared) return;
            collect(messages);
            for (const entry of records) commit(entry, remaining <= 0 || perImage <= 0
                ? { error: perImage <= 0 ? 'IMAGE_TOO_LARGE' : 'TOTAL_LIMIT' }
                : /^data:/i.test(entry.descriptor.source || '') ? inlineData(entry.descriptor) : { error: 'NOT_DOWNLOADED' });
            finish(messages);
        }

        function manifest(conversation, documentName) {
            const saved = records.filter(entry => entry.status === 'saved').length;
            const references = records.reduce((count, entry) => count + entry.references, 0);
            const imagesComplete = saved === records.length;
            const messagesComplete = conversation.messagesComplete ?? conversation.complete !== false;
            return {
                schemaVersion: 1, format: 'pandoc', document: documentName,
                complete: messagesComplete && imagesComplete,
                messages: {
                    complete: messagesComplete, count: conversation.messages.length,
                    verifiedAgainstRecord: conversation.metadataStatus === 'enriched' && !conversation.invalidPayload,
                    expectedCount: conversation.expectedMessages ?? null,
                    unreachedCount: conversation.unreachedMessages || 0,
                    unreadableCount: conversation.missedMessages || 0,
                    unresolvedInteractiveCount: conversation.unresolvedRenderedContent || 0,
                    unresolvedReportCount: conversation.unresolvedReports || 0,
                    unfinished: Boolean(conversation.unfinishedMessages)
                },
                images: {
                    complete: imagesComplete, referenceCount: references, uniqueCount: records.length,
                    savedCount: saved, failedCount: records.length - saved,
                    items: records.map(entry => ({
                        id: `image-${String(entry.order).padStart(3, '0')}`, name: entry.name,
                        messageIndices: Array.from(entry.messages), status: entry.status,
                        ...(entry.status === 'saved' ? { path: entry.path, mimeType: entry.mimeType, size: entry.size } : { reason: entry.reason })
                    }))
                },
                limits: { perImageBytes: perImage, totalImageBytes: totalLimit, concurrency: 2 }
            };
        }

        return { register, associate, prepare, prepareInline, manifest, get files() { return files; }, get count() { return records.length; },
            get failedCount() { return records.filter(entry => entry.status === 'failed').length; } };
    }
    return { create };
});
