import assert from 'node:assert/strict';
import { test } from 'node:test';

import { find, letterOf, plain, slug } from './glossary.ts';

const entries = [
    { name: 'Étiquette', text: 'Une marque sur une tâche.' },
    { name: 'Tâche', text: 'Une chose à faire.' },
    { name: 'Sous-tâche', text: 'Une étape.' },
];
const names = (query: string) =>
    find(entries, query).found.map((entry) => entry.name);

test('ignores the accents and the case', () => {
    assert.equal(plain(' L’Événement '), "l'evenement");
    assert.equal(letterOf('Étiquette'), 'E');
    assert.equal(
        slug('Vérifier l’identité de quelqu’un'),
        'verifier-l-identite-de-quelqu-un',
    );
});

test('finds the words that contain the query', () => {
    assert.deepEqual(names('TACHE'), ['Tâche', 'Sous-tâche']);
    assert.equal(find(entries, 'tache').mentioned, false);
});

test('finds the descriptions when no word matches', () => {
    assert.deepEqual(names('marque'), ['Étiquette']);
    assert.equal(find(entries, 'marque').mentioned, true);
    assert.deepEqual(find(entries, 'zzz'), { found: [], mentioned: false });
});
