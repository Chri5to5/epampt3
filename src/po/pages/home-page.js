// src/pageobjects/home.page.js

const BasePage = require("./base-page");
const header = require("../components/header-component");

class HomePage extends BasePage {
  get header() { return header; }

  async open() {
    await super.open("/");
  }
}

module.exports = new HomePage();
