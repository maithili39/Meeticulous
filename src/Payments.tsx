import {
  BookingEditor,
  defaultBooking,
  bookingServices,
  slot,
  sessionEnd,
  type Booking,
} from "./Booking";
import { useState, useRef, useEffect } from "react";
import {
  CreditCard,
  Wallet,
  Landmark,
  LockKeyhole,
  CalendarDays,
  CircleCheck,
  Package,
  Banknote,
  Clock,
  Plus,
  IdCard,
  Link2,
  ArrowRight,
  Download,
  CircleAlert,
  RotateCcw,
} from "lucide-react";

import "./payments.css";
import { Line, money, live, fees, Questions } from "./shared";
import { quote, parsePrice } from "./fees.mjs";

const methods = [
  { name: "UPI", icon: <img src="/assets/upi.svg" alt="" /> },
  { name: "Card", icon: <CreditCard /> },
  { name: "Net banking", icon: <Landmark /> },
  { name: "Wallet", icon: <Wallet /> },
];
function PaymentMethods({
  selected,
  onSelect,
}: {
  selected: number;
  onSelect: (method: number) => void;
}) {
  return (
    <div className="methods" role="group" aria-label="Payment method">
      {methods.map(({ name, icon }, i) => (
        <button
          key={name}
          onClick={() => onSelect(i)}
          aria-pressed={i === selected}
        >
          {icon}
          {name}
        </button>
      ))}
    </div>
  );
}

type Step =
  | "service"
  | "time"
  | "review"
  | "pending"
  | "failed"
  | "paid"
  | "refunded"
  | "receipt";
type Service = ReturnType<typeof bookingServices>[number];
function SetupSteps() {
  return (
    <details className="payment-setup">
      <summary>How to start accepting payments</summary>
      <ol>
        <li>
          <IdCard />
          Verify your identity with PAN and KYC.
        </li>
        <li>
          <Landmark />
          Connect your bank account for payouts.
        </li>
        <li>
          <Link2 />
          Set a price and share your booking link.
        </li>
      </ol>
    </details>
  );
}

function SampleReceipt({
  service,
  description,
  product,
  method,
}: {
  service: Service;
  description: string;
  product: boolean;
  method: string;
}) {
  const [state, setState] = useState<"idle" | "saving" | "error">("idle");
  const { price, platform, total } = quote(service.price, { product });
  const rows: [string, string][] = [
    [product ? "Product price" : "Session price", money(price)],
  ];
  if (platform) {
    const beforeTax = Math.round(platform / 1.18);
    rows.push(
      ["Platform fee before GST", money(beforeTax)],
      ["GST on fee (18%)", money(platform - beforeTax)],
    );
  }
  rows.push([total ? "Paid via " + method : "Total", money(total)]);
  async function save() {
    setState("saving");
    try {
      const { downloadReceipt } = await import("./receipt");
      await downloadReceipt(service.title, description, rows);
      setState("idle");
    } catch {
      setState("error");
    }
  }
  return (
    <>
      {rows.map(([name, value], i) => (
        <Line
          key={name}
          name={name}
          value={value}
          strong={i === rows.length - 1}
        />
      ))}
      <p className="receipt-end" role="status">
        <CircleCheck size={18} /> Receipt · {total ? "Paid" : "Confirmed"}
      </p>
      <button className="btn pay" disabled={state === "saving"} onClick={save}>
        <Download size={17} />
        {state === "saving" ? "Preparing PDF…" : "Download sample PDF"}
      </button>
      {state === "error" && (
        <p role="alert">Couldn’t prepare the PDF. Please try again.</p>
      )}
    </>
  );
}

const titles: Record<Step, string> = {
  service: "Select a service",
  time: "Choose a time",
  review: "Review checkout",
  pending: "Payment pending",
  failed: "Payment failed",
  paid: "Payment successful",
  refunded: "Payment refunded",
  receipt: "Sample receipt",
};

