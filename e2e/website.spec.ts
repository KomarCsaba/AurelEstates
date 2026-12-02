import { test, expect } from "@playwright/test";
import { mkdirSync } from "node:fs";

function futureDate(days = 30): string {
  const d = new Date();
  d.setDate(d.getDate() + days);
  return d.toISOString().split("T")[0];
}
test.beforeAll(() => mkdirSync("screenshots", { recursive: true }));
test("home, search, filters, sorting and language context", async ({
  page,
}) => {
  await page.goto("/en");
  await expect(page.getByRole("heading", { level: 1 })).toContainText(
    "Find a place",
  );
  await page
    .locator(".hero img")
    .evaluate((img: HTMLImageElement) => img.decode());
  await page.screenshot({ path: "screenshots/home-desktop.png" });
  await page
    .getByRole("combobox", { name: "Location", exact: true })
    .selectOption("ii");
  await page.getByRole("button", { name: "Search", exact: true }).click();
  await expect(page).toHaveURL(/district=ii/);
  await expect(page.locator(".estate-card").first()).toBeVisible();
  await page.getByRole("button", { name: "Filters", exact: true }).click();
  await page.getByLabel("Min m²").fill("40");
  await page.getByRole("button", { name: "Apply filters" }).click();
  await expect(page).toHaveURL(/minArea=40/);
  await page.getByLabel("Sort", { exact: true }).selectOption("low");
  await expect(page).toHaveURL(/sort=low/);
  const prices = await page.locator(".card-meta strong").allTextContents();
  const numbers = prices.map((p) => Number(p.replace(/\D/g, "")));
  expect(numbers).toEqual([...numbers].sort((a, b) => a - b));
  await page.reload();
  await expect(page.getByLabel("Sort", { exact: true })).toHaveValue("low");
  await page.getByRole("link", { name: "HU", exact: true }).click();
  await expect(page).toHaveURL(/\/hu\/properties\?.*minArea=40/);
  await expect(page.locator("html")).toHaveAttribute("lang", "hu");
});
test("catalogue, saved properties and map selection", async ({ page }) => {
  await page.goto("/en/properties");
  await expect(page.locator(".estate-card")).toHaveCount(16);
  await page.screenshot({ path: "screenshots/catalogue.png" });
  const name = await page.locator(".estate-card h3").first().innerText();
  await page
    .getByRole("button", { name: /Favorite ·/ })
    .first()
    .click();
  await page.getByRole("link", { name: "Favorites", exact: true }).click();
  await expect(page).toHaveURL(/\/en\/favorites$/);
  await page.reload();
  await expect(page.locator(".estate-card h3")).toHaveText(name);
  await page.getByRole("button", { name: /Favorite ·/ }).click();
  await expect(page.getByText("Start your collection.")).toBeVisible();
  await page.goto("/en/properties?view=map&district=v");
  await expect(page.locator(".price-pin").first()).toBeVisible();
  await page.locator(".price-pin").first().click();
  await expect(page.locator(".leaflet-popup a").first()).toBeVisible();
  await page.screenshot({ path: "screenshots/map.png" });
  await page.locator(".leaflet-popup a").first().click();
  await expect(page).toHaveURL(/properties\/.+/);
});
test("property gallery, keyboard and demonstration appointment", async ({
  page,
}) => {
  await page.goto("/en/properties/duna-loggia");
  await page
    .locator(".gallery img")
    .first()
    .evaluate((img: HTMLImageElement) => img.decode());
  await page.screenshot({ path: "screenshots/property.png" });
  await page.getByRole("button", { name: "Open photo 1" }).click();
  await expect(page.getByRole("dialog")).toBeVisible();
  await page.keyboard.press("ArrowRight");
  await expect(page.locator("dialog output")).toContainText("2 /");
  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog")).toHaveCount(0);
  await page.getByRole("button", { name: "Continue" }).click();
  await expect(page.locator("form").getByRole("alert")).toBeVisible();
  await page.getByLabel("Viewing date").fill("2000-01-01");
  await page.getByRole("button", { name: "Continue" }).click();
  await expect(page.locator("form").getByRole("alert")).toBeVisible();
  await page.getByLabel("Viewing date").fill(futureDate(30));
  await page.getByLabel("Sample time").selectOption("13:00");
  await page.getByRole("button", { name: "Continue" }).click();
  await page.getByLabel("Name", { exact: true }).fill("Demo Visitor");
  await page.getByLabel("E-mail").fill("demo@example.invalid");
  await page.getByLabel("Phone").fill("123456789");
  await page.getByRole("button", { name: "Continue" }).click();
  await expect(page.getByText("Demo Visitor")).toBeVisible();
  await page.getByRole("button", { name: "Complete demo" }).click();
  await expect(page.getByText("Demo completed.")).toBeVisible();
});
test("seller consultation retains inputs when going back", async ({ page }) => {
  await page.goto("/en/sell");
  await page.getByLabel("Property type").selectOption("Villa");
  await page.getByLabel("Location", { exact: true }).fill("Buda");
  await page.getByLabel("Floor area").fill("170");
  await page.getByLabel("Estimated value").fill("400000000");
  await page.getByLabel("Selling timeline").selectOption({ index: 1 });
  await page.getByRole("button", { name: "Continue" }).click();
  await page.getByRole("button", { name: "Back" }).click();
  await expect(page.getByLabel("Location", { exact: true })).toHaveValue(
    "Buda",
  );
  await page.getByRole("button", { name: "Continue" }).click();
  await page.getByLabel("Name", { exact: true }).fill("Demo Seller");
  await page.getByLabel("E-mail").fill("seller@example.invalid");
  await page.getByLabel("Phone").fill("123456789");
  await page.getByRole("button", { name: "Continue" }).click();
  await expect(page.getByText("Demo Seller")).toBeVisible();
  await page.getByRole("button", { name: "Complete demo" }).click();
  await expect(page.getByText("Demo completed.")).toBeVisible();
});
test("mobile navigation, layout and keyboard access", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/hu");
  await page.keyboard.press("Tab");
  await expect(
    page.getByRole("link", { name: "Ugrás a tartalomra" }),
  ).toBeFocused();
  await page.keyboard.press("Tab");
  await page.locator(".hero-kicker").click();
  await page.screenshot({ path: "screenshots/home-mobile.png" });
  await page.getByRole("button", { name: "Menü" }).click();
  await page
    .getByRole("navigation")
    .getByRole("link", { name: "Magazin" })
    .click();
  await expect(
    page.getByRole("heading", { name: "Magazin", exact: true }),
  ).toBeVisible();
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth,
    ),
  ).toBeTruthy();
  await page.locator(".story").first().click();
  await expect(page.locator(".prose p")).toHaveCount(3);
});
