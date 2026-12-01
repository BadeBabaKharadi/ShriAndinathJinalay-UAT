import { expect, test } from "@playwright/test";

test("2026 Chaturmas keeps its navigation and Home returns to the temple homepage", async ({
  page,
}) => {
  await page.goto("/index.html");
  await page.getByRole("link", { name: /2026 Chaturmas अनुभाग देखें/ }).click();

  await expect(page).toHaveURL(/\/2026\.html$/);
  await expect(page).toHaveTitle(/चातुर्मास/);

  const nav = page.locator(".mobile-bottom-nav");
  await expect(nav.getByRole("link", { name: "Home" })).toHaveAttribute(
    "href",
    "index.html",
  );
  await expect(nav.getByRole("link", { name: "कार्यक्रम" })).toHaveAttribute(
    "href",
    "dainik-karyakram.html",
  );
  await expect(nav.getByRole("link", { name: "कलश" })).toHaveAttribute(
    "href",
    "kalash.html",
  );
  await expect(nav.getByRole("link", { name: "गैलरी" })).toHaveAttribute(
    "href",
    "gallery.html",
  );
  await expect(nav.getByRole("link", { name: "टीम" })).toHaveAttribute(
    "href",
    "team.html",
  );

  await expect(page.locator("#footer")).toContainText("ड्रीम्स वीरोदय सोसाइटी");

  await nav.getByRole("link", { name: "Home" }).click();
  await expect(page).toHaveURL(/\/index\.html$/);
});

test("Muni Shri showcase contains only the current names", async ({ page }) => {
  await page.goto("/2026.html");

  const muniList = page.locator("#muni-list");
  await expect(muniList.locator(".muni-card")).toHaveCount(3);
  await expect(muniList).toContainText("१०८ मुनि श्री अजित सागर जी महाराज");
  await expect(muniList).toContainText("१०८ मुनि श्री विदित सागर जी महाराज");
  await expect(muniList).toContainText("१०५ ऐलक श्री विजित सागर जी महाराज");
  await expect(muniList).not.toContainText(/विवेकानंद|आदर्श भैया/);
});
