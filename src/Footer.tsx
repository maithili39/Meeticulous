import { useEffect, useRef, useState } from "react";
import {
  ArrowUp,
  ArrowUpRight,
  CalendarDays,
  ChevronDown,
  Heart,
  Star,
  Sparkles,
  Instagram,
  Linkedin,
  Facebook,
  Mail,
  MessageCircle,
  IndianRupee,
  Clock,
  Ticket,
} from "lucide-react";
import { live, start, payments, fees } from "./shared";
import "./footer.css";

const groups = {
  Product: {
    "Online scheduling": "/features/online-scheduling",
    "Booking pages": "/features/booking-pages",
    Payments: payments,
    Reminders: "/features/notifications",
    "Google Calendar": "/features/google-calendar",
    Pricing: "/pricing",
  },
  Company: {
    "About Us": "/about",
    Careers: "/careers",
    Blog: "/blog",
    Press: "/press",
    Contact: "/contact",
  },
  Resources: {
    "Help Center": "/help",
    Documentation: "/help/docs",
    FAQ: "/#faq",
    Solutions: "/solutions",
    Compare: "/compare",
    Changelog: "/changelog",
    "Report a bug": "/report-a-bug",
  },
  Legal: {
    Terms: "/terms",
    Privacy: "/privacy",
    Refund: "/refund",
    "Guest Booking Terms": "/guest-terms",
    "Host Agreement": "/host-agreement",
    "Host Fee Schedule": fees,
  },
};
const socials = [
  ["Instagram", "https://instagram.com/sndatarkar", Instagram, "#ff9fb0"],
  ["X", "https://x.com/sndatarkar", () => <span>𝕏</span>, "white"],
  ["LinkedIn", "https://linkedin.com/in/sndatarkar", Linkedin, "#83caff"],
  ["Facebook", "https://facebook.com/sndatarkar", Facebook, "#83caff"],
  [
    "WhatsApp",
    "https://wa.me/15559708785?text=Namaste%2C%20I%20want%20to%20talk%20about%20Meeticulous",
    MessageCircle,
    "#68efad",
  ],
  ["Email", "mailto:team@meeticulous.com", Mail, "white"],
] as const;
const topics = [
  "Online scheduling",
  "Booking pages",
  "UPI payments",
  "WhatsApp reminders",
  "Google Calendar sync",
  "One booking link",
  "For creators",
  "For coaches",
  "For consultants",
  "Free forever plan",
  "Live in minutes",
];
const ornaments = [Sparkles, CalendarDays, Heart, Star];
function Wordmark() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("entered");
        observer.disconnect();
      }
    });
    observer.observe(ref.current!);
    return () => observer.disconnect();
  }, []);
  return (
    <div className="signature" aria-hidden="true" ref={ref}>
      <svg width="0" height="0" style={{ position: "absolute" }}>
        <defs>
          <filter id="chalk">
            <feTurbulence
              type="fractalNoise"
              baseFrequency=".7"
              numOctaves="2"
              seed="7"
              result="noise"
            />
            <feColorMatrix
              in="noise"
              values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 -25 19"
              result="spots"
            />
            <feComposite
              in="SourceGraphic"
              in2="spots"
              operator="in"
              result="texture"
            />
            <feDisplacementMap
              in="texture"
              in2="noise"
              scale="2.5"
              xChannelSelector="R"
              yChannelSelector="G"
            />
          </filter>
        </defs>
      </svg>
      <div className="doodles">
        {[
          Sparkles,
          Clock,
          Heart,
          CalendarDays,
          Star,
          Ticket,
          IndianRupee,
          Clock,
          Heart,
          Star,
        ].map((Icon, i) => (
          <Icon
            key={i}
            size=".16em"
            style={{
              left: 4 + i * 10 + "%",
              animationDuration: 15 + (i % 3) * 3 + "s",
              animationDelay: (-(2 + i * 7) % 15) + "s",
            }}
          />
        ))}
      </div>
      {"Meeticulous".split("").map((c, i) => {
        const mascot = [0, 2, 6, 9].indexOf(i) + 1;
        return (
          <span key={i} style={{ animationDelay: i * 50 + "ms" }}>
            <b>{c}</b>
            {mascot > 0 && (
              <img
                alt=""
                loading="lazy"
                src={"/assets/footer" + mascot + "-110.webp"}
              />
            )}
          </span>
        );
      })}
    </div>
  );
}
export function Footer({
  action = "Get started for free",
}: {
  action?: string;
}) {
  const [expanded, toggle] = useState("");
  return (
    <footer>
      <a
        className={
          "join" +
          (action === "Start accepting payments" ? " join-payments" : "")
        }
        href={start}
      >
        <strong className="join-text">{action}</strong>{" "}
        <span className="join-arrow" aria-hidden="true">
          <ArrowUpRight size="54%" />
        </span>
      </a>
      <div className="ticker" aria-hidden="true">
        <div>
          {[...topics, ...topics].map((text, i) => {
            const Icon = ornaments[(i % topics.length) % 4];
            return (
              <span key={i}>
                {text}
                <Icon size={20} />
              </span>
            );
          })}
        </div>
      </div>
      <div className="foot-inner">
        <div className="foot-grid">
          <div>
            <a href={live}>
              <img
                src="/assets/inverse.svg"
                width="176"
                height="28"
                alt="Meeticulous"
              />
            </a>
            <div className="networks">
              {socials.map(([name, url, Icon, color]) => (
                <a
                  key={name}
                  href={url}
                  aria-label={name}
                  style={{ "--brand": color } as React.CSSProperties}
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>
          {Object.entries(groups).map(([title, links]) => (
            <div className="foot-group" key={title}>
              <h3>{title}</h3>
              <button
                aria-expanded={expanded === title}
                onClick={() => toggle(expanded === title ? "" : title)}
              >
                {title}
                <ChevronDown size={16} />
              </button>
              <div>
                {Object.entries(links).map(([label, path]) => (
                  <a
                    key={path}
                    href={
                      path === fees || path === payments ? path : live + path
                    }
                  >
                    {label}
                  </a>
                ))}
              </div>
            </div>
          ))}
        </div>
        <Wordmark />
        <div className="credits">
          <span>© 2026 Meeticulous. All rights reserved.</span>
          <span>
            Operated and Hand crafted by the humans of Rajmudra Media LLP
          </span>
          <button
            onClick={() =>
              window.scrollTo({
                top: 0,
                behavior: matchMedia("(prefers-reduced-motion: reduce)").matches
                  ? "instant"
                  : "smooth",
              })
            }
          >
            Back to top <ArrowUp size={14} />
          </button>
        </div>
      </div>
    </footer>
  );
}
