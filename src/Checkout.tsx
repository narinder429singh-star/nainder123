import { useState } from 'react';
import {
  ArrowLeft, MapPin, Phone, Mail, User, StickyNote,
  Check, Lock, Truck, ShieldCheck,
} from 'lucide-react';
import { placeOrder, type OrderItemInput, type PlacedOrder } from '@/lib/orders';

export type CartLine = { id: number; name: string; weight: string; price: number; img: string; qty: number };

type Props = {
  cart: CartLine[];
  onBack: () => void;
  onDone: (order: PlacedOrder) => void;
};

const fmt = (n: number) => `₹${n.toLocaleString('en-IN')}`;

const STATES = [
  'Andhra Pradesh', 'Assam', 'Bihar', 'Chhattisgarh', 'Delhi', 'Goa', 'Gujarat',
  'Haryana', 'Himachal Pradesh', 'Jharkhand', 'Karnataka', 'Kerala',
  'Madhya Pradesh', 'Maharashtra', 'Odisha', 'Punjab', 'Rajasthan', 'Tamil Nadu',
  'Telangana', 'Uttar Pradesh', 'Uttarakhand', 'West Bengal', 'Other',
];

type Form = {
  customer_name: string;
  phone: string;
  email: string;
  address_line: string;
  city: string;
  state: string;
  pincode: string;
  notes: string;
};

const EMPTY: Form = {
  customer_name: '', phone: '', email: '', address_line: '',
  city: '', state: '', pincode: '', notes: '',
};

