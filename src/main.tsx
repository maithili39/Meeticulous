import { createRoot } from "react-dom/client";
import { Header, fees, payments } from "./shared";
import { Payments, Checkout } from "./Payments";
import { PayoutCalculator, Timeline } from "./Payout";
import { Questions } from "./shared";
import { HostFees } from "./HostFees";
import "./styles.css";

function Guide() {
  return (
    <main id="content" className="wrap guide">
      <h1>Payments components</h1>
      <p>
        Try a payment method, simulate a booking, and inspect its receipt. All
        three examples use the same Checkout component.
      </p>
      <div className="steps">
        {[0, 1, 2].map((initial) => (
          <Checkout key={initial} initial={initial} />
        ))}
      </div>
      <h2>Reusable states</h2>
      <p>
        Segmented controls switch the checkout stage and service type. Line
        displays individual charges and emphasises totals. Questions expands
        each answer independently. Header collapses into a mobile menu.
      </p>
      <p>
        <strong>PayoutBreakdown</strong> shows the guest total followed by host
        deductions. <strong>PlanCard</strong> highlights the recommended plan
        independently of the selected breakdown. <strong>Tooltip</strong>{" "}
        expands definitions on tap or keyboard activation.
      </p>
      <PayoutCalculator />
      <Timeline />
      <Questions
        title="FAQ item"
        items={[
          [
            "When is payment released?",
            "Typically about 24 hours after the session ends.",
          ],
        ]}
      />
      <h2>Design rationale</h2>
      <h3>
        <a href={payments}>Payments</a>
      </h3>
      <p>
        The original splits checkout, verification and release across several
        explanations. Hosts can now try a booking, follow three steps and open
        the fee calculator at the same price.
      </p>
      <h3>
        <a href={fees}>Host Fees</a>
      </h3>
      <p>
        The schedule separates worked examples by plan. A shared input lets
        hosts compare the two payouts side by side while keeping the guest fee
        separate.
      </p>
    </main>
  );
}
const path = location.pathname.replace(/\/$/, "") || fees;
const guide = path === "/design-system";
document.title =
  (guide ? "Design guide" : path === fees ? "Host Fees" : "Payments") +
  " | Meeticulous";
createRoot(document.getElementById("root")!).render(
  <>
    <a className="skip" href="#content">
      Skip to content
    </a>
    <Header />
    <div className="redesign-nav">
      <nav className="wrap" aria-label="Redesigned pages">
        <a href={fees} aria-current={path === fees ? "page" : undefined}>
          Host Fees
        </a>
        <a
          href={payments}
          aria-current={!guide && path !== fees ? "page" : undefined}
        >
          Payments
        </a>
      </nav>
    </div>
    {guide ? <Guide /> : path === fees ? <HostFees /> : <Payments />}
    <Footer />
  </>,
);
import "./responsive.css";
import "./booking.css";
import { Footer } from "./Footer";
