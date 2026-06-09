# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: booksStore.spec.js >> Verify Login and Books Page Dashboard on Local Chrome
- Location: tests\booksStore.spec.js:6:5

# Error details

```
Error: page.goto: Protocol error (Page.navigate): Cannot navigate to invalid URL
Call log:
  - navigating to "/login", waiting until "load"

```

# Test source

```ts
  1  | 
  2  | class LoginPage{
  3  | 
  4  |         //Page specific class
  5  | 
  6  |        // 1)constructor method - initialize the object or class variables
  7  |        //2) inside constructer method we have to define locatorys 
  8  |     
  9  |            //page object repository (element located using x path)
  10 |              //page operation method
  11 |            // constructor function
  12 | 
  13 |      constructor(page){
  14 | 
  15 |         this.page= page;
  16 |         this.usernameInput=page.locator("//input[@id='userName']");
  17 |         this.passwordInput=page.locator("//input[@id='password']");
  18 |         this.loginButton=page.locator("//button[text()='login']");
  19 | 
  20 |      }
  21 | 
  22 | 
  23 | //3) operation method
  24 | 
  25 | //i. Navigate to log in page
  26 | 
  27 |    async navigateToLogin(){
  28 | 
> 29 |     await this.page.goto("/login");
     |                     ^ Error: page.goto: Protocol error (Page.navigate): Cannot navigate to invalid URL
  30 |    }
  31 | 
  32 | //ii. log in with valid user name and password
  33 | 
  34 | async login(username, password) {
  35 | 
  36 |     await this.usernameInput.fill(aarti1); 
  37 |     await this.passwordInput.fill(Welcome12345); 
  38 |     await this.loginButton.click(); 
  39 | }
  40 | }
  41 | //we want to use it to write test code under tests folder
  42 | module.exports = {LoginPage};
  43 | 
```