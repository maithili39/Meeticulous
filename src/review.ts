import { mountVercelToolbar } from "@vercel/toolbar/vite";

// The share URL opts this browser session into evaluator feedback on both pages.
const requested = new URLSearchParams(location.search).has("_vercel_share");
let reviewing = requested;
try {
  if (requested) sessionStorage.setItem("meeticulous-review", "enabled");
  reviewing ||= sessionStorage.getItem("meeticulous-review") === "enabled";
} catch {
  // Feedback on the current shared page still works without browser storage.
}
if (reviewing && location.hostname.endsWith(".vercel.app")) {
  mountVercelToolbar();
}

