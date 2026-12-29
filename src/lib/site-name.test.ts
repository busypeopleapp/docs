import assert from 'node:assert/strict';
import { test } from 'node:test';

import { siteName } from './site-name.ts';

test('names the site at its root address', () => {
    const name = JSON.parse(
        siteName('BusyPeople Docs', new URL('https://docs.example.com')),
    );
    assert.equal(name['@type'], 'WebSite');
    assert.equal(name.name, 'BusyPeople Docs');
    assert.equal(name.url, 'https://docs.example.com/');
    assert.ok(name.alternateName.includes('docs.example.com'));
});

test('cannot close its script', () => {
    const name = siteName('</script>', new URL('https://docs.example.com'));
    assert.ok(!name.includes('<'));
    assert.equal(JSON.parse(name).name, '</script>');
});
