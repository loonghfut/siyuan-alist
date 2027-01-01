import assert from 'node:assert/strict';
import test from 'node:test';
import {
    buildAlistUrl,
    encodePathSegments,
    getFileNameFromUrl,
    getPathFromUrl,
} from '../src/utils/url.ts';

test('encodePathSegments encodes #, ?, %, spaces, and parentheses while preserving slashes', () => {
    const encoded = encodePathSegments('/upload/2026-01-01/v1.0 #clip (final)?100%.mp4');
    assert.equal(
        encoded,
        '/upload/2026-01-01/v1.0%20%23clip%20%28final%29%3F100%25.mp4',
    );
});

test('buildAlistUrl preserves sign query param and filename when filename contains . and #', () => {
    const filePath = '/video/2026-01-01/demo.v1#part2 (test).mp4';
    const url = buildAlistUrl('https://alist.example.com/', filePath, {
        direct: true,
        sign: 'abc123:0',
    });

    assert.equal(
        url,
        'https://alist.example.com/d/video/2026-01-01/demo.v1%23part2%20%28test%29.mp4?sign=abc123:0',
    );

    const parsed = new URL(url);
    assert.equal(parsed.hash, '');
    assert.equal(parsed.searchParams.get('sign'), 'abc123:0');
    assert.equal(getFileNameFromUrl(url, true), 'demo.v1#part2 (test).mp4');
    assert.equal(getPathFromUrl(url), '/video/2026-01-01');
});

test('buildAlistUrl works without direct prefix or sign', () => {
    const url = buildAlistUrl('https://alist.example.com', '/files/测试#1.pdf');
    assert.equal(url, 'https://alist.example.com/files/%E6%B5%8B%E8%AF%95%231.pdf');
});
