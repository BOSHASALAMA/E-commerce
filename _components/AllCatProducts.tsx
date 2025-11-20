'use client'
import React, { useState, useEffect, useMemo, memo } from 'react'
import { furnitureCategory } from '@/utils/furniture'
import { clothescategory } from '@/utils/clothes'
import { shoesCategory } from '@/utils/shoes'
import { electronicsCategory } from '@/utils/electronics'
import { AllProducts } from '@/types'
import { Skeleton } from "@heroui/react"
import { Button } from '@/components/ui/button'
import Image from 'next/image'
import { useRouter } from 'next/navigation'
import { ShoppingCart, Heart } from 'lucide-react'
import { useCart } from '@/Context/context'
import { motion } from 'framer-motion'
import { toast } from 'sonner'

const AllCatProducts = memo(() => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all')
  const [filteredProducts, setFilteredProducts] = useState<AllProducts[]>([])
  const [loading, setLoading] = useState(false)
  const router = useRouter()
  const [isMobile, setIsMobile] = useState(false)
  const [selectedSizes, setSelectedSizes] = useState<{ [key: string]: string }>({});
  const { handleWishlist, wishlist, handleCart, profile } = useCart()

  useEffect(() => {
    if (typeof window !== 'undefined') {
      setIsMobile(window.innerWidth < 768)
      const handleResize = () => setIsMobile(window.innerWidth < 768)
      window.addEventListener('resize', handleResize)
      return () => window.removeEventListener('resize', handleResize)
    }
  }, [])

  const categories = [
    { key: 'all', label: 'All', products: [] },
    { key: 'clothes', label: 'Clothes', products: clothescategory },
    { key: 'shoes', label: 'Shoes', products: shoesCategory },
    { key: 'electronics', label: 'Electronics', products: electronicsCategory },
    { key: 'furnitures', label: 'Furnitures', products: furnitureCategory }
  ]

  const allProducts = useMemo(() => [
    ...clothescategory,
    ...shoesCategory,
    ...electronicsCategory,
    ...furnitureCategory
  ], [clothescategory, shoesCategory, electronicsCategory, furnitureCategory])

  const filterProducts = (category: string) => {
    setLoading(true)
    setSelectedCategory(category)

    // Remove artificial delay for better performance
    if (category === 'all') {
      setFilteredProducts(allProducts)
    } else {
      const categoryData = categories.find(cat => cat.key === category)
      setFilteredProducts(categoryData?.products || [])
    }
    setLoading(false)
  }

  useEffect(() => {
    filterProducts('all')
  }, [])

  return (
    <div className="container mx-auto px-4 py-8">
 <div className="animate-fade-in-up">
          <h2 className="text-center text-3xl md:text-5xl lg:text-6xl font-extrabold text-foreground dark:text-white mb-6 leading-tight">
All Categories          </h2>
          <div className="w-24 h-1 bg-linear-to-r from-orange-500 to-red-600 dark:from-cyan-500 dark:to-green-600 mx-auto mb-8 rounded-full"></div>
         
        </div>
      {/* Category Buttons */}
      <div className="flex flex-wrap gap-2 mb-6">
        {categories.map((category) => (
          <button
            key={category.key}
            onClick={() => filterProducts(category.key)}
            className={`px-4 py-2 rounded-lg border transition-colors ${
              selectedCategory === category.key
                ? 'bg-orange-700 dark:bg-blue-500 text-white'
                : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50'
            }`}
          >
            {category.label}
          </button>
        ))}
      </div>

      {/* Products Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {loading ? (
          // Skeleton Loading
          Array.from({ length: 8 }).map((_, index) => (
            <div key={index} className="bg-white dark:bg-slate-800 rounded-lg shadow-md p-4">
              <Skeleton className="w-full h-48 rounded-lg mb-4" />
              <Skeleton className="h-4 w-3/4 mb-2" />
              <Skeleton className="h-4 w-1/2" />
            </div>
          ))
        ) : (
          // Products
          filteredProducts.map((product, i) => (
            <motion.div
              initial={{opacity:0,y:50}}
              whileInView={{opacity:1,y:0}}
              viewport={{ once: true }}
              style={{ willChange: 'transform' }}
              key={product.asin} className="bg-card relative shadow-lg overflow-hidden w-full max-w-sm hover:shadow-2xl transition-all duration-300 group  border border-border/50 hover:border-primary/20 hover:scale-105 transform-gpu animate-fade-in-up">

              <div className="w-full h-[300px] relative overflow-hidden">
                <Image
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                  src={`${product?.product_photo}`}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, (max-width: 1280px) 33vw, 25vw"
                  priority={i < 4}
                  quality={80}
                  alt={(product.product_title)}
                />
                {/* Always visible on mobile, hover on desktop */}
                <div className={`absolute inset-0 ${isMobile ? 'opacity-100' : 'bg-black/50 bg-opacity-40 opacity-0 group-hover:opacity-100'} transition-opacity duration-300`}>

                  <div className="absolute top-4 right-4 flex space-x-2">
                    <Button
                      variant="outline"
                      size="icon"
                      className='bg-white hover:bg-gray-100 text-gray-800 rounded-full shadow-sm'
                      onClick={() => handleWishlist(product)}
                    >
                      <Heart className={`h-4 w-4 ${wishlist.some(item => item.product && item.product.asin === product.asin) ? 'fill-red-500 text-red-500' : ''}`} />
                    </Button>
                    <Button
                      variant="outline"
                      size="icon"
                      className='bg-white hover:bg-gray-100 text-gray-800 rounded-full shadow-sm'
                      onClick={() => {
                        const isClothesProduct = clothescategory.some(item => item.asin === product.asin);
                        const isShoesProduct = shoesCategory.some(item => item.asin === product.asin);
                        if ((isClothesProduct || isShoesProduct) && !selectedSizes[product.asin]) {
                     toast.error('Please select a size before adding to cart.');
                          return;
                        }
                        handleCart(product.asin, profile, product, selectedSizes[product.asin]);
                      }}
                      aria-label="Add to cart"
                    >
                      <ShoppingCart className="h-4 w-4" />
                      <span className="sr-only">Add to cart</span>
                    </Button>
                  </div>
                  {clothescategory.some(item => item.asin === product.asin) && (
                    <div className="w-full absolute bottom-[20%] left-1/2 transform -translate-x-1/2 flex flex-col items-center gap-2">
                      <div className="flex flex-wrap gap-1 justify-center">
                        {['M', 'L', 'XL', '2XL', '3XL'].map((size) => (
                          <button
                            key={size}
                            className={`px-3 py-1 rounded text-sm font-medium transition-colors ${
                              selectedSizes[product.asin] === size  ? 'bg-primary text-primary-foreground border-primary'
                              : 'bg-background text-foreground border-border hover:bg-accent'
                            }`}
                            onClick={(e) => {
                              e.stopPropagation();
                              setSelectedSizes(prev => ({ ...prev, [product.asin]: size }));
                            }}
                          >
                            {size}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                  
                  {/* Bottom center button */}
                  <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2">
                    <Button onClick={()=>router.push(`/productDetails/${product.asin}`)}>
                      View details
                    </Button>
                  </div>
                </div>
              </div>
              <div className="p-5">
                <div className='h-15'>
                  <p className="text-muted-foreground text-[15.4px] font-light">
                  {product.product_title.replaceAll('&#x27;s',"").slice(0,35).toUpperCase()}...
                </p>
                </div>
 
                <div className="mt-2 flex justify-between items-center">
                  <p className="text-muted-foreground text-[12px] font-light">
                    Price: {product.product_price}
                  </p>
                </div>
                {/* Size selection slider for shoes */}
                {shoesCategory.some(item => item.asin === product.asin) && (
                    <div className={`w-full flex flex-col items-center gap-2 ${isMobile ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'} transition-opacity duration-300`}>
                      <div className="relative w-[90%] max-w-xs">
                  <input
                          type="range"
                          min="36"
                          max="45"
                          value={selectedSizes[product.asin] || '36'}
                          onChange={(e) => setSelectedSizes(prev => ({ ...prev, [product.asin]: e.target.value }))}
                          className="w-full h-1 bg-gray-200 rounded-lg appearance-none cursor-pointer slider"
                          aria-label="Select shoe size"
                        />
                        <div className="flex justify-between text-xs text-gray-500 mt-1">
                          {Array.from({ length: 10 }, (_, i) => (36 + i).toString()).map((size) => (
                            <span key={size} className={selectedSizes[product.asin] === size ? 'font-bold text-gray-700' : ''}>
                              {size}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}
              </div>
          </motion.div>
          ))
        )}
      </div>
    </div>
  )
});

export default AllCatProducts
