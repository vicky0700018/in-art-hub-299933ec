import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Brush, Gem, Palette, Sparkles, Hammer, LayoutGrid, Quote } from "lucide-react";
import { useStore } from "@/lib/store";
import { ProductCard } from "@/components/site/ProductCard";
import { SafeImg, Reveal, SectionHeading, Stars, btn, DemoBadge } from "@/components/site/ui";
import { CustomizationForm, Newsletter } from "@/components/site/Forms";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "IN ART HUB LLP — Transform Your Walls" },
      { name: "description", content: "Premium art frames, wooden wall designs, canvas paintings and customised wall art. Demo store by IN ART HUB LLP." },
      { property: "og:title", content: "IN ART HUB LLP — Transform Your Walls" },
      { property: "og:description", content: "Premium frames, wooden wall art, canvas paintings and custom décor." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Home,
});

const WHY = [
  { Icon: Palette, t: "Unique Artistic Designs", d: "Original compositions and motifs created for distinctive walls." },
  { Icon: Gem, t: "Premium Decorative Collections", d: "Curated ranges that pair refined finishes with timeless style." },
  { Icon: Brush, t: "Customization Options", d: "Sizes, finishes, names and photographs made to your brief." },
  { Icon: Sparkles, t: "Elegant Home Décor", d: "Pieces that bring warmth and character to every room." },
  { Icon: Hammer, t: "Quality-Focused Manufacturing", d: "We manufacture our own products with care for detail." },
  { Icon: LayoutGrid, t: "Multiple Product Choices", d: "Frames, panels, canvases and décor under one roof." },
];

