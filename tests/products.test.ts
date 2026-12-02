/** @jest-environment node */

import { test, expect } from '@jest/globals';

test('products page exists', async () => {
  const response = await fetch('http://localhost:3000/products');
  const html = await response.text();

  expect(response.status).toBe(200);
  expect(html).toMatch("Products");
});

test('products API contains Dell laptops', async () => {
  const response = await fetch('http://localhost:3000/api/products');
  const text = await response.text();

  expect(response.status).toBe(200);
  expect(text).toMatch("Dell");
});