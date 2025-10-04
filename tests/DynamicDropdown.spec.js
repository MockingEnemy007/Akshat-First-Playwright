const {test,expect } =  require('@playwright/test')

test('Select dynamic dropdown demo', async ({page})=>{
    test.slow()

    await page.goto('https://www.yatra.com/');
    await page.waitForTimeout(2000);
    const departFrom = page.locator('#BE_flight_origin_city');
    await  departFrom.clear({delay: 1000});
    await  departFrom.pressSequentially('New', {delay: 1000});
    await page.locator('//*[@class="MuiBox-root css-offmes"]').getByRole("listitem").filter({hasText:'New York (JFK)'}).click();

})