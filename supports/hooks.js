const { Before, After, Status } = require('@cucumber/cucumber');
const fs = require('fs');
const path = require('path');

Before(async function () {
  await this.init();
});

After(async function (scenario) {
  const status = scenario?.result?.status;

  if (status === Status.FAILED) {
    // If browser/page setup fails, avoid masking the original error.
    if (this.page) {
      try {
        const screenshotsDir = path.join('reports', 'screenshots');
        fs.mkdirSync(screenshotsDir, { recursive: true });

        const screenshotPath = path.join(screenshotsDir, `${Date.now()}.png`);
        await this.page.screenshot({ path: screenshotPath, fullPage: true });

        const image = fs.readFileSync(screenshotPath);
        this.attach(image, 'image/png');
      } catch {
        // Ignore screenshot errors so we keep the original failure reason.
      }
    }
  }

  if (this.browser) {
    await this.close();
  }
});