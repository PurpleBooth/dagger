import { createBdd } from "playwright-bdd"
import { expect } from "@playwright/test"

const { When, Then } = createBdd()

When("the visitor opens the page", async ({ page }) => {
  await page.goto("/")
})

Then("the page says hello", async ({ page }) => {
  await expect(page.locator("#greeting")).toHaveText("hello")
})
