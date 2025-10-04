import { expect, test} from '@playwright/test';



test('Child Window handle', async ({browser})=>{
    const context = await browser.newContext();
    const page = await context.newPage();
    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
    const DocumentLink = page.locator('//*[@class="blinkingText"]');
    await DocumentLink.click();
    const [newPage] = await Promise.all([

    context.waitForEvent('page'),
    DocumentLink.click(),
    ])
// suppose if we want to get the text of the new page - mention location and print it with console.log
const text = await newPage.locator(".red").textContent();
console.log(text);
// suppose if we want half text before @ , ex - rahulshetty@practise.com - rahulshetty + practise.com 
const splitText = text.split("@");
console.log(splitText[0] + splitText[1]);
})

test.only('Client App Login E2E Test', async ({page})=>{

    // Go to specified required URL
    const ProductName = 'ZARA COAT 3';
    const Products = page.locator(".card-body b");
    await page.goto('https://rahulshettyacademy.com/client');
    await page.locator('//*[@type="email"]').fill('officialakshat07@gmail.com')
    await page.locator('//*[@id="userPassword"]').fill('Akshat@1');
    await page.locator('//*[@id="login"]').click(); 
    await page.waitForTimeout(9000);
    await page.waitForLoadState('networkidle');
 //   const titles = await page.locator('.card-body b').allTextContents();
 //   console.log(titles);    
//    Products.count();
    
    // Find the zara product and add it to cart
 //   for (let i = 0; i < await Products.count(); i++) {
//            if (await Products.nth(i).textContent() === 'ZARA COAT 3') {
//                await page.locator('.card-body button').nth(i).click();{
                // add to cart button
//                await Products.nth(i).locator("text=Add to Cart");
 //               await page.waitForTimeout(4000);
 //               break;
//            }
 //       }
 //                                          OR 
 
    await page.locator(".card-body b").first().waitFor();
    await page.locator(".card-body").filter({hasText: ProductName}).locator("text=Add to Cart").click(); 
    await page.waitForTimeout(2000);
    // Click on Cart Icon
    await page.locator('//*[@routerlink="/dashboard/cart"]').click();
    // wait for the cart page to load
    await page.locator('h3:has-text("ZARA COAT 3")').waitFor();
    // Verify that ZARA coat 3 is present in the cart
    const cartItems = await page.locator('h3:has-text("ZARA COAT 3")').isVisible();
    expect(cartItems).toBeTruthy();
    // Click on Checkout Button
    await page.locator('button:has-text("Checkout")').click();
    //  Find Element having text "Select Country" and select "India" from the dropdown
    await page.locator('input[placeholder="Select Country"]').click();
    await page.locator('input[placeholder="Select Country"]').fill('India');
    await page.waitForTimeout(1000);
    // Confirm that "officialakshat07@gmail.com" is present in Shipping Information
    const shippingInfo = await page.locator('h4:has-text("officialakshat07@gmail.com")').first().isVisible();
    expect(shippingInfo).toBeFalsy(); 
})



            
     
        
    


