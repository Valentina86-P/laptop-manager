/** @jest-environment node */

import { test, expect, beforeAll, afterAll } from '@jest/globals';

const URL = 'http://localhost:3000';
let id: string;

// before the tests: add a laptop that we can edit
beforeAll(async () => {
  const response = await fetch(`${URL}/api/products`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ brand: 'Acer', model: 'Edit Me', price: 500, description: 'Created by Jest' }),
  });
  const product = await response.json();
  id = product.id;
});

// after the tests: delete it, so the database stays at 10 laptops
afterAll(async () => {
  await fetch(`${URL}/api/products/${id}`, { method: 'DELETE' });
});

// sends new data to the edit API
async function updateProduct(data: object) {
  return fetch(`${URL}/api/products/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
}

test('edit page exists', async () => {
  const response = await fetch(`${URL}/products/${id}/edit`);

  expect(response.status).toBe(200);
});

test('we can change the price', async () => {
  const response = await updateProduct({ brand: 'Acer', model: 'Edit Me', price: 999, description: 'Created by Jest' });
  expect(response.status).toBe(200);

  const saved = await (await fetch(`${URL}/api/products/${id}`)).json();
  expect(saved.price).toBe(999);
});

test('we can change all the fields', async () => {
  const response = await updateProduct({ brand: 'Lenovo', model: 'Edited Model', price: 1234, description: 'Edited by Jest' });
  expect(response.status).toBe(200);

  const saved = await (await fetch(`${URL}/api/products/${id}`)).json();
  expect(saved.brand).toBe('Lenovo');
  expect(saved.model).toBe('Edited Model');
  expect(saved.price).toBe(1234);
  expect(saved.description).toBe('Edited by Jest');
});

test('an empty model is rejected and the old data is kept', async () => {
  const response = await updateProduct({ brand: 'Lenovo', model: '', price: 1234, description: 'Edited by Jest' });
  expect(response.status).toBe(400);

  const saved = await (await fetch(`${URL}/api/products/${id}`)).json();
  expect(saved.model).toBe('Edited Model');
});

test('text as price is rejected', async () => {
  const response = await updateProduct({ brand: 'Lenovo', model: 'Edited Model', price: 'cheap', description: 'x' });

  expect(response.status).toBe(400);
});