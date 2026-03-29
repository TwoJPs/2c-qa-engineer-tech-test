@api @books-api
Feature: Validate the books API
  As a QA engineer
  I want to validate the books API contract
  So that UI flows rely on stable backend behavior

  @smoke @happy-path
  Scenario: Retrieve the seeded book collection
    When I request the books collection
    Then the API response status should be 200
    And the books response should include the seeded title "The Great Gatsby"

  @happy-path
  Scenario: Retrieve a book by identifier
    When I request the book with id "2"
    Then the API response status should be 200
    And the book response should contain:
      | id     | 2                  |
      | title  | To Kill a Mockingbird |
      | author | Harper Lee         |

  @negative
  Scenario: Return not found for an unknown book
    When I request the book with id "999"
    Then the API response status should be 404
    And the API error message should be "Book not found"

  @happy-path
  Scenario: Create a book with a decimal rating
    Given I have a valid new book payload
    When I submit the book payload to the books API
    Then the API response status should be 201
    And the created book should match the submitted payload

  @validation @edge-case
  Scenario: Reject whitespace-only required values
    Given I have a whitespace-only required fields payload
    When I submit the book payload to the books API
    Then the API response status should be 400
    And the API error message should be "Title and author are required"
