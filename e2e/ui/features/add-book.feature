@e2e @add-book @cross-browser
Feature: Add a new book
  As a librarian
  I want to add books with clear validation feedback
  So that the catalog stays accurate

  @smoke @happy-path
  Scenario: Add a new book successfully
    Given I open the add book page
    When I submit the new testing pyramid book
    Then I should see a successful book submission message
    And I should be redirected to the created book details page
    And I should see the created book details

  @validation
  Scenario: Prevent empty required fields with native validation
    Given I open the add book page
    When I submit the add book form without entering any values
    Then I should remain on the add book page
    And the title field should be focused for validation

  @validation @edge-case
  Scenario: Reject whitespace-only required values
    Given I open the add book page
    When I fill only whitespace into the required book fields
    And I submit the add book form
    Then I should see an add book error "Title and author are required"
    And I should remain on the add book page