export default function Checkout({ cart, onBack, onDone }: Props) {
  const [form, setForm] = useState<Form>(EMPTY);
  const [errors, setErrors] = useState<Partial<Record<keyof Form, string>>>({});
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);

  const subtotal = cart.reduce((s, l) => s + l.price * l.qty, 0);
  const shipping = subtotal >= 1500 ? 0 : 99;
  const total = subtotal + shipping;

  const set = (k: keyof Form, v: string) => {
    setForm((f) => ({ ...f, [k]: v }));
    setErrors((e) => ({ ...e, [k]: undefined }));
  };

  const validate = (): boolean => {
    const e: Partial<Record<keyof Form, string>> = {};
    if (form.customer_name.trim().length < 3) e.customer_name = 'Please enter your full name';
    if (!/^[6-9]\d{9}$/.test(form.phone.trim())) e.phone = 'Enter a valid 10-digit mobile number';
    if (form.email.trim() && !/^\S+@\S+\.\S+$/.test(form.email.trim())) e.email = 'Enter a valid email or leave blank';
    if (form.address_line.trim().length < 8) e.address_line = 'Please enter your complete street address';
    if (!form.city.trim()) e.city = 'City is required';
    if (!form.state) e.state = 'Please select your state';
    if (!/^\d{6}$/.test(form.pincode.trim())) e.pincode = 'Enter a valid 6-digit PIN code';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const submit = async () => {
    setServerError(null);
    if (!validate()) return;
    setSubmitting(true);
    try {
      const items: OrderItemInput[] = cart.map((l) => ({
        product_id: l.id,
        product_name: l.name,
        unit_price: l.price,
        quantity: l.qty,
      }));
      const order = await placeOrder({
        customer_name: form.customer_name.trim(),
        phone: form.phone.trim(),
        email: form.email.trim() || null,
        address_line: form.address_line.trim(),
        city: form.city.trim(),
        state: form.state,
        pincode: form.pincode.trim(),
        notes: form.notes.trim() || null,
        subtotal,
        shipping,
        total,
        items,
      });
      onDone(order);
    } catch (err) {
      setServerError(err instanceof Error ? err.message : 'Something went wrong. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const field = (
    key: keyof Form,
    label: string,
    icon: React.ReactNode,
    props: React.InputHTMLAttributes<HTMLInputElement> = {},
  ) => (
    <div>
      <label className="block text-xs tracking-widest uppercase text-cream-100/60 mb-2">{label}</label>
      <div className="relative">
        <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gold-500/70">{icon}</span>
        <input
          {...props}
          value={form[key]}
          onChange={(e) => set(key, e.target.value)}
          className={`w-full bg-charcoal-950 border ${errors[key] ? 'border-red-500' : 'border-charcoal-700 focus:border-gold-500'} text-cream-50 placeholder:text-cream-100/30 pl-11 pr-4 py-3 text-sm outline-none transition-colors`}
        />
      </div>
      {errors[key] && <p className="text-red-400 text-xs mt-1.5">{errors[key]}</p>}
    </div>
  );

  return (
    <div className="min-h-screen bg-charcoal-950">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 py-10">
        <button
          onClick={onBack}
          className="flex items-center gap-2 text-cream-100/60 hover:text-gold-300 text-sm tracking-wide transition-colors"
        >
          <ArrowLeft className="w-4 h-4" /> Back to shop
        </button>

        <h1 className="font-serif text-4xl sm:text-5xl text-cream-50 mt-6">Checkout</h1>
        <p className="text-cream-100/50 mt-3 text-sm flex items-center gap-2">
          <Lock className="w-3.5 h-3.5 text-gold-400" /> Pay by Cash on Delivery — check your order, then check your doorstep.
        </p>

        {serverError && (
          <div className="mt-6 border border-red-500/50 bg-red-500/10 text-red-300 text-sm px-5 py-4">
            {serverError}
          </div>
        )}

        <div className="mt-10 grid lg:grid-cols-[1fr_400px] gap-10 items-start">
          {/* form */}
          <div className="bg-charcoal-900 border border-charcoal-800 p-6 sm:p-8 space-y-6">
            <h2 className="font-serif text-2xl text-cream-50 flex items-center gap-3">
              <MapPin className="w-5 h-5 text-gold-400" /> Delivery Details
            </h2>
            <div className="grid sm:grid-cols-2 gap-5">
              {field('customer_name', 'Full Name', <User className="w-4 h-4" />, { placeholder: 'Aarav Sharma', autoComplete: 'name' })}
              {field('phone', 'Mobile Number', <Phone className="w-4 h-4" />, { placeholder: '98765 43210', inputMode: 'numeric', maxLength: 10, autoComplete: 'tel' })}
            </div>
            {field('email', 'Email (optional)', <Mail className="w-4 h-4" />, { placeholder: 'you@example.com', type: 'email', autoComplete: 'email' })}
            {field('address_line', 'Street Address', <MapPin className="w-4 h-4" />, { placeholder: 'Flat 12, Ivory Residences, MG Road', autoComplete: 'street-address' })}
            <div className="grid sm:grid-cols-3 gap-5">
              {field('city', 'City', <MapPin className="w-4 h-4" />, { placeholder: 'New Delhi' })}
              <div>
                <label className="block text-xs tracking-widest uppercase text-cream-100/60 mb-2">State</label>
                <select
                  value={form.state}
                  onChange={(e) => set('state', e.target.value)}
                  className={`w-full bg-charcoal-950 border ${errors.state ? 'border-red-500' : 'border-charcoal-700 focus:border-gold-500'} text-cream-50 px-4 py-3 text-sm outline-none transition-colors ${form.state ? '' : 'text-cream-100/30'}`}
                >
                  <option value="">Select…</option>
                  {STATES.map((s) => (
                    <option key={s} value={s} className="bg-charcoal-900 text-cream-50">{s}</option>
                  ))}
                </select>
                {errors.state && <p className="text-red-400 text-xs mt-1.5">{errors.state}</p>}
              </div>
              {field('pincode', 'PIN Code', <MapPin className="w-4 h-4" />, { placeholder: '110001', inputMode: 'numeric', maxLength: 6, autoComplete: 'postal-code' })}
            </div>
            <div>
              <label className="block text-xs tracking-widest uppercase text-cream-100/60 mb-2">
                Gift Note / Delivery Instructions (optional)
              </label>
              <div className="relative">
                <span className="absolute left-3.5 top-4 text-gold-500/70"><StickyNote className="w-4 h-4" /></span>
                <textarea
                  value={form.notes}
                  onChange={(e) => set('notes', e.target.value)}
                  rows={3}
                  placeholder="Happy Diwali, Maa — with love from Narender"
                  className="w-full bg-charcoal-950 border border-charcoal-700 focus:border-gold-500 text-cream-50 placeholder:text-cream-100/30 pl-11 pr-4 py-3 text-sm outline-none transition-colors resize-none"
                />
              </div>
            </div>

            <div className="border border-gold-500/30 bg-gold-500/5 p-5 flex gap-4 items-start">
              <Truck className="w-5 h-5 text-gold-400 shrink-0 mt-0.5" />
              <div>
                <p className="text-sm text-cream-50 font-medium">Cash on Delivery</p>
                <p className="text-xs text-cream-100/60 mt-1 leading-relaxed">
                  Pay {fmt(total)} in cash when your order arrives. Our courier will call before delivery.
                </p>
              </div>
            </div>

            <button
              onClick={submit}
              disabled={submitting || cart.length === 0}
              className="w-full bg-gold-500 hover:bg-gold-400 disabled:bg-charcoal-700 disabled:text-cream-100/40 text-charcoal-950 font-semibold py-4 tracking-wide transition-colors flex items-center justify-center gap-2"
            >
              {submitting ? (
                <>Placing order…</>
              ) : (
                <><Check className="w-4 h-4" /> Place Order · {fmt(total)} COD</>
              )}
            </button>
            <p className="text-center text-xs text-cream-100/40 flex items-center justify-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-gold-500" /> Your details are stored securely and used only for this delivery.
            </p>
          </div>

          {/* summary */}
          <aside className="bg-charcoal-900 border border-charcoal-800 p-6 sm:p-8 lg:sticky lg:top-24">
            <h2 className="font-serif text-2xl text-cream-50">Order Summary</h2>
            <div className="mt-6 space-y-4">
              {cart.map((l) => (
                <div key={l.id} className="flex gap-4 items-center">
                  <div className="relative shrink-0">
                    <img src={l.img} alt={l.name} className="w-16 h-16 object-cover border border-charcoal-700" />
                    <span className="absolute -top-2 -right-2 bg-gold-500 text-charcoal-950 text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center">
                      {l.qty}
                    </span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm text-cream-50 truncate">{l.name}</p>
                    <p className="text-xs text-cream-100/50">{l.weight}</p>
                  </div>
                  <p className="text-sm font-semibold text-gold-300">{fmt(l.price * l.qty)}</p>
                </div>
              ))}
            </div>
            <div className="mt-6 pt-6 border-t border-charcoal-800 space-y-3 text-sm">
              <div className="flex justify-between text-cream-100/60">
                <span>Subtotal</span><span className="text-cream-50">{fmt(subtotal)}</span>
              </div>
              <div className="flex justify-between text-cream-100/60">
                <span>Shipping</span>
                <span className={shipping === 0 ? 'text-green-400' : 'text-cream-50'}>
                  {shipping === 0 ? 'FREE' : fmt(shipping)}
                </span>
              </div>
              <div className="flex justify-between pt-3 border-t border-charcoal-800 text-base font-semibold">
                <span className="text-cream-50">Total (COD)</span>
                <span className="text-gold-300">{fmt(total)}</span>
              </div>
            </div>
            {shipping !== 0 && (
              <p className="mt-4 text-xs text-gold-300/80">
                Add {fmt(1500 - subtotal)} more to unlock complimentary shipping.
              </p>
            )}
          </aside>
        </div>
      </div>
    </div>
  );
}
