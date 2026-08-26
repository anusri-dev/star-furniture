import { useState } from 'react';
import { Link } from 'react-router-dom';
import { X, ArrowRight } from 'lucide-react';
import { useReveal } from '@/hooks/useReveal';

type GalleryCategory = 'All' | 'Living Room' | 'Bedroom' | 'Dining Room' | 'Office' | 'Modern' | 'Luxury';

interface GalleryItem {
  image: string;
  title: string;
  category: Exclude<GalleryCategory, 'All'>;
  span?: boolean;
}

const items: GalleryItem[] = [
  { image: 'https://images.pexels.com/photos/34688219/pexels-photo-34688219.jpeg?auto=compress&cs=tinysrgb&w=900', title: 'Spacious Modern Living', category: 'Living Room', span: true },
  { image: 'https://images.pexels.com/photos/8135275/pexels-photo-8135275.jpeg?auto=compress&cs=tinysrgb&w=700', title: 'Beige Sofa Elegance', category: 'Living Room' },
  { image: 'https://images.pexels.com/photos/7546276/pexels-photo-7546276.jpeg?auto=compress&cs=tinysrgb&w=700', title: 'Plush Bedroom Retreat', category: 'Bedroom' },
  { image: 'https://images.pexels.com/photos/8135492/pexels-photo-8135492.jpeg?auto=compress&cs=tinysrgb&w=900', title: 'Chandelier Lounge', category: 'Luxury', span: true },
  { image: 'https://images.pexels.com/photos/24461264/pexels-photo-24461264.jpeg?auto=compress&cs=tinysrgb&w=700', title: 'Dark Wood Dining', category: 'Dining Room' },
  { image: 'https://images.pexels.com/photos/7195569/pexels-photo-7195569.jpeg?auto=compress&cs=tinysrgb&w=700', title: 'Glass Cabinet Dining', category: 'Dining Room' },
  { image: 'https://images.pexels.com/photos/13075330/pexels-photo-13075330.jpeg?auto=compress&cs=tinysrgb&w=900', title: 'Glass Desk Office', category: 'Office', span: true },
  { image: 'https://images.pexels.com/photos/6265942/pexels-photo-6265942.jpeg?auto=compress&cs=tinysrgb&w=700', title: 'Library Study', category: 'Office' },
  { image: 'https://images.pexels.com/photos/29012619/pexels-photo-29012619.jpeg?auto=compress&cs=tinysrgb&w=700', title: 'Minimalist White Room', category: 'Modern' },
  { image: 'https://images.pexels.com/photos/8135496/pexels-photo-8135496.jpeg?auto=compress&cs=tinysrgb&w=900', title: 'Open-Plan Luxury', category: 'Luxury', span: true },
  { image: 'https://images.pexels.com/photos/4682136/pexels-photo-4682136.jpeg?auto=compress&cs=tinysrgb&w=700', title: 'Classic Bedroom Suite', category: 'Bedroom' },
  { image: 'https://images.pexels.com/photos/20653874/pexels-photo-20653874.jpeg?auto=compress&cs=tinysrgb&w=700', title: 'Contemporary Living', category: 'Modern' },
  { image: 'https://images.pexels.com/photos/6903207/pexels-photo-6903207.jpeg?auto=compress&cs=tinysrgb&w=700', title: 'Glossy Wardrobe Room', category: 'Bedroom' },
  { image: 'https://images.pexels.com/photos/7174113/pexels-photo-7174113.jpeg?auto=compress&cs=tinysrgb&w=700', title: 'TV Lounge Setup', category: 'Living Room' },
];

const filters: GalleryCategory[] = ['All', 'Living Room', 'Bedroom', 'Dining Room', 'Office', 'Modern', 'Luxury'];

