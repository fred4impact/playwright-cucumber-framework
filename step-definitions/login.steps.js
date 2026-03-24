const { Given, When, Then } = require('@cucumber/cucumber');
const { LoginPage } = require('../pages/login.page');

When('user logs in with registered account password {string}', async function (password) {
  if (!this.generatedEmail) {
    throw new Error(
      'Missing this.generatedEmail. Run the registration steps first so the email can be captured.'
    );
  }

  const loginPage = new LoginPage(this.page);
  await loginPage.navigate();
  await loginPage.login(this.generatedEmail, password);
});

Then('user should be logged in successfully', async function () {
  const loginPage = new LoginPage(this.page);
  await loginPage.verifyLoggedIn();
});

