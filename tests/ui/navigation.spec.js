import { expect, test } from "@playwright/test";

test("temple navigation exposes Home, Daily Schedule and Gallery", async ({
  page,
}) => {
  await page.goto("/index.html");

  let nav = page.locator(".mobile-bottom-nav");
  await expect(nav.getByRole("link")).toHaveCount(3);
  await expect(nav.getByRole("link", { name: "Home" })).toHaveAttribute(
    "href",
    "index.html",
  );
  await expect(
    nav.getByRole("link", { name: "Daily Schedule" }),
  ).toHaveAttribute("href", "dainik-karyakram.html");
  await expect(nav.getByRole("link", { name: "Gallery" })).toHaveAttribute(
    "href",
    "temple-gallery.html",
  );

  await nav.getByRole("link", { name: "Daily Schedule" }).click();
  await expect(page).toHaveURL(/\/dainik-karyakram\.html$/);
  nav = page.locator(".mobile-bottom-nav");
  await expect(nav.getByRole("link", { name: "Home" })).toHaveAttribute(
    "href",
    "index.html",
  );

  await page.goto("/index.html");
  nav = page.locator(".mobile-bottom-nav");
  await nav.getByRole("link", { name: "Gallery" }).click();
  await expect(page).toHaveURL(/\/temple-gallery\.html$/);
  await expect(page.getByRole("heading", { name: "मंदिर गैलरी" })).toBeVisible();
});

test("the temple homepage links to the 2026 Chaturmas subsection", async ({
  page,
}) => {
  await page.goto("/index.html");
  await expect(
    page.getByRole("link", { name: /2026 Chaturmas अनुभाग देखें/ }),
  ).toHaveAttribute("href", "2026.html");
});
