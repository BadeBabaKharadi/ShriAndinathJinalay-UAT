import { expect, test } from "@playwright/test";

test("temple navigation has home, daily programme and gallery", async ({
  page,
}) => {
  await page.goto("/index.html");

  let nav = page.locator(".mobile-bottom-nav");
  await expect(nav.getByRole("link")).toHaveCount(3);
  await expect(
    nav.getByRole("link", { name: "मुख्य पृष्ठ" }),
  ).toHaveAttribute("href", "index.html");
  await expect(
    nav.getByRole("link", { name: "दैनिक कार्यक्रम" }),
  ).toHaveAttribute("href", "dainik-karyakram.html");
  await expect(
    nav.getByRole("link", { name: "चित्रदीर्घा" }),
  ).toHaveAttribute("href", "temple-gallery.html");

  await nav.getByRole("link", { name: "दैनिक कार्यक्रम" }).click();
  await expect(page).toHaveURL(/\/dainik-karyakram\.html$/);
  nav = page.locator(".mobile-bottom-nav");
  await expect(
    nav.getByRole("link", { name: "मुख्य पृष्ठ" }),
  ).toHaveAttribute("href", "index.html");

  await page.goto("/index.html");
  nav = page.locator(".mobile-bottom-nav");
  await nav.getByRole("link", { name: "चित्रदीर्घा" }).click();
  await expect(page).toHaveURL(/\/temple-gallery\.html$/);
  await expect(
    page.getByRole("heading", { name: "मंदिर गैलरी" }),
  ).toBeVisible();
});

test("temple homepage links to the Chaturmas section", async ({ page }) => {
  await page.goto("/index.html");
  await expect(
    page.getByRole("link", { name: /चातुर्मास अनुभाग देखें/ }),
  ).toHaveAttribute("href", "2026.html");
});

test("Chaturmas navigation omits daily programme and returns home", async ({
  page,
}) => {
  await page.goto("/2026.html");
  const nav = page.locator(".mobile-bottom-nav");
  await expect(
    nav.getByRole("link", { name: "मुख्य पृष्ठ" }),
  ).toHaveAttribute("href", "index.html");
  await expect(
    nav.getByRole("link", { name: "दैनिक कार्यक्रम" }),
  ).toHaveCount(0);
  await expect(nav.getByRole("link", { name: "कलश" })).toBeVisible();
  await expect(nav.getByRole("link", { name: "चित्रदीर्घा" })).toBeVisible();
  await nav.getByRole("link", { name: "मुख्य पृष्ठ" }).click();
  await expect(page).toHaveURL(/\/index\.html$/);
});
