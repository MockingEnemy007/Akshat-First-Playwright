import { test} from '@playwright/test';

test('GetBy', async ({page})=>{
    // Go to specified required URL
    await page.goto("https://rahulshettyacademy.com/angularpractice/");
    // Click on the element with text "Name"
    await page.locator('//*[@name="name"]').first().fill('Akshat Arora');
    // Click on the element with text "Email"
    await page.locator('//*[@name="email"]').fill('officialakshat07@gmail.com');
    // Click on the element with text "Password"
  //  await page.locator('//*[@placeholder="Password"]').fill('Akshat@1');   

    //                    OR , Get element by Placeholder
    await page.getByPlaceholder('Password').fill('Akshat@1');
    // Check the checkbox with text "Check me out if you Love Angular"
    await page.locator('//*[@id="exampleCheck1"]').check();
    // Select Gender as Male from the static dropdown
    const GenderDropdown = page.locator('//*[@id="exampleFormControlSelect1"]');
    await GenderDropdown.selectOption('Male');
    // Fill Employment Status as "Yes"
    await page.locator('//*[@value="option2"]').check();
    // Select Date of Birth as 16th Oct 1997
 //   await page.locator('//*[@name="bday"]').fill('16 Oct 1997');
    // Click on the Submit button   
    await page.locator('//*[@type="submit"]').click();  
  //   Verify that "Success! The Form has been submitted successfully!."" is displayed
    await page.getByText('Success! The Form has been submitted successfully!').isVisible(); 
    // Click on Shop using Get by Role
    await page.getByRole('link', {name: 'Shop'}).click();
    // Click on Link which contains "Nokia Edge"
    await page.getByRole('link', {name: 'Nokia Edge'}).click();
    await page.waitForTimeout(4000);

    

        

})