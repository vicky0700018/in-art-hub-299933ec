export type Product = {
  id: string; name: string; category: string; price: number; originalPrice: number;
  images: string[]; description: string; sizes: string[]; variants: string[];
  rating: number; reviews: number; inStock: boolean; featured: boolean; customizable: boolean; createdAt: string;
};
export type Category = { id: string; name: string; image: string; description: string; featured: boolean };
export type Collection = { id: string; name: string; banner: string; description: string; productIds: string[] };
export type GalleryItem = { id: string; title: string; category: string; image: string };
export type Testimonial = { id: string; name: string; city: string; text: string; rating: number; visible: boolean };
export type OrderItem = { productId: string; name: string; price: number; qty: number; size: string; variant: string; image: string };
export type OrderStatus = "Pending" | "Processing" | "Shipped" | "Delivered" | "Cancelled";
export type Order = {
  id: string; createdAt: string; status: OrderStatus; items: OrderItem[]; total: number;
  customer: { name: string; phone: string; email: string; address: string; city: string; state: string; pin: string };
};
export type EnquiryStatus = "New" | "In Progress" | "Resolved";
export type Enquiry = {
  id: string; type: "Contact" | "Customization"; createdAt: string; status: EnquiryStatus;
  name: string; phone: string; email: string; subject: string; message: string;
  productType?: string; design?: string; size?: string; referenceImage?: string;
};
export type Settings = {
  businessName: string; logo: string; address: string; phone: string; email: string;
  instagram: string; whatsapp: string; facebook: string; youtube: string; pinterest: string;
  footerText: string; showFloating: boolean;
};
export type HomeContent = {
  heroHeading: string; heroText: string; heroImage: string;
  promoText: string; promoVisible: boolean;
  sections: Record<string, boolean>;
};

export const GALLERY_CATEGORIES = ["Art Frames", "Wooden Designs", "Canvas Artwork", "Wall Panels", "Home Interiors", "Customized Décor"];

export const seedCategories: Category[] = [
  { id: "frames", name: "Art & Photo Frames", image: "img:frames", description: "Gallery-grade frames for photographs, prints and memories.", featured: true },
  { id: "wooden", name: "Wooden Wall Designs", image: "img:wooden", description: "Handcrafted wooden wall art in walnut, oak and sheesham.", featured: true },
  { id: "canvas", name: "Canvas Paintings", image: "img:canvas", description: "Textured canvas artwork for modern and classic spaces.", featured: true },
  { id: "panels", name: "Decorative Panels", image: "img:panel", description: "Carved and fluted panels that add depth to any wall.", featured: true },
  { id: "custom", name: "Customized Wall Art", image: "img:custom", description: "Personalised art made to your names, photos and sizes.", featured: true },
  { id: "decor", name: "Home Décor", image: "img:decor", description: "Finishing touches that complete a beautiful interior.", featured: true },
];

const d = (n: number) => new Date(Date.UTC(2026, 9, 1 + n)).toISOString();
const P = (p: Omit<Product, "rating" | "reviews"> & { rating?: number; reviews?: number }): Product => ({ rating: 4.6, reviews: 24, ...p });

