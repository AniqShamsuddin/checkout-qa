@checkout 

Feature: Checkout
    As a shopper
    I want to pay for the items in my cart
    So that my order total, tax and receipt are correct

Background:
    Given I am signed in as "standard_user"

@smoke 
Scenario: Buying one item shows the right total and completes the order 
    When I add "Sauce Labs Backpack" to the cart 
    Then the cart badge shows 1 
    When I check out as "John" "Doe" with postal code "12345"
    Then the order summary shows item total "$29.99", tax "$2.40" and total "$32.39"
    When I finish the order 
    Then I see the confirmation "Thank you for your order!"

Scenario Outline: Order totals include 8% tax
    When I add these products to the cart:
        | <first> |
        | <second> |
    And I check out as "John" "Doe" with postal code "12345"
    Then the order summary shows item total "<item total>", tax "<tax>" and total "<total>"

 Examples:
      | first                    | second                | item total | tax   | total  |
      | Sauce Labs Backpack      | Sauce Labs Bike Light | $39.98     | $3.20 | $43.18 |
      | Sauce Labs Bolt T-Shirt  | Sauce Labs Onesie     | $23.98     | $1.92 | $25.90 |

Scenario: Checkout requires a postal code
    When I add "Sauce Labs Onesie" to the cart 
    And I check out as "John" "Doe" with postal code ""
    Then I see the checkout error "Error: Postal Code is required"


