import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  ChevronDown,
  Menu,
  X,
  Search,
  Plus,
  ArrowUp,
  Instagram,
  Linkedin,
  Mail,
  Facebook,
  Check,
} from "lucide-react";

export const live = "https://meeticulous.com";
export const payments = "/features/payments";
export const fees = "/host-fees";
export const start = live + "/become-a-host";
export const money = (paise: number, fixed = false) =>
  "₹" +
  (paise / 100).toLocaleString("en-IN", {
    minimumFractionDigits: fixed || paise % 100 ? 2 : 0,
    maximumFractionDigits: 2,
  });

const groups = [
  [
    "Features",
    [
      ["Online scheduling", live + "/features/online-scheduling"],
      ["Booking pages", live + "/features/booking-pages"],
      ["Payments", payments],
      ["Reminders", live + "/features/notifications"],
    ],
  ],
  [
    "Industries",
    [
      ["Dentists", live + "/for/dentists"],
      ["Sports turf", live + "/for/sports-turf"],
      ["All solutions", live + "/solutions"],
    ],
  ],
  [
    "Resources",
    [
      ["How it works", live + "/how-it-works"],
      ["Host fees", fees],
      ["Help center", live + "/help"],
      ["Blog", live + "/blog"],
    ],
  ],
] as const;

function Logo() {
  return (
    <a className="logo" href={live} aria-label="Meeticulous home">
      <img src="/assets/wordmark.svg" alt="Meeticulous" />
    </a>
  );
}

export function Header() {
  const [menu, setMenu] = useState("");
  const [mobile, setMobile] = useState(false);
  const header = useRef<HTMLElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const close = () => {
    setMobile(false);
    setMenu("");
  };
  useEffect(() => {
    function away(e: Event) {
      if (!header.current?.contains(e.target as Node)) close();
    }
    document.addEventListener("pointerdown", away);
    document.addEventListener("focusin", away);
    return () => {
      document.removeEventListener("pointerdown", away);
      document.removeEventListener("focusin", away);
    };
  }, []);
  return (
    <header
      ref={header}
      id="top"
      onKeyDown={(e) => {
        if (e.key === "Escape") {
          if (menu) {
            header.current
              ?.querySelector<HTMLButtonElement>(
                "nav button[aria-expanded=true]",
              )
              ?.focus();
            setMenu("");
          } else {
            trigger.current?.focus();
            close();
          }
        }
      }}
    >
      <div className="nav-wrap">
        <Logo />
        <button
          className="menu"
          ref={trigger}
          aria-controls="navigation"
          aria-expanded={mobile}
          aria-label={mobile ? "Close menu" : "Open menu"}
          onClick={() => (mobile ? close() : setMobile(true))}
        >
          {mobile ? <X /> : <Menu />}
        </button>
        <nav id="navigation" aria-label="Main" className={mobile ? "open" : ""}>
          {groups.map(([name, items]) => (
            <div className="drop" key={name}>
              <button
                aria-expanded={menu === name}
                onClick={() => setMenu(menu === name ? "" : name)}
              >
                {name}
                <ChevronDown size={15} />
              </button>
              {menu === name && (
                <div className="links">
                  {items.map(([label, path]) => (
                    <a href={path} key={path}>
                      {label}
                    </a>
                  ))}
                </div>
              )}
            </div>
          ))}
          <a href={live + "/pricing"}>Pricing</a>
          <a href={fees} className="mobile-link">
            Host fees
          </a>
          <a href={payments} className="mobile-link">
            Payments
          </a>
        </nav>
        <a
          className="find"
          href={live + "/search"}
          aria-label="Search creators"
        >
          <Search size={20} />
        </a>
        <a className="btn" href={start}>
          Get Started – Free
        </a>
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer>
      <div className="wrap footer-main">
        <div>
          <Logo />
          <div className="socials">
            {[
              ["Instagram", "https://instagram.com/sndatarkar", Instagram],
              ["LinkedIn", "https://linkedin.com/in/sndatarkar", Linkedin],
              ["Facebook", "https://facebook.com/sndatarkar", Facebook],
              ["Email", "mailto:team@meeticulous.com", Mail],
            ].map(([name, url, Icon]: any) => (
              <a href={url} key={name} aria-label={name}>
                <Icon size={18} />
              </a>
            ))}
          </div>
        </div>
        <div>
          <h3>Product</h3>
          <a href={payments}>Payments</a>
          <a href={fees}>Host fees</a>
          <a href={live + "/pricing"}>Pricing</a>
        </div>
        <div>
          <h3>Resources</h3>
          <a href={live + "/help"}>Help center</a>
          <a href={live + "/contact"}>Contact</a>
          <a href="/design-system">Design guide</a>
        </div>
        <div>
          <h3>Legal</h3>
          <a href={live + "/host-agreement"}>Host agreement</a>
          <a href={live + "/refund"}>Refund policy</a>
          <a href={live + "/privacy"}>Privacy</a>
        </div>
      </div>
      <div className="wrap legal">
        <span>© 2026 Meeticulous · Independent design concept</span>
        <a href="#top">
          Back to top <ArrowUp size={16} />
        </a>
      </div>
    </footer>
  );
}

export function Questions({
  title,
  items,
}: {
  title: string;
  items: [string, ReactNode][];
}) {
  return (
    <section className="wrap faq">
      <h2>{title}</h2>
      <div>
        {items.map(([q, a]) => (
          <details key={q}>
            <summary>
              {q}
              <Plus size={21} />
            </summary>
            <p>{a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

export function Segmented({
  options,
  selected,
  onChange,
  label,
}: {
  options: string[];
  selected: number;
  onChange: (value: number) => void;
  label: string;
}) {
  return (
    <div className="segment" role="group" aria-label={label}>
      {options.map((name, i) => (
        <button
          key={name}
          aria-pressed={selected === i}
          onClick={() => onChange(i)}
        >
          {name}
        </button>
      ))}
    </div>
  );
}

export function Line({
  name,
  value,
  strong = false,
}: {
  name: ReactNode;
  value: ReactNode;
  strong?: boolean;
}) {
  return (
    <div className={strong ? "line strong" : "line"}>
      <span>{name}</span>
      <span>{value}</span>
    </div>
  );
}

export function CheckItem({ children }: { children: ReactNode }) {
  return (
    <span className="check">
      <Check size={15} strokeWidth={3} />
      {children}
    </span>
  );
}
