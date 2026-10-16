Feature: Dog API

  Scenario: Get all dog breeds and export data

    Given I send a GET request to the API endpoint

    Then I should receive a successful response with status code 200