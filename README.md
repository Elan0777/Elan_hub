# ÈLAN — Luxury Fashion Store

A Next.js storefront starter with product catalogue, shopping bag, admin product management, Supabase database and Razorpay checkout.

## Important before launch
This is a working starter, not a ready-to-trade business. Before accepting real payments, have a parent/guardian or legally responsible adult help set up the business, payment-gateway account and required KYC. Test thoroughly with Razorpay test keys first. Add your real business contact details, shipping/return/privacy policies and customer support process.

## 1. Requirements
- Node.js 20.9 or newer
- A Supabase project
- A Razorpay account (start in Test Mode)
- GitHub account and Vercel account for deployment

## 2. Install locally
```bash
npm install
cp .env.example .env.local
```
Fill `.env.local` with your Supabase and Razorpay values. Never commit `.env.local`.

## 3. Set up the database
In Supabase, open **SQL Editor**, paste and run `supabase/schema.sql`.

Copy the project URL, anon key and service-role key from Supabase Project Settings → API into `.env.local`. The service-role key bypasses database policies: it must only exist in server environment variables and must never be prefixed with `NEXT_PUBLIC_`.

Set a long, unique `ADMIN_PASSWORD`.

## 4. Configure Razorpay
In Razorpay Dashboard, use **Test Mode** first. Create or view your API keys and set:
- `RAZORPAY_KEY_ID`
- `RAZORPAY_KEY_SECRET`
- `NEXT_PUBLIC_RAZORPAY_KEY_ID` (same public key ID)

The secret must remain server-side. The app creates an order on the server and verifies Razorpay's checkout signature on the server. For a production store, also configure Razorpay webhooks and reconcile payment status from webhook events before fulfilling orders.

## 5. Run
```bash
npm run dev
```
Open http://localhost:3000. Admin page: http://localhost:3000/admin.

Add products with image URLs. Use images you own or have permission to use. Product categories are `Sarees`, `Partywear`, `Accessories`, and `Jewellery`.

## 6. Deploy
Push the project to GitHub. In Vercel, import the repository and add every variable from `.env.local` in Project Settings → Environment Variables. Set `NEXT_PUBLIC_SITE_URL` to your deployed URL, then deploy.

GitHub Pages alone cannot run the server-side payment routes; use Vercel (or another Node.js host) for the live application. GitHub remains your code repository.

## 7. Before accepting real orders
- Switch Razorpay to live keys only after account verification and guardian/business approval.
- Add real shipping, returns/refunds, privacy, terms and contact pages.
- Configure payment webhooks and order notifications.
- Test failed, cancelled, duplicate and successful payments.
- Add inventory tracking, shipping integration and customer support.
- Have a qualified developer review security, privacy and consumer-law compliance.

## Routes
- `/` storefront
- `/shop` catalogue (optional `?category=Sarees`)
- `/cart` shopping bag
- `/checkout` Razorpay checkout
- `/admin` password-protected product manager

## Limitations in this starter
Admin access uses a shared password; use a proper authenticated admin system before a larger public launch. Image URLs are entered manually; upload/storage management is not included. The checkout stores orders and verifies the payment signature, but production fulfilment should rely on verified Razorpay webhooks, not only the browser redirect.
