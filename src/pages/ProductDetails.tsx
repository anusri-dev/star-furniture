import { useParams, Link, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { ArrowLeft, Check, ChevronRight, MessageCircle, Truck, Hammer, Shield } from 'lucide-react';
import { getProduct, getRelated, formatPrice } from '@/lib/products';
import { brand, waLink } from '@/lib/brand';
import ProductCard from '@/components/ProductCard';
import { useReveal } from '@/hooks/useReveal';

export default function ProductDetails() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const product = id ? getProduct(id) : undefined;
  const [activeImage, setActiveImage] = useState(0);
  const [selectedSize, setSelectedSize] = useState(0);
  const [selectedColour, setSelectedColour] = useState(0);

  if (!product) {
    return (
      <div className="pt-32 pb-20 text-center container-px">
        <h1 className="text-3xl font-serif text-coffee-700">Product not found</h1>
        <p className="mt-4 text-coffee-400">The piece you are looking for may have been moved or renamed.</p>
        <Link to="/shop" className="mt-8 btn-primary inline-flex">Back to Shop</Link>
      </div>
    );
  }

  const related = getRelated(product, 4);
  const waMessage = `Hello ${brand.name}, I'd like to enquire about the ${product.name} (${formatPrice(product.price)}). I'm interested in the ${product.sizes[selectedSize]} size in ${product.colours[selectedColour].name}. Could you share more details?`;

  return (
    <div className="pt-20 lg:pt-24">
      {/* Breadcrumb */}
      <div className="container-px py-6">
        <nav className="flex items-center gap-2 text-xs text-coffee-400 tracking-wide">
          <Link to="/" className="hover:text-gold-600 transition-colors">Home</Link>
          <ChevronRight className="w-3 h-3" />
          <Link to="/shop" className="hover:text-gold-600 transition-colors">Shop</Link>
          <ChevronRight className="w-3 h-3" />
          <Link to={`/shop?category=${encodeURIComponent(product.category)}`} className="hover:text-gold-600 transition-colors">{product.category}</Link>
          <ChevronRight className="w-3 h-3" />
          <span className="text-coffee-600">{product.name}</span>
        </nav>
      </div>

      {/* Product main */}
      <section className="container-px pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16">
          {/* Gallery */}
          <div>
            <div className="image-zoom overflow-hidden aspect-[4/5] bg-cream-100 mb-4">
              <img src={product.gallery[activeImage]} alt={product.name} className="w-full h-full object-cover" />
            </div>
            {product.gallery.length > 1 && (
              <div className="grid grid-cols-4 gap-3">
                {product.gallery.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveImage(i)}
                    className={`overflow-hidden aspect-square border-2 transition-colors duration-300 ${
                      activeImage === i ? 'border-gold-500' : 'border-transparent hover:border-cream-300'
                    }`}
                  >
                    <img src={img} alt={`${product.name} view ${i + 1}`} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Info */}
          <div className="lg:py-4">
            <p className="section-label">{product.category}</p>
            <h1 className="text-3xl sm:text-4xl font-serif text-coffee-700 leading-tight">{product.name}</h1>
            <p className="mt-4 text-2xl font-serif text-gold-600">{formatPrice(product.price)}</p>
            <p className="mt-6 text-coffee-500 leading-relaxed">{product.description}</p>

            {/* Material */}
            <div className="mt-8">
              <p className="text-xs font-sans font-medium tracking-widest uppercase text-coffee-600 mb-2">Material</p>
              <p className="text-sm text-coffee-400 leading-relaxed">{product.material}</p>
            </div>

            {/* Sizes */}
            <div className="mt-8">
              <p className="text-xs font-sans font-medium tracking-widest uppercase text-coffee-600 mb-3">Available Sizes</p>
              <div className="flex flex-wrap gap-2">
                {product.sizes.map((size, i) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(i)}
                    className={`px-4 py-2.5 text-xs font-sans tracking-wide border transition-all duration-300 ${
                      selectedSize === i
                        ? 'bg-coffee-600 text-cream-50 border-coffee-600'
                        : 'text-coffee-500 border-cream-300 hover:border-coffee-600'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Colours */}
            <div className="mt-8">
              <p className="text-xs font-sans font-medium tracking-widest uppercase text-coffee-600 mb-3">
                Colour: <span className="text-coffee-400 normal-case tracking-normal">{product.colours[selectedColour].name}</span>
              </p>
              <div className="flex flex-wrap gap-3">
                {product.colours.map((colour, i) => (
                  <button
                    key={colour.name}
                    onClick={() => setSelectedColour(i)}
                    aria-label={colour.name}
                    className={`relative w-10 h-10 rounded-full border-2 transition-all duration-300 ${
                      selectedColour === i ? 'border-gold-500 scale-110' : 'border-cream-300 hover:border-coffee-400'
                    }`}
                    style={{ backgroundColor: colour.hex }}
                  >
                    {selectedColour === i && (
                      <Check className="absolute inset-0 m-auto w-4 h-4 text-cream-50 drop-shadow" />
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* WhatsApp CTA */}
            <div className="mt-10">
              <a
                href={waLink(waMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-3 px-8 py-4 bg-[#25D366] text-white text-xs font-sans font-medium tracking-widest uppercase transition-all duration-500 ease-premium hover:bg-[#1da851]"
              >
                <MessageCircle className="w-5 h-5" />
                Enquire on WhatsApp
              </a>
              <p className="mt-3 text-xs text-coffee-400 text-center">Made to order · Delivered in 6–8 weeks</p>
            </div>

            {/* Trust badges */}
            <div className="mt-10 grid grid-cols-3 gap-4 pt-8 border-t border-cream-200">
              {[
                { icon: Hammer, label: 'Handcrafted' },
                { icon: Shield, label: '10-Year Warranty' },
                { icon: Truck, label: 'White-Glove Delivery' },
              ].map((b) => (
                <div key={b.label} className="text-center">
                  <b.icon className="w-6 h-6 mx-auto text-gold-600 mb-2" />
                  <p className="text-[10px] tracking-widest uppercase text-coffee-400">{b.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Related products */}
      <section className="py-16 lg:py-20 bg-cream-100">
        <div className="container-px">
          <h2 className="text-2xl sm:text-3xl font-serif text-coffee-700 mb-10">You May Also Like</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {related.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
