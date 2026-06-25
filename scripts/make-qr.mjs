import QRCode from "qrcode";
import { fileURLToPath } from "node:url";

const targetUrl = process.env.REVIEW_PAGE_URL || "https://example.com/kabra-review";
const output = fileURLToPath(new URL("../output/kabra-review-page-qr.png", import.meta.url));

await QRCode.toFile(output, targetUrl, {
  errorCorrectionLevel: "H",
  margin: 2,
  width: 1600,
  color: {
    dark: "#17202a",
    light: "#ffffff",
  },
});

console.log(`QR saved to ${output}`);
console.log(`QR target: ${targetUrl}`);
