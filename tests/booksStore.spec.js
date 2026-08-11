
//modified comment
// @ts-check
import { test, expect } from '@playwright/test';
const {LoginPage}=require('../pages/LoginPage');
const {BooksPage}=require('../pages/BooksPage');

test ('Verify Login and Books Page Dashboard on Local Chrome', async ({page}) =>{

//create object of log in page class

const loginPage = new LoginPage(page)
const booksPage = new BooksPage(page);

// Fetch credentials securely 
// loaded via dotenv process
const username=process.env.USER_NAME;
const password=process.env.PASSWORD;

//await page.waitForTimeout(3000);
// Execution Flow

    await loginPage.navigateToLogin();
    //await loginPage.login(username,password)
    await loginPage.login(username,password);
   // await loginPage.login('aarti1', 'Welcome@12345'); 

   //await page.waitForTimeout(3000);

// Post-Login Validations
      //await page.waitForTimeout(3000);
      const displayedUser =await booksPage.getUserNameText();
      const logOutBUttonTitle=await booksPage.getLogOutbuttonTitle();

    // add asserstions 

       expect(displayedUser).toBe(username);
      expect(logOutBUttonTitle).toBe("Logout");
  


  
});

