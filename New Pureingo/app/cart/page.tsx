'use client';

import { useCart } from '@/context/CartContext';
import CartItem from '@/components/CartItem';
import { formatPrice } from '@/lib/utils';
import { ShoppingBag, ArrowRight, Trash2 } from 'lucide-react';
import { useState } from 'react';

export default function CartPage() {
  const { cart, clearCart, getCartTotal, getCartCount } = useCart();
  const [showConfirm, setShowConfirm] = useState(false);

  const handleClearCart = () => {
    clearCart();
    setShowConfirm(false);
  };

  if (cart.length === 0) {
    return (
      <div className="py-12">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mx-auto text-center">
            <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <ShoppingBag className="w-12 h-12 text-gray-400" />
            </div>
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Your Cart is Empty
            </h1>
            <p className="text-gray-600 mb-8">
              Looks like you haven't added any items to your cart yet.
            </p>
            <a
              href="/products"
              className="btn-primary inline-flex items-center"
            >
              Browse Products
              <ArrowRight className="w-5 h-5 ml-2" />
            </a>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="py-12">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
            Shopping Cart
          </h1>
          <p className="text-gray-600">
            You have {getCartCount()} item{getCartCount() !== 1 ? 's' : ''} in your cart
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-4">
            {cart.map((item) => (
              <CartItem key={item.product.id} item={item} />
            ))}

            {cart.length > 1 && (
              <button
                onClick={() => setShowConfirm(true)}
                className="w-full py-3 border border-red-300 text-red-600 rounded-lg hover:bg-red-50 transition-colors flex items-center justify-center space-x-2"
              >
                <Trash2 className="w-5 h-5" />
                <span>Clear Cart</span>
              </button>
            )}

            {showConfirm && (
              <div className="p-6 bg-red-50 border border-red-200 rounded-xl">
                <p className="text-red-900 mb-4">
                  Are you sure you want to clear all items from your cart?
                </p>
                <div className="flex space-x-4">
                  <button
                    onClick={handleClearCart}
                    className="px-6 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
                  >
                    Yes, Clear Cart
                  </button>
                  <button
                    onClick={() => setShowConfirm(false)}
                    className="px-6 py-2 bg-white text-gray-700 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            )}
          </div>

          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 sticky top-24">
              <h2 className="text-xl font-bold text-gray-900 mb-6">Order Summary</h2>

              <div className="space-y-4 mb-6">
                <div className="flex justify-between text-gray-600">
                  <span>Subtotal</span>
                  <span>{formatPrice(getCartTotal())}</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>Delivery Fee</span>
                  {getCartTotal() >= 500 ? (
                    <span className="text-green-600">FREE</span>
                  ) : (
                    <span>{formatPrice(50)}</span>
                  )}
                </div>
                {getCartTotal() < 500 && (
                  <p className="text-sm text-gray-500">
                    Add {formatPrice(500 - getCartTotal())} more for free delivery
                  </p>
                )}
              </div>

              <div className="border-t border-gray-200 pt-4 mb-6">
                <div className="flex justify-between text-lg font-bold text-gray-900">
                  <span>Total</span>
                  <span>
                    {formatPrice(
                      getCartTotal() + (getCartTotal() >= 500 ? 0 : 50)
                    )}
                  </span>
                </div>
              </div>

              <button
                disabled={!cart.length}
                className="w-full py-4 bg-primary-600 text-white rounded-xl font-semibold hover:bg-primary-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors flex items-center justify-center space-x-2"
              >
                <span>Proceed to Checkout</span>
                <ArrowRight className="w-5 h-5" />
              </button>

              <p className="text-center text-sm text-gray-500 mt-4">
                Checkout functionality coming soon
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
