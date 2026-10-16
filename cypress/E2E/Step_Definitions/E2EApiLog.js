
import { Given, When, Then } from '@badeball/cypress-cucumber-preprocessor';
import CheckoutObjects from '../Page_Objects/endToEndPageObjects';


Given('I am logged in through API and on the home page', () => {

    cy.loginAPI();

    cy.visit('https://demowebshop.tricentis.com/');

    cy.contains('Log out').should('be.visible');

});


When('I proceed to checkout using the shopping cart', () => {

    cy.get(CheckoutObjects.shoppingCartLink).click();

    cy.get('.cart-item-row')
        .should('have.length.greaterThan', 0);

    cy.get(CheckoutObjects.termsCheckbox).check();

    cy.get(CheckoutObjects.checkoutButton).click();

});


When('I fill in the billing and shipping address', () => {

    cy.get(CheckoutObjects.billingAddressSelect)
        .select('New Address');

    cy.get(CheckoutObjects.billingFirstName)
        .should('be.visible')
        .clear()
        .type('Test');

    cy.get(CheckoutObjects.billingLastName)
        .clear()
        .type('User');

    cy.get(CheckoutObjects.billingEmail)
        .clear()
        .type('testuser@example.com');

    cy.get(CheckoutObjects.billingCountry)
        .select('Tunisia');

    cy.get(CheckoutObjects.billingCity)
        .type('Tunis');

    cy.get(CheckoutObjects.billingAddress)
        .type('Test Street');

    cy.get(CheckoutObjects.billingZipCode)
        .type('1000');

    cy.get(CheckoutObjects.billingPhone)
        .type('12345678');

    cy.get(CheckoutObjects.billingContinue).click();

    cy.get(CheckoutObjects.shippingContinue)
        .should('be.visible')
        .click();

});


When('I choose {string} as the payment method', (paymentMethod) => {

   
    cy.get(CheckoutObjects.shippingMethod)
        .first()
        .check({ force: true });

    cy.get(CheckoutObjects.shippingContinueButton).click();

    
    cy.contains('label', paymentMethod, { matchCase: false })
        .click();

    cy.get(CheckoutObjects.paymentContinueButton).click();

    
    cy.get(CheckoutObjects.paymentInfoContinue).click();

});


When('I confirm the order', () => {

    cy.get(CheckoutObjects.confirmOrderButton)
        .should('be.visible')
        .click();

});


Then('I should see the order confirmation message', () => {

    cy.url().should('include', '/checkout/completed');

    cy.get(CheckoutObjects.orderConfirmation)
        .should('be.visible')
        .and('contain.text', 'Your order has been successfully processed');

});

