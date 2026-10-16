import { When, Then} from '@badeball/cypress-cucumber-preprocessor'
import searchObjects from '../Page_Objects/SearchObjects'
        
When(`I enter {string} in the search box and click search`, (keyword) => {
   cy.get(searchObjects.searchBox).should('be.visible').and('have.attr', 'id', 'small-searchterms').type(keyword);
       cy.get(searchObjects.searchButton).should('be.visible').and('have.attr', 'class', 'button-1 search-box-button').click();
   
});

Then(`Search Result should contain {string}`, (expectedProduct) => {
    cy.get(searchObjects.searchResults).should('be.visible').and('contain.text', expectedProduct);
   
});