
import { Given, When, Then } from '@badeball/cypress-cucumber-preprocessor'
import CheckoutObjects from '../Page_Objects/endToEndPageObjects'


Given(`I am on the home page`, () => {
    cy.visit(CheckoutObjects.url_env);

    cy.get(CheckoutObjects.productItems)            
        .should('be.visible');

});

When(`I add a random product to the cart`, () => {
    cy.visit('https://demowebshop.tricentis.com/books');
    cy.intercept('POST', '**/addproducttocart/catalog/**').as('addProductToCart');

    cy.get(CheckoutObjects.productItems).then(($products) => {
        const productsWithAddButton = $products.filter((_, product) =>
            product.querySelector(CheckoutObjects.addToCartButton)
        );

        expect(productsWithAddButton, 'products that can be added from the list')
            .to.have.length.greaterThan(0);

        const randomIndex = Math.floor(Math.random() * productsWithAddButton.length);

        cy.wrap(productsWithAddButton.eq(randomIndex))
            .find(CheckoutObjects.addToCartButton)
            .should('be.visible')
            .click();
    });

    cy.wait('@addProductToCart')
        .its('response.statusCode')
        .should('eq', 200);
});

When(`I go to the cart, agree to the terms and click checkout`, () => {
    cy.get(CheckoutObjects.shoppingCartLink)
        .click();

    cy.get('.cart-item-row')
        .should('have.length.greaterThan', 0);

    cy.get(CheckoutObjects.termsCheckbox)
        .check();

    cy.get(CheckoutObjects.checkoutButton)
        .click();
});

When(`I enter  billing and shipping address`, () => {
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

    cy.get(CheckoutObjects.billingContinue)
        .click();

    cy.get(CheckoutObjects.shippingContinue)
        .should('be.visible')
        .click();
});

When(`I select the payment method {string} and confirm the order`, (paymentMethod) => {
       // Shipping method
    cy.get(CheckoutObjects.shippingMethod)
        .first()
        .check({ force: true });

    cy.get(CheckoutObjects.shippingContinueButton)
        .click();

    // Payment method
    cy.contains('label', paymentMethod, { matchCase: false })
        .click();

    cy.get(CheckoutObjects.paymentContinueButton)
        .click();

    // Payment information
    cy.get(CheckoutObjects.paymentInfoContinue)
        .click();

    // Confirm order
    cy.get(CheckoutObjects.confirmOrderButton)
        .should('be.visible')
        .click();

});

Then(`I should see the order confirmation messsage`, () => {
     cy.url().should('include', '/checkout/completed');

    cy.get(CheckoutObjects.orderConfirmation)
        .should('be.visible')
        .and('contain.text', 'Your order has been successfully processed');
});

Then(`an order number is displayed`, () => {
    cy.get(CheckoutObjects.orderConfirmation)
        .should('be.visible')
        .invoke('text')
        .then((confirmationText) => {
            const match = confirmationText.match(/order\s*(?:number|#)\s*(?:is\s*)?:?\s*([A-Z0-9-]+)/i);
            expect(match, 'order number in confirmation').not.to.be.null;
            const orderNumber = match[1];
            cy.wrap(orderNumber).as('placedOrderNumber');
        });
});

Then(`the order appears in my order history`, () => {
     cy.get(CheckoutObjects.myAccountLink)
        .first()
        .click();

    cy.get(CheckoutObjects.ordersLink)
        .first()
        .click();

    cy.get(CheckoutObjects.orderList)
        .should('be.visible');

    cy.get('@placedOrderNumber').then((number) => {

        cy.get(CheckoutObjects.orderList)
            .should('contain.text', number);

    });
});    