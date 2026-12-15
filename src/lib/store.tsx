import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import {
  seedCategories, seedCollections, seedEnquiries, seedGallery, seedHome, seedOrders, seedProducts, seedSettings, seedTestimonials, DEMO_ADMIN, GALLERY_CATEGORIES,
  type Category, type Collection, type Enquiry, type GalleryItem, type HomeContent, type Order, type Product, type Settings, type Testimonial,
} from "./data";
import { addLine, setQty as setLineQty, type CartLine } from "./cart";

type Toast = { id: number; text: string; kind: "success" | "error" };

type State = {
  products: Product[]; categories: Category[]; collections: Collection[]; gallery: GalleryItem[];
  testimonials: Testimonial[]; orders: Order[]; enquiries: Enquiry[]; settings: Settings; home: HomeContent;
  subscribers: string[]; cart: CartLine[]; wishlist: string[];
  adminPassword: string; adminSession: boolean; galleryCategories: string[];
};

const initial: State = {
  products: seedProducts, categories: seedCategories, collections: seedCollections, gallery: seedGallery,
  testimonials: seedTestimonials, orders: seedOrders, enquiries: seedEnquiries, settings: seedSettings, home: seedHome,
  subscribers: [], cart: [], wishlist: [], adminPassword: DEMO_ADMIN.password, adminSession: false, galleryCategories: GALLERY_CATEGORIES,
};

const KEY = "inarthub-demo-v1";

type Ctx = State & {
  hydrated: boolean;
  set: <K extends keyof State>(key: K, value: State[K] | ((prev: State[K]) => State[K])) => void;
  addToCart: (productId: string, size?: string, variant?: string, qty?: number) => void;
  setCartQty: (key: string, qty: number) => void;
  clearCart: () => void;
  toggleWishlist: (productId: string) => void;
  toast: (text: string, kind?: "success" | "error") => void;
  resetDemo: () => void;
};

const StoreContext = createContext<Ctx | null>(null);

export function StoreProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<State>(initial);
  const [hydrated, setHydrated] = useState(false);
  const [toasts, setToasts] = useState<Toast[]>([]);
  const idRef = useRef(0);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) {
        const saved = JSON.parse(raw) as Partial<State>;
        setState((s) => ({ ...s, ...saved, home: { ...s.home, ...saved.home, sections: { ...s.home.sections, ...saved.home?.sections } }, settings: { ...s.settings, ...saved.settings } }));
      }
    } catch { /* ignore corrupt storage */ }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try { localStorage.setItem(KEY, JSON.stringify(state)); } catch { /* quota exceeded: keep in memory */ }
  }, [state, hydrated]);

  const toast = useCallback((text: string, kind: "success" | "error" = "success") => {
    const id = ++idRef.current;
    setToasts((t) => [...t, { id, text, kind }]);
    setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 3200);
  }, []);

  const set = useCallback<Ctx["set"]>((key, value) => {
    setState((s) => ({ ...s, [key]: typeof value === "function" ? (value as (p: unknown) => unknown)(s[key]) : value }));
  }, []);

  const value = useMemo<Ctx>(() => ({
    ...state, hydrated, set, toast,
    addToCart: (productId, size, variant, qty = 1) => {
      const p = state.products.find((x) => x.id === productId);
      if (!p) return;
      if (!p.inStock) { toast("This product is currently out of stock", "error"); return; }
      setState((s) => ({ ...s, cart: addLine(s.cart, productId, size ?? p.sizes[0] ?? "Standard", variant ?? p.variants[0] ?? "Standard", qty) }));
      toast(`${p.name} added to cart`);
    },
    setCartQty: (key, qty) => setState((s) => ({ ...s, cart: setLineQty(s.cart, key, qty) })),
    clearCart: () => setState((s) => ({ ...s, cart: [] })),
    toggleWishlist: (productId) => {
      const has = state.wishlist.includes(productId);
      setState((s) => ({ ...s, wishlist: has ? s.wishlist.filter((x) => x !== productId) : [...s.wishlist, productId] }));
      toast(has ? "Removed from wishlist" : "Saved to wishlist");
    },
    resetDemo: () => { setState({ ...initial, adminSession: true }); toast("Demo data reset"); },
  }), [state, hydrated, set, toast]);

  return (
    <StoreContext.Provider value={value}>
      {children}
      <div className="fixed left-1/2 top-5 z-[100] flex -translate-x-1/2 flex-col gap-2" aria-live="polite">
        {toasts.map((t) => (
          <div key={t.id} className={`animate-toast rounded-full px-5 py-2.5 text-sm shadow-luxe ${t.kind === "success" ? "bg-primary text-primary-foreground" : "bg-destructive text-destructive-foreground"}`}>
            {t.text}
          </div>
        ))}
      </div>
    </StoreContext.Provider>
  );
}

export function useStore() {
  const c = useContext(StoreContext);
  if (!c) throw new Error("useStore outside provider");
  return c;
}

export const uid = (prefix: string) => `${prefix}-${Date.now().toString(36).toUpperCase()}${Math.floor(Math.random() * 1296).toString(36).toUpperCase()}`;
export const slugify = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "") || uid("item").toLowerCase();

export function readFileAsDataUrl(file: File): Promise<string> {
  return new Promise((res, rej) => {
    const r = new FileReader();
    r.onload = () => res(String(r.result));
    r.onerror = rej;
    r.readAsDataURL(file);
  });
}
