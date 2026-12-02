import { test, expect } from "@playwright/test";

test("v0.7.0 release, storage facts and upgrade guidance stay consistent", async ({
  page,
}) => {
  await page.goto("/");
  await expect(page.locator(".release-badge")).toContainText("v0.7.0");
  await expect(page.locator(".release-badge")).toHaveAttribute(
    "href",
    "https://github.com/cobaltdb/cobaltdb/releases/tag/v0.7.0",
  );
  await expect(page.locator(".footer-bottom a")).toHaveText("v0.7.0");
  await expect(page.locator(".install-command")).toContainText("@v0.7.0");
  await expect(page.locator("#benchmarks")).toContainText(
    "83 MB peak server RSS",
  );
  await expect(page.locator("#benchmarks")).toContainText(
    "configuration defaults, not speed",
  );
  await page.goto("/docs/getting-started/");
  await expect(page.locator("main")).toContainText("go1.26.10");
  await expect(page.locator("main")).toContainText("engine.DefaultOptions()");
  await expect(page.locator("main")).toContainText(
    'engine.Open(":memory:", nil)',
  );
  await page.goto("/docs/server/");
  await expect(page.locator("main")).toContainText("--branch v0.7.0");
  await expect(page.locator("main")).toContainText("-multi-database");
  await expect(page.locator("main")).toContainText("Prisma");
  await expect(page.locator("main")).toContainText(
    "not MySQL binlogs or GTIDs",
  );
  await page.goto("/docs/production/");
  await expect(page.locator("#upgrade")).toContainText(
    "cannot be reopened by older CobaltDB versions",
  );
  await expect(page.locator("#upgrade")).toContainText(
    "32,768 pages (128 MiB)",
  );
});
