import { test} from '@playwright/test';

test('Browser Context test', async ({page})=>
{
    // Go to specified required URL
     await page.goto('https://rahulshettyacademy.com/client');
     await page.waitForTimeout(2000);
     // Find the register here button and click on it ( locator - CSS - .classname as classname was present)
     await page.locator('//*[@class="text-reset"]').click();
     await page.waitForTimeout(1000);
     // Find first name and fill first name iputs , locator - Xpath this time //*[@key="value"]
     await page.locator('//*[@type="firstName"]').fill('Akshat1');
     await page.waitForTimeout(1000);
     //Find last name and fill last name in it , Xpath 
     await page.locator('//*[@type="lastName"]').fill('Arora1');
     await page.waitForTimeout(1000);
     // Find email field and fill inputs , X-path
     await page.locator('//*[@id="userEmail"]').fill('officialakshat07@gmail.com');
     await page.waitForTimeout(1000);
     // Find Phone number field and fill number in it , X-path
     await page.locator('//*[@id="userMobile"]').fill('1234567891');
     await page.waitForTimeout(1000);
     //Find occupation field and click on it
     await page.locator('//*[@formcontrolname="occupation"]').click();
     await page.waitForTimeout(1000);
    //Now select the option you chooseto set 
     const dropDownList = page.locator('//*[@formcontrolname="occupation"]');
     dropDownList.selectOption('Engineer');
     // Find gender field and choose RB - Male , X-path
     await page.locator('//*[@value="Male"]').click();
     await page.waitForTimeout(1000);
     // Find password field and fill password of your choice , X-path
     await page.locator('//*[@id="userPassword"]').fill('Akshat@1');
     await page.waitForTimeout(1000);
     //Find confirm password field and paste the same password , X-path
     await page.locator('//*[@id="confirmPassword"]').fill('Akshat@1');
     await page.waitForTimeout(1000);
     //Find the checkbox and check it , Using.check
     await page.locator('//*[@type="checkbox"]').check();
     await page.waitForTimeout(1000);
     //Find the register button and click on it ,X-path
     await page.locator('//*[@type="submit"]').click();
     await page.waitForTimeout(1000);





})
