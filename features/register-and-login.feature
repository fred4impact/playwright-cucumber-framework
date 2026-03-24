@auth @login
Feature: Register and login with newly created account

  Scenario Outline: Register then login
    Given user navigates to registration page
    When user enters registration details "<firstName>" "<lastName>" "<telephone>" "<password>"
    And user accepts privacy policy "<privacy>"
    And user clicks continue
    Then user should see "<expectedResult>"

    When user logs in with registered account password "<password>"
    Then user should be logged in successfully

    Examples:
      | firstName | lastName | telephone  | password    | privacy | expectedResult |
      | John       | Doe       | 1234567890 | Password123 | yes     | success        |

