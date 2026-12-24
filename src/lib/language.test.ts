import assert from 'node:assert/strict';
import { test } from 'node:test';

import { pickLanguage } from './language.ts';

const site = ['en', 'fr'];

test('takes the language chosen before', () => {
    assert.equal(pickLanguage(site, 'en', ['fr-FR']), 'en');
});

test('takes the first language of the browser that the site has', () => {
    assert.equal(pickLanguage(site, null, ['de-DE', 'fr-CA', 'en']), 'fr');
});

test('ignores a language that the site no longer has', () => {
    assert.equal(pickLanguage(site, 'de', ['fr']), 'fr');
});

test('takes the first of the site otherwise', () => {
    assert.equal(pickLanguage(site, null, ['de']), 'en');
});
