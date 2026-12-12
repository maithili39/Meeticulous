# Meeticulous Payments and Host Fees

A React, TypeScript and Vite redesign for hosts in India. Compare Starter and Pro first, then preview guest checkout at the same price.

| Page | Private preview | Mobile | Desktop |
|---|---|---|---|
| Category 1 · Payments | [Demo](https://meeticulous-warm-introduction.limbersaffron17.chatgpt.site/features/payments) | [375px](docs/screenshots/payments-375.jpg) | [1280px](docs/screenshots/payments-1280.jpg) |
| Category 2 · Host Fees | [Calculator](https://meeticulous-warm-introduction.limbersaffron17.chatgpt.site/host-fees) | [375px](docs/screenshots/host-fees-375.jpg) | [1280px](docs/screenshots/host-fees-1280.jpg) |

[Comment on GitHub](https://github.com/maithili39/Meeticulous/issues/new/choose) · [Component guide](https://meeticulous-warm-introduction.limbersaffron17.chatgpt.site/design-system) · [Source review](docs/AUDIT.md) · [Checks](docs/QA.md)

## Payments rationale

- Hosts need to know when a client pays and when the funds become available.
- The original checkout and payout calculator start with different amounts, making the money harder to follow.
- The interactive checkout shows payment choices, confirmation and a receipt in one place.
- A three-step explanation distinguishes booking confirmation from payout release.
- The fee estimate carries the selected service type and price into checkout.

## Host Fees rationale

- Hosts setting prices have to compare two separate worked examples and interpret several exceptions.
- Price and monthly volume update the plan recommendation and show the selected payout line by line.
- The service type changes the calculation and hides irrelevant tax controls.
- Explanations cover thresholds, KYC, adjustments and refunds alongside the official agreement.

## Category 1 components

| Component | Variations |
|---|---|
| Checkout | UPI, card, net banking or wallet. Confirmation and receipt retain the method. |
| BookingEditor | Service selection, dates, time slots and editable booking summary |
| Line | Standard charge, emphasised total or guest payment |
| PayoutBreakdown | Appointment deductions or all-in product fee, with an itemised guest total and host payout |
| PlanCard | Default, recommended, selected, and recommended plus selected |
| Timeline | Payment, held transfer and release with a dated example |
| Tooltip | Closed label and expanded plain-language definition |
| FAQ item | Independently collapsed or expanded answer |
| Header | Desktop dropdowns, mobile menu, outside click and Escape |
| Footer | Scrolling feature strip, responsive link groups, animated wordmark, reduced-motion mode |

## Development

Use Node 20.15+ and npm. Run `npm ci`, `npm run dev`, `npm test` and `npm run build`. Serve dist with a fallback to index.html. Routes are `/features/payments`, `/host-fees` and `/design-system`. The root opens Payments.

The checkout simulates a payment locally. No credentials or transaction details are collected. The calculator uses integer paise, rounds each deduction separately and includes subscription charges only in monthly plan comparisons. Actual processing fees vary. The linked official schedule governs.

Brand assets belong to their respective owners. The logo and demo scenario come from Meeticulous. UPI, RuPay and Paytm marks come from Wikimedia Commons. Google Pay, Visa and Mastercard use the Iconify Logos collection. Bricolage Grotesque and Poppins licenses are in public/assets.

The BookingEditor component opens from Edit booking in the appointment checkout. Sample services, January 2027 dates and IST times demonstrate fee changes. [Service selection](docs/screenshots/booking-1280.jpg) · [Time selection](docs/screenshots/time-1280.jpg) · [Footer](docs/screenshots/footer-1280.jpg).

The footer uses the inverse logo and four mascot illustrations from https://meeticulous.com/host-fees for this design exercise.
