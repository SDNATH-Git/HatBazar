import type { Product } from '../data';
import { useApp } from '../store';
import { Badge, ChannelBadge, Stars } from './ui';

export function ProductCard({ product }: { product: Product }) {
  const { addToCart, navigate } = useApp();
  const lowStock = product.stock < 10;

  return (
    <div className="group flex flex-col overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition-all hover:-translate-y-1 hover:shadow-xl">
      <button
        onClick={() => navigate({ name: 'product', id: product.id })}
        className="relative block aspect-square overflow-hidden"
      >
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute left-2 top-2 flex gap-1">
          <ChannelBadge channel={product.channel} />
        </div>
        <div className="absolute right-2 top-2">
          <Badge tone="green">{product.badge}</Badge>
        </div>
      </button>

      <div className="flex flex-1 flex-col p-3">
        <h3 className="font-semibold leading-tight text-ink">
          <button
            onClick={() => navigate({ name: 'product', id: product.id })}
            className="text-left hover:text-brand-primary"
          >
            {product.name}
          </button>
        </h3>
        <p className="mt-0.5 text-xs text-gray-500">{product.farmerName}</p>

        <div className="mt-1.5 flex items-center gap-1.5">
          <Stars rating={product.rating} className="h-3.5 w-3.5" />
          <span className="text-xs text-gray-500">
            {product.rating} ({product.reviewCount})
          </span>
        </div>

        <div className="mt-2 flex items-end justify-between">
          <div>
            <span className="text-xl font-bold text-brand-primary">৳{product.price}</span>
            <span className="text-sm text-gray-500">/{product.unit}</span>
            <span className="ml-1.5 text-xs text-gray-400 line-through">
              ৳{product.marketPrice}
            </span>
          </div>
          <span className="text-xs text-brand-dark">🌿 {product.freshness}</span>
        </div>

        {lowStock && (
          <p className="mt-1 text-xs font-medium text-red-600">মাত্র {product.stock} {product.unit} বাকি</p>
        )}

        <button
          onClick={() => addToCart(product.id)}
          className="btn-primary mt-3 w-full py-2 text-sm"
        >
          🛒 কার্টে যুক্ত করুন
        </button>
      </div>
    </div>
  );
}
