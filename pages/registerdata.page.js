const { expect } = require('@playwright/test');
const { faker } = require('@faker-js/faker');

class RegisterPage {
  constructor(page) {
    this.page = page;

    this.firstName = '#input-firstname';
    this.lastName = '#input-lastname';
    this.email = '#input-email';
    this.telephone = '#input-telephone';
    this.password = '#input-password';
    this.confirmPassword = '#input-confirm';
    this.privacyPolicy = 'input[name="agree"]';
    this.continueBtn = 'input[value="Continue"]';
    this.successMsg = '#content h1';
  }

  async navigate() {
    await this.page.goto(`${process.env.BASE_URL}/index.php?route=account/register`);
  }

  async fillForm(firstName, lastName, telephone) {
    const password = process.env.PASSWORD;

    await this.page.fill(this.firstName, firstName);
    await this.page.fill(this.lastName, lastName);
    await this.page.fill(this.email, faker.internet.email()); // still dynamic
    await this.page.fill(this.telephone, telephone);
    await this.page.fill(this.password, password);
    await this.page.fill(this.confirmPassword, password);
  }

  async acceptPrivacy() {
    await this.page.check(this.privacyPolicy);
  }

  async clickContinue() {
    await this.page.click(this.continueBtn);
  }

  async verifySuccess() {
    await expect(this.page.locator(this.successMsg))
      .toHaveText('Your Account Has Been Created!');
  }
}

module.exports = { RegisterPage };