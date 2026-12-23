import assert from 'node:assert/strict';
import { test } from 'node:test';

import { fingerprint, translationOf, withFingerprint } from './pages.ts';

test('the fingerprint ignores the frontmatter', () => {
    const page = '---\ntitle: A\n---\n\nText\n';
    assert.equal(fingerprint(page), fingerprint('Text'));
    assert.notEqual(fingerprint(page), fingerprint('Other'));
});

test('writes then replaces the fingerprint', () => {
    const page = '---\ntitle: A\n---\n\nTexte\n';
    const once = withFingerprint(page, '123456789012');
    assert.equal(translationOf(page), undefined);
    assert.equal(translationOf(once), '123456789012');
    assert.equal(
        translationOf(withFingerprint(once, 'abcdef123456')),
        'abcdef123456',
    );
});
