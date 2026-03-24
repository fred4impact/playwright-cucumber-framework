const { Given, When, Then } = require('@cucumber/cucumber');
const { RegisterPage } = require('../pages/pageobjects.pages');

When(
  'user enters registration details {string} {string} {string} {string}',
  async function (firstName, lastName, telephone, password) {
    const registerPage = new RegisterPage(this.page);
    this.generatedEmail = await registerPage.fillForm(
      firstName,
      lastName,
      telephone,
      password
    );
  }
);

When('user accepts privacy policy {string}', async function (privacy) {
  if (privacy === 'yes') {
    const registerPage = new RegisterPage(this.page);
    await registerPage.acceptPrivacy();
  }
});

Then('user should see {string}', async function (expectedResult) {
  const registerPage = new RegisterPage(this.page);
  await registerPage.verifyResult(expectedResult);
});