export const seedProducts: Product[] = [
  P({ id: "aurum-gallery-frame-set", name: "Aurum Gallery Frame Set", category: "frames", price: 3499, originalPrice: 4999, images: ["img:frames", "img:mirror", "img:hero"], description: "A curated set of five antique-gold finish frames in mixed sizes, designed to build an effortless gallery wall. Comes with mount boards and wall hardware.", sizes: ["Set of 3", "Set of 5", "Set of 7"], variants: ["Antique Gold", "Matte Black", "Walnut"], rating: 4.8, reviews: 112, inStock: true, featured: true, customizable: false, createdAt: d(30) }),
  P({ id: "heritage-carved-mirror-frame", name: "Heritage Carved Frame", category: "frames", price: 6899, originalPrice: 7999, images: ["img:mirror", "img:frames"], description: "Ornately hand-carved wooden frame finished in antique gold leaf — a statement piece for entryways and living rooms.", sizes: ["18×24 in", "24×36 in"], variants: ["Antique Gold", "Silver Leaf"], rating: 4.7, reviews: 46, inStock: true, featured: false, customizable: true, createdAt: d(20) }),
  P({ id: "linea-botanical-trio", name: "Linea Botanical Trio", category: "frames", price: 2799, originalPrice: 3299, images: ["img:botanical", "img:frames"], description: "Three minimalist botanical line-art prints in slim black frames. Calm, modern and easy to style.", sizes: ["12×16 in", "16×20 in"], variants: ["Black Frame", "Oak Frame"], rating: 4.5, reviews: 63, inStock: true, featured: true, customizable: false, createdAt: d(28) }),
  P({ id: "walnut-geometry-wall-art", name: "Walnut Geometry Wall Art", category: "wooden", price: 8499, originalPrice: 10999, images: ["img:wooden", "img:room3"], description: "Layered geometric wall sculpture built from walnut and oak slats for a warm, architectural look.", sizes: ["36×24 in", "48×30 in"], variants: ["Walnut & Oak", "Natural Oak"], rating: 4.9, reviews: 38, inStock: true, featured: true, customizable: true, createdAt: d(32) }),
  P({ id: "surya-mandala-wood-decor", name: "Surya Mandala Wood Décor", category: "wooden", price: 4299, originalPrice: 5499, images: ["img:mandala", "img:wooden"], description: "Hand-carved sheesham mandala with gold-leaf accents, inspired by traditional Indian sun motifs.", sizes: ["18 in", "24 in", "30 in"], variants: ["Gold Accent", "Natural Wood"], rating: 4.8, reviews: 71, inStock: true, featured: true, customizable: false, createdAt: d(25) }),
  P({ id: "jali-teak-decorative-panel", name: "Jali Teak Decorative Panel", category: "panels", price: 12499, originalPrice: 14999, images: ["img:panel", "img:room3"], description: "Intricate jali-pattern carved teak panel that brings heritage craftsmanship to modern walls and partitions.", sizes: ["2×4 ft", "3×6 ft"], variants: ["Teak Finish", "Walnut Finish", "White Wash"], rating: 4.7, reviews: 29, inStock: true, featured: true, customizable: true, createdAt: d(34) }),
  P({ id: "fluted-oak-wall-panel", name: "Fluted Oak Wall Panel", category: "panels", price: 9999, originalPrice: 9999, images: ["img:room3", "img:room2"], description: "Fluted oak cladding panel set for feature walls, headboards and TV units.", sizes: ["Set of 4", "Set of 8"], variants: ["Natural Oak", "Smoked Walnut"], rating: 4.6, reviews: 18, inStock: false, featured: false, customizable: false, createdAt: d(12) }),
  P({ id: "golden-dusk-abstract-canvas", name: "Golden Dusk Abstract Canvas", category: "canvas", price: 5999, originalPrice: 7499, images: ["img:canvas", "img:hero"], description: "Textured abstract canvas in layered gold, beige and charcoal tones. Hand-finished with palette knife detailing.", sizes: ["24×36 in", "36×48 in"], variants: ["Floating Frame", "Gallery Wrap"], rating: 4.9, reviews: 84, inStock: true, featured: true, customizable: false, createdAt: d(35) }),
  P({ id: "himalayan-dawn-canvas", name: "Himalayan Dawn Canvas", category: "canvas", price: 4799, originalPrice: 5999, images: ["img:landscape", "img:canvas"], description: "A misty mountain sunrise rendered in soft gold hues, in a slim walnut float frame.", sizes: ["20×30 in", "30×40 in"], variants: ["Walnut Float", "Black Float"], rating: 4.7, reviews: 52, inStock: true, featured: false, customizable: false, createdAt: d(22) }),
  P({ id: "serene-buddha-canvas", name: "Serene Buddha Canvas", category: "canvas", price: 5499, originalPrice: 6499, images: ["img:buddha", "img:canvas"], description: "Textured gold and charcoal Buddha artwork for meditation corners, studies and calm living spaces.", sizes: ["24×24 in", "36×36 in"], variants: ["Gold & Charcoal", "Beige & Gold"], rating: 4.8, reviews: 97, inStock: true, featured: true, customizable: false, createdAt: d(27) }),
  P({ id: "triptych-sands-canvas-set", name: "Triptych Sands Canvas Set", category: "canvas", price: 7999, originalPrice: 9999, images: ["img:room2", "img:canvas"], description: "Three-panel neutral canvas set designed to sit above beds and sofas.", sizes: ["3 × 16×24 in", "3 × 24×36 in"], variants: ["Beige & Gold", "Charcoal & Ivory"], rating: 4.6, reviews: 33, inStock: true, featured: false, customizable: false, createdAt: d(18) }),
  P({ id: "family-name-wall-art", name: "Personalised Family Name Art", category: "custom", price: 3999, originalPrice: 4999, images: ["img:custom", "img:wooden"], description: "Laser-cut wooden family name art made to your names, font and size. Share your idea and we craft it for you.", sizes: ["24 in", "36 in", "Custom"], variants: ["Walnut", "Natural", "Gold Painted"], rating: 4.9, reviews: 58, inStock: true, featured: true, customizable: true, createdAt: d(33) }),
  P({ id: "custom-portrait-canvas", name: "Custom Portrait on Canvas", category: "custom", price: 4499, originalPrice: 5499, images: ["img:custom", "img:buddha"], description: "Turn your favourite photograph into a hand-finished canvas portrait. Upload a reference while enquiring.", sizes: ["16×20 in", "24×30 in", "Custom"], variants: ["Painted Look", "Photo Print"], rating: 4.7, reviews: 41, inStock: true, featured: false, customizable: true, createdAt: d(15) }),
  P({ id: "brass-ceramic-decor-set", name: "Brass & Ceramic Décor Set", category: "decor", price: 2499, originalPrice: 2999, images: ["img:decor", "img:botanical"], description: "A styled set of ceramic vases and brass candle holders to finish shelves and consoles.", sizes: ["Set of 3", "Set of 5"], variants: ["Ivory & Brass", "Charcoal & Brass"], rating: 4.5, reviews: 67, inStock: true, featured: false, customizable: false, createdAt: d(10) }),
  P({ id: "atelier-living-wall-kit", name: "Atelier Living Wall Kit", category: "decor", price: 14999, originalPrice: 18999, images: ["img:hero", "img:frames", "img:canvas"], description: "A complete styled wall: frames, one canvas and a fluted accent panel, planned to fit your living room.", sizes: ["Medium Wall", "Large Wall"], variants: ["Warm Gold", "Modern Black"], rating: 4.8, reviews: 21, inStock: true, featured: false, customizable: true, createdAt: d(31) }),
];

