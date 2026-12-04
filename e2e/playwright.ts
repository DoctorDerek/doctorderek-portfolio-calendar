import { test as base, expect, type Page } from "@playwright/test"
import createPreviewTest from "doctorderek-cicd/playwright"

export const test = createPreviewTest(base)

export const waitForCalendarHydration = async (page: Page) => {
  await expect(
    page.getByRole("button", {
      name: /Switch to (dark|light) theme/,
    }),
  ).toBeVisible()
}

export { expect }
export type { Page } from "@playwright/test"
