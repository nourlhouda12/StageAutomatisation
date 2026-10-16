Feature: Comprae products feature


    Scenario: Login, add multiple items to compare and verify their details

        Given I am on the login page
        When I enter valid credentials
        Then I should be Logged In
        When I add the following products to compare list
            | product_name     |
            | 14.1-inch Laptop |
            | Simple Computer  |
        Then I should be navigated to the compare products page
        And the compare products page should display the following products and their prices
            | product_name     | price   |
            | 14.1-inch Laptop | 1590.00 |
            | Simple Computer  | 800.00  |