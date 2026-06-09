# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: booksStore.spec.js >> Verify Login and Books Page Dashboard on Local Chrome
- Location: tests\booksStore.spec.js:6:5

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: locator.fill: Test timeout of 30000ms exceeded.
Call log:
  - waiting for getByPlaceholder('UserName')

```

# Page snapshot

```yaml
- generic [ref=e2]:
  - banner [ref=e3]:
    - link [ref=e4] [cursor=pointer]:
      - /url: https://demoqa.com
      - img [ref=e5]
  - generic [ref=e7]:
    - link "Selenium Online Training" [ref=e9] [cursor=pointer]:
      - /url: https://www.toolsqa.com/selenium-training/
      - img "Selenium Online Training" [ref=e10]
    - generic [ref=e12]:
      - link "Elements" [ref=e13] [cursor=pointer]:
        - /url: /elements
        - generic [ref=e15]:
          - img [ref=e18]
          - heading "Elements" [level=5] [ref=e21]
      - link "Forms" [ref=e22] [cursor=pointer]:
        - /url: /forms
        - generic [ref=e24]:
          - img [ref=e27]
          - heading "Forms" [level=5] [ref=e31]
      - link "Alerts, Frame & Windows" [ref=e32] [cursor=pointer]:
        - /url: /alertsWindows
        - generic [ref=e34]:
          - img [ref=e37]
          - heading "Alerts, Frame & Windows" [level=5] [ref=e40]
      - link "Widgets" [ref=e41] [cursor=pointer]:
        - /url: /widgets
        - generic [ref=e43]:
          - img [ref=e46]
          - heading "Widgets" [level=5] [ref=e50]
      - link "Interactions" [ref=e51] [cursor=pointer]:
        - /url: /interaction
        - generic [ref=e53]:
          - img [ref=e56]
          - heading "Interactions" [level=5] [ref=e59]
      - link "Book Store Application" [ref=e60] [cursor=pointer]:
        - /url: /books
        - generic [ref=e62]:
          - img [ref=e65]
          - heading "Book Store Application" [level=5] [ref=e68]
  - contentinfo [ref=e69]:
    - generic [ref=e70]: © 2013-2026 TOOLSQA.COM | ALL RIGHTS RESERVED.
```

# Test source

```ts
  1  | 
  2  | // class LoginPage{
  3  | 
  4  | //         //Page specific class
  5  | 
  6  | //        // 1)constructor method - initialize the object or class variables
  7  | //        //2) inside constructer method we have to define locatorys 
  8  |     
  9  | //            //page object repository (element located using x path)
  10 | //              //page operation method
  11 | //            // constructor function
  12 | 
  13 | //      constructor(page){
  14 | 
  15 | //         this.page= page;
  16 | //         this.usernameInput=page.locator("//input[@id='userName']");
  17 | //         this.passwordInput=page.locator("//input[@id='password']");
  18 | //         this.loginButton=page.locator("//button[text()='login']");
  19 | 
  20 | //      }
  21 | 
  22 | 
  23 | // //3) operation method
  24 | 
  25 | // //i. Navigate to log in page
  26 | 
  27 | //    async navigateToLogin(){
  28 | 
  29 | //     //await this.page.goto("/login");
  30 | //     await this.page.goto("https://demoqa.com");
  31 | //    }
  32 | 
  33 | // //ii. log in with valid user name and password
  34 | 
  35 | // async login(username, password) {
  36 | 
  37 | //     await this.usernameInput.fill(username); 
  38 | //     await this.passwordInput.fill(password); 
  39 | //     await this.loginButton.click(); 
  40 | // }
  41 | // }
  42 | // //we want to use it to write test code under tests folder
  43 | // module.exports = {LoginPage};
  44 | 
  45 | 
  46 | 
  47 | export class LoginPage {
  48 | 
  49 |      constructor(page){
  50 |         this.page = page;
  51 |         
  52 |         // Playwright Best Practice: Use semantic locators instead of XPath
  53 |         this.usernameInput = page.getByPlaceholder('UserName');
  54 |         this.passwordInput = page.getByPlaceholder('Password');
  55 |         this.loginButton = page.getByRole('button', { name: 'Login', exact: true });
  56 |      }
  57 | 
  58 |    async navigateToLogin(){
  59 |       // FIX: Route specifically to the login screen on DemoQA
  60 |       await this.page.goto("https://demoqa.com");
  61 |       await this.page.waitForLoadState('networkidle');
  62 |    }
  63 | 
  64 |    async login(username, password) {
> 65 |       await this.usernameInput.fill(username); 
     |                                ^ Error: locator.fill: Test timeout of 30000ms exceeded.
  66 |       await this.passwordInput.fill(password); 
  67 |       await this.loginButton.click(); 
  68 |    }
  69 | }
  70 | 
```