export const seedCollections: Collection[] = [
  { id: "luxury-wall-art", name: "Luxury Wall Art Collection", banner: "img:hero", description: "Gold-touched frames and statement canvases for living rooms that deserve a centrepiece.", productIds: ["aurum-gallery-frame-set", "golden-dusk-abstract-canvas", "heritage-carved-mirror-frame", "atelier-living-wall-kit"] },
  { id: "wooden-decorative", name: "Wooden Decorative Collection", banner: "img:room3", description: "Warm walnut, oak and teak — carved, fluted and layered by hand.", productIds: ["walnut-geometry-wall-art", "surya-mandala-wood-decor", "jali-teak-decorative-panel", "fluted-oak-wall-panel"] },
  { id: "modern-canvas", name: "Modern Canvas Collection", banner: "img:room2", description: "Textured abstracts and serene landscapes in a calm, modern palette.", productIds: ["golden-dusk-abstract-canvas", "himalayan-dawn-canvas", "serene-buddha-canvas", "triptych-sands-canvas-set"] },
  { id: "personalized-art", name: "Personalized Art Collection", banner: "img:custom", description: "Your names, your photographs, your story — crafted into art for your walls.", productIds: ["family-name-wall-art", "custom-portrait-canvas", "heritage-carved-mirror-frame"] },
];

export const seedGallery: GalleryItem[] = [
  { id: "g1", title: "Living room gallery wall", category: "Home Interiors", image: "img:hero" },
  { id: "g2", title: "Antique gold frames", category: "Art Frames", image: "img:frames" },
  { id: "g3", title: "Walnut geometry", category: "Wooden Designs", image: "img:wooden" },
  { id: "g4", title: "Golden dusk abstract", category: "Canvas Artwork", image: "img:canvas" },
  { id: "g5", title: "Jali teak panel", category: "Wall Panels", image: "img:panel" },
  { id: "g6", title: "Family name art", category: "Customized Décor", image: "img:custom" },
  { id: "g7", title: "Bedroom triptych", category: "Home Interiors", image: "img:room2" },
  { id: "g8", title: "Dining room slats", category: "Wall Panels", image: "img:room3" },
  { id: "g9", title: "Surya mandala", category: "Wooden Designs", image: "img:mandala" },
  { id: "g10", title: "Heritage carved frame", category: "Art Frames", image: "img:mirror" },
  { id: "g11", title: "Himalayan dawn", category: "Canvas Artwork", image: "img:landscape" },
  { id: "g12", title: "Serene Buddha", category: "Canvas Artwork", image: "img:buddha" },
  { id: "g13", title: "Botanical trio", category: "Art Frames", image: "img:botanical" },
  { id: "g14", title: "Styled shelf", category: "Home Interiors", image: "img:decor" },
];

