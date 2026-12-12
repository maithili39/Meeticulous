import {
  BookingEditor,
  defaultBooking,
  bookingServices,
  slot,
} from "./Booking";
import { useState, useRef, useEffect } from "react";
import {
  CreditCard,
  Wallet,
  Landmark,
  LockKeyhole,
  CalendarDays,
  CircleCheck,
  ShieldCheck,
  Package,
  Wifi,
} from "lucide-react";
import { live, Questions, Line, money } from "./shared";
import { Setup, Timeline } from "./Payout";
import { Testimonial } from "./Testimonials";
import { quote, parsePrice } from "./fees.mjs";

const methods = ["UPI", "Card", "Net banking", "Wallet"];
export function Checkout({
  initial = 0,
  booking = defaultBooking,
  edit,
  service = bookingServices()[booking.service],
  product = false,
}: {
  initial?: number;
  booking?: typeof defaultBooking;
  edit?: () => void;
  service?: ReturnType<typeof bookingServices>[number];
  product?: boolean;
}) {
  const example = quote(service.price, { product });
  const [step, change] = useState(initial);
  const [method, choose] = useState(0);
  const free = example.total === 0;
  return (
    <div className="checkout">
      <div className="paper">
        <div className="booking">
          <div className="tile">{product ? <Package /> : <CalendarDays />}</div>
          <div>
            <h3>{service.title}</h3>
            {product ? (
              <small>One-time purchase</small>
            ) : (
              <>
                <small>Priya Nair · {service.duration} min</small>
                <small>{slot(booking)} IST</small>
              </>
            )}
          </div>
          {edit && step === 0 && (
            <button className="edit" onClick={edit}>
              Edit booking
            </button>
          )}
        </div>
        {step === 0 ? (
          <>
            <Line
              name={product ? "Product price" : "Session price"}
              value={money(service.price)}
            />
            <Line
              name="Platform fee (incl. GST)"
              value={money(example.platform)}
            />
            <Line name="Total" value={money(example.total)} strong />
            {!free && (
              <div className="methods" role="group" aria-label="Payment method">
                {methods.map((name, i) => (
                  <button
                    key={name}
                    onClick={() => choose(i)}
                    aria-pressed={i === method}
                  >
                    {
                      [
                        <img src="/assets/upi.svg" alt="" />,
                        <CreditCard />,
                        <Landmark />,
                        <Wallet />,
                      ][i]
                    }
                    {name}
                  </button>
                ))}
              </div>
            )}
            <button
              className="btn pay"
              onClick={() => change(1)}
              aria-label={
                free
                  ? "Confirm free order"
                  : "Simulate payment of " + money(example.total)
              }
            >
              <LockKeyhole size={16} />
              {free ? "Confirm free order" : "Pay " + money(example.total)}
            </button>
          </>
        ) : step === 1 ? (
          <div className="paid">
            <CircleCheck size={50} />
            <h3 role="status">
              {free ? "Order confirmed" : "Payment successful"}
            </h3>
            <p>
              {free ? "Free" : money(example.total) + " via " + methods[method]}
            </p>
            <button className="btn" onClick={() => change(2)}>
              View receipt
            </button>
          </div>
        ) : (
          <>
            <Line
              name={product ? "Product price" : "Session price"}
              value={money(service.price)}
            />
            {!!example.platform && (
              <>
                <Line name="Platform fee before GST" value="₹8.47" />
                <Line name="GST on fee (18%)" value="₹1.53" />
              </>
            )}
            <Line
              name={free ? "Total" : "Paid via " + methods[method]}
              value={money(example.total)}
              strong
            />
            <p className="receipt-end" role="status">
              <CircleCheck size={18} /> Receipt · {free ? "Confirmed" : "Paid"}
            </p>
          </>
        )}
      </div>
    </div>
  );
}
export function Payments() {
  const dialog = useRef<HTMLDialogElement>(null);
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
  const [version, bump] = useState(0);
  const [editing, edit] = useState(false);
  function open() {
    edit(true);
    dialog.current?.showModal();
  }
  useEffect(() => {
    if (!product && location.hash === "#booking") open();
  }, []);
  function close() {
    dialog.current?.close();
    edit(false);
  }
  return (
    <main id="content">
      <section className="hero">
        <div className="wrap split">
          <div className="copy">
            <h1>
              Guest <br />
              <em>checkout.</em>
            </h1>
            <p>
              {service.price === 0
                ? "Confirm a free " +
                  (product ? "order" : "booking") +
                  " without a payment method."
                : "Guests pay upfront and get a receipt when payment is confirmed."}
            </p>
            <details className="setup-help">
              <summary>Set up payments</summary>
              <Setup />
            </details>
            <small className="security">
              <ShieldCheck size={17} />
              Demo only · No money will be charged
            </small>
          </div>
          <div className="scene">
            <div className="plastic" aria-hidden="true">
              <Wifi style={{ transform: "rotate(90deg)" }} size={32} />
              <i />
            </div>
            <img className="coin" src="/assets/coin.svg" alt="" />
            <span className="shine" aria-hidden="true">
              ✦
            </span>
            <Checkout
              key={version}
              booking={booking}
              service={service}
              product={product}
              edit={product ? undefined : open}
            />
            <dialog
              ref={dialog}
              aria-labelledby="booking-title"
              onClose={() => {
                edit(false);
                if (location.hash === "#booking")
                  history.replaceState(
                    null,
                    "",
                    location.pathname + location.search,
                  );
              }}
            >
              {editing && (
                <BookingEditor
                  options={options}
                  booking={booking}
                  close={close}
                  apply={(value) => {
                    update(value);
                    bump((n) => n + 1);
                    close();
                    document
                      .querySelector(".scene")
                      ?.scrollIntoView({ block: "center" });
                  }}
                />
              )}
            </dialog>
          </div>
        </div>
      </section>
      <div className="wrap brands">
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
      <div className="wrap payment-decisions">
        {!product && service.price > 0 && (
          <Timeline booking={booking} duration={service.duration} />
        )}
        {!product && <Testimonial id="arjun" />}
      </div>
      <Questions
        title="Payment questions"
        items={[
          [
            "Who sends the invoice?",
            "Meeticulous invoices the platform fee and any commission. You issue the invoice for your service. Your payout statement lists deductions for each booking.",
          ],
          [
            "How do refunds work?",
            <>
              Refunds depend on the service and when it was cancelled.{" "}
              <a href={live + "/refund"}>See the refund policy</a>
            </>,
          ],
        ]}
      />
    </main>
  );
}
