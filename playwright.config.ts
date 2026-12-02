import { defineConfig, devices } from "@playwright/test";

export default defineConfig({
  testDir: "./tests",
  testMatch: "**/*.spec.ts",
  reporter: "html",
  use: { baseURL: "http://localhost:3000" }, // our running app
  projects: [{ name: "chromium", use: { ...devices["Desktop Chrome"] } }],
});