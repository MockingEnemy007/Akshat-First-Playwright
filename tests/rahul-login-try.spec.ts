import { test, expect } from '@playwright/test';

test('login with retry and verify IPHONE 13 PRO price', async ({ page }) => {
  const loginUrl = 'https://rahulshettyacademy.com/client/#/auth/login';
  const email = 'officialakshat07@gmail.com';
  const pw1 = 'Akshat@1';
  const pw2 = 'Akshat@123';

  // 1) Navigate to login page
  await page.goto(loginUrl);
  await page.waitForLoadState('domcontentloaded');

  // Helper to attempt login with a password and wait for success
  async function attemptLogin(password: string, waitMs = 7000) {
    console.log(`Attempting login with password: ${password}`);
    await page.locator('//*[@type="email"]').fill(email);
    await page.locator('//*[@id="userPassword"]').fill(password);
    await page.locator('//*[@id="login"]').click();

    // Wait for either product list (success) or an error/toast
    try {
      await page.locator('.card-body').first().waitFor({ timeout: waitMs });
      console.log('Login appears successful (product list visible)');
      return true;
    } catch (e) {
      console.log('Product list not visible after login attempt');
      return false;
    }
  }

  // 2) Try first password
  let loggedIn = await attemptLogin(pw1, 7000);

  // 3) If login failed, try second password
  if (!loggedIn) {
    console.log('First password failed; trying second password');
    loggedIn = await attemptLogin(pw2, 10000);
  }

  // If still not logged in, fail with helpful debug info
  if (!loggedIn) {
    // Capture any visible error/toast text for debugging
    const possibleError = page.locator('text=/invalid|incorrect|unable to login|authentication failed|error/i').first();
    let errText = '';
    if (await possibleError.count() > 0 && await possibleError.isVisible().catch(() => false)) {
      errText = (await possibleError.textContent())?.trim() ?? '';
    }
    console.error('Login failed with both passwords. Detected message:', errText);
    throw new Error('Unable to login with either password; see logs for details');
  }

  // 4) Once logged in, capture the login message (toast/snackbar) if any
  let loginMessage = '';
  const toastSelectors = [
    '.toast-message',
    '.toast',
    '.alert',
    '.notification',
    '.swal-text',
    '.ngx-toastr',
    'text=/login.*success/i',
    'text=/successfully logged in/i',
    'text=/welcome/i',
  ];

  for (const sel of toastSelectors) {
    try {
      const loc = page.locator(sel).first();
      if (await loc.count() > 0 && await loc.isVisible().catch(() => false)) {
        loginMessage = (await loc.textContent())?.trim() ?? '';
        break;
      }
      if (sel.startsWith('text=')) {
        const t = sel.replace(/^text=/, '');
        const textLoc = page.getByText(t, { exact: false }).first();
        if (await textLoc.count() > 0 && await textLoc.isVisible().catch(() => false)) {
          loginMessage = (await textLoc.textContent())?.trim() ?? '';
          break;
        }
      }
    } catch (e) {
      // ignore and continue
    }
  }

  if (!loginMessage) {
    const possible = page.locator('text=/success|logged in|welcome|hello/i').first();
    if (await possible.count() > 0 && await possible.isVisible().catch(() => false)) {
      loginMessage = (await possible.textContent())?.trim() ?? '';
    }
  }

  console.log('Captured login message (may be empty):', loginMessage);

  // 5) Verify price of IPHONE 13 PRO is $55000
  // Locate product card which contains the product name
  const productCard = page.locator('.card-body').filter({ hasText: /IPHONE 13 PRO/i }).first();
  await expect(productCard).toBeVisible({ timeout: 15000 });

  const cardText = (await productCard.textContent()) || '';
  // Attempt to extract price like $55000 or numeric value
  const priceMatch = cardText.match(/\$\s?[,\d]+/);
  let priceText = priceMatch ? priceMatch[0] : '';

  if (!priceText) {
    const priceLoc = productCard.locator('p, .price, span').first();
    if (await priceLoc.count() > 0) {
      const p = (await priceLoc.textContent()) || '';
      const m = p.match(/\$\s?[,\d]+/);
      if (m) priceText = m[0];
    }
  }

  console.log('Extracted price text:', priceText);
  // Normalize price by removing whitespace and commas, then parse numeric value
  const normalized = (priceText || '').replace(/\s+/g, '').replace(/,/g, '');
  const numMatch = normalized.match(/(\d+)/);
  const priceNumber = numMatch ? parseInt(numMatch[1], 10) : null;
  console.log('Normalized price:', normalized, 'Numeric price:', priceNumber);
  expect(priceNumber).toBe(55000);
});
