const { Given, When, Then } = require('@cucumber/cucumber');
const { RegisterPage } = require('../pages/register.page');

let registerPage;

Given('user navigates to registration page', async function () {
  registerPage = new RegisterPage(this.page);
  await registerPage.navigate();
});

When('user enters registration details', async function () {
  await registerPage.fillForm();
});

When('user accepts privacy policy', async function () {
  await registerPage.acceptPrivacy();
});

When('user clicks continue', async function () {
  await registerPage.clickContinue();
});

Then('account should be created successfully', async function () {
  await registerPage.verifySuccess();
});