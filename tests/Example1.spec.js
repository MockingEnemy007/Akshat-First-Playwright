import { test} from '@playwright/test';

test('Browser Context test', async ({page})=>
{
   // const context = await browser.newContext();
   // const page = await context.newPage();
    page.goto('https://origin-stage-drupal.quest.com/user/login');
  // to find the locator - we are using - await page.locator("").click()  
    await page.locator('//*[@autocomplete="username"]').fill('akshat@bounteous.com');
    await page.waitForTimeout(1000);
    await page.locator('//*[@type="password"]').fill('Akshat@123');
    await page.waitForTimeout(1000);  
    await page.locator('//*[@value="Log in"]').click();
    await page.waitForTimeout(1000);
    await page.locator('//*[@class="toolbar-icon toolbar-icon-system-admin-content"]').click();
    await page.waitForTimeout(1000);
    await page.locator('//*[@class="button button--action button--primary"]').click(); 
    await page.waitForTimeout(1000);
    await page.locator('//*[@id="block-claro-content"]/dl/div[4]/dt/a').click();
    await page.waitForTimeout(1000);
    await page.locator('//*[@data-drupal-selector="edit-field-document-type"]').click();
    await page.waitForTimeout(1000);
    await page.selectOption('//*[@id="edit-field-document-type"]',{index:1});
    await page.waitForTimeout(2000);
    await page.locator('//*[@data-drupal-selector="edit-field-document-type"]').click();
    await page.waitForTimeout(1000);
    await page.locator('//*[@id="edit-field-languages-0-target-id"]').fill('en');
    await page.waitForTimeout(1000);
    await page.locator('//*/ul[1]/li[1]/a[@class="ui-menu-item-wrapper"]').click();
    await page.waitForTimeout(1000);
    await page.locator('//*[@id="edit-field-languages-0-target-id"]').click();
    await page.waitForTimeout(2000);
    await page.locator('//*[@name="field_localized_title[0][value]"]').fill('Automatic-Creation-Content-AA');
    await page.waitForTimeout(1000);
    await page.locator('//*[@name="field_document_id[0][value]"]').fill('XETA-9780');
    await page.waitForTimeout(100);
    await page.locator('//*[@data-drupal-selector="edit-field-english-name-0-value"]').fill('MeztaTower');
    await page.waitForTimeout(100);
    await page.locator('//*[@data-drupal-selector="edit-field-rel-canonical-0-value"]').fill('NewCat01');
    await page.waitForTimeout(100);
    await page.locator('//*[@id="edit-field-hide-on-public-listings-value"]').check();
    await page.waitForTimeout(100);
    await page.locator('//*[@id="edit-field-abstract-0-value"]').fill('Sudo-Phi09');
    await page.waitForTimeout(100);
    await page.locator('//*[@id="edit-title-0-value"]').fill('aabbccdd');
    await page.waitForTimeout(1000);
    await page.locator('//*[@name="field_description[0][value]"]').fill('Mestox');
    await page.waitForTimeout(1000);
    await page.locator('//*[@id="edit-field-document-registration-link-directly-to-a-document"]').click();
    await page.waitForTimeout(100);
    //Select Form Type
    await page.locator('//*[@data-drupal-selector="edit-field-form-type-new"]');
    await page.waitForTimeout(100);
//  await page.selectOption('//*[@value="quest"]');
 // await page.waitForTimeout(100);
  //  await page.locator('field_media_image_alt_text[0][value]').fill('Text234');
//    await page.waitForTimeout(100);
   await page.locator('//*[@value="upload_a_document"]').click();
   await page.waitForTimeout(100);


});


