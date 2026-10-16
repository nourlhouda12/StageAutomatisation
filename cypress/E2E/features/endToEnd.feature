Feature: End 2 End
    Background: 
        Given I am on the login page
        When I enter valid credentials
        Then I should be Logged In
    Scenario: Complete an order with a randomly selected product
        Given I am on the home page
        When I add a random product to the cart
        And I go to the cart, agree to the terms and click checkout
        And I enter  billing and shipping address
        And I select the payment method "Cash on Delivery" and confirm the order
        Then I should see the order confirmation messsage
        And an order number is displayed
        And the order appears in my order history