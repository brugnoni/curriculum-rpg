import { defineConfig } from "@playwright/test";

const address = "http://127.0.0.1:4173";

export default defineConfig({
  testDir: "tests",
  forbidOnly: Boolean(process.env.CI),
  use: { baseURL: address },
  projects: [
    { name: "wide", use: { viewport: { width: 1280, height: 900 } } },
    { name: "narrow", use: { viewport: { width: 320, height: 640 }, hasTouch: true } },
  ],
  // The built page is what gets published, so it is what gets tested.
  webServer: {
    command: "npm run build && npm run preview -- --host 127.0.0.1 --port 4173 --strictPort",
    url: address,
  },
});
