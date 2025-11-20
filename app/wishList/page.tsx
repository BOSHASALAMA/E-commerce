'use client'
import { Button } from '@/components/ui/button';
import { useCart } from '@/Context/context';
import { CircleX, Heart, ShoppingCart, Plus } from 'lucide-react';
import Link from 'next/link';
import { clothescategory } from '@/utils/clothes'
import { shoesCategory } from '@/utils/shoes'
import { useState } from 'react';
import { toast } from 'sonner';

const WishlistPage = () => {
    const {wishlist , setWishlist, handleCart}=useCart()
    const [selectedSizes, setSelectedSizes] = useState<{ [key: string]: string }>({});

    const handleRemoveFromWishlist = (asin: string) => {
      setWishlist(prev => prev.filter(item => item.product && item.product.asin !== asin));
    };

  return (
    <div className="min-h-screen bg-linear-to-br from-orange-50 to-indigo-50 dark:from-gray-900 dark:to-gray-800 py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-6">
          <div className="flex items-center gap-3 mb-8">
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
              My Wishlist
            </h1>
            <span className="bg-orange-100 dark:bg-cyan-900 text-orange-600 dark:text-cyan-300 px-3 py-1 rounded-full text-sm font-medium">
              {wishlist.length} Items
            </span>
          </div>

          {/* Header */}
          <div className="hidden md:grid grid-cols-[2fr_1fr_1fr] gap-4 text-gray-500 dark:text-gray-400 text-sm font-semibold uppercase tracking-wider pb-4 border-b border-gray-200 dark:border-gray-700 mb-6">
            <p>Product Details</p>
            <p className="text-center">Price</p>
            <p className="text-center">Action</p>
          </div>

          {/* Wishlist Items */}
          <div className="space-y-6">
            {wishlist.filter(item => item?.product).map((ele, index) => (
              <div key={index} className="group bg-gray-50 dark:bg-gray-700/50 dark:to-gray-600/50 rounded-xl p-4 transition-all duration-300 hover:shadow-lg hover:from-orange-100 hover:to-indigo-100 dark:hover:from-gray-700 dark:hover:to-gray-600 ">
                <div className="grid grid-cols-1 md:grid-cols-[2fr_1fr_1fr] gap-4 items-center">
                  {/* Product Details */}
                  <div className="flex items-center gap-4">
                    <div className="relative overflow-hidden rounded-lg shadow-sm group-hover:shadow-md transition-shadow duration-300">
                      <img
                        className="w-20 h-20 md:w-24 md:h-24 object-cover"
                        src={ele?.product?.product_photo}
                        alt={ele?.product?.product_title}
                      />
                      <div className="absolute top-2 right-2 bg-orange-500 text-white p-1 rounded-full">
                        <Heart className="w-3 h-3 fill-current" />
                      </div>
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-semibold text-gray-900 dark:text-white text-sm md:text-base truncate">
                        {(ele?.product?.product_title).slice(0,35)}...
                      </h3>
                      <div className="flex flex-col gap-2 mt-1">
                        <div className="flex items-center gap-2">
                          <span className="text-yellow-500">★</span>
                          <span className="text-sm text-gray-600 dark:text-gray-400">
                            {ele?.product?.product_star_rating || "N/A"}
                          </span>
                        </div>
                        {/* Size selection for clothes */}
                        {clothescategory.some(item => item.asin === ele.product.asin) && (
                          <div className="flex flex-wrap gap-1">
                            {['M', 'L', 'XL', '2XL', '3XL'].map((size) => (
                              <button
                                key={size}
                                className={`px-3 py-1 rounded text-sm font-medium transition-colors ${
                                  selectedSizes[ele.product.asin] === size  ? 'bg-primary text-primary-foreground border-primary'
                                  : 'bg-background text-foreground border-border hover:bg-accent'
                                }`}
                                onClick={() => {
                                  setSelectedSizes(prev => ({ ...prev, [ele.product.asin]: size }));
                                }}
                              >
                                {size}
                              </button>
                            ))}
                          </div>
                        )}
                        {/* Size selection for shoes */}
                        {shoesCategory.some(item => item.asin === ele.product.asin) && (
                          <div className="relative w-full max-w-xs">
                            <input
                              type="range"
                              min="36"
                              max="45"
                              value={selectedSizes[ele.product.asin] || '36'}
                              onChange={(e) => setSelectedSizes(prev => ({ ...prev, [ele.product.asin]: e.target.value }))}
                              className="w-full h-1 bg-gray-200 rounded-lg appearance-none cursor-pointer slider"
                            />
                            <div className="flex justify-between text-xs text-gray-500 mt-1">
                              {Array.from({ length: 10 }, (_, i) => (36 + i).toString()).map((size) => (
                                <span key={size} className={selectedSizes[ele.product.asin] === size ? 'font-bold text-primary' : ''}>
                                  {size}
                                </span>
                              ))}
                            </div>
                            <div className="text-center mt-1">
                              <span className="text-xs font-medium">Size: {selectedSizes[ele.product.asin] || '36'}</span>
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Price */}
                  <div className="text-center">
                    <p className="font-bold text-gray-900 dark:text-white text-lg">
                      {ele?.product?.product_price}
                    </p>
                  </div>

                  {/* Actions */}
                  <div className="flex flex-col items-center gap-3">
                    <Button
                      onClick={() => {
                        const isClothesProduct = clothescategory.some(item => item.asin === ele.product.asin);
                        const isShoesProduct = shoesCategory.some(item => item.asin === ele.product.asin);
                        if ((isClothesProduct || isShoesProduct) && !selectedSizes[ele.product.asin]) {
                          toast.error('Please select a size before adding to cart.');
                          return;
                        }
                        handleCart(ele.product.asin, null, ele.product, selectedSizes[ele.product.asin]);
                      }}
                      className="bg-linear-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white font-semibold rounded-lg transition-all duration-300 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
                      aria-label="Add to cart"
                    >
                      <ShoppingCart className="w-4 h-4" />
                      <span className="hidden sm:inline">Add to Cart</span>
                      <Plus className="w-4 h-4 sm:hidden" />
                    </Button>
                    <button
                      onClick={() => handleRemoveFromWishlist(ele.product.asin)}
                      className="p-2 text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors"
                    >
                      <CircleX className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {wishlist.length === 0 && (
            <div className="text-center py-12">
              <Heart className="w-16 h-16 text-gray-300 dark:text-gray-600 mx-auto mb-4" />
              <h3 className="text-xl font-medium text-gray-500 dark:text-gray-400 mb-2">Your wishlist is empty</h3>
              <p className="text-gray-400 dark:text-gray-500">Start adding items you love!</p>
            </div>
          )}

          {/* Continue Shopping */}
          <Link href='/'>
            <button className="group flex items-center gap-3 mt-8 px-4 py-3 text-orange-600 dark:text-cyan-400 hover:bg-orange-50 dark:hover:bg-orange-900/20 rounded-lg transition-all duration-300 font-medium">
              <svg width="16" height="12" viewBox="0 0 15 11" fill="none" xmlns="http://www.w3.org/2000/svg" className="transform group-hover:-translate-x-1 transition-transform">
                <path d="M14.09 5.5H1M6.143 10 1 5.5 6.143 1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              Continue Shopping
            </button>
          </Link>
        </div>
      </div>
    </div>
  )
}

export default WishlistPage
