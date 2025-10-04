import { test} from '@playwright/test';

test('Browser Context test', async ({page})=>
{
    // Go to specified URL
    await page.goto('https://origin-stage-drupal.quest.com/user/login');
    await page.waitForTimeout(1000);
    // Username
    await page.locator('//*[@autocomplete="username"]').fill('akshat@bounteous.com');
    await page.waitForTimeout(100);
    // Password
    await page.locator('//*[@type="password"]').fill('Akshat@123');
    await page.waitForTimeout(1000);  
    // Login Button
    await page.locator('//*[@value="Log in"]').click();
    await page.waitForTimeout(100);
    // Content Click
    await page.locator('//*[@class="toolbar-icon toolbar-icon-system-admin-content"]').dblclick();
    await page.waitForTimeout(100);
    // Enter Title you wish to select
    await page.locator('//*[@name="title"]').fill('Analyst_Report_Localize_Title123');
    await page.waitForTimeout(100);
    // Content Type = Event Selection 
    await page.locator('//*[@data-drupal-selector="edit-type"]').click();
    await page.waitForTimeout(3000);
    const dropDownList = page.locator('//*[@data-drupal-selector="edit-type"]');
    dropDownList.selectOption('Document');
    await page.waitForTimeout(1000);
    await page.locator('//*[@id="edit-submit-content"]').click();
    await page.waitForTimeout(1000);
    await page.locator("//a[normalize-space()='Analyst_Report_Localize_Title123']").click();
    await page.waitForTimeout(1000);
    await page.locator('//*[@name="business_email"]').fill('akshat@bounteous.com');
    await page.waitForTimeout(2000);
    await page.locator('//*[@id="edit-actions"]').click();
    await page.waitForTimeout(1000);
    await page.locator('//*[@data-drupal-selector="edit-job-title"]').click();
    await page.waitForTimeout(1000);
    const JobTitleList = page.locator('//*[@data-drupal-selector="edit-job-title"]')
    await JobTitleList.selectOption('Developer');
    await page.waitForTimeout(1000);
})