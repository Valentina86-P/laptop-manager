/** @jest-environment node */

import { test, expect } from '@jest/globals';

const URL = 'http://localhost:3000';

test('deleting a product removes it from the database', async () => {
  // first add a laptop we can delete
  const create = await fetch(`${URL}/api/products`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ brand: 'Acer', model: 'Delete Me', price: 100, description: 'Will be deleted' }),
  });
  const product = await create.json();

  // delete it
  const response = await fetch(`${URL}/api/products/${product.id}`, { method: 'DELETE' });
  expect(response.status).toBe(200);

  // check it is gone
  const check = await fetch(`${URL}/api/products/${product.id}`);
  expect(check.status).toBe(404);
});

test('deleting a product that does not exist returns an error', async () => {
  const response = await fetch(`${URL}/api/products/doesnotexist123`, { method: 'DELETE' });

  expect(response.status).toBe(500);
});