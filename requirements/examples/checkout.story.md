ID: STORE-101
Title: Purchase a product from the learning store
As a: registered learner
I want: to sign in, add a product to my cart, and complete checkout
So that: I can learn an end-to-end Playwright workflow

Acceptance criteria:

- AC-1: Valid credentials open the product catalogue.
- AC-2: Adding the Automation Backpack shows a confirmation and places it in the cart.
- AC-3: Checkout creates an order and displays a non-empty order ID.
- AC-4: Invalid credentials display an error without opening the catalogue.

Constraints:

- Run only against the local learning application.
- Do not call a payment provider or send notifications.
- Generated artifacts must stay under `generated/`.
- A human must approve framework generation, execution, and permanent locator changes.
