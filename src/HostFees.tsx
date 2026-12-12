import { useState } from "react";
import { ReceiptText, Info } from "lucide-react";
import {
  Segmented,
  Line,
  Questions,
  money,
  live,
  fees,
  payments,
} from "./shared";
import { quote, parsePrice } from "./fees.mjs";

export function Calculator() {
  const initial = new URLSearchParams(location.search).get("price") ?? "1000";
  const [input, set] = useState(
    parsePrice(initial) !== null ? initial : "1000",
  );
  const [product, type] = useState(false);
  const [pan, setPan] = useState(true);
  const [gst, setGst] = useState(false);
  const price = parsePrice(input);
  const rows = [false, true].map((pro) =>
    quote(price ?? 0, { product, pro, pan, gst }),
  );
  const [a, b] = rows;
  const compare = (name: string, key: keyof typeof a) => (
    <div className="compare">
      <span>{name}</span>
      {rows.map((r, i) => (
        <span key={i}>{money(r[key], true)}</span>
      ))}
    </div>
  );
  return (
    <div className="calc">
      <div className="inputs">
        <h2>What are you selling?</h2>
        <Segmented
          label="Service type"
          options={["Appointment", "Digital product"]}
          selected={+product}
          onChange={(i) => type(!!i)}
        />
        {product && <small>Includes courses and memberships.</small>}
        <label className="price" htmlFor="price">
          Your listed price
        </label>
        <div className="field">
          ₹
          <input
            value={input}
            onChange={(e) => set(e.target.value.replace(/,/g, ""))}
            inputMode="decimal"
            id="price"
            aria-describedby="hint"
            aria-invalid={price === null}
          />
        </div>
        <small id="hint" className={price === null ? "error" : ""}>
          {price === null
            ? "Enter ₹0 or ₹100–₹99,99,999.99 with up to two decimals."
            : "Free (₹0) or at least ₹100 for a paid service."}
        </small>
        <div className="presets">
          {[0, 300, 1000, 2500].map((n) => (
            <button key={n} onClick={() => set(String(n))}>
              {n ? money(n * 100) : "Free"}
            </button>
          ))}
        </div>
        {!product && (
          <>
            <label>
              <input
                type="checkbox"
                checked={pan}
                onChange={() => setPan(!pan)}
              />
              PAN on file
            </label>
            <label>
              <input
                type="checkbox"
                checked={gst}
                onChange={() => setGst(!gst)}
              />
              GST registered
            </label>
          </>
        )}
        <button
          className="reset"
          onClick={() => {
            type(false);
            set("1000");
            setPan(true);
            setGst(false);
          }}
        >
          Reset calculator
        </button>
      </div>
      <section className="results" aria-live="polite">
        <h2>Per booking</h2>
        {price === null ? (
          <p>Enter a valid price to compare plans.</p>
        ) : (
          <>
            <Line name="Guest pays" value={money(a.total)} strong />
            <small>
              {a.platform
                ? "Includes the ₹10 guest fee with GST."
                : "No guest fee applies."}{" "}
              Same on both plans.
            </small>
            <div className="compare head">
              <span>Host breakdown</span>
              <strong>Starter</strong>
              <strong>Pro</strong>
            </div>
            {compare("Listed price", "price")}
            {compare(
              product ? "All-in fee (12% / 6%)" : "Commission (9% / 0%)",
              "commission",
            )}
            {!product && (
              <>
                {compare("Gateway (~2%)", "gateway")}
                {compare(pan ? "TDS (0.1%)" : "TDS (5%)", "tds")}
                {compare(gst ? "TCS (0.5%)" : "TCS (exempt)", "tcs")}
              </>
            )}
            <div className="net">{compare("You receive", "payout")}</div>
            <small>
              {product
                ? "Processing and withholding are included in the fee."
                : "Estimate using 2% of the guest total for processing. Actual costs vary by payment method."}{" "}
              Pro subscription billed separately.
            </small>
            {!pan && !product && !!price && (
              <p className="error">
                Add your PAN and complete KYC before taking paid bookings.
              </p>
            )}
          </>
        )}
      </section>
    </div>
  );
}
export function HostFees() {
  return (
    <main id="content">
      <section className="fee-hero">
        <div className="wrap">
          <div className="intro">
            <span className="tag">
              <ReceiptText size={17} />
              Host fees
            </span>
            <h1>
              See what <em>you keep.</em>
            </h1>
            <p>Enter your price to compare payouts on Starter and Pro.</p>
          </div>
          <Calculator />
          <a className="fee-link" href={payments + "#booking"}>
            Preview a host booking page →
          </a>
          <div className="notice">
            <Info size={18} />
            <span>
              Starter has no subscription fee. Pro costs ₹199 monthly or ₹1,199
              yearly, plus GST. Enterprise rates depend on your agreement.{" "}
              <a href={live + "/pricing"}>View plans</a>
            </span>
          </div>
        </div>
      </section>
      <Questions
        title="How fees work"
        items={[
          [
            "Who pays the ₹10 platform fee?",
            "Guests pay it on appointments priced at ₹300 or more. The ₹10 includes ₹1.53 GST. Smaller appointments and digital products carry no guest fee. Free bookings have no deductions.",
          ],
          [
            "Which charges come out of my payout?",
            "On appointments, Starter deducts 9% commission including GST. Pro deducts 0% commission. Both pass through the actual gateway cost. For products, courses and memberships, the total deduction is 12% on Starter or 6% on Pro.",
          ],
          [
            "How do PAN and GST affect my estimate?",
            "TDS on the listed price is 0.1% with a PAN or 5% without one. GST-registered hosts also have 0.5% TCS withheld. TDS is credited against your PAN and TCS against your GSTIN. You handle any GST due on your service.",
          ],
          [
            "When can I expect my payout?",
            <>
              Complete KYC to activate your linked account. Transfers are
              normally released about 24 hours after the scheduled end.
              Requested payouts have a ₹100 minimum. Disputes or incomplete
              verification can delay payment.{" "}
              <a href={payments}>See how payments work</a>
            </>,
          ],
          [
            "What happens after a cancellation?",
            <>
              If you cancel, your guest gets a full refund. A guest who cancels
              within the refundable window gets the service price back,
              excluding platform and processing charges. Neither case earns a
              payout. Late cancellations and no-shows follow the{" "}
              <a href={live + "/refund"}>refund policy</a>.
            </>,
          ],
          [
            "Where can I check my statement?",
            <>
              Review individual bookings in your payouts dashboard. Raise
              questions within 30 days at{" "}
              <a href="mailto:team@meeticulous.com">team@meeticulous.com</a>.
              Refunds, reversals and other adjustments may change your balance.
            </>,
          ],
        ]}
      />
      <section className="wrap highlight">
        <div>
          <h3>Host fee and payment schedule</h3>
          <p>
            Updated 8 December 2026 · Applies when accepted during onboarding.
          </p>
          <a href={live + "/host-agreement"}>Host services agreement</a>
        </div>
        <a className="btn" href={live + fees}>
          Read the full schedule
        </a>
      </section>
    </main>
  );
}
