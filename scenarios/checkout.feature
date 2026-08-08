@learning @e2e
Feature: Learning-store checkout
  In order to practise safe end-to-end automation
  As a registered learner
  I want to purchase a product in the local learning store

  @STORE-101 @AC-1 @AC-2 @AC-3
  Scenario: Complete checkout with valid credentials
    Given the local learning application is available
    When the learner signs in with valid training credentials
    And adds the Automation Backpack to the cart
    And completes checkout
    Then an order confirmation with an order ID is displayed

  @STORE-101 @AC-4 @negative
  Scenario: Reject invalid credentials
    Given the learner is on the sign-in page
    When the learner signs in with invalid credentials
    Then an invalid-credentials message is displayed
