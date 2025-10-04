import { expect, test} from '@playwright/test';
test.use({
    viewport: null})
test('Browser Context test', async ({page})=>
{
    await page.goto('https://origin-stage-drupal.quest.com/user/login');
    await page.waitForTimeout(100);
    await page.locator('//*[@autocomplete="username"]').fill('akshat@bounteous.com');
    await page.waitForTimeout(100);
    await page.locator('//*[@type="password"]').fill('Akshat@123');
    await page.waitForTimeout(1000);  
    await page.locator('//*[@value="Log in"]').click();
    await page.waitForTimeout(100);
    await page.locator('//*[@class="toolbar-icon toolbar-icon-system-admin-content"]').click();
    await page.waitForTimeout(100);
    await page.locator('//*[@class="button button--action button--primary"]').click();
    await page.waitForTimeout(100);
    await page.locator("//a[@class='admin-item__link'][normalize-space()='Event']").click();
    await page.waitForTimeout(300);
    // Click on language Dropdown
  //  await page.locator('//*[@id="edit-field-language"]').click();
 //   await page.waitForTimeout(3000);
    // Click on language dropdown and Select English Option
 //   (page.locator('//*[@data-drupal-selector="edit-field-language"]')).selectOption('English'); 
 //   await page.waitForTimeout(2000);
  // Fill Localized Title
  //  await page.locator('//*[@id="edit-field-localized-title-0-value"]').fill('Automatic_Event_Creation02');
  //  await page.waitForTimeout(1000);
      // Select Dropdown from  Event Type
   const EventTypeList = page.locator('//*[@id="edit-field-event-type"]');
   await EventTypeList.selectOption('Events and Seminars');
    //  Fill Document ID
    await page.locator('//*[@id="edit-field-document-id-0-value"]').fill('Doc_Ref_Id');
    await page.waitForTimeout(100);
    // Fill Englishname field
    await page.locator('//*[@name="field_english_name[0][value]"]').fill('Event_10_07');
    await page.waitForTimeout(100);
    // Fill Rel Caonical
    await page.locator('//*[@name="field_rel_canonical[0][value]"]').fill('Event_10_07');
    await page.waitForTimeout(100);
    // Fill the checkbox as per the requirement
    await page.locator('//*[@id="edit-field-public-sector-value"]').check();
    await page.waitForTimeout(100);
    // Fill Title of the Event
    await page.locator('//*[@data-drupal-selector="edit-title-0-value"]').fill('Event_10_07');
    await page.waitForTimeout(1000);
    //Fill Meta Keywords if any 
  //  await page.locator('//*[@name="field_meta_keywords[0][value]"]').fill('Meta');
 //   await page.waitForTimeout(1000);
    // Fill Meta Description
 //   await page.locator('//*[@name="field_meta_description[0][value]"]').fill('Description of Meta Keywords');
 //   await page.waitForTimeout(1000);
    // Fill Description field
    await page.locator('//*[@id="edit-field-description-0-value"]').fill('description as per the title ');
    await page.waitForTimeout(1000);
    // Fill Buyer's Journey
    await page.locator('//*[@id="edit-field-buyer-s-journey"]').click();
    await page.waitForTimeout(1000);
   //Select Buyers journey Static Dropdown
    const BuyersJourneyList = page.locator('//*[@name="field_buyer_s_journey"]');
    BuyersJourneyList.selectOption('Awareness');
    await page.waitForTimeout(100);
    // Form CTA text
    await page.locator('//*[@name="field_form_cta_text[0][value]"]').fill('Unique_form_1');
    await page.waitForTimeout(1000);
    // Image selector 
  //  const ImageHandler = page.locator('//*[@id="edit-field-event-image-open-button"]');
  //  await ImageHandler.setInputFiles('tests/UploadImages/Upload-1.png');
    // Add Events to provide additional info for welcome and thankyou page
    await page.locator('//*[@id="field-events-events-add-more"]').click();
    await page.waitForTimeout(1000);
    // Add more info for Events Welcome Page
    await page.locator('//*[@data-drupal-selector="edit-field-events-0-subform-field-events-welcome-page-0-value"]').fill('Welcome to automatic creation of this page');
    await page.waitForTimeout(1000);
    // Add more info for Events Thank you Page
    await page.locator('//*[@data-drupal-selector="edit-field-events-0-subform-field-events-thank-you-page-0-value"]').fill("Welcome to Thank you page");
    await page.waitForTimeout(100);
    // Click on Events List
  //  await page.locator('//*[@id="edit-field-events-0-subform-field-events-list-0-target-id--yMu-Ag4v6u0"]').click();
 //   await page.waitForTimeout(1000);
    // Select Option from drop-down
 //   const EventList = page.locator('//*[@id="edit-field-events-0-subform-field-events-list-0-target-id--yMu-Ag4v6u0"]');
 //   EventList.selectOption('How Microsoft Teams is Driving User Adoption | Quest');
 //   await page.waitForTimeout(1000);
    const EventCountryList =  page.locator('//*[@id="edit-field-event-country"]');
    await  EventCountryList.selectOption('India');
    await page.waitForTimeout(100);
    // Submit Button 
    await page.locator('//*[@id="edit-submit"]').click();
    await page.waitForTimeout(100);
})