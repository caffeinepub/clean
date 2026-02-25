import { Link } from '@tanstack/react-router';
import { ArrowRight, Leaf, Droplets, Shield } from 'lucide-react';
import { useGetAllProducts } from '../hooks/useQueries';
import { useCart } from '../contexts/CartContext';
import ProductCard from '../components/ProductCard';
import { Skeleton } from '@/components/ui/skeleton';

export default function Home() {
  const { data: products, isLoading } = useGetAllProducts();
  const { addToCart } = useCart();

  const featured = products?.slice(0, 3) ?? [];

  return (
    <div>
      {/* Hero */}
      <section className="relative min-h-[90vh] flex items-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: "url('/assets/generated/hero-bg.dim_1920x1080.png')" }}
        />
        <div className="absolute inset-0 bg-background/60" />
        <div className="relative z-10 max-w-6xl mx-auto px-6 py-24">
          <div className="max-w-xl animate-fade-in">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-muted-foreground mb-6">
              Skincare Essentials
            </p>
            <h1 className="font-serif text-6xl md:text-7xl lg:text-8xl font-semibold text-foreground leading-[1.05] mb-6">
              Clean.
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed mb-10 max-w-md">
              Thoughtfully formulated skincare that works in harmony with your skin. Pure ingredients, honest results.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                to="/products"
                className="inline-flex items-center gap-2 px-8 py-3.5 bg-primary text-primary-foreground text-sm font-medium uppercase tracking-wider rounded-sm hover:opacity-85 transition-opacity"
              >
                Shop Now
                <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href="#about"
                className="inline-flex items-center gap-2 px-8 py-3.5 border border-border text-foreground text-sm font-medium uppercase tracking-wider rounded-sm hover:bg-secondary transition-colors"
              >
                Our Story
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Values Strip */}
      <section className="border-y border-border bg-secondary/40">
        <div className="max-w-6xl mx-auto px-6 py-8">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-center">
            {[
              { icon: Leaf, label: 'Natural Ingredients', desc: 'Sourced from nature' },
              { icon: Droplets, label: 'Deeply Hydrating', desc: 'Lasting moisture barrier' },
              { icon: Shield, label: 'Dermatologist Tested', desc: 'Safe for all skin types' },
            ].map(({ icon: Icon, label, desc }) => (
              <div key={label} className="flex flex-col items-center gap-2 py-2">
                <Icon className="w-5 h-5 text-accent-foreground" />
                <p className="text-sm font-semibold text-foreground">{label}</p>
                <p className="text-xs text-muted-foreground">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="max-w-6xl mx-auto px-6 py-24">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-muted-foreground mb-4">
              Our Philosophy
            </p>
            <h2 className="font-serif text-4xl md:text-5xl font-semibold text-foreground leading-tight mb-6">
              Skincare as simple as it should be.
            </h2>
            <p className="text-base text-muted-foreground leading-relaxed mb-4">
              We believe great skin doesn't require a complicated routine. Clean. was founded on the principle that fewer, better ingredients deliver more meaningful results.
            </p>
            <p className="text-base text-muted-foreground leading-relaxed mb-8">
              Every product in our range is formulated without harsh chemicals, artificial fragrances, or unnecessary fillers — just what your skin truly needs.
            </p>
            <Link
              to="/products"
              className="inline-flex items-center gap-2 text-sm font-medium text-foreground border-b border-foreground pb-0.5 hover:opacity-60 transition-opacity"
            >
              Explore the range
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {[
              { num: '6+', label: 'Products' },
              { num: '100%', label: 'Cruelty-Free' },
              { num: '0', label: 'Harsh Chemicals' },
              { num: '∞', label: 'Confidence' },
            ].map(({ num, label }) => (
              <div key={label} className="bg-secondary/60 rounded-sm p-8 text-center">
                <p className="font-serif text-4xl font-semibold text-foreground mb-1">{num}</p>
                <p className="text-xs font-medium uppercase tracking-widest text-muted-foreground">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="bg-secondary/30 py-24">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-muted-foreground mb-3">
                Featured
              </p>
              <h2 className="font-serif text-4xl font-semibold text-foreground">
                Best Sellers
              </h2>
            </div>
            <Link
              to="/products"
              className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              View all products
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {isLoading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {[1, 2, 3].map(i => (
                <div key={i} className="bg-card border border-border rounded-sm overflow-hidden">
                  <Skeleton className="aspect-[4/3] w-full" />
                  <div className="p-5 space-y-3">
                    <Skeleton className="h-3 w-20" />
                    <Skeleton className="h-5 w-40" />
                    <Skeleton className="h-4 w-full" />
                    <Skeleton className="h-4 w-3/4" />
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {featured.map(product => (
                <ProductCard
                  key={product.id.toString()}
                  product={product}
                  onAddToCart={addToCart}
                />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* CTA Banner */}
      <section className="max-w-6xl mx-auto px-6 py-24">
        <div className="bg-primary text-primary-foreground rounded-sm px-10 py-16 text-center">
          <h2 className="font-serif text-4xl md:text-5xl font-semibold mb-4">
            Start your routine today.
          </h2>
          <p className="text-primary-foreground/70 text-lg mb-8 max-w-md mx-auto">
            Discover the full range of Clean. products and build a routine that works for you.
          </p>
          <Link
            to="/products"
            className="inline-flex items-center gap-2 px-8 py-3.5 bg-background text-foreground text-sm font-medium uppercase tracking-wider rounded-sm hover:opacity-90 transition-opacity"
          >
            Shop All Products
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
