import { defineConfig } from "@playwright/test";
const baseURL = "http://127.0.0.1:3218";
export default defineConfig({
  testDir: "tests",
  testMatch: "**/*.spec.ts",
  timeout: 60000,
  workers: 1,
  use: {
    baseURL,
    channel: process.env.PW_CHANNEL || "chrome",
    reducedMotion: "reduce",
  },
  webServer: {
    command: "npm run start -- -H 127.0.0.1 -p 3218",
    url: baseURL,
    reuseExistingServer: true,
  },
});
