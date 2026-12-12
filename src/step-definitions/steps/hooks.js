const { Before, After } = require("@wdio/cucumber-framework");
const allureReporter = require("@wdio/allure-reporter").default;

Before({ name: 'console log' }, () => {
    return console.log('Before step hook executed');
});

After(async function ({ result }) {
  if (result.status === "FAILED") {
    const screenshot = await browser.takeScreenshot();
    allureReporter.addAttachment(
      "Screenshot on failure",
      Buffer.from(screenshot, "base64"),
      "image/png"
    );
  }
});
