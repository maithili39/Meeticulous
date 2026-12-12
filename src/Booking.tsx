import { Check, Clock3, Video } from "lucide-react";
import { money } from "./shared";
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
  update,
  timeStep,
}: {
  booking: Booking;
  options: typeof services;
  update: (next: Booking) => void;
  timeStep: boolean;
}) {
  return (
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
                  aria-pressed={booking.date === d}
                  aria-label={d + " January 2027"}
                  onClick={() => update({ ...booking, date: d })}
                >
                  {d}
                </button>
              ))}
            </div>
          </div>
          <div key="slots">
            <h3 className="slot-date">
              <Clock3 size={17} />
              {slot(booking).split(" · ")[0]} · IST
            </h3>
            <div className="times">
              {times.map((t, i) => (
                <button
                  key={t}
                  aria-pressed={booking.time === i}
                  onClick={() => update({ ...booking, time: i })}
                >
                  {t}
                  {booking.time === i && <Check size={17} />}
                </button>
              ))}
            </div>
          </div>
        </>
      ) : (
        <div>
          <div className="service-host">
            <span aria-hidden="true">PN</span>
            <strong>Priya Nair</strong>
            <small>
              <Video size={16} /> Online sessions
            </small>
          </div>
          {options.map((s, i) => (
            <button
              key={s.title}
              className="option"
              aria-pressed={booking.service === i}
              onClick={() => update({ ...booking, service: i })}
            >
              <span>
                {s.title}
                <small>{s.duration} min</small>
              </span>
              <span>
                {money(s.price)}
                {booking.service === i && <Check size={18} />}
              </span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
