// src/pageobjects/base.page.js

class BasePage {
  async open(path = "/") {
    await browser.url(path);
  }
}

module.exports = BasePage;