function Home() {
  const { home, categories, products, collections, gallery, testimonials } = useStore();
  const s = home.sections;
  const best = products.filter((p) => p.featured).slice(0, 8);
  return (
    <>
      {/* Hero */}
      <section className="relative flex min-h-[88vh] items-center overflow-hidden">
        <SafeImg src={home.heroImage} alt="Luxury living room with gallery wall, canvas art and wooden panels" eager className="animate-ken absolute inset-0 h-full w-full object-cover" />
        <div className="bg-hero-overlay absolute inset-0" />
        <div className="relative mx-auto w-full max-w-7xl px-5 py-24 md:px-8">
          <p className="eyebrow animate-fade-up">Art · Frames · Wooden Décor</p>
          <h1 className="animate-fade-up mt-5 max-w-3xl text-5xl font-medium leading-[1.05] text-primary-foreground sm:text-6xl lg:text-7xl" style={{ animationDelay: "120ms" }}>{home.heroHeading}</h1>
          <p className="animate-fade-up mt-6 max-w-xl text-lg font-light leading-relaxed text-primary-foreground/85" style={{ animationDelay: "240ms" }}>{home.heroText}</p>
          <div className="animate-fade-up mt-10 flex flex-wrap gap-4" style={{ animationDelay: "360ms" }}>
            <Link to="/collections" className={btn.gold}>Explore Collection <ArrowRight className="h-4 w-4" /></Link>
            <Link to="/shop" className={btn.ghostLight}>Shop Now</Link>
          </div>
        </div>
      </section>

      {s["categories"] && (
        <section className="mx-auto max-w-7xl px-5 py-24 md:px-8">
          <SectionHeading eyebrow="Shop by category" title="Crafted for Every Wall" text="From gallery frames to carved wooden panels — explore our range of decorative art." />
          <div className="grid grid-cols-2 gap-4 md:grid-cols-3 md:gap-6">
            {categories.filter((c) => c.featured).map((c, i) => (
              <Reveal key={c.id} delay={i * 80}>
                <Link to="/shop" search={{ cat: c.id }} className="group relative block aspect-[4/5] overflow-hidden rounded-2xl md:aspect-[5/4]">
                  <SafeImg src={c.image} alt={c.name} className="h-full w-full object-cover transition-transform duration-[1400ms] group-hover:scale-110" />
                  <div className="absolute inset-0 bg-linear-to-t from-primary/80 via-primary/10 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-5 md:p-7">
                    <h3 className="text-2xl text-primary-foreground md:text-3xl">{c.name}</h3>
                    <span className="mt-2 inline-flex items-center gap-1.5 text-xs uppercase tracking-widest text-gold-soft transition-all group-hover:gap-3">Explore <ArrowRight className="h-3.5 w-3.5" /></span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </section>
      )}

      {s["bestsellers"] && (
        <section className="bg-muted/60 py-24">
          <div className="mx-auto max-w-7xl px-5 md:px-8">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <SectionHeading center={false} eyebrow="Best sellers" title="Most Loved Pieces" text="Ratings shown are demo data for presentation." />
              <Link to="/shop" className={`${btn.outline} mb-12`}>View All</Link>
            </div>
            <div className="grid grid-cols-2 gap-x-4 gap-y-10 md:gap-x-6 lg:grid-cols-4">
              {best.map((p, i) => <Reveal key={p.id} delay={(i % 4) * 80}><ProductCard p={p} /></Reveal>)}
            </div>
          </div>
        </section>
      )}

      {s["about"] && (
        <section className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-24 md:grid-cols-2 md:px-8 lg:gap-20">
          <Reveal className="relative">
            <SafeImg src="img:workshop" alt="Artisan assembling a wooden frame" className="aspect-[4/3] w-full rounded-2xl object-cover shadow-luxe" />
            <SafeImg src="img:mandala" alt="Wooden mandala" className="absolute -bottom-10 -right-4 hidden w-44 rounded-2xl border-8 border-background object-cover shadow-luxe md:block lg:w-56" />
          </Reveal>
          <Reveal delay={120}>
            <p className="eyebrow">About IN ART HUB</p>
            <h2 className="mt-3 text-4xl text-primary md:text-5xl">Where craft meets creative design</h2>
            <p className="mt-5 leading-relaxed text-muted-foreground">IN ART HUB LLP manufactures and sells artistic and decorative products — art and photo frames, wooden wall designs, canvas paintings and customised wall art — designed to enhance homes and interiors.</p>
            <ul className="mt-6 grid gap-3 text-sm sm:grid-cols-2">
              {["Creative designs", "Decorative craftsmanship", "Artistic collections", "Customization options", "Home & interior enhancement"].map((x) => (
                <li key={x} className="flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-full bg-accent" />{x}</li>
              ))}
            </ul>
            <Link to="/about" className={`${btn.primary} mt-8`}>Discover Our Story</Link>
          </Reveal>
        </section>
      )}

      {s["collections"] && (
        <section className="bg-primary py-24">
          <div className="mx-auto max-w-7xl px-5 md:px-8">
            <Reveal className="mb-12 text-center">
              <p className="eyebrow">Featured collections</p>
              <h2 className="mt-3 text-4xl text-primary-foreground md:text-5xl">Curated for Considered Living</h2>
            </Reveal>
            <div className="grid gap-6 md:grid-cols-2">
              {collections.slice(0, 4).map((c, i) => (
                <Reveal key={c.id} delay={i * 100}>
                  <Link to="/collections" hash={c.id} className="group relative block aspect-[16/10] overflow-hidden rounded-2xl">
                    <SafeImg src={c.banner} alt={c.name} className="h-full w-full object-cover transition-transform duration-[1400ms] group-hover:scale-105" />
                    <div className="absolute inset-0 bg-linear-to-t from-primary/85 to-transparent" />
                    <div className="absolute bottom-0 p-6 md:p-8">
                      <h3 className="text-3xl text-primary-foreground">{c.name}</h3>
                      <p className="mt-2 max-w-md text-sm text-primary-foreground/75">{c.description}</p>
                    </div>
                  </Link>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {s["why"] && (
        <section className="mx-auto max-w-7xl px-5 py-24 md:px-8">
          <SectionHeading eyebrow="Why choose us" title="Designed with Intention" />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {WHY.map(({ Icon, t, d }, i) => (
              <Reveal key={t} delay={i * 70}>
                <div className="group h-full rounded-2xl border border-border bg-card p-8 transition-all duration-500 hover:-translate-y-1 hover:border-accent/50 hover:shadow-luxe">
                  <span className="flex h-12 w-12 items-center justify-center rounded-full bg-secondary text-accent transition group-hover:bg-accent group-hover:text-accent-foreground"><Icon className="h-5 w-5" /></span>
                  <h3 className="mt-5 text-2xl">{t}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{d}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </section>
      )}

      {s["gallery"] && (
        <section className="bg-muted/60 py-24">
          <div className="mx-auto max-w-7xl px-5 md:px-8">
            <SectionHeading eyebrow="Inspiration" title="Walls That Tell Stories" />
            <div className="grid auto-rows-[180px] grid-cols-2 gap-4 md:auto-rows-[220px] md:grid-cols-4">
              {gallery.slice(0, 6).map((g, i) => (
                <Reveal key={g.id} delay={i * 60} className={i === 0 ? "col-span-2 row-span-2" : i === 3 ? "md:row-span-2" : ""}>
                  <Link to="/gallery" className="group relative block h-full overflow-hidden rounded-2xl">
                    <SafeImg src={g.image} alt={g.title} className="h-full w-full object-cover transition-transform duration-[1400ms] group-hover:scale-110" />
                    <span className="absolute bottom-3 left-3 rounded-full bg-card/90 px-3 py-1 text-xs opacity-0 transition group-hover:opacity-100">{g.title}</span>
                  </Link>
                </Reveal>
              ))}
            </div>
            <div className="mt-10 text-center"><Link to="/gallery" className={btn.outline}>View Gallery</Link></div>
          </div>
        </section>
      )}

      {s["customization"] && (
        <section id="customize" className="mx-auto grid max-w-7xl gap-12 px-5 py-24 md:px-8 lg:grid-cols-[1fr_1.4fr]">
          <Reveal>
            <p className="eyebrow">Customization</p>
            <h2 className="mt-3 text-4xl text-primary md:text-5xl">Your Vision, Our Creativity.</h2>
            <p className="mt-5 leading-relaxed text-muted-foreground">Share your idea, size and a reference image. Our design team will work on a custom frame, panel or wall art piece made for your space.</p>
            <SafeImg src="img:custom" alt="Personalised wall art" className="mt-8 hidden aspect-[4/3] w-full rounded-2xl object-cover lg:block" />
          </Reveal>
          <Reveal delay={120}><CustomizationForm /></Reveal>
        </section>
      )}

      {s["testimonials"] && testimonials.some((t) => t.visible) && (
        <section className="bg-secondary/60 py-24">
          <div className="mx-auto max-w-7xl px-5 md:px-8">
            <SectionHeading eyebrow="Kind words" title="Customer Testimonials" text="Sample testimonials shown for demonstration — replace with real reviews from the admin panel." />
            <div className="grid gap-6 md:grid-cols-3">
              {testimonials.filter((t) => t.visible).map((t, i) => (
                <Reveal key={t.id} delay={i * 90}>
                  <figure className="h-full rounded-2xl bg-card p-8 shadow-soft">
                    <div className="flex items-center justify-between"><Quote className="h-8 w-8 text-accent/40" /><DemoBadge /></div>
                    <blockquote className="mt-4 font-display text-xl leading-snug">"{t.text}"</blockquote>
                    <figcaption className="mt-6 flex items-center justify-between text-sm"><span><strong className="font-medium">{t.name}</strong> · {t.city}</span><Stars value={t.rating} /></figcaption>
                  </figure>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {s["newsletter"] && (
        <section className="relative overflow-hidden py-24">
          <SafeImg src="img:room3" alt="" className="absolute inset-0 h-full w-full object-cover" />
          <div className="absolute inset-0 bg-primary/85" />
          <Reveal className="relative mx-auto max-w-2xl px-5 text-center">
            <p className="eyebrow">Newsletter</p>
            <h2 className="mt-3 text-4xl text-primary-foreground md:text-5xl">New collections, first.</h2>
            <p className="mt-4 text-primary-foreground/70">Subscribe for launches, styling ideas and offers. (Demo — no emails are sent.)</p>
            <Newsletter />
          </Reveal>
        </section>
      )}
    </>
  );
}
