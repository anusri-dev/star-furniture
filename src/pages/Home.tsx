import { Link } from 'react-router-dom';
import {
  ArrowRight, Sofa, BedDouble, Table, Armchair, Coffee, DoorOpen, Briefcase, MonitorPlay,
  Award, Hammer, Leaf, Truck, Star, Quote,
} from 'lucide-react';
import { categories, getBestSellers } from '@/lib/products';
import { brand } from '@/lib/brand';
import SectionHeading from '@/components/SectionHeading';
import ProductCard from '@/components/ProductCard';
import { useReveal } from '@/hooks/useReveal';

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Sofa, BedDouble, Table, Armchair, Coffee, DoorOpen, Briefcase, MonitorPlay,
};

const heroImage = 'https://images.pexels.com/photos/34688219/pexels-photo-34688219.jpeg?auto=compress&cs=tinysrgb&w=1920';

const testimonials = [
  {
    quote: 'The Arasu sofa transformed our living room. The craftsmanship is extraordinary — every stitch, every curve. It feels like a piece of art you can sit on.',
    name: 'Priya',
    role: 'Tambaram, Chennai',
    image: 'https://images.pexels.com/photos/16152597/pexels-photo-16152597.jpeg?auto=compress&cs=tinysrgb&w=200',
  },
  {
    quote: 'We furnished our entire home through Indian Furnitures. From the dining table to the wardrobes, every piece has a presence. Ten years from now they will still look this good.',
    name: 'Karthik & Divya',
    role: 'Velachery, Chennai',
    image: 'https://images.pexels.com/photos/7562185/pexels-photo-7562185.jpeg?auto=compress&cs=tinysrgb&w=200',
  },
  {
    quote: 'I have worked with many furniture makers. Indian Furnitures is the only one where the quality of the materials matches the quality of the design. They are in a different league.',
    name: 'Arun',
    role: 'Madipakkam, Chennai',
    image: 'https://images.pexels.com/photos/38670596/pexels-photo-38670596.jpeg?auto=compress&cs=tinysrgb&w=200',
  },
];

const whyChooseUs = [
  { icon: Award, title: 'Master Craftsmanship', text: 'Every piece is hand-built by artisans with decades of experience, using joinery techniques that outlast trends.' },
  { icon: Leaf, title: 'Ethically Sourced', text: 'We use only FSC-certified hardwoods and natural fabrics, sourced from suppliers who share our standards.' },
  { icon: Hammer, title: 'Made to Order', text: 'Your furniture is built to your specifications — size, fabric, finish — and delivered in 6–8 weeks.' },
  { icon: Truck, title: 'White-Glove Delivery', text: 'Our team delivers, assembles, and places your furniture in your home, anywhere in the country.' },
];

