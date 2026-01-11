'use client';

import { Minus, Plus, Trash2 } from 'lucide-react';
import { CartItem as CartItemType } from '@/lib/types';
import Image from 'next/image';
import { formatPrice } from '@/lib/utils';
import { useCart } from '@/context/CartContext';

interface CartItemProps {
  item: CartItemType;
}

export default function CartItem({ item }: CartItemProps) {
  const { updateQuantity, removeFromCart } = useCart();

  return (
    <div className="flex items-center space-x-4 bg-white rounded-xl border border-gray-100 p-4 hover:shadow-md transition-shadow">
      <div className="relative w-20 h-20 flex-shrink-0">
        <Image
          src={item.product.image}
          alt={item.product.name}
          fill
          className="object-cover rounded-lg"
          sizes="80px"
        />
      </div>
      <div className="flex-1 min-w-0">
        <h3 className="font-semibold text-gray-900 truncate">{item.product.name}</h3>
        <p className="text-sm text-gray-500 capitalize">{item.product.category}</p>
        <p className="text-lg font-bold text-primary-600 mt-1">
          {formatPrice(item.product.price * item.quantity)}
        </p>
      </div>
      <div className="flex items-center space-x-2">
        <button
          onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
          className="p-1 rounded-lg bg-gray-100 hover:bg-gray-200 transition-colors"
          aria-label="Decrease quantity"
        >
          <Minus className="w-4 h-4 text-gray-700" />
        </button>
        <span className="w-8 text-center font-semibold">{item.quantity}</span>
        <button
          onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
          className="p-1 rounded-lg bg-gray-100 hover:bg-gray-200 transition-colors"
          aria-label="Increase quantity"
        >
          <Plus className="w-4 h-4 text-gray-700" />
        </button>
      </div>
      <button
        onClick={() => removeFromCart(item.product.id)}
        className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors"
        aria-label="Remove from cart"
      >
        <Trash2 className="w-5 h-5" />
      </button>
    </div>
  );
}
