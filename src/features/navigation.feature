Feature: EPAM website navigation

  Background:
    Given I am on the EPAM home page

  Scenario: Home page has the correct title
    Then the page title should be "EPAM | Software Engineering & Product Development Services"

  Scenario: Burger menu opens
    When I open the burger menu
    Then the burger menu content should be displayed

  Scenario Outline: Navigate to a section from the top navigation: <link>
    When I click the "<link>" navigation link
    Then the page title should be "<title>"

    Examples:
      | link      | title                                                  |
      | /services | Services \| EPAM                                       |
      | /careers  | Explore Professional Growth Opportunities \| EPAM Careers |
      | /about    | One of the Fastest-Growing Public Tech Companies \| About EPAM |
      