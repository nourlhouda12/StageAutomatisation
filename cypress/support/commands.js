
Cypress.Commands.add('loginAPI', () => {

    const email = 'nourlhoudaznaidi@gmail.com';
    const password = '123456789';

    const baseUrl = 'https://demowebshop.tricentis.com';

    
    cy.request({
        method: 'GET',
        url: baseUrl + '/login'
    }).then((response) => {

        expect(response.status).to.eq(200);

       
        const $page = Cypress.$(response.body);

        const token = $page
            .find('input[name="__RequestVerificationToken"]')
            .val();

        cy.log('Token found: ' + Boolean(token));

        
        const loginData = {
            Email: email,
            Password: password,
            RememberMe: false
        };

        if (token) {
            loginData.__RequestVerificationToken = token;
        }

        
        cy.request({
            method: 'POST',
            url: baseUrl + '/login',
            form: true,
            followRedirect: false,
            failOnStatusCode: false,
            body: loginData
        }).then((loginResponse) => {

            
            cy.log('Login Status: ' + loginResponse.status);

            expect(loginResponse.status).to.eq(302);

            cy.log('Redirect: ' +
                loginResponse.headers.location);

           
            cy.visit(baseUrl);

           
            cy.getCookie('NOPCOMMERCE.AUTH').then((cookie) => {

                expect(
                    cookie,
                    'Authentication cookie'
                ).to.exist;

                cy.log('Authentication cookie received');

            });

            
            cy.contains('Log out')
                .should('be.visible');

            cy.log('API LOGIN SUCCESSFUL');

        });

    });

});
