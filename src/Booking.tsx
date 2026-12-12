import { useState, useRef, useLayoutEffect } from "react";
import { ArrowLeft, Check, Clock3, ReceiptText, X } from "lucide-react";
import { Line, money } from "./shared";
import { quote } from "./fees.mjs";

const services = [
  { title: "Discovery call", duration: 30, price: 150000 },
  { title: "Quick question", duration: 10, price: 25000 },
  { title: "Strategy session", duration: 60, price: 250000 },
];
export function bookingServices(price?: number) {
  if (
    price === undefined ||
    services.some((service) => service.price === price)
  )
    return services;
  return [{ title: "Your appointment", duration: 30, price }, ...services];
}
const starts = [600, 690, 840, 990];
const times = starts.map((minutes) =>
  new Date(2027, 0, 1, 0, minutes)
    .toLocaleTimeString("en-IN", {
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
    })
    .toLowerCase()
    .replace(/\s+/g, " "),
);
export function sessionEnd({ date, time }: Booking, duration: number) {
  return new Date(2027, 0, date, 0, starts[time] + duration);
}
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
  options,
  apply,
  close,
}: {
  booking: Booking;
  options: typeof services;
  apply: (next: Booking) => void;
  close: () => void;
}) {
  const [draft, set] = useState(booking);

  const [timeStep, showTimes] = useState(false);
  const [filter, filterBy] = useState(0);
  const title = useRef<HTMLHeadingElement>(null);
  useLayoutEffect(() => {
    title.current?.focus({ preventScroll: true });
    title.current?.closest("dialog")?.scrollTo(0, 0);
  }, [timeStep]);
  const selected = options[draft.service];
  const summary = quote(selected.price);
  return (
    <div className="editor">
      <button aria-label="Close booking demo" className="close" onClick={close}>
        <X />
      </button>
      <div className="host-name">Priya Nair · Online sessions</div>
      <h2 ref={title} tabIndex={-1} id="booking-title">
        {timeStep ? "Choose a time" : "Select a service"}
      </h2>
      <ol className="journey">
        <li aria-current={!timeStep ? "step" : undefined}>1. Service</li>
        <li aria-current={timeStep ? "step" : undefined}>2. Date &amp; time</li>
        <li>3. Checkout</li>
      </ol>
      <div className="booking-grid">
        {timeStep ? (
          <>
            <div className="month" key="calendar">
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
            </div>
            <div key="slots">
              <h3 className="slot-date">
                <Clock3 size={17} />
                {slot(draft).split(" · ")[0]} · IST
              </h3>
              <div className="times">
                {times.map((t, i) => (
                  <button
                    key={t}
                    aria-pressed={draft.time === i}
                    onClick={() => set({ ...draft, time: i })}
                  >
                    {t}
                    {draft.time === i && <Check size={17} />}
                  </button>
                ))}
              </div>
              <button className="back-step" onClick={() => showTimes(false)}>
                <ArrowLeft size={16} /> Change service
              </button>
            </div>
          </>
        ) : (
          <>
            <div key="duration">
              <h3>Duration</h3>
              <div className="durations">
                {["All sessions", "30 min or less", "Over 30 min"].map(
                  (name, i) => (
                    <button
                      className="option"
                      key={name}
                      aria-pressed={filter === i}
                      onClick={() => {
                        filterBy(i);
                        if (i && (selected.duration <= 30 ? 1 : 2) !== i)
                          set({
                            ...draft,
                            service: options.findIndex(
                              (s) => (s.duration <= 30 ? 1 : 2) === i,
                            ),
                          });
                      }}
                    >
                      {name}
                    </button>
                  ),
                )}
              </div>
            </div>
            <div key="sessions">
              <h3>Available services</h3>
              {options.map(
                (s, i) =>
                  (!filter || filter === (s.duration <= 30 ? 1 : 2)) && (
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
                  ),
              )}
            </div>
          </>
        )}
        <div>
          <section className="ticket" aria-live="polite">
            <h3>
              <ReceiptText size={20} />
              Your booking
            </h3>
            <strong>{selected.title}</strong>
            <small>
              {selected.duration} min · Priya Nair
              {timeStep && (
                <>
                  <br />
                  {slot(draft)} IST
                </>
              )}
            </small>
            <Line name="Service" value={money(summary.price)} />
            <Line name="Guest fee" value={money(summary.platform)} />
            <Line name="Total" value={money(summary.total)} strong />
          </section>
          <button
            className="btn pay"
            onClick={() => (timeStep ? apply(draft) : showTimes(true))}
          >
            {timeStep ? "Continue to checkout" : "Choose a time"}
          </button>
        </div>
      </div>
      <small className="demo-note">Demo only · No live slots or payments</small>
    </div>
  );
}
