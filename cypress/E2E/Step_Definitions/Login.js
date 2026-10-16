import { Given, When, Then } from "@badeball/cypress-cucumber-preprocessor";
import login_objects from '../Page_Objects/Login_Objects';

beforeEach(() => {
    cy.intercept('POST', '**/login').as('loginRequestAPI');
})

Given(`I am on the login page`, () => {
    cy.visit(login_objects.url_env);
});

When(`I enter valid credentials`, () => {
  cy.get(login_objects.email_input).should('be.visible').and('have.attr','name','Email');
      cy.get(login_objects.email_input).type(login_objects.login_email);
      cy.get(login_objects.password_input).should('be.visible').and('have.attr', 'type', 'password').type(login_objects.login_password);
      cy.get(login_objects.login_btn).click();

        //wait for the login request to complete
    cy.wait('@loginRequestAPI').then((interception)=>{
        expect(interception.response.statusCode).to.eq(302)
})
});

Then(`I should be Logged In`, () => {
    cy.get(login_objects.Home_header)
        .should('be.visible')
        .should('contain.text', 'Log out').should('contain.text', login_objects.login_email);
});