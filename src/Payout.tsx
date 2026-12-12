import { useState, useEffect } from "react";
import { Banknote, Clock, Landmark, CheckCircle2, Plus } from "lucide-react";
import { Line, money, payments } from "./shared";
import { parsePrice, quote } from "./fees.mjs";
import "./payout.css";

const definitions = {
  TDS: "Income tax withheld from your listed price and credited against your PAN.",
  TCS: "GST collected at source and credited against your GSTIN. On appointments, it applies when you are GST registered.",
  "Razorpay Route":
    "The service Meeticulous uses to send your share of a payment to your payout account.",
  "Linked Account":
    "Your verified Razorpay payout account connected to your bank details.",
};
export function Tooltip({ term }: { term: keyof typeof definitions }) {
  return (
    <details className="term">
      <summary>
        {term} <span aria-hidden="true">?</span>
      </summary>
      <span>{definitions[term]}</span>
    </details>
  );
}

import { defaultBooking, sessionEnd, type Booking } from "./Booking";
export function Timeline({
  booking = defaultBooking,
  duration = 30,
}: {
  booking?: Booking;
  duration?: number;
}) {
  const end = sessionEnd(booking, duration);
  const release = new Date(end);
  release.setDate(release.getDate() + 1);
  const formatTime = (date: Date) =>
    date.toLocaleString("en-IN", {
      day: "numeric",
      month: "short",
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
    });
  return (
    <section id="payout-timing" className="release">
      <div className="release-intro">
        <h2>When you get paid</h2>
        <p>
          Usually <strong>24 hours</strong> after your session ends.
        </p>
      </div>
      <div>
        <ol
          className="release-path"
          aria-label="Example payout in Indian Standard Time"
        >
          <li>
            <span>
              <Banknote />
            </span>
            <strong>Guest pays</strong>
            <small>At checkout</small>
          </li>
          <li>
            <span>
              <Clock />
            </span>
            <strong>Session ends</strong>
            <small>{formatTime(end)}</small>
          </li>
          <li>
            <span>
              <Landmark />
            </span>
            <strong>Payout released</strong>
            <small>{formatTime(release)}</small>
          </li>
        </ol>
        <details className="release-info">
          <summary>
            How the hold works <Plus size={16} />
          </summary>
          <p>
            Payment is held from booking until release. Incomplete verification
            or a dispute can delay it. Example times are in IST.
          </p>
          <div className="term-row">
            <Tooltip term="Razorpay Route" />
            <Tooltip term="Linked Account" />
          </div>
        </details>
      </div>
    </section>
  );
}
export function Setup() {
  return (
    <ul className="setup-list" aria-label="Set up paid bookings">
      {[
        "Add PAN before your first paid booking",
        "Complete KYC for payouts",
        "Link your bank account",
      ].map((step) => (
        <li key={step}>
          <CheckCircle2 size={18} />
          {step}
        </li>
      ))}
    </ul>
  );
}

function deduction(paise: number) {
  return (paise ? "−" : "") + money(paise, true);
}
export function PayoutBreakdown({
  result,
  product,
}: {
  result: ReturnType<typeof quote>;
  product: boolean;
}) {
  return (
    <div className="waterfall">
      <Line name="Guest pays" value={money(result.total, true)} strong />
      {result.platform > 0 && (
        <small>Includes {money(result.platform)} guest fee with GST</small>
      )}
      <Line name="Listed price" value={money(result.price, true)} />
      {product ? (
        <Line name="All-in commission" value={deduction(result.commission)} />
      ) : (
        result.price > 0 && (
          <details className="charge-detail">
            <summary>
              <span>
                Deductions <Plus size={14} />
              </span>
              {deduction(result.price - result.payout)}
            </summary>
            <Line name="Commission" value={deduction(result.commission)} />
            <Line name="Processing (~2%)" value={deduction(result.gateway)} />
            <Line name="TDS" value={deduction(result.tds)} />
            <Line name="TCS" value={deduction(result.tcs)} />
          </details>
        )
      )}
      <Line
        name={product ? "You keep per sale" : "You keep per session"}
        value={money(result.payout, true)}
        strong
      />
    </div>
  );
}