export default function Gallery() {
  const [active, setActive] = useState<GalleryCategory>('All');
  const [lightbox, setLightbox] = useState<GalleryItem | null>(null);

  const filtered = active === 'All' ? items : items.filter((i) => i.category === active);

  return (
    <div className="pt-20 lg:pt-24">
      {/* Header */}
      <section className="py-16 lg:py-20 bg-cream-100">
        <div className="container-px text-center max-w-3xl mx-auto">
          <p className="section-label">Inspiration</p>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl text-coffee-700 font-serif">The Gallery</h1>
          <p className="mt-6 text-coffee-400 leading-relaxed">
            A curated look at our furniture in real interiors — living rooms, bedrooms, dining spaces, and offices styled with Indian Furnitures pieces.
          </p>
        </div>
      </section>

      {/* Filters */}
      <section className="py-8 border-b border-cream-200">
        <div className="container-px flex flex-wrap gap-2 justify-center">
          {filters.map((f) => (
            <button
              key={f}
              onClick={() => setActive(f)}
              className={`px-5 py-2.5 text-xs font-sans font-medium tracking-widest uppercase border transition-all duration-300 ${
                active === f
                  ? 'bg-coffee-600 text-cream-50 border-coffee-600'
                  : 'bg-transparent text-coffee-500 border-cream-300 hover:border-coffee-600 hover:text-coffee-600'
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </section>

      {/* Grid */}
      <section className="py-16 lg:py-20">
        <div className="container-px">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6">
            {filtered.map((item, i) => (
              <GalleryCard key={item.image} item={item} delay={i * 0.06} onClick={() => setLightbox(item)} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-cream-100 text-center">
        <div className="container-px max-w-2xl mx-auto">
          <h2 className="text-2xl sm:text-3xl font-serif text-coffee-700">Like What You See?</h2>
          <p className="mt-4 text-coffee-400 leading-relaxed">
            Explore our full collection or visit our showroom to experience these pieces in person.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/shop" className="btn-primary">Browse Collection <ArrowRight className="w-4 h-4" /></Link>
            <Link to="/contact" className="btn-outline">Visit Showroom</Link>
          </div>
        </div>
      </section>

      {/* Lightbox */}
      {lightbox && (
        <div
          onClick={() => setLightbox(null)}
          className="fixed inset-0 z-50 bg-coffee-900/90 backdrop-blur-sm flex items-center justify-center p-6 animate-fadeIn"
        >
          <button onClick={() => setLightbox(null)} className="absolute top-6 right-6 text-cream-50 hover:text-gold-400 transition-colors" aria-label="Close">
            <X className="w-8 h-8" />
          </button>
          <div className="max-w-4xl max-h-full" onClick={(e) => e.stopPropagation()}>
            <img src={lightbox.image.replace('w=700', 'w=1400').replace('w=900', 'w=1400')} alt={lightbox.title} className="max-w-full max-h-[80vh] object-contain" />
            <div className="mt-4 text-center">
              <p className="font-serif text-lg text-cream-50">{lightbox.title}</p>
              <p className="text-xs tracking-widest uppercase text-gold-400 mt-1">{lightbox.category}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function GalleryCard({ item, delay, onClick }: { item: GalleryItem; delay: number; onClick: () => void }) {
  const { ref, visible } = useReveal<HTMLButtonElement>();
  return (
    <button
      ref={ref}
      onClick={onClick}
      className={`reveal ${visible ? 'is-visible' : ''} group relative block overflow-hidden image-zoom aspect-[4/5] ${item.span ? 'sm:col-span-2 sm:aspect-[2/1.05] lg:aspect-[2/1.05]' : ''}`}
      style={{ transitionDelay: `${delay}s` }}
    >
      <img src={item.image} alt={item.title} loading="lazy" className="w-full h-full object-cover" />
      <div className="absolute inset-0 bg-gradient-to-t from-coffee-900/70 via-transparent to-transparent opacity-60 transition-opacity duration-500 group-hover:opacity-90" />
      <div className="absolute bottom-0 left-0 p-5 text-left">
        <p className="text-[10px] tracking-super uppercase text-gold-400">{item.category}</p>
        <p className="mt-1 font-serif text-lg text-cream-50">{item.title}</p>
      </div>
    </button>
  );
}
