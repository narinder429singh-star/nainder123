import { useState, useEffect } from 'react';
import {
  Menu, X, Star, Leaf, Award, Truck, Gift, Sparkles,
  ShoppingBag, ChevronRight, Minus, Plus, Check,
} from 'lucide-react';
import Checkout, { type CartLine } from '@/Checkout';
import OrderConfirmation from '@/OrderConfirmation';
import type { PlacedOrder } from '@/lib/orders';

export type View = 'shop' | 'checkout' | 'confirmation';

type Product = {
  id: number;
  name: string;
  hindi: string;
  desc: string;
  price: number;
  original: number;
  weight: string;
  rating: number;
  reviews: number;
  tag: string;
  img: string;
};

const products: Product[] = [
  {
    id: 1,
    name: 'Royal Kashmiri Trail',
    hindi: 'शाही मिक्सचर',
    desc: 'Kashmiri walnuts, Mamra almonds, Iranian pistachios & saffron candy',
    price: 1899,
    original: 2399,
    weight: '450g',
    rating: 4.9,
    reviews: 2412,
    tag: 'Bestseller',
    img: 'https://images.pexels.com/photos/18301125/pexels-photo-18301125.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
  {
    id: 2,
    name: 'Gold Dusted Almonds',
    hindi: 'सुनहरी बादाम',
    desc: 'Mamra badam slow-roasted in Himalayan butter with edible gold leaf',
    price: 2499,
    original: 2999,
    weight: '300g',
    rating: 4.8,
    reviews: 1876,
    tag: 'Signature',
    img: 'https://images.pexels.com/photos/5507636/pexels-photo-5507636.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
  {
    id: 3,
    name: 'Midnight Berry Mix',
    hindi: 'रात्रि मेवा',
    desc: 'Sun-dried figs, Turkish apricots, cranberries & candied pecans',
    price: 1599,
    original: 1999,
    weight: '500g',
    rating: 4.9,
    reviews: 3105,
    tag: 'Loved',
    img: 'https://images.pexels.com/photos/3872418/pexels-photo-3872418.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
  {
    id: 4,
    name: 'Cacao Nut Truffles',
    hindi: 'कोको मेवा बाइट्स',
    desc: 'Single-origin dark chocolate bites filled with roast hazelnuts',
    price: 2199,
    original: 2599,
    weight: '350g',
    rating: 4.7,
    reviews: 1298,
    tag: 'New',
    img: 'https://images.pexels.com/photos/29098399/pexels-photo-29098399.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
  {
    id: 5,
    name: 'Heritage Nut Butter Trio',
    hindi: 'मेवा बटर सेट',
    desc: 'Almond, macadamia & pistachio butter — stone-ground, zero sugar',
    price: 2799,
    original: 3299,
    weight: '3 × 200g',
    rating: 4.8,
    reviews: 964,
    tag: 'Gifting',
    img: 'https://images.pexels.com/photos/13253598/pexels-photo-13253598.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
  {
    id: 6,
    name: 'The Maharaja Hamper',
    hindi: 'महाराजा टोकरी',
    desc: 'Our full collection in a hand-crafted teak box with silk lining',
    price: 5999,
    original: 7499,
    weight: '1.2kg',
    rating: 5.0,
    reviews: 521,
    tag: 'Limited',
    img: 'https://images.pexels.com/photos/8793925/pexels-photo-8793925.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
];

const cartImg =
  'https://images.pexels.com/photos/7157620/pexels-photo-7157620.jpeg?auto=compress&cs=tinysrgb&h=650&w=940';

function Stars({ rating }: { rating: number }) {
  return (
    <span className="flex items-center gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          className={`w-3.5 h-3.5 ${i < Math.round(rating) ? 'fill-gold-400 text-gold-400' : 'text-charcoal-700'}`}
        />
      ))}
    </span>
  );
}

const fmt = (n: number) => `₹${n.toLocaleString('en-IN')}`;

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [cart, setCart] = useState<Record<number, number>>({});
  const [toast, setToast] = useState<string | null>(null);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [view, setView] = useState<View>('shop');
  const [placedOrder, setPlacedOrder] = useState<PlacedOrder | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const showToast = (msg: string) => {
    setToast(msg);
    window.setTimeout(() => setToast(null), 2200);
  };

  const add = (p: Product) => {
    setCart((c) => ({ ...c, [p.id]: (c[p.id] ?? 0) + 1 }));
    showToast(`${p.name} added to your basket`);
  };
  const change = (id: number, d: number) =>
    setCart((c) => {
      const q = (c[id] ?? 0) + d;
      if (q <= 0) {
        const { [id]: _drop, ...rest } = c;
        return rest;
      }
      return { ...c, [id]: q };
    });

  const cartLines: CartLine[] = Object.entries(cart).flatMap(([id, qty]) => {
    const p = products.find((x) => x.id === Number(id));
    return p ? [{ id: p.id, name: p.name, weight: p.weight, price: p.price, img: p.img, qty }] : [];
  });

  const count = Object.values(cart).reduce((a, b) => a + b, 0);
  const total = Object.entries(cart).reduce((sum, [id, q]) => {
    const p = products.find((x) => x.id === Number(id));
    return sum + (p ? p.price * q : 0);
  }, 0);

  const links = ['Collection', 'Our Story', 'Gifting', 'Reviews'];

  const goCheckout = () => {
    setDrawerOpen(false);
    setView('checkout');
    window.scrollTo(0, 0);
  };

  if (view === 'checkout') {
    return (
      <Checkout
        cart={cartLines}
        onBack={() => setView('shop')}
        onDone={(order) => {
          setCart({});
          setPlacedOrder(order);
          setView('confirmation');
          window.scrollTo(0, 0);
        }}
      />
    );
  }

  if (view === 'confirmation' && placedOrder) {
    return (
      <OrderConfirmation
        order={placedOrder}
        onBack={() => {
          setPlacedOrder(null);
          setView('shop');
          window.scrollTo(0, 0);
        }}
      />
    );
  }

  return (
    <div className="bg-charcoal-950 text-cream-50 font-sans antialiased selection:bg-gold-400 selection:text-charcoal-950">
      {/* announcement bar */}
      <div className="bg-gold-500 text-charcoal-950 text-center text-xs tracking-[0.2em] font-medium py-2 px-4">
        COMPLIMENTARY SHIPPING ON ORDERS ABOVE ₹1,500 · GIFT WRAP ON EVERY ORDER
      </div>

      {/* nav */}
      <header
        className={`sticky top-0 z-40 transition-all duration-300 ${
          scrolled ? 'bg-charcoal-950/90 backdrop-blur-md border-b border-charcoal-800 shadow-lg' : 'bg-transparent'
        }`}
      >
        <nav className="max-w-7xl mx-auto flex items-center justify-between px-5 sm:px-8 h-16 sm:h-20">
          <a href="#" className="flex items-baseline gap-1">
            <span className="font-serif text-2xl sm:text-3xl font-bold tracking-wide text-cream-50">
              NARENDER SNACKS
            </span>
            <Sparkles className="w-4 h-4 text-gold-400 -translate-y-1" />
          </a>
          <div className="hidden md:flex items-center gap-10 text-sm tracking-widest uppercase text-cream-100/80">
            {links.map((l) => (
              <a key={l} href={`#${l.toLowerCase().replace(' ', '-')}`} className="hover:text-gold-400 transition-colors">
                {l}
              </a>
            ))}
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={() => setDrawerOpen(true)}
              className="relative flex items-center gap-2 border border-gold-500/50 hover:border-gold-400 hover:bg-gold-500/10 text-gold-300 px-4 py-2 text-sm tracking-wider transition-all"
            >
              <ShoppingBag className="w-4 h-4" />
              <span className="hidden sm:inline">Basket</span>
              {count > 0 && (
                <span className="absolute -top-2 -right-2 bg-gold-400 text-charcoal-950 text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center">
                  {count}
                </span>
              )}
            </button>
            <button
              onClick={() => setMenuOpen((v) => !v)}
              className="md:hidden text-cream-50 p-2"
              aria-label="Menu"
            >
              {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </nav>
        {menuOpen && (
          <div className="md:hidden bg-charcoal-900 border-t border-charcoal-800 px-6 py-4 space-y-3">
            {links.map((l) => (
              <a
                key={l}
                href={`#${l.toLowerCase().replace(' ', '-')}`}
                onClick={() => setMenuOpen(false)}
                className="block text-sm uppercase tracking-widest text-cream-100/80 hover:text-gold-400 py-1"
              >
                {l}
              </a>
            ))}
          </div>
        )}
      </header>

      {/* hero */}
      <section className="relative -mt-16 sm:-mt-20 min-h-[92vh] flex items-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.pexels.com/photos/31373166/pexels-photo-31373166.jpeg?auto=compress&cs=tinysrgb&w=1600"
            alt="Luxury artisan snacks"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-charcoal-950 via-charcoal-950/80 to-charcoal-950/30" />
          <div className="absolute inset-0 bg-gradient-to-t from-charcoal-950 via-transparent to-charcoal-950/60" />
        </div>
        <div className="relative max-w-7xl mx-auto px-5 sm:px-8 py-28 w-full">
          <div className="max-w-2xl">
            <p className="text-gold-400 tracking-[0.35em] uppercase text-xs sm:text-sm mb-6 flex items-center gap-3">
              <span className="w-10 h-px bg-gold-400 inline-block" />
              Est. 2024 · New Delhi
            </p>
            <h1 className="font-serif text-5xl sm:text-6xl lg:text-7xl leading-[1.1] text-cream-50">
              The Art of
              <span className="block italic text-gold-300">Premium Snacking</span>
            </h1>
            <p className="mt-7 text-cream-100/70 text-lg leading-relaxed max-w-xl">
              Rare nuts, exotic fruits and single-origin cacao — slow roasted in
              small batches, finished by hand, and sealed with a signature of gold.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <a
                href="#collection"
                className="group inline-flex items-center gap-2 bg-gold-500 hover:bg-gold-400 text-charcoal-950 font-semibold px-8 py-4 tracking-wide transition-all hover:shadow-[0_0_30px_rgba(201,161,59,0.35)]"
              >
                Explore the Collection
                <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>
              <a
                href="#our-story"
                className="inline-flex items-center border border-cream-50/30 hover:border-gold-400 hover:text-gold-300 px-8 py-4 tracking-wide transition-colors"
              >
                Our Story
              </a>
            </div>
            <div className="mt-12 flex flex-wrap gap-x-10 gap-y-4 text-sm text-cream-100/60">
              <span className="flex items-center gap-2"><Leaf className="w-4 h-4 text-gold-400" /> 100% Natural</span>
              <span className="flex items-center gap-2"><Award className="w-4 h-4 text-gold-400" /> Small Batch</span>
              <span className="flex items-center gap-2"><Truck className="w-4 h-4 text-gold-400" /> Pan-India Express</span>
            </div>
          </div>
        </div>
      </section>

      {/* marquee strip */}
      <div className="border-y border-charcoal-800 bg-charcoal-900 overflow-hidden py-4">
        <div className="flex whitespace-nowrap animate-[marquee_28s_linear_infinite] gap-12 text-gold-500/80 tracking-[0.3em] uppercase text-xs">
          {Array.from({ length: 2 }).map((_, dup) => (
            <span key={dup} className="flex gap-12">
              {['Kashmiri Walnuts', 'Mamra Almonds', 'Iranian Pistachios', 'Saffron Candy', 'Single-Origin Cacao', 'Sun-Dried Figs', 'Wild Honey Glaze'].map((t) => (
                <span key={t} className="flex items-center gap-12">
                  {t} <Sparkles className="w-3 h-3 text-gold-600" />
                </span>
              ))}
            </span>
          ))}
        </div>
        <style>{`@keyframes marquee { from { transform: translateX(0); } to { transform: translateX(-50%); } }`}</style>
      </div>

      {/* collection */}
      <section id="collection" className="max-w-7xl mx-auto px-5 sm:px-8 py-24">
        <div className="text-center mb-16">
          <p className="text-gold-400 tracking-[0.35em] uppercase text-xs mb-4">The Collection</p>
          <h2 className="font-serif text-4xl sm:text-5xl text-cream-50">Crafted to be Remembered</h2>
          <p className="text-cream-100/60 mt-5 max-w-xl mx-auto">
            Six signature creations, each made in batches of no more than two hundred.
          </p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((p) => (
            <article
              key={p.id}
              className="group bg-charcoal-900 border border-charcoal-800 hover:border-gold-500/50 overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_50px_rgba(0,0,0,0.5)]"
            >
              <div className="relative aspect-[4/5] overflow-hidden">
                <img
                  src={p.img}
                  alt={p.name}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <span className="absolute top-4 left-4 bg-gold-500 text-charcoal-950 text-[11px] font-semibold tracking-widest uppercase px-3 py-1">
                  {p.tag}
                </span>
                <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-charcoal-950/90 to-transparent">
                  <p className="font-serif text-lg text-gold-300">{p.hindi}</p>
                </div>
              </div>
              <div className="p-6">
                <div className="flex items-center gap-2 mb-2">
                  <Stars rating={p.rating} />
                  <span className="text-xs text-cream-100/50">({p.reviews.toLocaleString('en-IN')})</span>
                </div>
                <h3 className="font-serif text-xl text-cream-50">{p.name}</h3>
                <p className="text-sm text-cream-100/55 mt-2 leading-relaxed">{p.desc}</p>
                <div className="mt-5 flex items-end justify-between">
                  <div>
                    <p className="text-xs text-cream-100/40 mb-1">{p.weight}</p>
                    <p className="text-lg font-semibold text-gold-300">
                      {fmt(p.price)}
                      <span className="ml-2 text-sm font-normal text-cream-100/40 line-through">{fmt(p.original)}</span>
                    </p>
                  </div>
                  <button
                    onClick={() => add(p)}
                    className="bg-gold-500 hover:bg-gold-400 text-charcoal-950 text-sm font-semibold px-5 py-2.5 transition-colors flex items-center gap-2"
                  >
                    <Plus className="w-4 h-4" /> Add
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* story */}
      <section id="our-story" className="bg-charcoal-900 border-y border-charcoal-800">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-24 grid lg:grid-cols-2 gap-14 items-center">
          <div className="relative">
            <img
              src="https://images.pexels.com/photos/14122549/pexels-photo-14122549.jpeg?auto=compress&cs=tinysrgb&w=1000"
              alt="Handcrafted nut and fruit mix"
              loading="lazy"
              className="w-full object-cover aspect-[4/5] border border-charcoal-700"
            />
            <div className="absolute -bottom-6 -right-6 bg-gold-500 text-charcoal-950 px-8 py-6 hidden sm:block">
              <p className="font-serif text-4xl font-bold">02</p>
              <p className="text-xs tracking-widest uppercase">Roasting Batches Daily</p>
            </div>
          </div>
          <div>
            <p className="text-gold-400 tracking-[0.35em] uppercase text-xs mb-4">Our Story</p>
            <h2 className="font-serif text-4xl sm:text-5xl text-cream-50 leading-tight">
              From the orchards of Kashmir to your table
            </h2>
            <p className="text-cream-100/65 mt-6 leading-relaxed">
              NARENDER SNACKS began in a small Karol Bagh kitchen with one belief — that
              India already grows the finest snacks in the world. We simply treat
              them the way they deserve.
            </p>
            <p className="text-cream-100/65 mt-4 leading-relaxed">
              Every almond is hand-sorted, every batch roasted under 20 minutes
              before sealing, and every tin finished with our gold crest. No
              preservatives, no shortcuts, no exceptions.
            </p>
            <div className="mt-10 grid grid-cols-3 gap-6 text-center">
              {[
                ['40+', 'Single Estates'],
                ['2L+', 'Boxes Gifted'],
                ['4.9', 'Avg. Rating'],
              ].map(([n, l]) => (
                <div key={l} className="border border-charcoal-700 py-6">
                  <p className="font-serif text-3xl text-gold-300">{n}</p>
                  <p className="text-[11px] tracking-widest uppercase text-cream-100/50 mt-1">{l}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* gifting */}
      <section id="gifting" className="relative py-28 overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.pexels.com/photos/10323376/pexels-photo-10323376.jpeg?auto=compress&cs=tinysrgb&w=1600"
            alt="Luxury gift hampers"
            loading="lazy"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-charcoal-950/80" />
        </div>
        <div className="relative max-w-3xl mx-auto text-center px-5 sm:px-8">
          <Gift className="w-10 h-10 text-gold-400 mx-auto mb-6" />
          <h2 className="font-serif text-4xl sm:text-5xl text-cream-50">Gifting, Elevated</h2>
          <p className="text-cream-100/70 mt-6 leading-relaxed text-lg">
            Weddings, Diwali, corporate hampers — every order arrives in a
            hand-tied silk box with a personal note card. Bulk orders above 25
            boxes receive a dedicated concierge.
          </p>
          <a
            href="#collection"
            className="inline-flex items-center gap-2 mt-9 border border-gold-400 text-gold-300 hover:bg-gold-500 hover:text-charcoal-950 px-8 py-4 tracking-wide transition-all"
          >
            Browse Gift Hampers <ChevronRight className="w-4 h-4" />
          </a>
        </div>
      </section>

      {/* reviews */}
      <section id="reviews" className="max-w-7xl mx-auto px-5 sm:px-8 py-24">
        <div className="text-center mb-14">
          <p className="text-gold-400 tracking-[0.35em] uppercase text-xs mb-4">Whispered Reviews</p>
          <h2 className="font-serif text-4xl sm:text-5xl text-cream-50">Loved by 2,00,000+ Snackers</h2>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {[
            { name: 'Ananya Rathore', city: 'Mumbai', text: 'The Mamra almonds taste like nothing I have had from a store. The packaging alone makes it feel like jewellery.' },
            { name: 'Vikram Malhotra', city: 'Gurugram', text: 'Ordered 50 hampers for Diwali. Every single client called to ask where they were from. Flawless experience.' },
            { name: 'Sarah D\'Souza', city: 'Bengaluru', text: 'Midnight Berry Mix is dangerous. I have reordered four times and gifted more than I kept.' },
          ].map((r) => (
            <figure key={r.name} className="bg-charcoal-900 border border-charcoal-800 p-8 hover:border-gold-500/40 transition-colors">
              <Stars rating={5} />
              <blockquote className="mt-4 text-cream-100/75 leading-relaxed">“{r.text}”</blockquote>
              <figcaption className="mt-6 text-sm">
                <span className="text-gold-300 font-medium">{r.name}</span>
                <span className="text-cream-100/40"> · {r.city}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* footer */}
      <footer className="border-t border-charcoal-800 bg-charcoal-900">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-16 grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
          <div>
            <p className="font-serif text-2xl text-cream-50 flex items-baseline gap-1">
              NARENDER SNACKS <Sparkles className="w-3.5 h-3.5 text-gold-400" />
            </p>
            <p className="text-sm text-cream-100/50 mt-4 leading-relaxed">
              The art of premium snacking. Roasted with patience in New Delhi, delivered across India.
            </p>
          </div>
          {[
            { h: 'Shop', ls: ['Trail Mixes', 'Roasted Nuts', 'Nut Butters', 'Gift Hampers'] },
            { h: 'Company', ls: ['Our Story', 'Sourcing', 'Careers', 'Press'] },
            { h: 'Care', ls: ['Shipping', 'Returns', 'Bulk Orders', 'Contact'] },
          ].map((c) => (
            <div key={c.h}>
              <p className="text-xs tracking-[0.25em] uppercase text-gold-400 mb-5">{c.h}</p>
              <ul className="space-y-3 text-sm text-cream-100/60">
                {c.ls.map((l) => (
                  <li key={l}><a href="#" className="hover:text-gold-300 transition-colors">{l}</a></li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="border-t border-charcoal-800 py-6 text-center text-xs text-cream-100/40 tracking-wider">
          © 2026 NARENDER SNACKS CO. · CRAFTED IN NEW DELHI
        </div>
      </footer>

      {/* cart drawer */}
      <div
        className={`fixed inset-0 z-50 transition-opacity duration-300 ${drawerOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
      >
        <div className="absolute inset-0 bg-charcoal-950/70 backdrop-blur-sm" onClick={() => setDrawerOpen(false)} />
        <aside
          className={`absolute right-0 top-0 h-full w-full max-w-md bg-charcoal-900 border-l border-charcoal-800 flex flex-col transition-transform duration-300 ${drawerOpen ? 'translate-x-0' : 'translate-x-full'}`}
        >
          <div className="flex items-center justify-between px-6 py-5 border-b border-charcoal-800">
            <h3 className="font-serif text-xl text-cream-50">Your Basket ({count})</h3>
            <button onClick={() => setDrawerOpen(false)} className="text-cream-100/60 hover:text-cream-50" aria-label="Close">
              <X className="w-5 h-5" />
            </button>
          </div>
          <div className="flex-1 overflow-y-auto px-6 py-4 space-y-5">
            {count === 0 && (
              <p className="text-cream-100/50 text-sm py-10 text-center">Your basket is empty. Add something indulgent.</p>
            )}
            {Object.entries(cart).map(([id, q]) => {
              const p = products.find((x) => x.id === Number(id));
              if (!p) return null;
              return (
                <div key={id} className="flex gap-4 items-center">
                  <img src={p.img} alt={p.name} className="w-16 h-16 object-cover border border-charcoal-700" />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm text-cream-50 truncate">{p.name}</p>
                    <p className="text-xs text-cream-100/50">{p.weight} · {fmt(p.price)}</p>
                    <div className="mt-1.5 flex items-center gap-3">
                      <div className="flex items-center border border-charcoal-700">
                        <button onClick={() => change(p.id, -1)} className="p-1.5 text-cream-100/60 hover:text-gold-300" aria-label="Decrease">
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="w-8 text-center text-sm">{q}</span>
                        <button onClick={() => change(p.id, 1)} className="p-1.5 text-cream-100/60 hover:text-gold-300" aria-label="Increase">
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>
                    </div>
                  </div>
                  <p className="text-sm font-semibold text-gold-300">{fmt(p.price * q)}</p>
                </div>
              );
            })}
          </div>
          <div className="border-t border-charcoal-800 px-6 py-5 space-y-4">
            <div className="flex justify-between text-sm">
              <span className="text-cream-100/60">Subtotal</span>
              <span className="font-semibold text-cream-50">{fmt(total)}</span>
            </div>
            <p className="text-xs text-cream-100/40">
              {total >= 1500 || total === 0 ? 'You have earned complimentary shipping.' : `Add ${fmt(1500 - total)} more for free shipping.`}
            </p>
            <button
              onClick={goCheckout}
              disabled={count === 0}
              className="w-full bg-gold-500 hover:bg-gold-400 disabled:bg-charcoal-700 disabled:text-cream-100/40 text-charcoal-950 font-semibold py-4 tracking-wide transition-colors flex items-center justify-center gap-2"
            >
              <Check className="w-4 h-4" /> Proceed to Checkout
            </button>
          </div>
        </aside>
      </div>

      {/* toast */}
      {toast && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[60] bg-gold-500 text-charcoal-950 text-sm font-medium px-6 py-3 shadow-2xl flex items-center gap-2">
          <Check className="w-4 h-4" /> {toast}
        </div>
      )}
    </div>
  );
}
