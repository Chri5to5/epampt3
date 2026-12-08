/**
 * 1. visit www.epam.com
 * 2. validate the page's title
 */

const homepage = require("../po/pages/home-page");

describe("first e2e test suite", () => {
  beforeEach(async () => {
    await homepage.open();
  });

  it("should open www.epam.com", async () => {
    await expect(browser).toHaveTitle("EPAM | Software Engineering & Product Development Services");
  });

  it("should open burger menu",  async () => {
    await homepage.header.openBurgerMenu();
    await expect(homepage.header.burgerContent).toBeDisplayed();
  });

  it("should navigate to services page", async () => {
    await homepage.header.goTo("/services");
    await expect(browser).toHaveTitle("Services | EPAM");
  });

  it("should navigate to careers page", async () => {
    await homepage.header.goTo("/careers");
    await expect(browser).toHaveTitle("Explore Professional Growth Opportunities | EPAM Careers");
  });

  it("should navigate to about page", async () => {
    await homepage.header.goTo("/about");
    await expect(browser).toHaveTitle("One of the Fastest-Growing Public Tech Companies | About EPAM");
  });
});
