Feature: User Registration

    Scenario: Successful user registration
        Given user navigates to registration page
        When user enters registration details
        And user accepts privacy policy
        And user clicks continue
        Then account should be created successfully