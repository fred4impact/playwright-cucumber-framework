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

  async fillForm() {
    const password = process.env.PASSWORD;

    await this.page.fill(this.firstName, faker.person.firstName());
    await this.page.fill(this.lastName, faker.person.lastName());
    await this.page.fill(this.email, faker.internet.email());
    await this.page.fill(this.telephone, faker.phone.number('##########'));
    await this.page.fill(this.password, password);
    await this.page.fill(this.confirmPassword, password);
  }

  async acceptPrivacy() {
    const checkbox = this.page.locator('input[name="agree"], input#agree, input[type="checkbox"][name="agree"]');

    const CHECK_TIMEOUT_MS = 2000;
    const CLICK_TIMEOUT_MS = 2000;

    try {
      if ((await checkbox.count()) > 0) {
        await checkbox.first().check({ timeout: CHECK_TIMEOUT_MS });
        return;
      }
    } catch {
      try {
        await checkbox.first().click({ timeout: CLICK_TIMEOUT_MS, force: true });
        return;
      } catch {
        // fall through to label click
      }
    }

    const label = this.page.getByText(/I have read and agree to the Privacy Policy|Privacy Policy/i, { exact: false });
    await label.first().click({ timeout: CLICK_TIMEOUT_MS, force: true });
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