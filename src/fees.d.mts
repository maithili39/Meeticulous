export function parsePrice(input: string): number | null;
export type Options = {
  pro?: boolean;
  product?: boolean;
  pan?: boolean;
  gst?: boolean;
};
export function quote(
  price: number,
  options?: Options,
): Record<
  | "price"
  | "platform"
  | "total"
  | "rate"
  | "commission"
  | "gateway"
  | "tds"
  | "tcs"
  | "payout",
  number
>;
