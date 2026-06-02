const cache = require('../cache');

beforeEach(() => cache.clear());

test('returns null for a key that has not been set', () => {
  expect(cache.get('missing')).toBeNull();
});

test('stores a value and retrieves it', () => {
  cache.set('user:octocat', { login: 'octocat' });
  expect(cache.get('user:octocat')).toEqual({ login: 'octocat' });
});

test('returns null after TTL has expired', () => {
  const realNow = Date.now;
  cache.set('user:expired', { login: 'expired' });

  // jump time forward past the 60s TTL
  Date.now = () => realNow() + cache.TTL_MS + 1000;

  expect(cache.get('user:expired')).toBeNull();

  Date.now = realNow;
});

test('overwrites an existing entry', () => {
  cache.set('key', { v: 1 });
  cache.set('key', { v: 2 });
  expect(cache.get('key')).toEqual({ v: 2 });
});
