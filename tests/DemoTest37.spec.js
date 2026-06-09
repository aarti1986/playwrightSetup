
const { test, expect } = require('@playwright/test')

//how to retries //playwright automatically retries

test("Log in Test", async ({ page }) => {

    console.log("======== Executing before each Test =======!")


    console.log("Loginig in to the application !")

})

test("Fund Transfer", async ({ page }) => {

    console.log("Transfering the Fund  !")

 await expect(10).toBe(20);

})

test("Open FD ", async ({ page }) => {

    console.log("Opening the FD  !")

 

})





