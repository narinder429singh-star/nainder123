# Project memory

## Product intent & audience

- Premium snacks brand e-commerce site, brand name **NARENDER SNACKS** (user communicates in Hinglish).
- Target: luxury/upscale Indian buyers; gifting is a key use case (Diwali/wedding hampers).
- Features: hero, 6-product collection (e.g. Royal Kashmiri Trail, Gold Dusted Almonds, Maharaja Hamper) with ratings/discounts, basket with quantity controls and ₹1,500 free-shipping threshold, brand story with stats, gifting section, testimonials, scrolling ingredient strip, footer.
- Full checkout flow now built: checkout form (name, mobile, address, PIN, gift note) with validation, order summary (subtotal/shipping/total), COD order placement, and order-confirmation screen with order number and estimated delivery date.

## Brand personality & voice

- Luxury, indulgent, regal — "affordable opulence" tone for premium Indian snacks.
- Product names use royal/regional prestige cues (Royal, Gold Dusted, Maharaja, Kashmiri).

## Visual design & UX direction

- Dark charcoal + gold luxury palette; large full-bleed hero imagery, serif-forward elegance, spacious sections.
- Product cards show ratings, discount badges, and "Add" buttons.
- Basket is client-side state; free-shipping progress message above ₹1,500.
- Checkout/confirmation screens match the dark+gold luxury aesthetic with clear form validation messaging.
- Vite + React, JSX, Tailwind, lucide-react icons; `@/` path alias (per `.bolt/prompt`).

## Decisions, constraints & rationale

- Brand name must appear consistently across header, story, footer, and document title/meta in `index.html`.
- **Pricing constraint: every snack must be priced above ₹500.** Current range: ₹1,599 (lowest, Midnight Berry Mix) to ₹5,999 (Maharaja Hamper).
- Pricing in INR (₹); single-page marketing + shop experience.
- **Checkout uses Cash on Delivery** (not online payment). Reason: Stripe is not connected to the project; orders are saved to a database via backend. Online payment (UPI/card) deferred until user connects a Stripe account (user would provide their own Stripe secret key; setup link shared: https://bolt.new/setup/stripe).
- No hardcoded credentials/tokens in code; any future auth or keys must use secure storage.

## Open questions & assumptions

- Product lineup, copy, and prices may still be adjusted; user hasn't confirmed current price points.
- Online payment (Stripe) intentionally pending — awaiting user's Stripe account setup.
- Order history/tracking for customers not yet built; only a confirmation screen exists after placing an order.