export default function Home() {
  const bestSellers = getBestSellers().slice(0, 8);
  const featuredCategories = categories.slice(0, 8);

  return (
    <div>
      {/* Hero */}
      <section className="relative h-screen min-h-[680px] flex items-center overflow-hidden">
        <div className="absolute inset-0">
          <img src={heroImage} alt="Luxurious living room interior" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-coffee-900/70 via-coffee-800/40 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-coffee-900/50 via-transparent to-coffee-900/20" />
        </div>
        <div className="relative container-px z-10 pt-20">
          <div className="max-w-2xl">
            <p className="text-gold-400 text-xs font-sans font-medium tracking-super uppercase mb-6 animate-fadeUp">
              Handcrafted · Timeless · Sustainable
            </p>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl text-cream-50 leading-[1.1] font-serif font-medium text-balance animate-fadeUp" style={{ animationDelay: '0.15s' }}>
              Furniture That Makes Your House Feel Like Home
            </h1>
            <p className="mt-8 text-lg text-cream-200 leading-relaxed max-w-xl animate-fadeUp" style={{ animationDelay: '0.3s' }}>
              Discover handcrafted furniture made from ethically sourced hardwoods and natural fabrics — designed to be lived in, loved, and passed down.
            </p>
            <div className="mt-10 flex flex-col sm:flex-row gap-4 animate-fadeUp" style={{ animationDelay: '0.45s' }}>
              <Link to="/shop" className="btn-gold">
                Explore Collection
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link to="/contact" className="inline-flex items-center justify-center gap-2 px-8 py-3.5 border border-cream-50/40 text-cream-50 text-xs font-sans font-medium tracking-widest uppercase transition-all duration-500 ease-premium hover:bg-cream-50 hover:text-coffee-700">
                Contact Us
              </Link>
            </div>
          </div>
        </div>
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 hidden sm:flex flex-col items-center gap-2 animate-fadeIn" style={{ animationDelay: '1s' }}>
          <span className="text-[10px] tracking-super uppercase text-cream-300">Scroll</span>
          <div className="w-px h-12 bg-gradient-to-b from-cream-300/60 to-transparent" />
        </div>
      </section>

      {/* Featured Categories */}
      <section className="py-20 lg:py-28">
        <div className="container-px">
          <SectionHeading
            label="Browse by Category"
            title="Find the Perfect Piece"
            subtitle="From statement sofas to heirloom dining tables, explore our curated collections designed for every room in your home."
            center
          />
          <div className="mt-14 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 lg:gap-6">
            {featuredCategories.map((cat, i) => {
              const Icon = iconMap[cat.icon] ?? Sofa;
              return (
                <CategoryCard key={cat.name} cat={cat} Icon={Icon} delay={i * 0.08} />
              );
            })}
          </div>
        </div>
      </section>

      {/* Best Sellers */}
      <section className="py-20 lg:py-28 bg-cream-100">
        <div className="container-px">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
            <SectionHeading
              label="Most Loved"
              title="Best-Selling Pieces"
              subtitle="The favourites our customers keep coming back for."
            />
            <Link to="/shop" className="hidden sm:inline-flex items-center gap-2 text-xs font-sans font-medium tracking-widest uppercase text-coffee-600 hover:text-gold-600 transition-colors duration-300">
              View All Products
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {bestSellers.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
          <div className="mt-12 text-center sm:hidden">
            <Link to="/shop" className="btn-outline">View All Products</Link>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 lg:py-28">
        <div className="container-px">
          <SectionHeading
            label="The Indian Furnitures Difference"
            title="Why Choose Us"
            subtitle="We believe furniture should be made the way it used to be — with skill, patience, and materials that stand the test of time."
            center
          />
          <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {whyChooseUs.map((item, i) => (
              <WhyCard key={item.title} item={item} delay={i * 0.1} />
            ))}
          </div>
        </div>
      </section>

      {/* Craftsmanship / Showroom */}
      <CraftsmanshipSection />

      {/* Testimonials */}
      <section className="py-20 lg:py-28 bg-cream-100">
        <div className="container-px">
          <SectionHeading
            label="Kind Words"
            title="What Our Clients Say"
            center
          />
          <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {testimonials.map((t, i) => (
              <TestimonialCard key={t.name} t={t} delay={i * 0.1} />
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="relative py-24 lg:py-32 overflow-hidden">
        <div className="absolute inset-0">
          <img src="https://images.pexels.com/photos/8135496/pexels-photo-8135496.jpeg?auto=compress&cs=tinysrgb&w=1920" alt="Showroom interior" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-coffee-900/80" />
        </div>
        <div className="relative container-px z-10 text-center max-w-2xl mx-auto">
          <p className="text-gold-400 text-xs font-sans font-medium tracking-super uppercase mb-5">Visit Our Showroom</p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl text-cream-50 leading-tight">
            Experience the Craft in Person
          </h2>
          <p className="mt-6 text-cream-200 leading-relaxed">
            Touch the fabrics, sit on the sofas, and see the joinery up close. Our showroom is open six days a week, and our consultants are here to help you find the right pieces for your space.
          </p>
          <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/contact" className="btn-gold">Book a Visit</Link>
            <Link to="/shop" className="inline-flex items-center justify-center gap-2 px-8 py-3.5 border border-cream-50/40 text-cream-50 text-xs font-sans font-medium tracking-widest uppercase transition-all duration-500 ease-premium hover:bg-cream-50 hover:text-coffee-700">
              Browse Collection
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

function CategoryCard({ cat, Icon, delay }: { cat: typeof categories[0]; Icon: React.ComponentType<{ className?: string }>; delay: number }) {
  const { ref, visible } = useReveal<HTMLAnchorElement>();
  return (
    <Link
      to={`/shop?category=${encodeURIComponent(cat.name)}`}
      ref={ref}
      className={`reveal ${visible ? 'is-visible' : ''} group relative block overflow-hidden image-zoom aspect-[4/5] bg-coffee-700`}
      style={{ transitionDelay: `${delay}s` }}
    >
      <img src={cat.image} alt={cat.name} loading="lazy" className="w-full h-full object-cover" />
      <div className="absolute inset-0 bg-gradient-to-t from-coffee-900/80 via-coffee-900/20 to-transparent" />
      <div className="absolute inset-0 p-5 flex flex-col justify-end">
        <Icon className="w-6 h-6 text-gold-400 mb-3 transition-transform duration-500 group-hover:scale-110" />
        <h3 className="text-lg font-serif text-cream-50">{cat.name}</h3>
        <p className="text-xs text-cream-300 mt-1 leading-relaxed">{cat.description}</p>
      </div>
    </Link>
  );
}

function WhyCard({ item, delay }: { item: typeof whyChooseUs[0]; delay: number }) {
  const { ref, visible } = useReveal();
  const Icon = item.icon;
  return (
    <div
      ref={ref}
      className={`reveal ${visible ? 'is-visible' : ''} group text-center`}
      style={{ transitionDelay: `${delay}s` }}
    >
      <div className="w-16 h-16 mx-auto flex items-center justify-center border border-gold-500/30 rounded-full text-gold-600 transition-all duration-500 group-hover:border-gold-500 group-hover:bg-gold-500 group-hover:text-cream-50">
        <Icon className="w-7 h-7" />
      </div>
      <h3 className="mt-6 text-lg font-serif text-coffee-700">{item.title}</h3>
      <p className="mt-3 text-sm text-coffee-400 leading-relaxed">{item.text}</p>
    </div>
  );
}

function CraftsmanshipSection() {
  const { ref, visible } = useReveal();
  return (
    <section className="py-20 lg:py-28 bg-coffee-700 text-cream-50 relative overflow-hidden">
      <div className="container-px grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
        <div ref={ref} className={`reveal ${visible ? 'is-visible' : ''} order-2 lg:order-1`}>
          <p className="section-label !text-gold-400">Our Craft</p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl leading-tight text-cream-50">
            Where Timber Becomes Heirloom
          </h2>
          <p className="mt-6 text-cream-300 leading-relaxed">
            In our workshop, each piece of furniture begins as raw hardwood — oak, walnut, ash, teak — selected for grain, colour, and character. Our artisans cut, plane, joint, and sand by hand, using techniques refined over generations.
          </p>
          <p className="mt-4 text-cream-300 leading-relaxed">
            We do not rush. A dining table takes three weeks. A sofa takes four. Because furniture made slowly is furniture that lasts.
          </p>
          <div className="mt-8 grid grid-cols-3 gap-6">
            {[
              { num: '25+', label: 'Years of Craft' },
              { num: '1,200+', label: 'Pieces Made' },
              { num: '100%', label: 'Solid Hardwood' },
            ].map((s) => (
              <div key={s.label}>
                <p className="text-2xl lg:text-3xl font-serif text-gold-400">{s.num}</p>
                <p className="text-[10px] tracking-widest uppercase text-cream-400 mt-1">{s.label}</p>
              </div>
            ))}
          </div>
          <Link to="/about" className="mt-10 inline-flex items-center gap-2 text-xs font-sans font-medium tracking-widest uppercase text-gold-400 hover:text-cream-50 transition-colors duration-300">
            Discover Our Story
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
        <div className="order-1 lg:order-2 grid grid-cols-2 gap-4">
          <div className="image-zoom overflow-hidden aspect-[3/4]">
            <img src="https://images.pexels.com/photos/313776/pexels-photo-313776.jpeg?auto=compress&cs=tinysrgb&w=800" alt="Carpenter at work" loading="lazy" className="w-full h-full object-cover" />
          </div>
          <div className="image-zoom overflow-hidden aspect-[3/4] mt-8">
            <img src="https://images.pexels.com/photos/19407113/pexels-photo-19407113.jpeg?auto=compress&cs=tinysrgb&w=800" alt="Woodworking detail" loading="lazy" className="w-full h-full object-cover" />
          </div>
        </div>
      </div>
    </section>
  );
}

function TestimonialCard({ t, delay }: { t: typeof testimonials[0]; delay: number }) {
  const { ref, visible } = useReveal();
  return (
    <div
      ref={ref}
      className={`reveal ${visible ? 'is-visible' : ''} bg-cream-50 p-8 flex flex-col`}
      style={{ transitionDelay: `${delay}s` }}
    >
      <Quote className="w-8 h-8 text-gold-500/40 mb-5" />
      <div className="flex gap-1 mb-4">
        {Array.from({ length: 5 }).map((_, i) => (
          <Star key={i} className="w-4 h-4 fill-gold-500 text-gold-500" />
        ))}
      </div>
      <p className="text-coffee-600 leading-relaxed italic flex-1">"{t.quote}"</p>
      <div className="mt-6 flex items-center gap-4 pt-6 border-t border-cream-200">
        <img src={t.image} alt={t.name} loading="lazy" className="w-12 h-12 rounded-full object-cover" />
        <div>
          <p className="font-serif text-coffee-700">{t.name}</p>
          <p className="text-xs text-coffee-400 tracking-wide">{t.role}</p>
        </div>
      </div>
    </div>
  );
}
