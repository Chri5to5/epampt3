/**
 * 1. visit www.epam.com
 * 2. validate the page's title
 */
describe("first e2e test suite", () => {

  it("should open www.epam.com", async () => {
    const expectedTitle = "EPAM | Software Engineering & Product Development Services";

    await browser.url("https://www.epam.com");
    await expect(browser).toHaveTitle(expectedTitle)
  })

  it("should open burger menu",  async () => {
    await browser.url("https://www.epam.com");
    await $(".hamburger-menu__button").click();
    await expect($("//div[@class='header__content']")).toBeDisplayed();
  })

  it("should navigate to services page", async () => {
    await browser.url("https://www.epam.com");
    const links = await $$('//a[contains(@class,"top-navigation__item-link") and contains(@class,"js-op") and @href="/services"]');
    await links[0].click();
    await expect(browser).toHaveTitle("Services | EPAM");
  })

  it("should navigate to careers page", async () => {
    await browser.url("https://www.epam.com");
    const links = await $$('.top-navigation__item-link.js-op[href="/careers"]');
    await links[0].click();
    await expect(browser).toHaveTitle("Explore Professional Growth Opportunities | EPAM Careers");
  })

  it("should navigate to about page", async () => {
    await browser.url("https://www.epam.com");
    const links = await $$('.top-navigation__item-link.js-op[href="/about"]');
    await links[0].click();
    await expect(browser).toHaveTitle("One of the Fastest-Growing Public Tech Companies | About EPAM");
  })
})