import { PDFDocument, StandardFonts, rgb } from "pdf-lib";

export async function downloadReceipt(
  service: string,
  description: string,
  rows: [string, string][],
) {
  const pdf = await PDFDocument.create();
  pdf.setTitle("Meeticulous sample receipt");
  const page = pdf.addPage([460, 420]);
  const plain = await pdf.embedFont(StandardFonts.Helvetica);
  const bold = await pdf.embedFont(StandardFonts.HelveticaBold);
  const wine = rgb(0.59, 0.05, 0.2);
  const ink = rgb(0.17, 0.08, 0.1);
  function line(
    text: string,
    y: number,
    size = 12,
    strong = false,
    right = false,
  ) {
    const font = strong ? bold : plain;
    const value = text.replace("₹", "INR ");
    page.drawText(value, {
      x: right ? 426 - font.widthOfTextAtSize(value, size) : 34,
      y,
      font,
      size,
      color: strong ? wine : ink,
    });
  }
  line("Meeticulous", 364, 22, true);
  line("SAMPLE RECEIPT", 368, 11, true, true);
  line(service, 305, 17, true);
  line(description, 282);
  rows.forEach(([label, amount], i) => {
    const y = 228 - i * 32;
    const last = i === rows.length - 1;
    line(label, y, 12, last);
    line(amount, y, 12, last, true);
  });
  line("Checkout simulation only. No money was charged.", 62, 11, true);
  line("This sample is not a tax invoice or proof of payment.", 43, 10);
  const url = URL.createObjectURL(
    new Blob([new Uint8Array(await pdf.save())], { type: "application/pdf" }),
  );
  const a = document.createElement("a");
  a.href = url;
  a.download = "Meeticulous-sample-receipt.pdf";
  a.click();
  window.setTimeout(() => URL.revokeObjectURL(url), 30000);
}
