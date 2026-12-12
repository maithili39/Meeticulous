import { BookingEditor, defaultBooking, services, slot } from "./Booking";
import { useState, useRef, useEffect } from "react";
import {
  CreditCard,
  Wallet,
  Landmark,
  LockKeyhole,
  CalendarDays,
  CircleCheck,
  ShieldCheck,
  Calculator,
  Clock3,
  ReceiptText,
  Wifi,
} from "lucide-react";
import {
  fees,
  live,
  start,
  Questions,
  Segmented,
  Line,
  CheckItem,
  money,
} from "./shared";
import { quote } from "./fees.mjs";

const methods = ["UPI", "Card", "Net banking", "Wallet"];
export function Checkout({
  initial = 0,
  booking = defaultBooking,
  edit,
}: {
  initial?: number;
  booking?: typeof defaultBooking;
  edit?: () => void;
}) {
  const service = services[booking.service];
  const example = quote(service.price);
  const [step, change] = useState(initial);
  const [method, choose] = useState(0);
  return (
    <div className="checkout">
      <div className="paper">
        <div className="booking">
          <div className="tile">
            <CalendarDays />
          </div>
          <div>
            <h3>{service.title}</h3>
            <small>Priya Nair · {service.duration} min</small>
            <small>{slot(booking)}</small>
          </div>
          {edit ? (
            <button className="edit" onClick={edit}>
              Edit
            </button>
          ) : (
            <span>Demo</span>
          )}
        </div>
        {step === 0 ? (
          <>
            <Line name="Session price" value={money(service.price)} />
            <Line
              name="Platform fee (incl. GST)"
              value={money(example.platform)}
            />
            <Line name="Total" value={money(example.total)} strong />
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
            <button
              className="btn pay"
              onClick={() => change(1)}
              aria-label={"Simulate payment of " + money(example.total)}
            >
              <LockKeyhole size={16} />
              Pay {money(example.total)}
            </button>
          </>
        ) : step === 1 ? (
          <div className="paid">
            <CircleCheck size={50} />
            <h3>Payment successful</h3>
            <p>
              {money(example.total)} via {methods[method]}
              <br />
              {slot(booking)} confirmed
            </p>
            <button className="btn" onClick={() => change(2)}>
              View receipt
            </button>
          </div>
        ) : (
          <>
            <Line name="Session price" value={money(service.price)} />
            <Line
              name="Platform fee before GST"
              value={example.platform ? "₹8.47" : "₹0"}
            />
            <Line
              name="GST on fee (18%)"
              value={example.platform ? "₹1.53" : "₹0"}
            />
            <Line
              name={"Paid via " + methods[method]}
              value={money(example.total)}
              strong
            />
            <button className="btn pay" onClick={() => change(0)}>
              Restart demo
            </button>
          </>
        )}
      </div>
      <Segmented
        label="Checkout demo"
        options={["Checkout", "Paid", "Receipt"]}
        selected={step}
        onChange={change}
      />
    </div>
  );
}
export function Payments() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [booking, update] = useState(defaultBooking);
  const [version, bump] = useState(0);
  const [editing, edit] = useState(false);
  function open() {
    edit(true);
    dialog.current?.showModal();
  }
  useEffect(() => {
    if (location.hash === "#booking") open();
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
            <span className="tag">
              <Wallet size={17} />
              Payments
            </span>
            <h1>
              Get paid when
              <br />
              <em>clients book.</em>
            </h1>
            <p>
              Accept UPI, cards, net banking and wallets right on your booking
              page. Clients pay upfront, and your payout goes straight to your
              bank.
            </p>
            <div className="actions">
              <button className="btn" onClick={open}>
                <CalendarDays size={17} />
                Try a booking
              </button>
              <a className="btn outline" href={fees}>
                <Calculator size={18} />
                Calculate host fees
              </a>
            </div>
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
            <Checkout key={version} booking={booking} edit={open} />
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
      <section className="wrap journey">
        <h2>
          From booking to <em>bank account</em>
        </h2>
        <div className="steps">
          {[
            [
              <CalendarDays />,
              "Your client books",
              "They choose a time and pay at checkout. An unsuccessful payment leaves the slot open.",
            ],
            [
              <ShieldCheck />,
              "Payment is verified",
              "Meeticulous checks the payment before confirming the booking by WhatsApp and email.",
            ],
            [
              <Landmark />,
              "You get paid",
              "With KYC complete, payouts are typically released about 24 hours after the session ends.",
            ],
          ].map(([icon, title, body]) => (
            <article key={String(title)}>
              <div className="tile">{icon}</div>
              <h3>{title}</h3>
              <p>{body}</p>
            </article>
          ))}
        </div>
      </section>
      <section className="wrap highlight">
        <div>
          <h2>What lands in your bank?</h2>
          <p>Compare the deductions on Starter and Pro for your own price.</p>
        </div>
        <a
          className="btn"
          href={fees + "?price=" + services[booking.service].price / 100}
        >
          Compare at {money(services[booking.service].price)}
        </a>
      </section>
      <Questions
        title="Payment questions"
        items={[
          [
            "How do I set up payouts?",
            <>
              Complete KYC and add your PAN and bank details in your dashboard.
              Meeticulous sets up your linked Razorpay account.{" "}
              <a href={start}>Start as a host</a>
            </>,
          ],
          [
            "Who sends the invoice?",
            "Meeticulous invoices the platform fee and any commission. You issue the invoice for your service. Your payout statement lists deductions for each booking.",
          ],
          [
            "What if I cancel a session?",
            <>
              Your client receives a full refund including the platform fee.
              There is no host payout for that booking.{" "}
              <a href={live + "/refund"}>See the refund policy</a>
            </>,
          ],
          [
            "Can I try the checkout here?",
            "Yes. Pick a payment method and press Pay to preview confirmation and a receipt. The demo collects no details and moves no money.",
          ],
        ]}
      />
    </main>
  );
}