export const seedTestimonials: Testimonial[] = [
  { id: "t1", name: "Sample Customer A", city: "Demo City", text: "Sample testimonial: the gallery frame set made our living room wall feel complete. Placeholder text for demo purposes.", rating: 5, visible: true },
  { id: "t2", name: "Sample Customer B", city: "Demo City", text: "Sample testimonial: loved how the personalised name art turned out. Replace with a real review from the admin panel.", rating: 5, visible: true },
  { id: "t3", name: "Sample Customer C", city: "Demo City", text: "Sample testimonial: the canvas colours matched our interiors beautifully. Demo content only.", rating: 4, visible: true },
];

export const seedOrders: Order[] = [
  { id: "IAH-DEMO-1001", createdAt: d(40), status: "Delivered", total: 8298, items: [{ productId: "aurum-gallery-frame-set", name: "Aurum Gallery Frame Set", price: 3499, qty: 1, size: "Set of 5", variant: "Antique Gold", image: "img:frames" }, { productId: "himalayan-dawn-canvas", name: "Himalayan Dawn Canvas", price: 4799, qty: 1, size: "20×30 in", variant: "Walnut Float", image: "img:landscape" }], customer: { name: "Demo Customer One", phone: "90000 00001", email: "demo1@example.com", address: "Demo address", city: "Nagpur", state: "Maharashtra", pin: "440001" } },
  { id: "IAH-DEMO-1002", createdAt: d(44), status: "Shipped", total: 12499, items: [{ productId: "jali-teak-decorative-panel", name: "Jali Teak Decorative Panel", price: 12499, qty: 1, size: "2×4 ft", variant: "Teak Finish", image: "img:panel" }], customer: { name: "Demo Customer Two", phone: "90000 00002", email: "demo2@example.com", address: "Demo address", city: "Pune", state: "Maharashtra", pin: "411001" } },
  { id: "IAH-DEMO-1003", createdAt: d(47), status: "Processing", total: 11998, items: [{ productId: "golden-dusk-abstract-canvas", name: "Golden Dusk Abstract Canvas", price: 5999, qty: 2, size: "24×36 in", variant: "Floating Frame", image: "img:canvas" }], customer: { name: "Demo Customer Three", phone: "90000 00003", email: "demo3@example.com", address: "Demo address", city: "Mumbai", state: "Maharashtra", pin: "400001" } },
  { id: "IAH-DEMO-1004", createdAt: d(50), status: "Pending", total: 3999, items: [{ productId: "family-name-wall-art", name: "Personalised Family Name Art", price: 3999, qty: 1, size: "24 in", variant: "Walnut", image: "img:custom" }], customer: { name: "Demo Customer Four", phone: "90000 00004", email: "demo4@example.com", address: "Demo address", city: "Hyderabad", state: "Telangana", pin: "500001" } },
];

export const seedEnquiries: Enquiry[] = [
  { id: "ENQ-DEMO-1", type: "Customization", createdAt: d(46), status: "New", name: "Demo Enquirer", phone: "90000 00005", email: "enquiry@example.com", subject: "Custom wooden panel", message: "Demo enquiry: looking for a carved panel for a pooja room.", productType: "Decorative Panels", design: "Floral jali", size: "3×5 ft" },
  { id: "ENQ-DEMO-2", type: "Contact", createdAt: d(48), status: "In Progress", name: "Demo Visitor", phone: "90000 00006", email: "visitor@example.com", subject: "Bulk order", message: "Demo enquiry: interested in frames for an office project." },
];

export const seedSettings: Settings = {
  businessName: "IN ART HUB LLP", logo: "", address: "", phone: "", email: "",
  instagram: "", whatsapp: "", facebook: "", youtube: "", pinterest: "",
  footerText: "Manufacturer and seller of artistic frames, wooden wall designs, canvas paintings and customised home décor.",
  showFloating: true,
};

export const seedHome: HomeContent = {
  heroHeading: "Transform Your Walls. Elevate Your Spaces.",
  heroText: "Discover Beautiful Art, Premium Frames & Timeless Home Décor Crafted to Make Every Space Special.",
  heroImage: "img:hero",
  promoText: "Demo offer: up to 30% off on selected wall art collections",
  promoVisible: true,
  sections: { categories: true, bestsellers: true, about: true, collections: true, why: true, gallery: true, customization: true, testimonials: true, newsletter: true },
};

export const DEMO_ADMIN = { email: "admin@inarthub.com", password: "Inarthubllp@$3003" };

export const inr = (n: number) => "₹" + n.toLocaleString("en-IN");
export const discountPct = (p: Product) => (p.originalPrice > p.price ? Math.round((1 - p.price / p.originalPrice) * 100) : 0);
