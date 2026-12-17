import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL as string;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export type OrderItemInput = {
  product_id: number;
  product_name: string;
  unit_price: number;
  quantity: number;
};

export type OrderInput = {
  customer_name: string;
  phone: string;
  email: string | null;
  address_line: string;
  city: string;
  state: string;
  pincode: string;
  notes: string | null;
  subtotal: number;
  shipping: number;
  total: number;
  items: OrderItemInput[];
};

export type PlacedOrder = {
  id: string;
  order_number: string;
  customer_name: string;
  phone: string;
  email: string | null;
  address_line: string;
  city: string;
  state: string;
  pincode: string;
  notes: string | null;
  subtotal: number;
  shipping: number;
  total: number;
  created_at: string;
  items: { product_name: string; unit_price: number; quantity: number }[];
};

function makeOrderNumber() {
  const d = new Date();
  const stamp = `${d.getFullYear()}${String(d.getMonth() + 1).padStart(2, '0')}${String(d.getDate()).padStart(2, '0')}`;
  const rand = Math.random().toString(36).slice(2, 6).toUpperCase();
  return `NS-${stamp}-${rand}`;
}

export async function placeOrder(order: OrderInput): Promise<PlacedOrder> {
  const { items, ...orderRow } = order;
  const order_number = makeOrderNumber();

  const { data: inserted, error } = await supabase
    .from('orders')
    .insert({ ...orderRow, order_number })
    .select('id, order_number, customer_name, phone, email, address_line, city, state, pincode, notes, subtotal, shipping, total, created_at')
    .maybeSingle();

  if (error || !inserted) {
    throw new Error(error?.message ?? 'Order could not be saved');
  }

  const { error: itemsError } = await supabase
    .from('order_items')
    .insert(items.map((it) => ({ ...it, order_id: inserted.id })));

  if (itemsError) {
    throw new Error(itemsError.message);
  }

  return { ...inserted, items };
}