function Checkout({
  booking,
  update,
  options,
  service,
  product,
  step,
  go,
}: {
  booking: Booking;
  update: (b: Booking) => void;
  options: Service[];
  service: Service;
  product: boolean;
  step: Step;
  go: (s: Step) => void;
}) {
  const { platform, total } = quote(service.price, { product });
  const [method, choose] = useState(0);
  const [outcome, setOutcome] = useState<
    "paid" | "pending" | "failed" | "refunded"
  >("paid");
  const heading = useRef<HTMLHeadingElement>(null);
  const previous = useRef(step);
  useEffect(() => {
    if (previous.current !== step) {
      previous.current = step;
      heading.current?.focus({ preventScroll: true });
      heading.current?.scrollIntoView({ block: "start" });
    }
  }, [step]);
  const free = !total;
  const description = product
    ? "One-time purchase"
    : "Priya Nair · " + service.duration + " min · " + slot(booking) + " IST";
  const amount = money(total);
  const methodName = methods[method].name;
  const [draft, setDraft] = useState(booking);
  const selecting = step === "service" || step === "time";
  const status =
    step === "pending" ||
    step === "failed" ||
    step === "refunded" ||
    step === "paid";
  const retry = () => {
    setOutcome("paid");
    go("review");
  };
  return (
    <section className="checkout" aria-label="Guest checkout">
      <div className="paper" key={step}>
        <div className="preview-label">
          <h2 ref={heading} tabIndex={-1}>
            {free && step === "paid" ? "Order confirmed" : titles[step]}
          </h2>
          <small className="preview-safe">
            <LockKeyhole size={14} /> Preview only · No charge
          </small>
        </div>
        {selecting && (
          <ol className="progress-steps">
            {["Service", "Date & time", "Checkout"].map((label, i) => (
              <li
                key={label}
                aria-current={
                  ["service", "time", "review"][i] === step ? "step" : undefined
                }
              >
                {i + 1}. {label}
              </li>
            ))}
          </ol>
        )}
        {selecting ? (
          <>
            <BookingEditor
              options={options}
              booking={draft}
              update={setDraft}
              timeStep={step === "time"}
            />
            <button
              className="btn pay"
              onClick={() => {
                if (step === "service") go("time");
                else {
                  update(draft);
                  go("review");
                }
              }}
            >
              {step === "service" ? "Choose a time" : "Continue to checkout"}
              <ArrowRight size={17} />
            </button>
            <button className="quiet" onClick={() => go("review")}>
              Cancel editing
            </button>
            {step === "time" && (
              <button className="quiet" onClick={() => go("service")}>
                Change service
              </button>
            )}
          </>
        ) : (
          <>
            <div className="booking">
              <div className="tile">
                {product ? <Package /> : <CalendarDays />}
              </div>
              <div>
                <h3>{service.title}</h3>
                {product ? (
                  <small>{description}</small>
                ) : (
                  <>
                    <small>Priya Nair · {service.duration} min</small>
                    <small>{slot(booking)} IST</small>
                  </>
                )}
              </div>
              {!product && step === "review" && (
                <button
                  className="edit"
                  onClick={() => {
                    setDraft(booking);
                    go("service");
                  }}
                >
                  Edit booking
                </button>
              )}
            </div>
            {step === "review" && (
              <>
                <Line
                  name={product ? "Product price" : "Session price"}
                  value={money(service.price)}
                />
                {platform > 0 && (
                  <Line
                    name="Platform fee (incl. GST)"
                    value={money(platform)}
                  />
                )}
                <Line name="Total" value={amount} strong />
                {!free && (
                  <>
                    <h4 className="method-label">Payment method</h4>
                    <PaymentMethods selected={method} onSelect={choose} />
                    <small className="privacy-note">
                      This demo collects no card or bank details.
                    </small>
                  </>
                )}
                <button
                  className="btn pay"
                  onClick={() => go(free ? "paid" : outcome)}
                >
                  <LockKeyhole size={16} />
                  {free
                    ? "Confirm free order"
                    : "Simulate payment of " + amount}
                </button>
                {!free && (
                  <details className="outcomes">
                    <summary>
                      {outcome === "paid"
                        ? "Preview a different outcome"
                        : "Demo result · " + outcome}{" "}
                      <Plus size={16} />
                    </summary>
                    <label>
                      Demo result
                      <select
                        value={outcome}
                        onChange={(e) =>
                          setOutcome(e.target.value as typeof outcome)
                        }
                      >
                        <option value="paid">Successful</option>
                        <option value="pending">Pending</option>
                        <option value="failed">Failed</option>
                        <option value="refunded">Full refund</option>
                      </select>
                    </label>
                  </details>
                )}
              </>
            )}
            {status && (
              <div className={"paid " + step} role="status">
                {step === "failed" ? (
                  <CircleAlert />
                ) : step === "pending" ? (
                  <Clock />
                ) : step === "refunded" ? (
                  <RotateCcw />
                ) : (
                  <CircleCheck />
                )}
                <strong>{free ? "Free" : amount + " via " + methodName}</strong>
                {step === "pending" ? (
                  <>
                    <p>
                      Waiting for payment verification. Avoid paying again while
                      the result is pending.
                    </p>
                    <button className="btn" onClick={() => go("paid")}>
                      Simulate verification
                    </button>
                  </>
                ) : step === "failed" ? (
                  <>
                    <p>
                      {product ? "Order" : "Booking"} unconfirmed. Check the
                      transaction before retrying.
                    </p>
                    <button className="btn" onClick={retry}>
                      Try another method
                    </button>
                  </>
                ) : step === "refunded" ? (
                  <p>
                    In this example, the full amount went back to the original
                    payment method. No payout is due.
                  </p>
                ) : (
                  <button className="btn" onClick={() => go("receipt")}>
                    View receipt
                  </button>
                )}
              </div>
            )}
            {step === "receipt" && (
              <SampleReceipt
                service={service}
                description={description}
                product={product}
                method={methodName}
              />
            )}
            {(step === "receipt" || step === "refunded") && (
              <button
                className="quiet"
                onClick={() => {
                  setOutcome("paid");
                  choose(0);
                  go("review");
                }}
              >
                Restart preview
              </button>
            )}
          </>
        )}
      </div>
    </section>
  );
}
function Timeline({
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
    <section id="payout-timing" className="release wrap">
      <div className="release-intro">
        <h2>Payout timeline</h2>
        <p>
          Payouts are usually released <strong>24 hours</strong> after your
          session ends.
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
            <small>After verification</small>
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
            <strong>Estimated release</strong>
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
        </details>
      </div>
    </section>
  );
}

