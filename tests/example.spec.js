
const {test, expect} = require('@playwright/test');

test ("has Title and can navigate to get started",async({page})=>{
    
await page.goto('https://playwright.dev/')
});

