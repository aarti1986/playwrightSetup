
const { test, expect } = require('@playwright/test')

test.skip("Log in Test", async ({ page }) => {

    console.log("======== Executing before each Test =======!")

    console.log("Loginig in to the application !")

})

test.fixme("Fund Transfer", async ({ page }) => {

    console.log("Transfering the Fund  !")

})

test("Open FD ", async ({ page }) => {

    console.log("Opening the FD  !")


})





