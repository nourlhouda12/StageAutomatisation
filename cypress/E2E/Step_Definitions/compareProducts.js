import { Given, When, Then } from '@badeball/cypress-cucumber-preprocessor'
import CompareProductsObjects from '../Page_Objects/compareProductsPageObjects'


When(`I add the following products to compare list`, (dataTable) => {
      const products = dataTable.hashes();

    products.forEach((product) => {

        // Search product
        cy.get(CompareProductsObjects.searchBox)
            .should('be.visible')
            .clear()
            .type(product.product_name)
            .type('{enter}');

        // Click on product
        cy.get(CompareProductsObjects.productTitle)
            .contains(product.product_name)
            .should('be.visible')
            .click();

        // Add product to compare list
        cy.get(CompareProductsObjects.addToCompareButton)
            .should('be.visible')
            .click();

        cy.log(product.product_name + ' added to compare list');

    });
});

Then(`I should be navigated to the compare products page`, () => {
      cy.get(CompareProductsObjects.compareProductsLink)
        .should('be.visible')
        .click();

    cy.url().should('include', '/compareproducts');

    cy.get('body').should('be.visible');

    cy.screenshot('Compare-Products-Page');

   });

Then(`the compare products page should display the following products and their prices`, (dataTable) => {
     const products = dataTable.hashes();

    products.forEach((product) => {

        cy.get(CompareProductsObjects.compareTable)
            .should('contain.text', product.product_name);

        cy.get(CompareProductsObjects.compareTable)
            .should('contain.text', product.price);

    });

    cy.screenshot('Compare-Products');

    cy.log('Products comparison verified successfully');
    });