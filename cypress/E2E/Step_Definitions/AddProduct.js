import {Given, When, Then} from '@badeball/cypress-cucumber-preprocessor'
import ProductObjects from '../Page_Objects/addProductObjects'


Given(`I navigate to product page`, () => {
   cy.get(ProductObjects.computersLink).should('be.visible').click();
   cy.get(ProductObjects.desktopsLink).contains('Desktops').should('be.visible').click();
   cy.get(ProductObjects.productTitle).should('be.visible').and('have.attr', 'href', '/build-your-own-computer').click();
   
});

When(`I select product options and add it to the cart`, () => {
     cy.get(ProductObjects.processordropdown).should('be.visible').and('have.attr', 'name', 'product_attribute_16_5_4').select(ProductObjects.value1);
        cy.get(ProductObjects.processordropdown).should('be.visible').and('have.attr', 'name', 'product_attribute_16_5_4').select(ProductObjects.value2);
        cy.get(ProductObjects.ramdropdown).should('be.visible').and('have.attr', 'name', 'product_attribute_16_6_5').select(ProductObjects.valueRam1).should('have.value', ProductObjects.valueRam1);
        cy.get(ProductObjects.ramdropdown).should('be.visible').and('have.attr', 'name', 'product_attribute_16_6_5').select(ProductObjects.valueRam2).should('have.value', ProductObjects.valueRam2);
        cy.get(ProductObjects.ramdropdown).should('be.visible').and('have.attr', 'name', 'product_attribute_16_6_5').select(ProductObjects.valueRam3).should('have.value', ProductObjects.valueRam3);
        cy.get(ProductObjects.HddButton1).should('be.visible').and('have.attr', 'id', 'product_attribute_16_3_6_18').check();
        cy.get(ProductObjects.HddButton2).should('be.visible').and('have.attr', 'id', 'product_attribute_16_3_6_19').check();
        cy.get(ProductObjects.osButton1).should('be.visible').and('have.attr', 'id', 'product_attribute_16_4_7_44').check();
        cy.get(ProductObjects.osButton2).should('be.visible').and('have.attr', 'id', 'product_attribute_16_4_7_20').check();
        cy.get(ProductObjects.osButton3).should('be.visible').and('have.attr', 'id', 'product_attribute_16_4_7_21').check();
    cy.get(ProductObjects.softwareButton1).should('be.visible').and('have.attr', 'id', 'product_attribute_16_8_8_22').check();
    cy.get(ProductObjects.softwareButton2).should('be.visible').and('have.attr', 'id', 'product_attribute_16_8_8_23').check();
    cy.get(ProductObjects.softwareButton3).should('be.visible').and('have.attr', 'id', 'product_attribute_16_8_8_24').check();
    cy.get(ProductObjects.quantityInput).should('be.visible').and('have.attr', 'id', 'addtocart_16_EnteredQuantity').clear().type('1');
    cy.intercept('POST', '**/addproducttocart/details/16/1').as('addProductToCart');
    cy.get(ProductObjects.btnAddToCart).should('be.visible').and('have.attr', 'id', 'add-to-cart-button-16').click();
    cy.wait('@addProductToCart')
        .its('response.statusCode')
        .should('eq', 200);
    
});

Then(`product should be added to the cart`, () => {
     cy.get(ProductObjects.shoppingCartLink).click();
        cy.get(ProductObjects.cartItem).should('be.visible');
        cy.get(ProductObjects.quantityCart).should('have.value', '1');
        cy.screenshot()
        cy.get(ProductObjects.removeButton).should('be.visible').and('have.attr', 'name', 'removefromcart').check();
        cy.get(ProductObjects.updateCartButton).should('be.visible').and('have.attr', 'name', 'updatecart').click();
    cy.wait(1000);

   
   cy.screenshot('Product-Added-To-Cart', {
    capture: 'fullPage'
});
    cy.log('Product removed from cart successfully')
    
});