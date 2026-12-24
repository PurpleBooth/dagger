import { defineConfig } from "@playwright/test"
import { defineBddConfig } from "playwright-bdd"

const bddDir = defineBddConfig({
  featuresRoot: "features",
  steps: "src/**/*.steps.ts",
  outputDir: ".features-gen",
})

export default defineConfig({
  testDir: bddDir,
  use: { baseURL: "http://127.0.0.1:8198" },
  webServer: {
    command: "node server.js",
    port: 8198,
    reuseExistingServer: false,
  },
})
