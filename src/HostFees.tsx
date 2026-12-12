import { useEffect } from "react";
import { BookOpen, Plus } from "lucide-react";
import { live } from "./shared";
import { PayoutCalculator, Setup, Tooltip } from "./Payout";
import "./host.css";
import schedule from "./schedule.json";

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
export function HostFees({
  onCheckout,
}: {
  onCheckout: (href: string) => void;
}) {
  useEffect(() => {
    function revealSection() {
      const target = document.getElementById(location.hash.slice(1));
      if (target?.id === "host-guide") {
        target.focus({ preventScroll: true });
        target.scrollIntoView({ block: "start" });
        return;
      }
      if (!(target instanceof HTMLDetailsElement)) return;
      const schedule = target.parentElement?.closest("details");
      if (schedule) schedule.open = true;
      target.open = true;
      target.scrollIntoView({ block: "start" });
    }
    revealSection();
    window.addEventListener("hashchange", revealSection);
    return () => window.removeEventListener("hashchange", revealSection);
  }, []);
  const price = new URLSearchParams(location.search).get("price") ?? "1000";
  return (
    <main id="content">
      <section className="fee-studio">
        <div className="fee-sheet">
          <div className="pearl-loop" aria-hidden="true">
            {Array.from({ length: 45 }, (_, i) => (
              <i
                key={i}
                style={{
                  transform: "rotate(" + i * 8 + "deg) translateY(104px)",
                }}
              />
            ))}
          </div>
          <div className="sheet-title">
            <h1 aria-label="See what you keep.">
              <span className="initial">S</span>ee what you keep.
            </h1>
            <p>
              Compare Starter and Pro using your price and monthly sales.{" "}
              <a className="guide-shortcut" href="#host-guide">
                <BookOpen size={16} aria-hidden="true" /> Host guide
              </a>
            </p>
          </div>
          <PayoutCalculator price={price} onCheckout={onCheckout} />
        </div>
      </section>

      <div className="wrap fee-body">
        <section
          className="host-help"
          id="host-guide"
          tabIndex={-1}
          aria-labelledby="guide-heading"
        >
          <div className="help-title">
            <h2 id="guide-heading">Host guide</h2>
            <h3 id="setup">Set up payments</h3>
            <Setup />
          </div>
          <div className="guide-rows">
            <details name="host-help" id="payouts">
              <summary>
                When will I get paid? <Plus />
              </summary>
              <p>
                Appointment payouts usually release{" "}
                <strong>24 hours after the scheduled end</strong>. A session
                ending 16 January at 5 pm IST would typically release around 17
                January at 5 pm IST.
              </p>
              <p>
                Incomplete verification or a dispute may delay release.
                Requested payouts start at ₹100.
              </p>
              <div className="term-row">
                <Tooltip term="Razorpay Route" />
                <Tooltip term="Linked Account" />
              </div>
            </details>
            <details name="host-help" id="statement">
              <summary>
                Read my statement <Plus />
              </summary>
              <p>
                Open a paid booking in your dashboard to check deductions. Raise
                questions within 30 days.
              </p>
              <a href="#schedule-6">Statements and invoices · §6</a>
            </details>
            <details name="host-help" id="taxes">
              <summary>
                Check taxes <Plus />
              </summary>
              <p>
                Appointment TDS is 0.1% with PAN and 5% without. GST-registered
                hosts also pay 0.5% TCS. Digital product fees include both.
              </p>
              <div className="term-row">
                <Tooltip term="TDS" />
                <Tooltip term="TCS" />
              </div>
              <a href="#schedule-3">Read section 3 on tax withholding</a>
            </details>
            <details name="host-help" id="cancellations">
              <summary>
                Cancellations and refunds <Plus />
              </summary>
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
            </details>
            <details name="host-help" id="terms" className="schedule">
              <summary>
                Full fee schedule <Plus />
              </summary>
              <small>Updated 8 December 2026</small>
              <p>
                Effective on acceptance during host onboarding. Part of the{" "}
                <a href={live + "/host-agreement"}>Host Services Agreement</a>.
              </p>
              {schedule.map(({ title, body }, i) => (
                <details key={title} id={"schedule-" + (i + 1)}>
                  <summary>
                    {title}
                    <Plus size={16} />
                  </summary>
                  <div
                    className="legal-copy"
                    dangerouslySetInnerHTML={{ __html: body }}
                  />
                </details>
              ))}
              <a href={live + "/host-fees"}>Read the source schedule ↗</a>
            </details>
          </div>
        </section>
      </div>
    </main>
  );
}
