
Feature: End To End Purchase with API Authentication

  Scenario: Buy a Product after API login

    Given I am logged in through API and on the home page
    When I add a random product to the cart
    And I proceed to checkout using the shopping cart
    And I fill in the billing and shipping address
    And I choose "Cash On Delivery" as the payment method
    And I confirm the order
    Then I should see the order confirmation message
    And an order number is displayed
    And the order appears in my order history
