// Prices and deductions are integer paise. Round each statement line to the nearest paisa.
export function parsePrice(input) {
  if (!/^\d{1,7}(?:\.\d{0,2})?$/.test(input)) return null;
  const price = Math.round(Number(input) * 100);
  return price === 0 || price >= 10000 ? price : null;
}

export function quote(
  price,
  { pro = false, product = false, pan = true, gst = false } = {},
) {
  const platform = !product && price >= 30000 ? 1000 : 0;
  const total = price + platform;
  const rate = product ? (pro ? 6 : 12) : pro ? 0 : 9;
  const commission = Math.round((price * rate) / 100);
  const gateway = product ? 0 : Math.round((total * 2) / 100);
  const tds = product ? 0 : Math.round((price * (pan ? 1 : 50)) / 1000);
  const tcs = product || !gst ? 0 : Math.round((price * 5) / 1000);
  const payout = price - commission - gateway - tds - tcs;
  return {
    price,
    platform,
    total,
    rate,
    commission,
    gateway,
    tds,
    tcs,
    payout,
  };
}
