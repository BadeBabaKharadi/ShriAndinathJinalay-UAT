import { expect, test } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => {
    const NativeDate = Date;
    const fixedTime = new NativeDate("2026-12-01T12:00:00+05:30").getTime();

    class FixedDate extends NativeDate {
      constructor(...args) {
        super(...(args.length ? args : [fixedTime]));
      }

      static now() {
        return fixedTime;
      }
    }

    globalThis.Date = FixedDate;
  });
});

test("temple homepage identity and announcement", async ({ page }) => {
  await page.goto("/index.html");

  await expect(page).toHaveTitle(
    /Shri 1008 Aadinath Digambar Jain Mandir Kharadi Pune/,
  );
  await expect(
    page.getByRole("heading", {
      name: "Shri 1008 Aadinath Digambar Jain Mandir Kharadi Pune",
    }),
  ).toBeVisible();
  await expect(page.locator(".announcement-bar")).toBeVisible();
  await expect(page.locator("#announce-text")).not.toBeEmpty();
  const heroImage = page.locator(".temple-deity-image");
  await expect(heroImage).toBeVisible();
  await expect(heroImage).toHaveAttribute(
    "src",
    /\/images\/temple\/badebaba-hero\.jpg$/,
  );
  await expect(heroImage).toHaveAttribute("alt", /बड़े बाबा/);
  await expect(heroImage).toHaveAttribute("loading", "eager");
  await expect(heroImage).toHaveJSProperty("naturalWidth", 240);
  await expect(page.locator("#footer")).toContainText("ड्रीम्स वीरोदय सोसाइटी");
  await expect(page.locator("#footer")).not.toContainText("2026 Jindharm");
  await expect(page.locator("#footer")).not.toContainText(
    "जिनधर्म आराधना चातुर्मास",
  );
});

test("today's Hindi date and calendar", async ({ page }) => {
  await page.goto("/index.html");

  await expect(page.locator("#hindi-date")).toHaveText(
    "मार्गशीर्ष कृष्ण अष्टमी",
  );
  await expect(page.locator("#english-date")).toHaveAttribute(
    "datetime",
    "2026-12-01",
  );
  await expect(
    page.locator('#calendar-grid button[data-date="2026-12-01"]'),
  ).toHaveAttribute("aria-current", "date");

  await page.locator("#calendar-next").click();
  await expect(page.locator("#calendar-month")).toContainText("जनवरी");
  await expect(
    page.locator('#calendar-grid button[data-date="2027-01-01"]'),
  ).toHaveCount(1);
});

test("Sharad Poornima highlight records both Diksha ceremonies", async ({
  page,
}) => {
  await page.goto("/index.html");

  const highlights = page.locator(
    "#temple-highlights-grid .temple-highlight-card",
  );
  await expect(highlights).toHaveCount(1);
  await expect(highlights).toContainText("दो दीक्षा समारोह");
  await expect(highlights).toContainText("शरद पूर्णिमा");
  await expect(highlights).toContainText("25 अक्टूबर 2026");
});
