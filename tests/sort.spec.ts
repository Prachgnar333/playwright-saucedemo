import { test, expect } from "@playwright/test";

test("sort products by price low to high", async ({ page }) => {
  await page.goto("https://www.saucedemo.com/");
  await page.getByPlaceholder("Username").fill("standard_user");
  await page.getByPlaceholder("Password").fill("secret_sauce");
  await page.getByRole("button", { name: /login/i }).click();

  // Select sort by price low to high
  await page.locator(".product_sort_container").selectOption("lohi");

  // Get all item prices
  const prices = await page.locator(".inventory_item_price").allTextContents();
  const numericPrices = prices.map((price) =>
    parseFloat(price.replace("$", "")),
  );

  // Check if sorted ascending
  const sortedPrices = [...numericPrices].sort((a, b) => a - b);
  expect(numericPrices).toEqual(sortedPrices);

  // Assert first item is the lowest
  const firstPrice = numericPrices[0];
  const minPrice = Math.min(...numericPrices);
  expect(firstPrice).toBe(minPrice);
});
