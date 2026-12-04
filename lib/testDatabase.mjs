export function validateTestDatabase(value) {
  if (!value) throw new Error('Set E2E_DATABASE_URL to a dedicated local PostgreSQL database.');
  const url = new URL(value);
  if (!['postgres:', 'postgresql:'].includes(url.protocol) || !['localhost', '127.0.0.1'].includes(url.hostname) || url.pathname !== '/horror_map_test' || url.search || url.hash) {
    throw new Error('Integration tests require a local PostgreSQL database named horror_map_test, without URL query parameters.');
  }
  return value;
}
