const { expect } = require('@playwright/test');

class LoginPage {
  constructor(page) {
    this.page = page;

    // Typical OpenCart selectors.
    this.emailInput = '#input-email';
    this.passwordInput = '#input-password';
    this.loginButton = 'input[value="Login"], #button-login';

    // After successful login, the account header usually contains a logout link.
    this.logoutLink = 'a[href*="logout"]';
  }

  async navigate() {
    await this.page.goto(`${process.env.BASE_URL}/index.php?route=account/login`);
  }

  async login(email, password) {
    await this.page.fill(this.emailInput, email);
    await this.page.fill(this.passwordInput, password);
    await this.page.click(this.loginButton);
  }

  async verifyLoggedIn() {
    await expect(this.page.locator(this.logoutLink)).toBeVisible();
  }
}

module.exports = { LoginPage };

