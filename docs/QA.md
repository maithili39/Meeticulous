# Local verification

- Production build and six fee tests passed. Run `npm run build` and `npm test` to repeat.
- Both pages were captured in Edge at 375×900 and 1280×900. Images decoded and the document fit the viewport at both widths.
- The default payment button was fully visible with zero scroll. Its centre passed a pointer hit test at 375×667, 375×812, 375×900, 1280×720, 1280×768 and 1280×900.
- Tested cancelling a draft, failed payment and retry, pending verification, full refund, restarting, setup expansion, a partial refund example and downloading a PDF at both widths.
- At 375 and 1280 px, checked navigation, guide anchors, tax clauses, plan selection, invalid price handling, GST, browser history, booking changes, payout dates, payment method selection, confirmation and receipt.
- A ₹723.50 appointment reached checkout at ₹733.50. A product at the same price stayed at ₹723.50. A free order skipped payment methods.
- Checked four footer groups and mobile expansion. The footer uses recreated motion and icons. Pixel parity and live external destinations were not tested.

## Submission status

Both page sizes, component states and rationales are linked in the [README](../README.md). GitHub Issues is enabled for review. The Vercel deployment and verification of preview comments are separate submission steps.