type PlanProps = {
  pro?: boolean;
  product?: boolean;
  selected: boolean;
  recommended: boolean;
  onSelect: () => void;
  net?: number;
  savings?: number;
};
export function PlanCard({
  pro,
  product,
  selected,
  recommended,
  onSelect,
  net,
  savings,
}: PlanProps) {
  return (
    <article className="plan-card" data-selected={selected}>
      <div className="plan-heading">
        <h3>{pro ? "Pro" : "Starter"}</h3>
        {recommended && <span className="plan-badge">Recommended</span>}
      </div>
      <p>{product ? (pro ? "6%" : "12%") : pro ? "0%" : "9%"} commission</p>
      {net !== undefined && (
        <p>
          <strong>{money(net, true)}</strong> net / month
        </p>
      )}
      {recommended && savings !== undefined && (
        <p className="plan-saving">Save {money(savings, true)}/month</p>
      )}
      <button
        className="plan-button"
        type="button"
        aria-pressed={selected}
        onClick={onSelect}
      >
        {selected ? "Showing" : "Show"} {pro ? "Pro" : "Starter"} breakdown
      </button>
    </article>
  );
}

export function PayoutCalculator({
  price: initial = "1000",
  hostView = false,
  onCheckout,
}: {
  price?: string;
  hostView?: boolean;
  onCheckout?: (href: string) => void;
}) {
  const saved = hostView ? history.state?.estimate : undefined;
  const [priceInput, setPrice] = useState<string>(saved?.priceInput ?? initial);
  const [volumeInput, setVolume] = useState<string>(saved?.volumeInput ?? "3");
  const [product, setProduct] = useState<boolean>(saved?.product ?? false);
  const [pan, setPan] = useState<boolean>(saved?.pan ?? true);
  const [gst, setGst] = useState<boolean>(saved?.gst ?? false);
  const [annual, setAnnual] = useState<boolean>(saved?.annual ?? false);
  const [selected, setSelected] = useState<number | null>(
    saved?.selected ?? null,
  );
  const price = parsePrice(priceInput);
  const volume = /^\d{1,4}$/.test(volumeInput) ? Number(volumeInput) : null;
  const href =
    price === null
      ? payments
      : payments + "?price=" + price / 100 + (product ? "&type=product" : "");
  useEffect(() => {
    if (!hostView) return;
    history.replaceState(
      {
        ...history.state,
        estimate: {
          priceInput,
          volumeInput,
          product,
          pan,
          gst,
          annual,
          selected,
        },
      },
      "",
    );
    onCheckout?.(href);
  }, [
    hostView,
    priceInput,
    volumeInput,
    product,
    pan,
    gst,
    annual,
    selected,
    href,
    onCheckout,
  ]);
  const plans =
    price === null
      ? null
      : [false, true].map((pro) => quote(price, { pro, product, pan, gst }));
  const subscription = annual ? 119900 : 19900 * 12;
  const difference =
    plans && volume !== null
      ? (plans[1].payout - plans[0].payout) * volume * 12 - subscription
      : null;
  const winner =
    difference === null || difference === 0 ? null : Number(difference > 0);
  const active = selected ?? winner ?? 0;

  const billing = (
    <label>
      Pro billing
      <select
        value={annual ? "year" : "month"}
        onChange={(e) => setAnnual(e.target.value === "year")}
      >
        <option value="month">₹199 billed monthly</option>
        <option value="year">₹1,199 billed annually</option>
      </select>
    </label>
  );
  const controls = (
    <div className="decision-inputs">
      <label>
        What you sell
        <select
          value={product ? "product" : "appointment"}
          onChange={(e) => setProduct(e.target.value === "product")}
        >
          <option value="appointment">Appointments</option>
          <option value="product">Digital products</option>
        </select>
      </label>
      <label>
        Price per {product ? "sale" : "session"} (₹)
        <input
          value={priceInput}
          inputMode="decimal"
          onChange={(e) => setPrice(e.target.value)}
          aria-invalid={price === null}
        />
        {price === null && (
          <small>
            Enter ₹0 or a price of ₹100 or more, up to two decimal places.
          </small>
        )}
      </label>
      <label>
        {product ? "Sales" : "Sessions"} per month
        <input
          value={volumeInput}
          inputMode="numeric"
          onChange={(e) => setVolume(e.target.value)}
          aria-invalid={volume === null}
        />
        {volume === null && (
          <small>Enter a whole number from 0 to 9,999.</small>
        )}
      </label>
      {!hostView && billing}
      {!product && (
        <>
          <details className="tax-options">
            <summary>
              Tax settings <Plus size={16} />
            </summary>
            <label className="check-option">
              <input
                type="checkbox"
                checked={pan}
                onChange={(e) => setPan(e.target.checked)}
              />{" "}
              PAN on file
            </label>
            <label className="check-option">
              <input
                type="checkbox"
                checked={gst}
                onChange={(e) => setGst(e.target.checked)}
              />{" "}
              GST registered (+0.5% TCS)
            </label>
          </details>
        </>
      )}
      {!product && !pan && (
        <p className="setup-warning">
          Add your PAN before your first paid booking and complete KYC for
          payouts.
        </p>
      )}
    </div>
  );
  const choices = (
    <div className="plan-cards">
      {[false, true].map((pro, i) => (
        <PlanCard
          key={i}
          pro={pro}
          product={product}
          selected={active === i}
          recommended={winner === i}
          onSelect={() => setSelected(i)}
          net={
            plans && volume !== null
              ? Math.round(
                  plans[i].payout * volume - (pro ? subscription / 12 : 0),
                )
              : undefined
          }
          savings={
            difference === null
              ? undefined
              : Math.round(Math.abs(difference) / 12)
          }
        />
      ))}
    </div>
  );
  if (hostView)
    return (
      <section id="plans" className="sheet-grid">
        <div>
          <h2>
            <span>1</span> Your service
          </h2>
          {controls}
        </div>
        <div>
          <h2>
            <span>2</span> Compare plans
          </h2>
          <div className="decision-inputs">{billing}</div>
          {choices}
          <small aria-live="polite">
            {difference === 0 ? "Both plans cost the same. " : null}
            {annual ? "Yearly cost averaged over 12 months. " : null}
            {!product && (
              <>
                Pro pays off from <b>{annual ? "₹1,111" : "₹2,212"}</b> in
                monthly appointment sales.
              </>
            )}
          </small>
        </div>
        <div>
          <h2>
            <span>3</span> Your payout
          </h2>
          <div className="sheet-receipt" aria-live="polite">
            <div className="stub">
              <b>{active ? "Pro" : "Starter"}</b>
              <span>{product ? "Digital product" : "Appointment"}</span>
            </div>
            {plans ? (
              <PayoutBreakdown result={plans[active]} product={product} />
            ) : (
              <p>Enter a valid price to see your payout.</p>
            )}
          </div>
          {plans && volume !== null && (
            <a className="btn" href={href}>
              Preview guest checkout →
            </a>
          )}
        </div>
      </section>
    );
  return (
    <section id="plans" className="decision-section">
      <h2>Which plan costs less?</h2>
      <div className="break-even">
        <strong>Pro break-even for appointments</strong>
        <span>
          ₹2,212/month on monthly Pro · ₹1,111/month on annual Pro in listed
          sales.
        </span>
      </div>
      <div className="decision-layout">
        {controls}
        <div>
          {choices}
          <small aria-live="polite">
            {difference === 0
              ? "Both plans cost the same at this volume. "
              : winner !== null
                ? "Recommended: " + (winner ? "Pro" : "Starter") + ". "
                : ""}
            {annual ? "Annual subscription averaged over 12 months. " : ""}
            Compare appointment gateway fees at an estimated 2%, using the
            advertised Pro prices.
          </small>
          {plans && (
            <PayoutBreakdown result={plans[active]} product={product} />
          )}
        </div>
      </div>
    </section>
  );
}
