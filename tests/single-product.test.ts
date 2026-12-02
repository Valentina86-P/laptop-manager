/** @jest-environment node */

import { test, expect } from '@jest/globals';

// get the first laptop from the database, to use its id
async function firstProduct() {
  const response = await fetch('http://localhost:3000/api/products');
  const products = await response.json();
  return products[0];
}

test('single product page exists', async () => {
  const product = await firstProduct();
  const response = await fetch(`http://localhost:3000/products/${product.id}`);

  expect(response.status).toBe(200);
});

test('API returns the details of one product', async () => {
  const product = await firstProduct();
  const response = await fetch(`http://localhost:3000/api/products/${product.id}`);
  const data = await response.json();

  expect(response.status).toBe(200);
  expect(data.brand).toBe(product.brand);
  expect(data.model).toBe(product.model);
  expect(data.price).toBe(product.price);
  expect(data.description).toBe(product.description);
});

test('a product that does not exist returns 404', async () => {
  const response = await fetch('http://localhost:3000/api/products/doesnotexist123');

  expect(response.status).toBe(404);
});