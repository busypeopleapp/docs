import assert from 'node:assert/strict';
import { test } from 'node:test';

import { searchWords } from './search-words.ts';

test('leaves the small words out', () => {
    assert.equal(searchWords('mot de passe', 'fr'), 'mot passe');
    assert.equal(searchWords('Créer une tâche', 'fr'), 'Créer tâche');
    assert.equal(searchWords('how to share a page', 'en'), 'share page');
});

test('leaves elided words whole, as they are indexed', () => {
    assert.equal(searchWords("vue d'ensemble", 'fr'), "vue d'ensemble");
});

test('keeps the words that change the meaning', () => {
    assert.equal(searchWords('sign in', 'en'), 'sign in');
    assert.equal(searchWords('turn off', 'en'), 'turn off');
});

test('keeps an exact query, and one with small words only', () => {
    assert.equal(searchWords('"mot de passe"', 'fr'), '"mot de passe"');
    assert.equal(searchWords('de la', 'fr'), 'de la');
    assert.equal(searchWords('', 'fr'), '');
});
