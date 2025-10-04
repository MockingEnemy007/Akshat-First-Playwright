import { test, expect } from '@playwright/test';

test('register Medha012 (intentional confirm mismatch) then login and verify IPHONE 13 PRO price', async ({ page }) => {
  const loginUrl = 'https://rahulshettyacademy.com/client/#/auth/login';

  // Data for this run
  const firstName = 'Medha';
  const lastName = 'Bansal';
  const email = 'medha012@gmail.com';
  const phone = '9101014567';
  const occupation = 'Doctor';
  const gender = 'Female';
  const password = 'Medha@1234';
  // Confirm password now matches updated password
  const confirmPassword = 'Medha@1234';

  // helper: fill input and wait 1s
  const fillAndPause = async (locator: any, value: string, timeout = 10000) => {
    await locator.waitFor({ state: 'visible', timeout }).catch(() => {});
    try { await locator.fill(''); } catch (e) {}
    try { await locator.type(value, { delay: 60 }); } catch (e) { await locator.fill(value).catch(() => {}); }
    await page.waitForTimeout(1000);
  };

  // helper: detect invalid field by aria/class/style/sibling text
  const isFieldInvalid = async (locator: any) => {
    try {
      if (!locator) return false;
      const aria = await locator.getAttribute('aria-invalid');
      if (aria === 'true') return true;
      const cls = (await locator.getAttribute('class')) || '';
      if (/invalid|ng-invalid|error/i.test(cls)) return true;
      const redish = await locator.evaluate((el: HTMLElement) => {
        const s = window.getComputedStyle(el);
        const b = s.borderColor || s.boxShadow || '';
        return /rgb\(220,\s*53,\s*69\)|#dc3545|red/i.test(b);
      }).catch(() => false);
      if (redish) return true;
      const sib = locator.locator('xpath=following-sibling::*[1]');
      if (await sib.count() > 0) {
        const txt = (await sib.textContent()) || '';
        if (/invalid|required|please enter|blank|error/i.test(txt)) return true;
      }
    } catch (e) {}
    return false;
  };

  // 1) go to login
  await page.goto(loginUrl);
  await page.waitForLoadState('domcontentloaded');

  // 2) click register link tolerant to spacing
  const registerCandidates = [
    "text=/don't have an account\\?\\s*register here/i",
    "text=/dont have an account\\?\\s*register here/i",
    'text=/register here/i',
    'getByRole:link:/register here/i',
    'getByRole:link:/register/i',
    'a:has-text("Register")',
  ];

  let clicked = false;
  for (const cand of registerCandidates) {
    try {
      if (cand.startsWith('getByRole:')) {
        const m = cand.match(/^getByRole:link:(.*)$/);
        const regex = new RegExp(m?.[1]?.replace(/^\//, '')?.replace(/\/$/, '') || 'register', 'i');
        const loc = page.getByRole('link', { name: regex }).first();
        if (await loc.count() > 0 && await loc.isVisible().catch(() => false)) { await loc.click({ timeout: 10000 }); clicked = true; break; }
      } else if (cand.startsWith('text=/')) {
        const loc = page.locator(cand.replace(/^text=/, '')).first();
        if (await loc.count() > 0 && await loc.isVisible().catch(() => false)) { await loc.click({ timeout: 10000 }); clicked = true; break; }
      } else {
        const loc = page.locator(cand).first();
        if (await loc.count() > 0 && await loc.isVisible().catch(() => false)) { await loc.click({ timeout: 10000 }); clicked = true; break; }
      }
    } catch (e) {}
  }
  if (!clicked) {
    await page.screenshot({ path: 'register-link-not-found-012.png', fullPage: true });
    const fs = require('fs'); fs.writeFileSync('register-link-page-012.html', await page.content(), 'utf8');
    throw new Error('Register link not found. Saved register-link-not-found-012.png and register-link-page-012.html');
  }

  // wait for registration form
  const firstNameLocator = page.locator('input[name="firstName"], input[id="firstName"], input[placeholder*="First"]').first();
  await expect(firstNameLocator).toBeVisible({ timeout: 15000 });

  // 3) fill fields with 1s gap
  await fillAndPause(firstNameLocator, firstName, 15000);
  if (await isFieldInvalid(firstNameLocator)) throw new Error('First Name invalid or red - what should be filled?');

  const lastNameLocator = page.locator('input[name="lastName"], input[id="lastName"], input[placeholder*="Last"]').first();
  await fillAndPause(lastNameLocator, lastName, 10000);
  if (await isFieldInvalid(lastNameLocator)) throw new Error('Last Name invalid or red - what should be filled?');

  const emailLocator = page.locator('input[type="email"], input[id*="userEmail"], input[name*="userEmail"]').first();
  await fillAndPause(emailLocator, email, 10000);
  if (await isFieldInvalid(emailLocator)) throw new Error('Email invalid or red - what should be filled?');

  // phone
  const phoneSelectors = ['input#userMobile', 'input[name="userMobile"]', 'input[placeholder*="Phone"]', 'input[type="tel"]'];
  let phoneLocator: any = null;
  for (const s of phoneSelectors) {
    const loc = page.locator(s).first();
    if (await loc.count() > 0 && await loc.isVisible().catch(() => false)) { phoneLocator = loc; break; }
  }
  if (!phoneLocator) {
    await page.screenshot({ path: 'phone-not-found-012.png', fullPage: true });
    const fs = require('fs'); fs.writeFileSync('phone-page-012.html', await page.content(), 'utf8');
    throw new Error('Phone input not found. Saved phone-not-found-012.png and phone-page-012.html');
  }
  await phoneLocator.fill('');
  for (const ch of phone) { await phoneLocator.type(ch, { delay: 60 }); await page.waitForTimeout(30); }
  await page.waitForTimeout(1000);
  if (await isFieldInvalid(phoneLocator)) throw new Error('Phone invalid or red - what should be filled?');

  // occupation
  const occ = page.locator('select[formcontrolname="occupation"], select[name="occupation"], select').first();
  if (await occ.count() > 0) { await occ.selectOption({ label: occupation }).catch(() => {}); await page.waitForTimeout(1000); }
  else { const occLabel = page.getByLabel(/occupation/i).first(); if (await occLabel.count() > 0) { try { await occLabel.selectOption?.({ label: occupation }); } catch (e) { await occLabel.click(); const opt = page.locator(`text=/${occupation}/i`).first(); if (await opt.count() > 0) await opt.click(); } await page.waitForTimeout(1000); } }
  if (await isFieldInvalid(occ)) throw new Error('Occupation invalid or red - what should be filled?');

  // gender
  const genderLabel = page.locator(`label:has-text("${gender}")`).first();
  if (await genderLabel.count() > 0) { await genderLabel.click(); await page.waitForTimeout(1000); }
  else { const genderRadio = page.locator(`input[type="radio"][value*="${gender}"]`).first(); if (await genderRadio.count() > 0) { await genderRadio.check(); await page.waitForTimeout(1000); } }

  // password
  const pw = page.locator('input[type="password"], input[id*="userPassword"], input[formcontrolname="userPassword"]').first();
  await fillAndPause(pw, password, 10000);
  if (await isFieldInvalid(pw)) throw new Error('Password invalid or red - what should be filled?');

  const confirm = page.locator('input[formcontrolname="confirmPassword"], input[id*="confirmPassword"], input[placeholder*="Confirm"]').first();
  if (await confirm.count() > 0) {
    await fillAndPause(confirm, confirmPassword, 10000);
    // check mismatch and ask question if mismatch
    if (String(confirmPassword) !== String(password)) {
      throw new Error('Confirm Password does not match Password. What should be filled in Confirm Password?');
    }
    if (await isFieldInvalid(confirm)) throw new Error('Confirm Password invalid or red - what should be filled?');
  } else {
    throw new Error('Confirm Password field not found. Please provide selector.');
  }

  // checkbox "I am 18 year or Older"
  const exactLabel = 'I am 18 year or Older';
  let checkbox = page.getByLabel(exactLabel).first();
  if (await checkbox.count() === 0) checkbox = page.getByLabel(/I am 18|I am 18 year|18 years/i).first();
  if (await checkbox.count() === 0) {
    const labelTextLoc = page.locator(`text=${JSON.stringify(exactLabel)}`).first();
    if (await labelTextLoc.count() > 0) {
      const inputNear = labelTextLoc.locator('xpath=preceding::input[1]').first();
      if (await inputNear.count() > 0) checkbox = inputNear;
    }
  }
  if (await checkbox.count() === 0) throw new Error('Checkbox "I am 18 year or Older" not found.');
  await checkbox.check().catch(async () => { await checkbox.click(); });
  await page.waitForTimeout(1000);
  if (!await checkbox.isChecked().catch(() => false)) throw new Error('Unable to check the "I am 18 year or Older" checkbox.');

  // 5) click Register
  const registerBtn = page.getByRole('button', { name: /register|sign up|create account/i }).first();
  await expect(registerBtn).toBeVisible({ timeout: 10000 });
  await registerBtn.click();
  await page.waitForTimeout(2000);

  // 6) go to login and attempt signin with provided email
  await page.goto(loginUrl);
  await page.waitForLoadState('networkidle');

  const loginEmail = page.locator('//*[@type="email"]');
  if (await loginEmail.count() > 0) {
    await fillAndPause(loginEmail, email, 10000);
  } else {
    const alt = page.locator('input[name="userEmail"], input[id*="userEmail"], input[placeholder*="Email"]').first();
    if (await alt.count() > 0) await fillAndPause(alt, email, 10000);
  }
  const loginPass = page.locator('//*[@id="userPassword"]');
  if (await loginPass.count() > 0) await fillAndPause(loginPass, password, 10000);
  const loginBtn = page.locator('//*[@id="login"]');
  if (await loginBtn.count() > 0) await loginBtn.click(); else { const b = page.getByRole('button', { name: /login|sign in/i }).first(); await b.click(); }

  try {
    await page.locator('.card-body').first().waitFor({ timeout: 15000 });
  } catch (e) {
    // login failed - capture possible error message and fail
    const possible = page.locator('text=/invalid|incorrect|unable to login|authentication failed|error/i').first();
    let t = '';
    if (await possible.count() > 0 && await possible.isVisible().catch(() => false)) t = (await possible.textContent())?.trim() ?? '';
    throw new Error('Login failed after registration. Message: ' + t);
  }

  // verify price
  const productCard = page.locator('.card-body').filter({ hasText: /IPHONE 13 PRO/i }).first();
  await expect(productCard).toBeVisible({ timeout: 15000 });
  const cardText = (await productCard.textContent()) || '';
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
  const normalized = (priceText || '').replace(/\s+/g, '').replace(/,/g, '');
  const numMatch = normalized.match(/(\d+)/);
  const priceNumber = numMatch ? parseInt(numMatch[1], 10) : null;
  console.log('IPHONE 13 PRO price detected:', priceText, '=>', priceNumber);
  expect(priceNumber).toBe(55000);
});
