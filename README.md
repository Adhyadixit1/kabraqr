# Kabra Eye Hospital Review Flow

Mobile review helper for Kabra Eye Hospital. Patients can choose an optional
review starter, copy it, then open Google to leave their real rating and review.

## Preview

```bash
npm install
npm run start -- --port 5173
```

Open http://127.0.0.1:5173/

## Set the Google review link

Edit `script.js` and replace `REVIEW_URL` with the real Google Business Profile
"ask for reviews" link.

## Generate a QR

After the page is hosted, generate the final QR with:

```bash
REVIEW_PAGE_URL="https://your-hosted-review-page-url" npm run qr
```

The QR image will be saved at `output/kabra-review-page-qr.png`.
