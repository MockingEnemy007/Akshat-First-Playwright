import { test, expect } from '@playwright/test';

test('generated - create event flow', async ({ page }) => {
  await page.goto('https://origin-stage-drupal.quest.com/user/login');
  await page.locator('[autocomplete="username"]').fill('akshat@bounteous.com');
  await page.locator('[type="password"]').fill('Akshat@123');
  await page.locator('[value="Log in"]').click();
  await page.locator('.toolbar-icon.toolbar-icon-system-admin-content').click();
  await page.locator('.button.button--action.button--primary').click();
  await page.locator("//a[@class='admin-item__link'][normalize-space()='Event']").click();
  await page.locator('#edit-field-localized-title-0-value').fill('Automatic_Event_Creation02');
  await page.locator('#edit-field-document-id-0-value').fill('Doc_Ref_Id');
  await page.locator('[name="field_english_name[0][value]"]').fill('Automatic_Creation_Of_Event02');
  await page.locator('[name="field_rel_canonical[0][value]"]').fill('Rel_caonicel_112');
  await page.locator('#edit-field-public-sector-value').check();
  await page.locator('[data-drupal-selector="edit-title-0-value"]').fill('Automatic_Creation_Of_First_Event02');
  await page.locator('[name="field_meta_keywords[0][value]"]').fill('Meta');
  await page.locator('[name="field_meta_description[0][value]"]').fill('Description of Meta Keywords');
  await page.locator('#edit-field-description-0-value').fill('description as per the title ');
  await page.locator('#edit-field-buyer-s-journey').click();
  await page.locator('[name="field_buyer_s_journey"]').selectOption('Awareness');
  await page.locator('[name="field_form_cta_text[0][value]"]').fill('Unique_form_1');
  // Image upload intentionally left blank - user should place image into tests/UploadImages and update filename
  // await page.locator('[name="field_event_image-media-library-open-button"]').setInputFiles('tests/UploadImages/yourImage.png');
  await page.locator('#field-events-events-add-more').click();
  await page.locator('[data-drupal-selector="edit-field-events-0-subform-field-events-welcome-page-0-value"]').fill('Welcome to automatic creation of this page');
  await page.locator('[data-drupal-selector="edit-field-events-0-subform-field-events-thank-you-page-0-value"]').fill('Welcome to Thank you page');
  await page.locator('#edit-field-event-country').selectOption('India');
  await page.locator('#edit-submit').click();
  await expect(page).toHaveTitle(/Event/);
});
