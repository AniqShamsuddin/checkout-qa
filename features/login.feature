@login 

Feature: Login 
    As a shopper
    I want to sign in to the store 
    So that I can buy products 

Background:
    Given I am on the login page 

@smoke 
Scenario: Valid user signs in 
    When I sign in as "standard_user" with password "secret_sauce"
    Then I see the products page 

Scenario Outline: Sign-in is rejected with a clear message 
    When I sign in as "<username>" with password "<password>"
    Then I see the login error "<message>"

Examples:
    | username       | password      | message                                        |
    | locked_out_user| secret_sauce  | Epic sadface: Sorry, this user has been locked out. |
    | standard_user   | wrong_pass  | Epic sadface: Username and password do not match any user in this service |
    |                | secret_sauce  | Epic sadface: Username is required|