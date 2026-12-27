import { test } from 'node:test';
import assert from 'node:assert/strict';
import { getSiteUrl, whatsappLink } from '../lib/site.ts';
import { serializeJsonLd } from '../lib/json-ld.ts';
import { stores } from '../lib/stores.ts';
import { products } from '../lib/products.ts';
import { sizes } from '../lib/sizes.ts';
test('WhatsApp uses each confirmed store contact and encodes messages', () => {
  assert.equal(stores.length, 3);
  assert.match(whatsappLink(stores[0].whatsapp, 'Olá & projeto'), /^https:\/\/wa.me\/5571981354567\?text=Ol%C3%A1%20%26%20projeto$/);
  assert.match(whatsappLink(stores[1].whatsapp), /wa.me\/5571993218905/);
  assert.match(whatsappLink(stores[2].whatsapp), /wa.me\/5571993218905/);
  assert.equal(stores[2].phone, '(71) 3838-8535');
  assert.throws(() => whatsappLink('invalid'));
});
test('production URL is optional and rejects credentials and paths', () => {
  assert.equal(getSiteUrl(''), undefined);
  assert.equal(getSiteUrl('https://example.com'), 'https://example.com');
  for (const url of ['http://example.com', 'https://example.com/path', 'https://user:pass@example.com', 'https://example.com?x=1']) assert.throws(() => getSiteUrl(url));
});
test('JSON-LD preserves data without allowing script injection', () => {
  const value = { text: '</script><script>alert(1)</script>&\u2028\u2029' };
  const encoded = serializeJsonLd(value);
  assert.equal(encoded.includes('<'), false);
  assert.equal(encoded.includes('&'), false);
  assert.deepEqual(JSON.parse(encoded), value);
});
test('offers have a price and reference sizes are complete', () => {
  const offers = products.filter((product) => product.offer);
  assert.ok(offers.length > 0);
  for (const product of offers) assert.ok(product.price && product.price > 0, product.slug);
  assert.deepEqual(sizes.map((size) => size.name), ['Solteiro', 'Solteirão', 'Casal', 'Queen', 'King']);
});

