/** @jest-environment node */


import { test, expect } from '@jest/globals';


test('search page contains the word search', async () => {

  const response = await fetch('http://localhost:3000/search');

  const html = await response.text();


  expect(response.status).toBe(200);

  expect(html).toMatch("search");
  //expect(html).toMatch("potatoe");


});
