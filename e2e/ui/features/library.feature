@e2e @library @cross-browser
Feature: Browse the book library
  As a reader
  I want to browse and recover from loading issues
  So that I can find books confidently

  @smoke @happy-path
  Scenario: View a seeded book from the home page
    Given I open the library home page
    Then I should see the library heading
    And I should see the book "The Great Gatsby"
    When I open the book "The Great Gatsby"
    Then I should be on the seeded book details page for "The Great Gatsby"
    And I should see "978-0743273565" on the book details page

  @resilience @error-handling
  Scenario: Recover from a temporary books API failure
    Given the books API fails once
    When I open the library home page
    Then I should see a home page error "Failed to fetch books"
    When I retry loading books
    Then I should see the library heading
    And I should see the book "The Great Gatsby"

  @mobile @responsive
  Scenario: Use the library on a mobile viewport
    Given I use a mobile viewport
    When I open the library home page
    Then I should see the library heading
    And I should see the add new book action
    And I should see the book "1984"
