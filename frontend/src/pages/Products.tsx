import { useState } from 'react';
import { useGetAllProducts } from '../hooks/useQueries';
import { useCart } from '../contexts/CartContext';
import ProductCard from '../components/ProductCard';
import { Skeleton } from '@/components/ui/skeleton';
import { toast } from 'sonner';
import type { Product } from '../backend';

const ALL_FILTER = 'All';

export default function Products() {
  const { data: products, isLoading } = useGetAllProducts();
  const { addToCart } = useCart();
  const [activeCategory, setActiveCategory] = useState<string>(ALL_FILTER);

  const categories = products
    ? [ALL_FILTER, ...Array.from(new Set(products.map(p => p.category)))]
    : [ALL_FILTER];

  const filtered = products
    ? activeCategory === ALL_FILTER
      ? products
      : products.filter(p => p.category === activeCategory)
    : [];

  const handleAddToCart = (product: Product) => {
    addToCart(product);
    toast.success(`${product.name} added to cart`, {
      description: 'View your cart to checkout.',
      duration: 2500,
    });
  };

  return (
    <div className="max-w-6xl mx-auto px-6 py-16">
      {/* Header */}
      <div className="mb-12">
        <p className="text-xs font-semibold uppercase tracking-[0.25em] text-muted-foreground mb-3">
          Our Range
        </p>
        <h1 className="font-serif text-5xl font-semibold text-foreground">
          All Products
        </h1>
      </div>

      {/* Category Filters */}
      <div className="flex flex-wrap gap-2 mb-10">
        {categories.map(cat => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-5 py-2 text-xs font-medium uppercase tracking-wider rounded-sm border transition-all duration-150 ${
              activeCategory === cat
                ? 'bg-primary text-primary-foreground border-primary'
                : 'bg-transparent text-muted-foreground border-border hover:border-foreground hover:text-foreground'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Grid */}
      {isLoading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3, 4, 5, 6].map(i => (
            <div key={i} className="bg-card border border-border rounded-sm overflow-hidden">
              <Skeleton className="aspect-[4/3] w-full" />
              <div className="p-5 space-y-3">
                <Skeleton className="h-3 w-20" />
                <Skeleton className="h-5 w-40" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-3/4" />
                <div className="flex justify-between items-center pt-2">
                  <Skeleton className="h-6 w-16" />
                  <Skeleton className="h-8 w-20" />
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : filtered.length === 0 ? (
        <div className="text-center py-24">
          <p className="font-serif text-2xl text-muted-foreground">No products found.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map(product => (
            <ProductCard
              key={product.id.toString()}
              product={product}
              onAddToCart={handleAddToCart}
            />
          ))}
        </div>
      )}
    </div>
  );
}
