import * as assert from 'node:assert';
import { spawnSync } from 'node:child_process';
import { patternArgs } from '../searchQuery';
import { highlightMatch } from '../highlightMatch';

suite('Search syntax', () => {
  function matches(query: string) {
    const result = spawnSync('rg', ['-S', ...patternArgs(query), '-'], {
      input: 'foo bar\nbar foo\nfoo\nbar\nbaz BAR\n', encoding: 'utf8'
    });
    assert.strictEqual(result.status, 0, result.stderr);
    return result.stdout.trimEnd().split('\n');
  }
  test('AND in either order, on one line only', () => {
    assert.deepStrictEqual(matches(' foo  bar '), ['foo bar', 'bar foo']);
    assert.deepStrictEqual(matches('foo|baz bar'), ['foo bar', 'bar foo', 'baz BAR']);
  });
  test('literal spaces', () => {
    assert.deepStrictEqual(matches('foo[ ]bar'), ['foo bar']);
    assert.deepStrictEqual(matches('(foo bar)'), ['foo bar']);
  });
  test('highlight both terms', () => {
    assert.strictEqual(highlightMatch('bar foo', 'foo bar'),
      '<span class="highlight-match">bar</span> <span class="highlight-match">foo</span>');
  });
});
