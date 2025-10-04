import {test} from '@playwright/test';

test('Browser Context test', async ({page})=>
{
    // go to URL specified
    await page.goto('https://origin-stage-drupal.quest.com/user/login');
    await page.waitForTimeout(1000);
    // Accept Cookies
    await page.locator('//*[@id="onetrust-accept-btn-handler"]').click();
    await page.waitForTimeout(100);
    // Username
    await page.locator('//*[@autocomplete="username"]').fill('akshat@bounteous.com');
    await page.waitForTimeout(100);
    // Password
    await page.locator('//*[@type="password"]').fill('Akshat@123');
    await page.waitForTimeout(100);  
    // Login
    await page.locator('//*[@value="Log in"]').click();
    await page.waitForTimeout(100);
    // Click on content 
    await page.locator('//*[@class="toolbar-icon toolbar-icon-system-admin-content"]').click();
    await page.waitForTimeout(100);
    // Click on Add Cotent Button
    await page.locator('//*[@class="button button--action button--primary"]').click();
    await page.waitForTimeout(100);
    // Click on Registration Content Type
    await page.locator("//a[@class='admin-item__link'][normalize-space()='Registration']").click();
    await page.waitForTimeout(300);
    // Click on Registration type 
    await page.locator('//*[@id="edit-field-form-type"]').click();
    await page.waitForTimeout(100);
    // Select Type of Registration 
    const RegistrationType = page.locator('//*[@id="edit-field-form-type"]');
    RegistrationType.selectOption('full_registration_req')
    await page.waitForTimeout(100);
    // Select Localized Title
    await page.locator('//*[@data-drupal-selector="edit-field-localized-title-0-value"]').fill('Automatic_Generation_Of_Full_Registration_Page');
    await page.waitForTimeout(100);
    // Select English Name
    await page.locator('//*[@name="field_english_name[0][value]"]').fill('Name_Generator');
    await page.waitForTimeout(100);
    // Select Document ID
    await page.locator('//*[@name="field_english_name[0][value]"]').fill('ID_Generator');
    await page.waitForTimeout(100);
    // Check  Checkbox 
    await page.locator('//*[@id="edit-field-hide-on-public-listings-value"]').check();
    await page.waitForTimeout(100);
    // Uncheck Checkbox
    await page.locator('//*[@id="edit-field-hide-on-public-listings-value"]').uncheck();
    await page.waitForTimeout(100);
    
 //   Assertion 
    await page.pause();

})