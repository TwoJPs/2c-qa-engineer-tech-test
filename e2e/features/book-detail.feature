@e2e @book-detail @negative
Feature: Handle invalid book detail routes
  As a user
  I want helpful feedback when a book page is invalid
  So that I can recover easily

  Scenario Outline: Show a friendly error for an invalid book detail page
    When I open the book details page for id "<bookId>"
    Then I should see a book not found message

    Examples:
      | bookId       |
      | 999          |
      | not-a-number |
