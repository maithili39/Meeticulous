import test from "node:test";
import assert from "node:assert/strict";
import { parsePrice, quote } from "../src/fees.mjs";

test("₹1,000 appointment matches both official worked examples", () => {
  const starter = quote(100000);
  const pro = quote(100000, { pro: true });
  assert.deepEqual(
    [starter.total, pro.total, starter.payout, pro.payout],
    [101000, 101000, 88880, 97880],
  );
});
test("guest fee starts at exactly ₹300 and is included in the gateway base", () => {
  assert.equal(quote(29999).platform, 0);
  assert.equal(quote(30000).gateway, 620);
  assert.equal(quote(30000).total, 31000);
});
test("TDS and TCS use only the listed amount", () => {
  assert.equal(quote(100000, { gst: true }).payout, 88380);
  assert.equal(quote(100000, { pan: false, gst: true }).payout, 83480);
});
test("all-in products have no additional deductions", () => {
  for (const pro of [true, false]) {
    const sale = quote(100000, { product: true, pro, pan: false, gst: true });
    assert.deepEqual([sale.total, sale.payout], [100000, pro ? 94000 : 88000]);
  }
});
test("free sessions incur zero charges", () => {
  const sale = quote(0, { gst: true, pan: false });
  assert.deepEqual(
    [sale.total, sale.payout, sale.platform, sale.gateway],
    [0, 0, 0, 0],
  );
});
test("paid minimum and currency precision", () => {
  for (const input of [
    "",
    "99.99",
    "-10",
    "12e3",
    "100.567",
    "foo",
    "10000000",
  ])
    assert.equal(parsePrice(input), null);
  assert.deepEqual(["0", "100", "300.05"].map(parsePrice), [0, 10000, 30005]);
});
