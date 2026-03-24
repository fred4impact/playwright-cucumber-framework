@regression @auth
Feature: User Registration Validation

    Scenario Outline: Validate user registration with different inputs
        Given user navigates to registration page
        When user enters registration details "<firstName>" "<lastName>" "<telephone>" "<password>"
        And user accepts privacy policy "<privacy>"
        And user clicks continue
        Then user should see "<expectedResult>"

        Examples:
            | firstName | lastName | telephone  | password    | privacy | expectedResult             |
            | John      | Doe      | 1234567890 | Password123 | yes     | success                    |
            |           | Doe      | 1234567890 | Password123 | yes     | First Name must be between |
            | John      |          | 1234567890 | Password123 | yes     | Last Name must be between  |
            | John      | Doe      |            | Password123 | yes     | Telephone must be          |
            | John      | Doe      | 1234567890 | short       | yes     | Password must be between   |
            | John      | Doe      | 1234567890 | Password123 | no      | Warning: You must agree    |