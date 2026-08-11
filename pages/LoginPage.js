
class LoginPage{

        //Page specific class

       // 1)constructor method - initialize the object or class variables
       //2) inside constructer method we have to define locatorys 
    
           //page object repository (element located using x path)
             //page operation method
           // constructor function

     constructor(page){

        this.page= page;
        this.usernameInput=page.locator("//input[@id='userName']");
        this.passwordInput=page.locator("//input[@id='password']");
        this.loginButton=page.locator("//button[text()='Login']");

     }


//3) operation method

//i. Navigate to log in page

   async navigateToLogin(){

    //await this.page.goto("/login");
    await this.page.goto("https://demoqa.com/login");
   }

//ii. log in with valid user name and password

async login(username, password) {

    await this.usernameInput.fill(username); 
    await this.passwordInput.fill(password); 
    await this.loginButton.click(); 
}
}
//we want to use it to write test code under tests folder
module.exports = {LoginPage};




