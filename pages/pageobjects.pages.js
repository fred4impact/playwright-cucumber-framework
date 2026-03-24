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
    this.alertMsg = '.alert-danger';
    this.fieldError = '.text-danger';
  }

  async navigate() {
    await this.page.goto(`${process.env.BASE_URL}/index.php?route=account/register`);
  }

  async fillForm(firstName, lastName, telephone, password) {
    const pwd = password || process.env.PASSWORD;

    if (firstName) await this.page.fill(this.firstName, firstName);
    if (lastName) await this.page.fill(this.lastName, lastName);
    if (telephone) await this.page.fill(this.telephone, telephone);

    const email = faker.internet.email();
    await this.page.fill(this.email, email);

    await this.page.fill(this.password, pwd);
    await this.page.fill(this.confirmPassword, pwd);

    // Return the generated email so later steps (e.g. login) can reuse it.
    return email;
  }

  async acceptPrivacy() {
    // OpenCart often renders the privacy agreement as a checkbox tied to a label text.
    // Use a robust fallback strategy to avoid timeouts when the checkbox isn't interactable.
    const CHECK_TIMEOUT_MS = 2000;
    const CLICK_TIMEOUT_MS = 2000;
    const checkbox = this.page.locator(
      'input[name="agree"], input#agree, input[type="checkbox"][name="agree"]'
    );

    try {
      if ((await checkbox.count()) > 0) {
        // Prefer check(); it waits for the element to be ready.
        await checkbox.first().check({ timeout: CHECK_TIMEOUT_MS });
        return;
      }
    } catch {
      // If check() times out or fails, try a forced click.
      try {
        await checkbox.first().click({ timeout: CLICK_TIMEOUT_MS, force: true });
        return;
      } catch {
        // Fall through to label click below.
      }
    }

    // Fallback: click the label text associated with the privacy checkbox.
    const label = this.page.getByText(
      /I have read and agree to the Privacy Policy|Privacy Policy/i,
      { exact: false }
    );
    await label.first().click({ timeout: CLICK_TIMEOUT_MS, force: true });
  }

  async clickContinue() {
    await this.page.click(this.continueBtn);
  }

  async verifyResult(expectedResult) {
    const expected = expectedResult.trim();

    if (expected === 'success') {
      await expect(this.page.locator(this.successMsg))
        .toHaveText('Your Account Has Been Created!');
    } else {
      const alert = this.page.locator(this.alertMsg);
      const fieldErrors = this.page.locator(this.fieldError);

      const alertText = await alert.textContent().catch(() => '');
      const fieldText = await fieldErrors.first().textContent().catch(() => '');

      // Normalize whitespace so messages with trailing spaces still match.
      const combinedText = `${alertText} ${fieldText}`.replace(/\s+/g, ' ').trim();

      await expect(combinedText).toContain(expected);
    }
  }
}

module.exports = { RegisterPage };