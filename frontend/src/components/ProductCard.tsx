import { ShoppingBag } from 'lucide-react';
import type { Product } from '../backend';

const CATEGORY_IMAGES: Record<string, string> = {
  'Cleanser': '/assets/generated/product-cleanser.dim_600x600.png',
  'Moisturizer': '/assets/generated/product-moisturizer.dim_600x600.png',
  'Serum': '/assets/generated/product-serum.dim_600x600.png',
  'Toner': '/assets/generated/product-toner.dim_600x600.png',
  'Eye Care': '/assets/generated/product-eyecream.dim_600x600.png',
  'Sun Protection': '/assets/generated/product-mask.dim_600x600.png',
  'Mask': '/assets/generated/product-mask.dim_600x600.png',
};

function getProductImage(product: Product): string {
  return CATEGORY_IMAGES[product.category] || '/assets/generated/product-cleanser.dim_600x600.png';
}

function formatPrice(cents: bigint): string {
  return `$${(Number(cents) / 100).toFixed(2)}`;
}

interface ProductCardProps {
  product: Product;
  onAddToCart?: (product: Product) => void;
  compact?: boolean;
}

export default function ProductCard({ product, onAddToCart, compact = false }: ProductCardProps) {
  const imgSrc = getProductImage(product);

  return (
    <div className="group bg-card border border-border rounded-sm overflow-hidden shadow-card hover:shadow-card-hover transition-all duration-300 flex flex-col">
      {/* Image */}
      <div className={`relative overflow-hidden bg-secondary ${compact ? 'aspect-square' : 'aspect-[4/3]'}`}>
        <img
          src={imgSrc}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/5 transition-colors duration-300" />
      </div>

      {/* Content */}
      <div className="p-5 flex flex-col flex-1">
        <p className="text-xs font-medium uppercase tracking-widest text-muted-foreground mb-1">
          {product.category}
        </p>
        <h3 className="font-serif text-lg font-medium text-foreground mb-1 leading-snug">
          {product.name}
        </h3>
        {!compact && (
          <p className="text-sm text-muted-foreground leading-relaxed mb-4 flex-1">
            {product.description}
          </p>
        )}
        <div className={`flex items-center justify-between ${compact ? 'mt-3' : 'mt-auto'}`}>
          <span className="font-serif text-lg font-semibold text-foreground">
            {formatPrice(product.price)}
          </span>
          {onAddToCart && (
            <button
              onClick={() => onAddToCart(product)}
              className="flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground text-xs font-medium uppercase tracking-wider rounded-sm hover:opacity-85 active:scale-95 transition-all duration-150"
            >
              <ShoppingBag className="w-3.5 h-3.5" />
              Add
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

export { formatPrice };
