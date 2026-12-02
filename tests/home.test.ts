/** @jest-environment node */

import { test, expect } from '@jest/globals';

test('home page exists', async () => {
  const response = await fetch('http://localhost:3000/');

  expect(response.status).toBe(200);
});

test('home page shows the text from Redis', async () => {
  const response = await fetch('http://localhost:3000/');
  const html = await response.text();

  expect(html).toMatch("Laptop Manager");
  expect(html).toMatch("Home");
  expect(html).toMatch("A simple product management app for laptops");
});

test('home page has links to Products, Add and Admin', async () => {
  const response = await fetch('http://localhost:3000/');
  const html = await response.text();

  expect(html).toMatch('href="/products"');
  expect(html).toMatch('href="/products/new"');
  expect(html).toMatch('href="/admin"');
});