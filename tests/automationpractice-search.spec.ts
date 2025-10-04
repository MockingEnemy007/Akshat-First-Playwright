import { test, expect } from '@playwright/test';

test('search for T-shirts and verify Faded Short Sleeve T-shirts appears', async ({ page }) => {
  // 1. Navigate to the site
  await page.goto('http://www.automationpractice.pl/index.php');
  await page.waitForLoadState('domcontentloaded');

  // 2. Search for "T-shirts"
  await page.fill('#search_query_top', 'T-shirts');
  await page.click('button[name="submit_search"]');

  // 3. Verify the product is in the results
  // Scope to the search results area to avoid the duplicate link in the best-sellers sidebar
  const product = page.locator('#center_column a.product-name', { hasText: 'Faded Short Sleeve T-shirts' }).first();
  await expect(product).toBeVisible({ timeout: 10000 });
});
