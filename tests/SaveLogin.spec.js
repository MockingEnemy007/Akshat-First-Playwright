import {test} from "playwright/test"; 

test("facebook login", async ({browser}) =>
{
   const context = await browser.newContext({
        storageState: "./auth.json"
    })
    const page = await context.newPage();
    await page.goto("https://www.facebook.com/");
    await page.waitForTimeout(2000);
})