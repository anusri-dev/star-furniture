import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { Product, formatPrice } from '@/lib/products';
import { brand, waLink } from '@/lib/brand';

export default function ProductCard({ product }: { product: Product }) {
  return (
    <div className="group flex flex-col">
      <Link to={`/product/${product.id}`} className="relative block overflow-hidden image-zoom bg-cream-100">
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          className="w-full aspect-[4/5] object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-coffee-800/30 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
        <span className="absolute top-4 left-4 text-[10px] font-sans font-medium tracking-widest uppercase bg-cream-50/90 text-coffee-600 px-3 py-1.5 backdrop-blur-sm">
          {product.category}
        </span>
      </Link>
      <div className="pt-5 flex flex-col flex-1">
        <h3 className="text-lg font-serif text-coffee-700 group-hover:text-gold-600 transition-colors duration-500">
          <Link to={`/product/${product.id}`}>{product.name}</Link>
        </h3>
        <p className="mt-2 text-sm text-coffee-400 leading-relaxed line-clamp-2">{product.description}</p>
        <div className="mt-4 flex items-center justify-between">
          <span className="text-lg font-serif text-coffee-600">{formatPrice(product.price)}</span>
          <Link
            to={`/product/${product.id}`}
            className="inline-flex items-center gap-1 text-xs font-sans font-medium tracking-widest uppercase text-coffee-500 hover:text-gold-600 transition-colors duration-300"
          >
            View Details
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </div>
        <a
          href={waLink(`Hello ${brand.name}, I'm interested in the ${product.name} (${formatPrice(product.price)}). Could you share more details?`)}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 inline-flex items-center justify-center gap-2 w-full px-5 py-3 border border-gold-500/40 text-gold-600 text-[11px] font-sans font-medium tracking-widest uppercase transition-all duration-500 ease-premium hover:bg-gold-500 hover:text-cream-50"
        >
          Enquire on WhatsApp
        </a>
      </div>
    </div>
  );
}
