'use client'
import { Button } from '@/components/ui/button';
import { useCart } from '@/Context/context';
import { CircleX, Minus, Plus, ShoppingBag, CreditCard, Truck } from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';

const Cart = () => {
    const {cart , cartCount, setCart}=useCart()
    const [paymentMethod, setPaymentMethod] = useState('COD');
    const [loading, setLoading] = useState(false);

    const totalPrice = cart.reduce((total, item) => {
      const price = parseFloat(item.product.product_price.replace(/[^0-9.-]+/g, '') || '0');
      const quantity = item.quantity || 1;
      return total + (price * quantity);
    }, 0).toFixed(2);

    const router = useRouter();

    const handlePlaceOrder = async () => {
      if (cart.length === 0) {
        toast.error('There are no items in the cart');
        return;
      }
      setLoading(true);
      try {
        localStorage.setItem('paymentMethod', paymentMethod);
        router.push('/cart/placeOrder');
      } finally {
        setLoading(false);
      }
    };

    const handleQuantityChange = (asin: string, change: number) => {
      setCart(prev => prev.map(item =>
        item.product.asin === asin
          ? { ...item, quantity: Math.max(1, (item.quantity || 1) + change) }
          : item
      ));
    };

    const handleRemoveItem = (asin: string) => {
      setCart(prev => prev.filter(item => item.product.asin !== asin));
    };

  return (
    <div className="min-h-screen bg-linear-to-br from-orange-50 to-indigo-50 dark:from-gray-900 dark:to-gray-800 py-24 px-4 sm:px-6 lg:px-8 ">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Cart Items Section */}
          <div className="flex-1">
            <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-6 mb-6">
              <div className="flex items-center gap-3 mb-8">
                <ShoppingBag className="w-8 h-8 text-orange-500 dark:text-cyan-600" />
                <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
                  Shopping Cart
                </h1>
                <span className="text-center bg-orange-100 dark:bg-cyan-900 text-orange-600 dark:text-cyan-300 px-3 py-1 rounded-full text-sm font-medium">
                  {cartCount} Items
                </span>
              </div>

              {/* Header */}
              <div className="hidden md:grid grid-cols-[2fr_1fr_1fr] gap-4 text-gray-500 dark:text-gray-400 text-sm font-semibold uppercase tracking-wider pb-4 border-b border-gray-200 dark:border-gray-700">
                <p>Product Details</p>
                <p className="text-center">Subtotal</p>
                <p className="text-center">Action</p>
              </div>

              {/* Cart Items */}
              <div className="space-y-6 mt-6">
                {cart.map((ele, index) => (
                  <div key={index} className="group bg-gray-50 dark:bg-gray-700/50 rounded-xl p-4 transition-all duration-300 hover:shadow-md hover:bg-white dark:hover:bg-gray-700">
                    <div className="grid grid-cols-1 md:grid-cols-[2fr_1fr_1fr] gap-4 items-center">
                      {/* Product Details */}
                      <div className="flex items-center gap-4">
                        <div className="relative overflow-hidden rounded-lg shadow-sm group-hover:shadow-md transition-shadow duration-300">
                          <img
                            className="w-20 h-20 md:w-24 md:h-24 object-cover"
                            src={ele?.product?.product_photo}
                            alt={ele?.product?.product_title}
                          />
                        </div>
                        <div className="flex-1 min-w-0">
                          <h3 className="font-semibold text-gray-900 dark:text-white text-sm md:text-base truncate">
                            {(ele?.product?.product_title).slice(0,35)}...
                          </h3>
                          <div className="flex items-center gap-2 mt-1">
                            <span className="text-yellow-500">★</span>
                            <span className="text-sm text-gray-600 dark:text-gray-400">
                              {ele?.product?.product_star_rating || "N/A"}
                            </span>
                          </div>
                          {ele.size && (
                            <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                              Size: {ele.size}
                            </p>
                          )}
                          {/* Quantity Controls - Mobile */}
                          <div className="md:hidden flex items-center gap-3 mt-3">
                            <div className="flex items-center border border-gray-300 dark:border-gray-600 rounded-lg">
                              <button
                                onClick={() => handleQuantityChange(ele.product.asin, -1)}
                                className="p-2 hover:bg-gray-100 dark:hover:bg-gray-600 rounded-l-lg transition-colors"
                              >
                                <Minus className="w-4 h-4" />
                              </button>
                              <span className="px-4 py-2 font-medium">{ele?.quantity}</span>
                              <button
                                onClick={() => handleQuantityChange(ele.product.asin, 1)}
                                className="p-2 hover:bg-gray-100 dark:hover:bg-gray-600 rounded-r-lg transition-colors"
                              >
                                <Plus className="w-4 h-4" />
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Subtotal */}
                      <div className="text-center">
                        <p className="font-semibold text-gray-900 dark:text-white">
                          ${(parseFloat(ele?.product?.product_price?.replace(/[^0-9.-]+/g, '') || '0') * (ele?.quantity || 1)).toFixed(2)}
                        </p>
                      </div>

                      {/* Actions */}
                      <div className="flex justify-center items-center gap-3">
                        {/* Quantity Controls - Desktop */}
                        <div className="hidden md:flex items-center border border-gray-300 dark:border-gray-600 rounded-lg">
                          <button
                            onClick={() => handleQuantityChange(ele.product.asin, -1)}
                            className="p-2 hover:bg-gray-100 dark:hover:bg-gray-600 rounded-l-lg transition-colors"
                          >
                            <Minus className="w-4 h-4" />
                          </button>
                          <span className="px-4 py-2 font-medium min-w-12 text-center">{ele?.quantity}</span>
                          <button
                            onClick={() => handleQuantityChange(ele.product.asin, 1)}
                            className="p-2 hover:bg-gray-100 dark:hover:bg-gray-600 rounded-r-lg transition-colors"
                          >
                            <Plus className="w-4 h-4" />
                          </button>
                        </div>
                        <button
                          onClick={() => handleRemoveItem(ele.product.asin)}
                          className="p-2 text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors"
                        >
                          <CircleX className="w-5 h-5" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Continue Shopping */}
              <Link href='/'>
                <button className="group flex items-center gap-3 mt-8 px-4 py-3 text-orange-600 dark:text-cyan-400 hover:bg-indigo-50 dark:hover:bg-indigo-900/20 rounded-lg transition-all duration-300 font-medium">
                  <svg width="16" height="12" viewBox="0 0 15 11" fill="none" xmlns="http://www.w3.org/2000/svg" className="transform group-hover:-translate-x-1 transition-transform">
                    <path d="M14.09 5.5H1M6.143 10 1 5.5 6.143 1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  Continue Shopping
                </button>
              </Link>
            </div>
          </div>

          {/* Order Summary */}
          <div className="lg:w-96">
            <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-6 sticky top-6">
              <div className="flex items-center gap-3 mb-6">
                <CreditCard className="w-6 h-6 text-orange-500 dark:text-cyan-600" />
                <h2 className="text-xl font-bold text-gray-900 dark:text-white">Order Summary</h2>
              </div>

              <hr className="border-gray-200 dark:border-gray-700 mb-6" />

              {/* Payment Method */}
              <div className="mb-6">
                <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 uppercase mb-3">
                  Payment Method
                </label>
                <select
                  className="w-full border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 px-4 py-3 rounded-lg outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all text-gray-900 dark:text-white"
                  value={paymentMethod}
                  onChange={(e) => setPaymentMethod(e.target.value)}
                >
                  <option value="COD">💰 Cash On Delivery</option>
                  <option value="Online">💳 Online Payment</option>
                </select>
              </div>

              <hr className="border-gray-200 dark:border-gray-700 mb-6" />

              {/* Price Breakdown */}
              <div className="space-y-4 mb-6">
                <div className="flex justify-between items-center">
                  <span className="text-gray-600 dark:text-gray-400">Subtotal</span>
                  <span className="font-medium text-gray-900 dark:text-white">${totalPrice}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600 dark:text-gray-400 flex items-center gap-2">
                    <Truck className="w-4 h-4" />
                    Shipping Fee
                  </span>
                  <span className="text-green-600 dark:text-green-400 font-medium">Free</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600 dark:text-gray-400">Tax (2%)</span>
                  <span className="font-medium text-gray-900 dark:text-white">${((parseFloat(totalPrice) * 2) / 100).toFixed(2)}</span>
                </div>
                <hr className="border-gray-200 dark:border-gray-700" />
                <div className="flex justify-between items-center text-lg font-bold">
                  <span className="text-gray-900 dark:text-white">Total Amount</span>
                  <span className="text-orange-500 dark:text-cyan-400">${(parseFloat(totalPrice) + ((parseFloat(totalPrice) * 2) / 100)).toFixed(2)}</span>
                </div>
              </div>

              <Button
                onClick={handlePlaceOrder}
                disabled={loading}
                className="w-full py-4 bg-linear-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white font-semibold rounded-lg transition-all duration-300 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
              >
                {loading ? (
                  <div className="flex items-center justify-center gap-2">
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    Placing Order...
                  </div>
                ) : (
                  'Place Order'
                )}
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Cart
