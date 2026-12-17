import { Check, Package, Phone, MapPin, Truck } from 'lucide-react';
import type { PlacedOrder } from '@/lib/orders';

const fmt = (n: number) => `₹${n.toLocaleString('en-IN')}`;

export default function OrderConfirmation({ order, onBack }: { order: PlacedOrder; onBack: () => void }) {
  const eta = new Date(order.created_at);
  eta.setDate(eta.getDate() + 4);
  const etaText = eta.toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long' });

  return (
    <div className="min-h-screen bg-charcoal-950 flex items-center justify-center px-5 py-16">
      <div className="max-w-2xl w-full">
        <div className="text-center">
          <div className="mx-auto w-20 h-20 rounded-full bg-gold-500/10 border border-gold-500/40 flex items-center justify-center">
            <Check className="w-9 h-9 text-gold-400" />
          </div>
          <h1 className="font-serif text-4xl sm:text-5xl text-cream-50 mt-8">Thank you, {order.customer_name.split(' ')[0]}</h1>
          <p className="text-cream-100/60 mt-4 leading-relaxed">
            Your order is confirmed and is being prepared in our New Delhi kitchen.
            A courier will call before delivery — keep {fmt(order.total)} ready (Cash on Delivery).
          </p>
        </div>

        <div className="mt-10 bg-charcoal-900 border border-charcoal-800 overflow-hidden">
          <div className="px-6 sm:px-8 py-5 border-b border-charcoal-800 flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-xs tracking-widest uppercase text-cream-100/50">Order Number</p>
              <p className="font-serif text-xl text-gold-300 mt-1">{order.order_number}</p>
            </div>
            <span className="text-xs tracking-widest uppercase bg-gold-500/10 border border-gold-500/40 text-gold-300 px-4 py-2">
              Confirmed
            </span>
          </div>

          <div className="px-6 sm:px-8 py-6 space-y-4">
            {order.items.map((it, i) => (
              <div key={i} className="flex justify-between text-sm">
                <span className="text-cream-100/70">{it.product_name} <span className="text-cream-100/40">× {it.quantity}</span></span>
                <span className="text-cream-50">{fmt(it.unit_price * it.quantity)}</span>
              </div>
            ))}
            <div className="pt-4 border-t border-charcoal-800 space-y-2 text-sm">
              <div className="flex justify-between text-cream-100/60">
                <span>Subtotal</span><span className="text-cream-50">{fmt(order.subtotal)}</span>
              </div>
              <div className="flex justify-between text-cream-100/60">
                <span>Shipping</span>
                <span className={order.shipping === 0 ? 'text-green-400' : 'text-cream-50'}>
                  {order.shipping === 0 ? 'FREE' : fmt(order.shipping)}
                </span>
              </div>
              <div className="flex justify-between pt-2 border-t border-charcoal-800 text-base font-semibold">
                <span className="text-cream-50">Total (COD)</span>
                <span className="text-gold-300">{fmt(order.total)}</span>
              </div>
            </div>
          </div>

          <div className="px-6 sm:px-8 py-6 border-t border-charcoal-800 grid sm:grid-cols-2 gap-6 text-sm">
            <div className="flex gap-3">
              <Truck className="w-4 h-4 text-gold-400 shrink-0 mt-0.5" />
              <div>
                <p className="text-cream-100/50 text-xs tracking-widest uppercase">Arriving By</p>
                <p className="text-cream-50 mt-1">{etaText}</p>
              </div>
            </div>
            <div className="flex gap-3">
              <Phone className="w-4 h-4 text-gold-400 shrink-0 mt-0.5" />
              <div>
                <p className="text-cream-100/50 text-xs tracking-widest uppercase">Contact</p>
                <p className="text-cream-50 mt-1">{order.phone}</p>
              </div>
            </div>
            <div className="flex gap-3 sm:col-span-2">
              <MapPin className="w-4 h-4 text-gold-400 shrink-0 mt-0.5" />
              <div>
                <p className="text-cream-100/50 text-xs tracking-widest uppercase">Delivering To</p>
                <p className="text-cream-50 mt-1 leading-relaxed">
                  {order.address_line}, {order.city}, {order.state} — {order.pincode}
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8 text-center">
          <button
            onClick={onBack}
            className="inline-flex items-center gap-2 bg-gold-500 hover:bg-gold-400 text-charcoal-950 font-semibold px-8 py-4 tracking-wide transition-colors"
          >
            <Package className="w-4 h-4" /> Continue Shopping
          </button>
          <p className="text-xs text-cream-100/40 mt-6">Save your order number for any delivery queries.</p>
        </div>
      </div>
    </div>
  );
}
