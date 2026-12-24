import { defineConfig } from "@playwright/test"
import { defineBddConfig } from "playwright-bdd"

defineBddConfig({
  featuresRoot: "features",
  steps: "src/**/*.steps.ts",
  outputDir: ".features-gen",
})

export default defineConfig({
  testDir: ".features-gen",
})
