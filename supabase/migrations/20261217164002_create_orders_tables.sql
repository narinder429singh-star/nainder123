/*
# Create orders and order_items tables (single-tenant, no auth)

1. Plain-English explanation
This migration creates the storage needed for the website's checkout flow.
When a customer places an order (Cash on Delivery), we save the order with
their delivery details, and each product line they purchased in a child
table. Nothing else about the existing site changes.

2. New Tables
- `orders`
  - `id` (uuid, primary key, auto-generated)
  - `order_number` (text, unique, human readable like NS-20261217-XXXX)
  - `customer_name` (text, not null) - full name of the buyer
  - `phone` (text, not null) - contact phone number
  - `email` (text, nullable) - optional email for updates
  - `address_line` (text, not null) - street address
  - `city` (text, not null)
  - `state` (text, not null)
  - `pincode` (text, not null)
  - `notes` (text, nullable) - gift note / delivery instructions
  - `subtotal` (integer, not null) - order subtotal in rupees
  - `shipping` (integer, not null) - shipping charge in rupees (0 above Rs 1500)
  - `total` (integer, not null) - final amount in rupees
  - `status` (text, not null, default 'placed') - order lifecycle stage
  - `created_at` (timestamp, default now)
- `order_items`
  - `id` (uuid, primary key, auto-generated)
  - `order_id` (uuid, foreign key to orders, cascades on delete)
  - `product_id` (integer, not null) - the site's product id
  - `product_name` (text, not null) - name shown on the order record
  - `unit_price` (integer, not null) - price per unit in rupees
  - `quantity` (integer, not null)

3. Modified Tables
None.

4. Security
- Row Level Security enabled on both tables.
- This site has no sign-in, so policies target `anon` + `authenticated`:
  anyone can create an order and read it back (orders are intentionally
  public in this single-tenant shop; order numbers act as lookups).
- Grants given to anon, authenticated, and service_role for the exact
  operations used (insert orders, insert items, select both).

5. Important Notes
- Prices are stored as integers (whole rupees) to avoid float issues.
- No destructive operations; safe to re-run (IF NOT EXISTS / DROP POLICY IF EXISTS).
*/

CREATE TABLE IF NOT EXISTS orders (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  order_number text UNIQUE NOT NULL,
  customer_name text NOT NULL,
  phone text NOT NULL,
  email text,
  address_line text NOT NULL,
  city text NOT NULL,
  state text NOT NULL,
  pincode text NOT NULL,
  notes text,
  subtotal integer NOT NULL,
  shipping integer NOT NULL,
  total integer NOT NULL,
  status text NOT NULL DEFAULT 'placed',
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS order_items (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  order_id uuid NOT NULL REFERENCES orders(id) ON DELETE CASCADE,
  product_id integer NOT NULL,
  product_name text NOT NULL,
  unit_price integer NOT NULL,
  quantity integer NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_order_items_order_id ON order_items (order_id);

ALTER TABLE orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE order_items ENABLE ROW LEVEL SECURITY;

GRANT SELECT, INSERT ON orders TO anon, authenticated;
GRANT SELECT, INSERT ON order_items TO anon, authenticated;
GRANT SELECT, INSERT ON orders TO service_role;
GRANT SELECT, INSERT ON order_items TO service_role;

DROP POLICY IF EXISTS "anon_insert_orders" ON orders;
CREATE POLICY "anon_insert_orders" ON orders
FOR INSERT TO anon, authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "anon_select_orders" ON orders;
CREATE POLICY "anon_select_orders" ON orders
FOR SELECT TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "anon_insert_order_items" ON order_items;
CREATE POLICY "anon_insert_order_items" ON order_items
FOR INSERT TO anon, authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "anon_select_order_items" ON order_items;
CREATE POLICY "anon_select_order_items" ON order_items
FOR SELECT TO anon, authenticated USING (true);
