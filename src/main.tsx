import { useState } from "react";
import { createRoot } from "react-dom/client";
import "./styles.css";
import "./review";
import "./responsive.css";
import "./booking.css";
import { Footer } from "./Footer";
import { Header, fees, payments } from "./shared";
import { Payments } from "./Payments";
import { HostFees } from "./HostFees";

const path =
  location.pathname.replace(/\/$/, "") === payments ? payments : fees;

document.title = (path === fees ? "Host Fees" : "Payments") + " | Meeticulous";
function App() {
  const [checkout, setCheckout] = useState(payments);
  return (
    <>
      <a className="skip" href="#content">
        Skip to content
      </a>
      <Header />
      <div className="redesign-nav">
        <nav className="wrap" aria-label="Host tools">
          {path === fees ? (
            <span aria-current="page">Host Fees</span>
          ) : (
            <a href={fees}>Host Fees</a>
          )}
          {path !== fees ? (
            <span aria-current="page">Payments</span>
          ) : (
            <a href={checkout}>Payments</a>
          )}
        </nav>
      </div>
      {path === fees ? <HostFees onCheckout={setCheckout} /> : <Payments />}
      <Footer
        action={path === payments ? "Start accepting payments" : undefined}
      />
    </>
  );
}
createRoot(document.getElementById("root")!).render(<App />);

