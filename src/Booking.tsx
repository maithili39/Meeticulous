import { useState } from "react";
import { CalendarDays, Check, Clock3, ReceiptText, X } from "lucide-react";
import { fees, Line, money } from "./shared";
import { quote } from "./fees.mjs";

export const services = [
  { title: "Discovery call", duration: 30, price: 150000 },
  { title: "Quick question", duration: 10, price: 25000 },
  { title: "Strategy session", duration: 60, price: 250000 },
];
const times = ["10:00 am", "11:30 am", "2:00 pm", "4:30 pm"];
export const defaultBooking = { service: 0, date: 16, time: 3 };
export type Booking = typeof defaultBooking;
export function slot({ date, time }: Booking) {
  return (
    new Date(2027, 0, date).toLocaleDateString("en-GB", {
      weekday: "short",
      day: "numeric",
      month: "short",
    }) +
    " · " +
    times[time]
  );
}
export function BookingEditor({
  booking,
  apply,
  close,
}: {
  booking: Booking;
  apply: (next: Booking) => void;
  close: () => void;
}) {
  const [draft, set] = useState(booking);
  const selected = services[draft.service];
  const summary = quote(selected.price);
  return (
    <div className="editor">
      <button aria-label="Close booking demo" className="close" onClick={close}>
        <X />
      </button>
      <h2 id="booking-title">
        Try a <em>booking</em>
      </h2>
      <p>Sample sessions with Priya Nair. No live slots or payments.</p>
      <div className="booking-grid">
        <div>
          <h3>Choose a service</h3>
          {services.map((s, i) => (
            <button
              key={s.title}
              className="option"
              aria-pressed={draft.service === i}
              onClick={() => set({ ...draft, service: i })}
            >
              <span>
                {s.title}
                <small>
                  {s.duration} min · {money(s.price)}
                </small>
              </span>
              {draft.service === i && <Check size={18} />}
            </button>
          ))}
        </div>
        <div>
          <h3>January 2027</h3>
          <div className="dates">
            {["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"].map((d) => (
              <small key={d}>{d}</small>
            ))}
            {Array.from({ length: 31 }, (_, i) => i + 1).map((d) => (
              <button
                key={d}
                aria-pressed={draft.date === d}
                aria-label={d + " January 2027"}
                onClick={() => set({ ...draft, date: d })}
              >
                {d}
              </button>
            ))}
          </div>
          <h3>Time in India</h3>
          <div className="times">
            {times.map((t, i) => (
              <button
                key={t}
                aria-pressed={draft.time === i}
                onClick={() => set({ ...draft, time: i })}
              >
                {t}
              </button>
            ))}
          </div>
        </div>
        <div>
          <section className="ticket" aria-live="polite">
            <h3>
              <ReceiptText size={20} /> Your booking
            </h3>
            <strong>{selected.title}</strong>
            <small>{slot(draft)} IST</small>
            <Line name="Service" value={money(summary.price)} />
            <Line name="Guest fee" value={money(summary.platform)} />
            <Line name="Total" value={money(summary.total)} strong />
          </section>
          <button className="btn pay" onClick={() => apply(draft)}>
            Continue to checkout
          </button>
          <a
            className="fee-link"
            href={fees + "?price=" + selected.price / 100}
          >
            Compare host payouts
          </a>
        </div>
      </div>
    </div>
  );
}
