Name: Book Library Application Test Plan

1. Objective
Objectyive of this test plan is to ensure the functionality and quality of the book library application through manual, automated and exploaratory testing.

2. Scope
  a. In Scope
  Home Page book listing funcitonality
  Book Details Page functionality
  Add Book Form
  API Validation Testing
     GET /api/books
     GET /api/books/{id}
     POST /api/books
  b. Out of Scope
  Performance testing
  Database testing for validation
  Security Testing

3. Test Strategy
  a. Functional Testing
  List Books
  Book Details navigation
  Adding Book though form
  Required field validations
  Error messages on UI
  Rating numeric values

  b. API Testing
  GET All Books
  GET Books by BookID
  POST Book
  Schema validation
  Negative Scenarios

  c. Automation Testing
  Tools: Playwirght (UI + API), Typescript.
  Approach:
  Testing critical e2e flows both from UI and API.

4. Test Coverage
   a. UI Test Coverage
   HomePage --> Loading Book List
            --> HomePage navigation
   Book Details Page --> Validating book details form shows all the information.
                     --> Navigation to book details
   Add Book --> validate required fields 
            --> add valid book
            --> validat added book in the book list
   b. API Test Coverage
   GET /api/books --> validate schema
                  --> response validation (non empty) 
                  --> response code validation
   GET /api/books/{id} --> validate schema
                       --> response code validation
                       --> request through valid id validation
                       --> request through invlaid id error message validation
   POST /api/books --> validate schema
                   --> response code validation
                   --> validation by passing valid request payload
                   --> validation by passing missing fields or invalid data through request payload

5. Risks
Database integration validation is missing
Duplicate ISBNs are accepted

6. Deliverables
Completed Test Plan
Automated Regression suite
Non executed p0 and p1 test cases
No Open critical bugs


