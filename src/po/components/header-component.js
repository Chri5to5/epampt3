// src/pageobjects/components/header.component.js

class HeaderComponent {
  get burgerButton() { return $(".hamburger-menu__button"); }
  get burgerContent() { return $("//div[@class='header__content']"); }

  navLink(href) {
    return $(`.top-navigation__item-link.js-op[href="${href}"]`);
  }

  async openBurgerMenu() {
    await this.burgerButton.click();
  }

  async goTo(href) {
    await this.navLink(href).click();
  }
}

module.exports = new HeaderComponent();