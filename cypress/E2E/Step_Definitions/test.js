import { Given, Then, } from "@badeball/cypress-cucumber-preprocessor";
import vs_objects from '../Page_Objects/VsObjects';

Given("I navigate to x", () => {
    cy.visit(vs_objects.url);
});

Then(`I should see elements`, () => {
   cy.get(vs_objects.thankyou).should('be.visible');
});

Then(`Header Navigation elements should be visible`, () => {
     cy.get(vs_objects.feature_btn).should('be.visible').and('contain.text', 'Features');
    cy.get(vs_objects.docs_btn).should("be.visible").and("contain.text", "Docs");
    cy.get(vs_objects.release_notes_btn).should("be.visible").and("contain.text", "Release Notes");
    cy.get(vs_objects.blog_btn).should("be.visible").and("contain.text", "Blog");
    cy.get(vs_objects.learn_btn).should("be.visible").and("contain.text", "Learn");
    cy.get(vs_objects.events_btn).should("be.visible").and("contain.text", "Events");
    cy.get(vs_objects.resources_btn).should("be.visible").and("contain.text", "Resources");
    cy.get(vs_objects.download_btn).should("be.visible").and("contain.text", "Download");
});

Then(`Footer Social Media icons should be visible`, () => {
    cy.scrollTo("bottom");

    cy.get(vs_objects.github_icon).should("be.visible").and("have.attr", "alt", vs_objects.github_alt);
    cy.get(vs_objects.x_icon).should("be.visible").and("have.attr", "alt", vs_objects.x_alt);
    cy.get(vs_objects.linkedin_icon).should("be.visible").and("have.attr", "alt", vs_objects.linkedin_alt);
    cy.get(vs_objects.bluesky_icon).should("be.visible").and("have.attr", "alt", vs_objects.bluesky_alt);
    cy.get(vs_objects.reddit_icon).should("be.visible").and("have.attr", "alt", vs_objects.reddit_alt);
    cy.get(vs_objects.youtube_icon).should("be.visible").and("have.attr", "alt", vs_objects.youtube_alt);
    cy.get(vs_objects.instagram_icon).should("be.visible").and("have.attr", "alt", vs_objects.instagram_alt);
    cy.get(vs_objects.tiktok_icon).should("be.visible").and("have.attr", "alt", vs_objects.tiktok_alt);
});

Then(`Footer links should be visible`, () => {
    cy.scrollTo("bottom");

    cy.get(vs_objects.support_btn).should("be.visible").and("contain.text", "Support");
    cy.get(vs_objects.privacy_btn).should("be.visible").and("contain.text", "Privacy");
    cy.get(vs_objects.terms_btn).should("be.visible").and("contain.text", "Terms of Use");
    cy.get(vs_objects.license_btn).should("be.visible").and("contain.text", "License");
    cy.get(vs_objects.privacy_choices_btn).should("be.visible").and("contain.text", "Your Privacy Choices");
    cy.get(vs_objects.consumer_health_privacy_btn).should("be.visible").and("contain.text", "Consumer Health Privacy");

});