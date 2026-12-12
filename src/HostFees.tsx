import { ArrowDownRight, ReceiptText } from "lucide-react";
import { live, payments } from "./shared";
import { PayoutCalculator, Setup, Timeline, Tooltip } from "./Payout";
import schedule from "./schedule.json";

const sections = [
  ["plans", "Plans and calculator"],
  ["statement", "Payout statements"],
  ["taxes", "Taxes"],
  ["payout-timing", "Payout timing"],
  ["cancellations", "Cancellations"],
  ["terms", "Full schedule"],
];
const refunds = [
  [
    "Host cancels or misses the appointment",
    "Full refund including the platform fee",
    "No payout",
  ],
  [
    "Guest cancels within the refundable window",
    "Listed price refunded",
    "No payout",
  ],
  [
    "Guest cancels late or misses the appointment",
    "Depends on the refund policy",
    "Payout if booking is non-refundable",
  ],
];
export function HostFees() {
  const price = new URLSearchParams(location.search).get("price") ?? "1000";
  return (
    <main id="content">
      <section className="fee-hero">
        <div className="wrap">
          <div className="intro">
            <span className="tag">
              <ReceiptText size={17} /> Host fees
            </span>
            <h1>
              See what <em>you keep.</em>
            </h1>
            <p>Host Fee &amp; Payment Schedule · Updated 8 December 2026</p>
          </div>
          <div className="fee-facts">
            <div>
              <strong>+₹10</strong>
              <p>Guest fee on appointments of ₹300 or more, GST included</p>
            </div>
            <div>
              <strong>9%</strong>
              <p>Starter appointment commission</p>
            </div>
            <div>
              <strong>0%</strong>
              <p>Pro appointment commission</p>
            </div>
          </div>
        </div>
      </section>
      <div className="wrap fee-body">
        <aside aria-label="On this page">
          <nav className="fee-toc">
            <strong>On this page</strong>
            {sections.map(([id, label]) => (
              <a key={id} href={"#" + id}>
                {label}
              </a>
            ))}
          </nav>
        </aside>
        <div className="fee-content">
          <h2>I want to…</h2>
          <div className="fee-entry">
            {[
              ["plans", "Choose a plan"],
              ["statement", "Read my statement"],
              ["taxes", "Check taxes"],
            ].map(([id, label]) => (
              <a key={id} href={"#" + id}>
                {label}
                <ArrowDownRight size={16} />
              </a>
            ))}
          </div>
          <PayoutCalculator price={price} />
          <a className="preview-host" href={payments + "#booking"}>
            Preview a host booking page →
          </a>
          <Timeline />
          <Setup />
          <section id="statement" className="decision-section">
            <h2>Read your payout statement</h2>
            <p>
              Open a paid booking in your dashboard to see the listed price and
              each deduction. Use the calculator above to estimate those lines.
              Raise statement queries within 30 days.
            </p>
            <a
              href="#schedule-6"
              onClick={() => {
                const section =
                  document.querySelector<HTMLDetailsElement>("#schedule-6");
                if (section) section.open = true;
              }}
            >
              Read section 6 on statements and invoices
            </a>
          </section>
          <section id="taxes" className="decision-section">
            <h2>Check taxes</h2>
            <p>
              PAN and GST registration affect your appointment payout. On
              digital products, the all-in commission covers processing and
              withholding.
            </p>
            <div className="term-row">
              <Tooltip term="TDS" />
              <Tooltip term="TCS" />
            </div>
            <a
              href="#schedule-3"
              onClick={() => {
                const section =
                  document.querySelector<HTMLDetailsElement>("#schedule-3");
                if (section) section.open = true;
              }}
            >
              Read section 3 on tax withholding
            </a>
          </section>
          <section id="cancellations" className="decision-section">
            <h2>Cancellations and refunds</h2>
            <table className="refund-table">
              <thead>
                <tr>
                  <th scope="col">Who cancels</th>
                  <th scope="col">Guest gets</th>
                  <th scope="col">Host gets</th>
                </tr>
              </thead>
              <tbody>
                {refunds.map(([scenario, guest, host]) => (
                  <tr key={scenario}>
                    <th scope="row">{scenario}</th>
                    <td>{guest}</td>
                    <td>{host}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <a href={live + "/refund"}>Refund and cancellation policy ↗</a>
          </section>
          <section id="terms" className="decision-section schedule">
            <h2>Full fee schedule</h2>
            <p>
              Effective on acceptance during host onboarding. The schedule forms
              part of the{" "}
              <a href={live + "/host-agreement"}>Host Services Agreement</a>.
            </p>
            {schedule.map(({ title, body }, i) => (
              <details
                key={title}
                id={"schedule-" + (i + 1)}
                open={location.hash === "#schedule-" + (i + 1) || undefined}
              >
                <summary>{title}</summary>
                <div
                  className="legal-copy"
                  dangerouslySetInnerHTML={{ __html: body }}
                />
              </details>
            ))}
            <a href={live + "/host-fees"}>Read the source schedule ↗</a>
          </section>
        </div>
      </div>
    </main>
  );
}
