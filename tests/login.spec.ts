import { test, expect } from "@playwright/test";

test("login with valid credentials", async ({ page }) => {
  await page.goto("https://www.saucedemo.com/");

  await page.getByPlaceholder("Username").fill("standard_user");
  await page.getByPlaceholder("Password").fill("secret_sauce");
  await page.getByRole("button", { name: /login/i }).click();

  await expect(page).toHaveURL(/inventory.html/);
  await expect(page.getByText("Products")).toBeVisible();
});

test("login fails with wrong password", async ({ page }) => {
  await page.goto("https://www.saucedemo.com/");

  await page.getByPlaceholder("Username").fill("standard_user");
  await page.getByPlaceholder("Password").fill("wrong_password");
  await page.getByRole("button", { name: /login/i }).click();

  await expect(page.locator('[data-test="error"]')).toContainText(
    "Username and password do not match",
  );
});

test("login fails for locked out user", async ({ page }) => {
  await page.goto("https://www.saucedemo.com/");

  await page.getByPlaceholder("Username").fill("locked_out_user");
  await page.getByPlaceholder("Password").fill("secret_sauce");
  await page.getByRole("button", { name: /login/i }).click();

  await expect(page.locator('[data-test="error"]')).toContainText(
    "Sorry, this user has been locked out.",
  );
});

test("logout successfully", async ({ page }) => {
  await page.goto("https://www.saucedemo.com/");
  await page.getByPlaceholder("Username").fill("standard_user");
  await page.getByPlaceholder("Password").fill("secret_sauce");
  await page.getByRole("button", { name: /login/i }).click();

  // Open menu
  await page.getByRole("button", { name: "Open Menu" }).click();

  // Click logout
  await page.getByRole("link", { name: /logout/i }).click();

  // Assert back to login page
  await expect(page).toHaveURL("https://www.saucedemo.com/");
  await expect(page).toHaveTitle(/Swag Labs/);
});
