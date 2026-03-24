// const { expect } = require('@playwright/test');

// class RegisterPage {
//   constructor(page) {
//     this.page = page;

//     // Locators
//     this.firstName = '#input-firstname';
//     this.lastName = '#input-lastname';
//     this.email = '#input-email';
//     this.telephone = '#input-telephone';
//     this.password = '#input-password';
//     this.confirmPassword = '#input-confirm';
//     this.privacyPolicy = 'input[name="agree"]';
//     this.continueBtn = 'input[value="Continue"]';
//     this.successMsg = '#content h1';
//   }

//   async navigate() {
//     await this.page.goto('https://ecommerce-playground.lambdatest.io/index.php?route=account/register');
//   }

//   async fillForm() {
//     await this.page.fill(this.firstName, 'John');
//     await this.page.fill(this.lastName, 'Doe');
//     await this.page.fill(this.email, `john${Date.now()}@test.com`);
//     await this.page.fill(this.telephone, '1234567890');
//     await this.page.fill(this.password, 'Password123');
//     await this.page.fill(this.confirmPassword, 'Password123');
//   }

//   async acceptPrivacy() {
//     await this.page.check(this.privacyPolicy);
//   }

//   async clickContinue() {
//     await this.page.click(this.continueBtn);
//   }

//   async verifySuccess() {
//     await expect(this.page.locator(this.successMsg))
//       .toHaveText('Your Account Has Been Created!');
//   }
// }

// module.exports = { RegisterPage };