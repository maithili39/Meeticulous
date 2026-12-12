# Meeticulous • Host Fees and Payments

Compare a host's earnings, then preview what the guest pays. Each page also opens independently. All checkout actions are simulated.

[Repository](https://github.com/maithili39/Meeticulous) · [Leave design feedback](https://github.com/maithili39/Meeticulous/issues/new?template=design-feedback.md) · [Original page review](docs/AUDIT.md) · [Test notes](docs/QA.md)

## Screens

| Page | Local route | Mobile | Desktop |
| --- | --- | --- | --- |
| Host Fees · Category 2 | [/host-fees](http://127.0.0.1:5173/host-fees) | [375 px](docs/screenshots/host-fees-375.jpg) | [1280 px](docs/screenshots/host-fees-1280.jpg) |
| Payments · Category 1 | [/features/payments](http://127.0.0.1:5173/features/payments) | [375 px](docs/screenshots/payments-375.jpg) | [1280 px](docs/screenshots/payments-1280.jpg) |

## Design rationale

### Host Fees

- Hosts and accountants had to combine rates from a long schedule to check a single payout.
- A calculator compares plans at the host's monthly volume and itemises the deductions.
- The host guide keeps setup visible and opens the relevant tax or refund clause on demand.

### Payments

- Hosts evaluating checkout had to piece together the guest total and payout timing.
- A single column shows the booking, fee and total before asking guests to choose a payment method.
- The receipt itemises the charge, and the timeline follows the selected session so hosts can see when funds are due.

## Payments component breakdown

| Component | States and behaviour |
| --- | --- |
| [BookingEditor](src/Booking.tsx) | **Edit booking** opens a draft. Choose a service on [mobile](docs/screenshots/booking-375.jpg) or [desktop](docs/screenshots/booking-1280.jpg). Select a time on [mobile](docs/screenshots/time-375.jpg) or [desktop](docs/screenshots/time-1280.jpg). Continue applies both choices and updates the payout date. Cancel discards both changes. |
| [Checkout](src/Payments.tsx) | Starts at review with the price, fee and total visible. Products bypass scheduling and free orders bypass payment. Use the optional outcome menu to simulate pending verification, failure with retry or a full refund. The [confirmation](docs/screenshots/confirmation.jpg) leads to an [itemised receipt](docs/screenshots/receipt.jpg) with a locally generated sample PDF. |
| [SetupSteps](src/Payments.tsx) | Expand “How to start accepting payments” for identity verification, bank connection and booking link setup. Hidden for free orders. |
| [SampleReceipt](src/Payments.tsx) | Download a [locally generated PDF](src/receipt.ts) or restart. Includes a demo disclaimer and the selected method. Generation errors allow a retry. |
| [PaymentMethods](src/Payments.tsx) | UPI selected initially. Card, net banking and wallet are mutually exclusive. Free orders skip this step. |
| [Line](src/shared.tsx) | Standard charge, conditional fee or bold total. Reused for the receipt and payout breakdown. |
| [Timeline](src/Payments.tsx) | Paid appointments show checkout, session end and estimated release in IST. Expand for hold conditions. Pending, failed and refunded attempts hide the release estimate. |
| [Questions](src/shared.tsx) | Closed by default. Each answer expands independently. Change the cancellation example to see the estimated refund. |
| [Header](src/shared.tsx) and [Footer](src/Footer.tsx) | Desktop menus, mobile navigation and expandable mobile footer groups. |

The Host Fees summary responds to price and sale type. Its guest fee changes to zero for products and appointments under ₹300. [Host Fees components](src/Payout.tsx) include PlanCard (default, recommended, selected), PayoutBreakdown (summary and deductions), Setup and Tooltip. [PaymentBenefits](src/Payments.tsx) uses three numbered steps to explain booking confirmation, records and payout tracking. The fee link opens Host Fees, preserving the selected price. Both pages use the [same calculations](src/fees.mjs) in paise.

## Run locally

Use Node.js 22 and run `npm ci`, then `npm run dev`. Run `npm test` and `npm run build` before using `npm run preview`.

Vercel serves `dist` after `npm run build`. Live pages are available at [Host Fees](https://meeticulous-nine.vercel.app/host-fees) and [Payments](https://meeticulous-nine.vercel.app/features/payments). For feedback, sign in to GitHub and use the design feedback link above. Include the page and screen width. Feedback is public.

Evaluator share links load the official Vercel Toolbar. The review session persists while browsing between the two pages. Vercel sign-in and deployment sharing permissions control commenting.
