const { Given, When, Then } = require("@wdio/cucumber-framework");
const homePage = require("../../po/pages/home-page");

Given("I am on the EPAM home page", async () => {
  await homePage.open();
});

When("I open the burger menu", async () => {
  await homePage.header.openBurgerMenu();
});

When("I click the {string} navigation link", async (link) => {
  await homePage.header.goTo(link);
});

Then("the page title should be {string}", async (title) => {
  await expect(browser).toHaveTitle(title);
});

Then("the burger menu content should be displayed", async () => {
  await expect(homePage.header.burgerContent).toBeDisplayed();
});