function PaymentBenefits() {
  return (
    <section
      className="wrap payment-benefits"
      aria-labelledby="benefits-heading"
    >
      <div className="benefits-heading">
        <small>FROM BOOKING TO YOUR BANK</small>
        <h2 id="benefits-heading">
          Less chasing.
          <br />
          <em>More clarity.</em>
        </h2>
        <p>Payment, confirmation and records stay connected.</p>
      </div>
      <div className="benefit-rows">
        {[
          [
            "01",
            "A booking confirmed by payment",
            "Meeticulous verifies the payment before reserving the slot. Guests receive confirmation by email and WhatsApp.",
          ],
          [
            "02",
            "Records you can reconcile",
            "Your dashboard records payments and their deductions. Meeticulous invoices its fees. You invoice your service.",
          ],
          [
            "03",
            "A clear route to your bank",
            "Payouts appear as held and released in the dashboard. Verification, refunds or disputes can affect release.",
          ],
        ].map(([number, title, body]) => (
          <details key={number}>
            <summary>
              <span>
                <small>{number}</small>
                {title}
              </span>
              <Plus size={18} />
            </summary>
            <p>{body}</p>
          </details>
        ))}
      </div>
      <a className="fee-reference" href={fees}>
        <span>
          <strong>What will I keep?</strong>
          <small>Compare plans and see your estimated payout.</small>
        </span>
        <ArrowRight size={21} />
      </a>
    </section>
  );
}
function RefundExample({ price }: { price: number }) {
  const [scenario, select] = useState(0);
  const options = [
    ["Host misses the session", quote(price).total],
    ["Guest cancels over 24 hours ahead", price],
    ["Guest cancels 6–24 hours ahead", Math.round(price / 2)],
    ["Guest misses the session", 0],
  ] as const;
  return (
    <span className="refund-example">
      <label>
        Example for a {money(price)} session
        <select
          value={scenario}
          onChange={(e) => select(Number(e.target.value))}
        >
          {options.map(([label], i) => (
            <option key={label} value={i}>
              {label}
            </option>
          ))}
        </select>
      </label>
      <strong aria-live="polite">
        Estimated guest refund · {money(options[scenario][1])}
      </strong>
    </span>
  );
}
export function Payments() {
  const params = new URLSearchParams(location.search);
  const price = parsePrice(params.get("price") ?? "") ?? undefined;
  const product = params.get("type") === "product";
  const options = bookingServices(price);
  const [booking, update] = useState({
    ...defaultBooking,
    service: Math.max(
      0,
      options.findIndex((s) => s.price === price),
    ),
  });
  const service = product
    ? { title: "Digital product", duration: 0, price: price ?? 100000 }
    : options[booking.service];

  const [step, go] = useState<Step>("review");
  const paid = service.price > 0;
  return (
    <main id="content">
      <section className="payment-preview">
        <svg
          className="payment-lines"
          viewBox="0 0 1440 460"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          {Array.from({ length: 32 }, (_, i) => (
            <path
              key={i}
              d={`M-10 ${60 + i * 10} C240 ${65 + i * 13} 225 ${450 - i * 7} 720 430 S1200 ${-55 + i * 14} 1450 ${125 + i * 9}`}
            />
          ))}
        </svg>
        <div className="wrap">
          <div className="payment-intro">
            <h1>
              {product ? (
                <>
                  Digital product <em>checkout</em>
                </>
              ) : !paid ? (
                <>
                  Free <em>bookings</em>
                </>
              ) : (
                <>
                  Accept payments <em>at booking</em>
                </>
              )}
            </h1>
            {paid && <SetupSteps />}
          </div>
          <div className="scene" id="booking">
            <Checkout
              {...{ booking, update, options, service, product, step, go }}
            />
          </div>
        </div>
      </section>
      {service.price > 0 && (
        <div
          className="wrap brands"
          role="group"
          aria-label="Supported payment methods"
        >
          {["upi", "google-pay", "paytm", "visa", "mastercard", "rupay"].map(
            (id) => (
              <img
                key={id}
                src={"/assets/" + id + ".svg"}
                alt={id.replace("-", " ")}
              />
            ),
          )}
        </div>
      )}

      {paid &&
        !product &&
        !["failed", "refunded", "pending"].includes(step) && (
          <Timeline booking={booking} duration={service.duration} />
        )}
      {paid && <PaymentBenefits />}
      <Questions
        title={paid ? "Payment questions" : "Booking questions"}
        items={
          paid
            ? [
                [
                  "How is a payment verified?",
                  <>
                    Razorpay processes the payment. Meeticulous checks its
                    digital signature before confirming the{" "}
                    {product ? "order" : "booking"}. This preview never requests
                    bank details.
                  </>,
                ],
                [
                  "Who provides the invoice?",
                  "The host invoices the " +
                    (product ? "product" : "session") +
                    ". Meeticulous invoices its own fees. The sample receipt shows the guest’s payment breakdown.",
                ],
                [
                  "How do refunds work?",
                  <>
                    {!product && <RefundExample price={service.price} />}
                    Meeticulous reviews refund requests. Approved refunds return
                    to the original payment method.{" "}
                    <a href={live + "/refund"}>Read the refund policy</a>
                  </>,
                ],
                [
                  "What if a payment fails after a debit?",
                  <>
                    Check with your bank for a reversal. If the debit remains,
                    contact{" "}
                    <a href="mailto:team@meeticulous.com">
                      Meeticulous support
                    </a>{" "}
                    with the transaction reference.
                  </>,
                ],
              ]
            : [
                [
                  "Do guests need a payment method?",
                  "No. Guests can confirm this free order without entering card or bank details.",
                ],
              ]
        }
      />
    </main>
  );
}
