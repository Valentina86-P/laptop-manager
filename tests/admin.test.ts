/** @jest-environment node */

import { test, expect } from '@jest/globals';

test('admin page exists', async () => {
  const response = await fetch('http://localhost:3000/admin');

  expect(response.status).toBe(200);
});

test('admin page shows both graphs', async () => {
  const response = await fetch('http://localhost:3000/admin');
  const html = await response.text();

  expect(html).toMatch("Admin");
  expect(html).toMatch("Bar graph (Recharts)");
  expect(html).toMatch("Line graph (Chart.js)");
});