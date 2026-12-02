/** @jest-environment node */

import { test, expect, afterAll } from '@jest/globals';

const URL = 'http://localhost:3000';

// remember every product we add, so we can delete it at the end
const createdIds: string[] = [];

async function addProduct(data: object) {
  const response = await fetch(`${URL}/api/products`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  const body = await response.json();
  if (response.status === 201) createdIds.push(body.id);
  return { response, body };
}

// delete the test products, so the database stays at 10 laptops
afterAll(async () => {
  for (const id of createdIds) {
    await fetch(`${URL}/api/products/${id}`, { method: 'DELETE' });
  }
});

const valid = { brand: 'Acer', model: 'Jest Laptop', price: 500, description: 'Created by Jest' };

// 1. Check the add product page exists
test('add product page exists', async () => {
  const response = await fetch(`${URL}/products/new`);
  const html = await response.text();

  expect(response.status).toBe(200);
  expect(html).toMatch('Add Product');
});

// 2. Check the page has all the fields
test('add product page has all the fields', async () => {
  const response = await fetch(`${URL}/products/new`);
  const html = await response.text();

  expect(html).toMatch('name="brand"');
  expect(html).toMatch('name="model"');
  expect(html).toMatch('name="price"');
  expect(html).toMatch('name="description"');
});

// 3. Check we can submit the data
test('we can submit a new product', async () => {
  const { response } = await addProduct(valid);

  expect(response.status).toBe(201);
});

// 4. Check the data exists in the database
test('the new product is saved in the database', async () => {
  const { body } = await addProduct({ ...valid, model: 'Saved Check' });

  const response = await fetch(`${URL}/api/products/${body.id}`);
  const saved = await response.json();

  expect(saved.brand).toBe('Acer');
  expect(saved.model).toBe('Saved Check');
  expect(saved.price).toBe(500);
});

// 5a. Wrong inputs must be rejected (400)
const wrongInputs = [
  { name: 'empty fields', data: { brand: '', model: '', price: '', description: '' } },
  { name: 'spaces only', data: { brand: '   ', model: '   ', price: 500, description: '   ' } },
  { name: 'text as price', data: { ...valid, price: 'abc' } },
  { name: 'negative price', data: { ...valid, price: -10 } },
  { name: 'brand too long (51)', data: { ...valid, brand: 'A'.repeat(51) } },
  { name: 'description too long (1001)', data: { ...valid, description: 'D'.repeat(1001) } },
];

for (const input of wrongInputs) {
  test(`rejects: ${input.name}`, async () => {
    const { response } = await addProduct(input.data);

    expect(response.status).toBe(400);
  });
}

// 5b. Unusual but valid inputs must be saved exactly as typed
const unusualInputs = [
  { name: 'one character', data: { ...valid, model: 'B' } },
  { name: 'numbers', data: { ...valid, model: '12345' } },
  { name: 'wildcards', data: { ...valid, model: '*?%_' } },
  { name: 'strange characters', data: { ...valid, model: '!@#$^&()[]{}' } },
  { name: 'HTML tags', data: { ...valid, model: '<script>alert(1)</script>' } },
  { name: 'SQL text', data: { ...valid, model: "' OR 1=1 --" } },
  { name: 'accents and emoji', data: { ...valid, model: 'Ñoño Über 💻' } },
  { name: 'decimal price', data: { ...valid, price: 799.99 } },
];

for (const input of unusualInputs) {
  test(`saves: ${input.name}`, async () => {
    const { response, body } = await addProduct(input.data);
    expect(response.status).toBe(201);

    const saved = await (await fetch(`${URL}/api/products/${body.id}`)).json();
    expect(saved.model).toBe(input.data.model);
    expect(saved.price).toBe(input.data.price);
  });
}