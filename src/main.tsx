import { useState } from "react";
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
        Checkout moves from payment method to confirmation and receipt. Line
        displays charges and totals. Questions expands answers independently.
        Header collapses into a mobile menu.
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
        explanations. Hosts can preview a guest payment at their chosen price
        and follow the transfer through release.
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
function App() {
  const [checkout, setCheckout] = useState(payments);
  return (
    <>
      <a className="skip" href="#content">
        Skip to content
      </a>
      <Header />
      <div className="redesign-nav">
        <nav className="wrap" aria-label="Redesigned pages">
          {path === fees ? (
            <span aria-current="page">Host Fees</span>
          ) : (
            <a href={fees}>Host Fees</a>
          )}
          {!guide && path !== fees ? (
            <span aria-current="page">Payments</span>
          ) : (
            <a href={checkout}>Payments</a>
          )}{" "}
        </nav>
      </div>
      {guide ? (
        <Guide />
      ) : path === fees ? (
        <HostFees onCheckout={setCheckout} />
      ) : (
        <Payments />
      )}
      <Footer />
    </>
  );
}
createRoot(document.getElementById("root")!).render(<App />);
import "./responsive.css";
import "./booking.css";
import { Footer } from "./Footer";
