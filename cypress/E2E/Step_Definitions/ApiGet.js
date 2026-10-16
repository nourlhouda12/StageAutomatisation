
import { Given, Then } from '@badeball/cypress-cucumber-preprocessor';

Given('I send a GET request to the API endpoint', () => {

    cy.log('Sending GET request to the API endpoint...');

    cy.request({
        method: 'GET',
        url: 'https://dogapi.dog/api/v2/breeds',
        qs: {
            'page[size]': 1000
        },
        headers: {
            'Content-type': 'application/json; charset=UTF-8'
        }
    }).then((response) => {

        cy.wrap(response).as('apiResponse');

    });

});


Then('I should receive a successful response with status code {int}', (arg0) => {

    cy.get('@apiResponse').then((response) => {

        // 1. Verify response

        expect(response.status).to.eq(arg0);
        expect(response.body).to.not.be.empty;
        expect(response.body).to.have.property('data');
        expect(response.body.data).to.be.an('array').and.have.length.greaterThan(0);

        expect(response.body).to.have.property('meta');
        expect(response.body.meta.pagination.current).to.eq(1);
        expect(response.body.meta.pagination.records).to.eq(response.body.data.length);

        expect(response.body).to.have.property('links');
        expect(response.body.links.self).to.contain('/breeds');

        const breedsData = response.body.data;

        cy.log('Total breeds: ' + breedsData.length);


        // 2. Extract breed names into CSV

        const csvNames = breedsData.map(b =>
            `"${(b.attributes.name || '').replace(/"/g, '""')}"`
        );

        cy.writeFile(
            'cypress/fixtures/dognames.csv',
            csvNames.join('\n')
        );


        // 3. Extract breed information

        const breeds = breedsData.map(b => {

            const attr = b.attributes;

            const image = attr.images?.[0];

            return {

                id: b.id,

                name: attr.name || '',

                description: attr.description || '',

                life: attr.life
                    ? `${attr.life.min} - ${attr.life.max}`
                    : '',

                maleWeight: attr.male_weight
                    ? `${attr.male_weight.min} - ${attr.male_weight.max}`
                    : '',

                femaleWeight: attr.female_weight
                    ? `${attr.female_weight.min} - ${attr.female_weight.max}`
                    : '',

                maxWeight: Math.max(
                    attr.male_weight?.max || 0,
                    attr.female_weight?.max || 0
                ),

                origin: attr.origin?.country || '',

                coat: attr.coat?.type || '',

                hypoallergenic: attr.hypoallergenic,

                imageUrl: image?.medium || image?.url || '',

                author: image?.attribution?.author || '',

                license: image?.attribution?.license || ''

            };

        });


        // 4. Sort breeds by name

        const sortedByName = [...breeds].sort((a, b) =>
            a.name.localeCompare(b.name)
        );


        // 5. Sort breeds by maximum weight

        const sortedByWeight = [...breeds].sort((a, b) =>
            b.maxWeight - a.maxWeight
        );


        cy.log(
            'Breeds by weight:\n' +
            sortedByWeight.map(b =>
                `- ${b.name}: ${b.maxWeight} kg`
            ).join('\n')
        );


        // 6. Create combined CSV

        const header = 'Breed,MaxWeight(kg)';

        const byNameSection = [
            'Sorted By Name',
            header,
            ...sortedByName.map(b =>
                `"${b.name}",${b.maxWeight}`
            )
        ].join('\n');

        const byWeightSection = [
            'Sorted By Max Weight',
            header,
            ...sortedByWeight.map(b =>
                `"${b.name}",${b.maxWeight}`
            )
        ].join('\n');

        const combined = byNameSection + '\n\n' + byWeightSection;

        cy.writeFile(
            'cypress/fixtures/combined.csv',
            combined
        );


        // 7. Export all information and images to Excel

        cy.task('saveExcel', breeds).then((result) => {

            cy.log(result.message);

            cy.log('Total breeds exported: ' + result.total);

            expect(result.total).to.eq(breeds.length);

        });

    });

});
