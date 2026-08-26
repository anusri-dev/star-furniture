import { useState, useEffect, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { products, categories, type ProductCategory } from '@/lib/products';
import ProductCard from '@/components/ProductCard';
import { useReveal } from '@/hooks/useReveal';

export default function Shop() {
  const [searchParams, setSearchParams] = useSearchParams();
  const activeParam = searchParams.get('category') as ProductCategory | null;
  const [active, setActive] = useState<ProductCategory | 'All'>(activeParam ?? 'All');

  useEffect(() => {
    if (activeParam && categories.some((c) => c.name === activeParam)) {
      setActive(activeParam);
    } else if (!activeParam) {
      setActive('All');
    }
  }, [activeParam]);

  const filtered = useMemo(() => {
    if (active === 'All') return products;
    return products.filter((p) => p.category === active);
  }, [active]);

  const setCategory = (cat: ProductCategory | 'All') => {
    setActive(cat);
    if (cat === 'All') {
      setSearchParams({});
    } else {
      setSearchParams({ category: cat });
    }
  };

  return (
    <div className="pt-20 lg:pt-24">
      {/* Header */}
      <section className="py-16 lg:py-20 bg-cream-100">
        <div className="container-px text-center max-w-3xl mx-auto">
          <p className="section-label">The Collection</p>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl text-coffee-700 font-serif">Shop Our Furniture</h1>
          <p className="mt-6 text-coffee-400 leading-relaxed">
            Browse our full collection of handcrafted furniture. Each piece is made to order in your choice of size, fabric, and finish.
          </p>
        </div>
      </section>

      {/* Category filters */}
      <section className="sticky top-20 lg:top-24 z-30 bg-cream-50/95 backdrop-blur-md border-y border-cream-200">
        <div className="container-px py-4">
          <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1">
            <FilterButton label="All" isActive={active === 'All'} onClick={() => setCategory('All')} count={products.length} />
            {categories.map((cat) => (
              <FilterButton
                key={cat.name}
                label={cat.name}
                isActive={active === cat.name}
                onClick={() => setCategory(cat.name)}
                count={products.filter((p) => p.category === cat.name).length}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Products grid */}
      <section className="py-16 lg:py-20">
        <div className="container-px">
          <p className="text-sm text-coffee-400 mb-8">
            Showing <span className="text-coffee-600 font-medium">{filtered.length}</span> {filtered.length === 1 ? 'piece' : 'pieces'}
            {active !== 'All' && <> in <span className="text-coffee-600 font-medium">{active}</span></>}
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 lg:gap-8">
            {filtered.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

function FilterButton({ label, isActive, onClick, count }: { label: string; isActive: boolean; onClick: () => void; count: number }) {
  return (
    <button
      onClick={onClick}
      className={`flex-shrink-0 px-4 py-2 text-xs font-sans font-medium tracking-widest uppercase border transition-all duration-300 ${
        isActive
          ? 'bg-coffee-600 text-cream-50 border-coffee-600'
          : 'bg-transparent text-coffee-500 border-cream-300 hover:border-coffee-600 hover:text-coffee-600'
      }`}
    >
      {label} <span className="opacity-50">({count})</span>
    </button>
  );
}
