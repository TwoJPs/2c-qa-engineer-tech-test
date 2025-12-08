Bug-ID: #BUG-01
Title: Rating field is not accepting decimals

Severity: High  
Priority: P2 

Pre-conditions
Application is up and running on local host (http://localhost:3000/)
User should be able to navigate to home page

Steps:
1. Click on Add new book button on home page.
2. Enter 3.5 in the rating field
3. Verify user is able to add decimals in rating field.

Expected:
User should be able to add decimals in rating field.

Actual:
User is not able to add decimals in rating field.

attachments: test-artifacts/attachments/BUG-001

###########################################################################

Bug-ID: #BUG-02
Title: Filled details in the form are not visible and user friendly

Severity: Medium  
Priority: P4 

Pre-conditions
Application is up and running on local host (http://localhost:3000/)
User should be able to navigate to home page

Steps:
1. Click on Add new book button on home page.
2. Enter the details in all the fields
3. Verify user is able to view filled details properly

Expected:
User should be able to view filled details properly

Actual:
User is not able to view filled details properly

attachments: test-artifacts/attachments/BUG-002


###########################################################################

Bug-ID: #BUG-03
Title: There is no validation on the ISBN number

Severity: Medium  
Priority: P3 

Pre-conditions
Application is up and running on local host (http://localhost:3000/)
User should be able to navigate to home page

Steps:
1. Click on Add new book button on home page.
2. Enter the ISBN number as 978-32
3. Verify user is able to see error message

Expected:
User should be able to see the validation for ISBN

Actual:
User is not able to see validation for ISBN

attachments: test-artifacts/attachments/BUG-003

###########################################################################

Bug-ID: #BUG-04
Title: There is no validation on the required fields( author and title)

Severity: Medium  
Priority: P3

Pre-conditions
Application is up and running on local host (http://localhost:3000/)
User should be able to navigate to home page

Steps:
1. Click on Add new book button on home page.
2. Enter the author and title as numeric values
3. Verify user is able to see error message

Expected:
User should be able to see the validation for required fields

Actual:
User is not able to see validation for required fields

attachments: test-artifacts/attachments/BUG-003