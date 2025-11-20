'use client'
import { Button } from '@/components/ui/button';
import { AllProducts } from '@/types';
import Image from 'next/image';
import { useEffect, useState, useMemo, memo } from "react";
import { Product} from '@/utils';
import { clothescategory } from '@/utils/clothes';
import { shoesCategory } from '@/utils/shoes';
import { useRouter } from 'next/navigation';
import { ShoppingCart, Heart } from 'lucide-react';
import { useCart } from '@/Context/context';
import { topTrending } from '@/utils/filters';
import Link from 'next/link';
import { useRef } from 'react'
import dynamic from 'next/dynamic'

const MotionDiv = dynamic(() => import('framer-motion').then(mod => mod.motion.div), { ssr: false })
import { toast } from 'sonner';

const ProductSkeleton = () => (
  <div className="rounded-lg overflow-hidden shadow-lg bg-white">
    <div className="w-full h-64 bg-gray-200 animate-pulse" />
    <div className="p-4">
      <div className="h-6 bg-gray-200 rounded animate-pulse mb-4" />
      <div className="flex items-center justify-between">
        <div className="h-8 w-24 bg-gray-200 rounded animate-pulse" />
        <div className="h-6 w-20 bg-gray-200 rounded animate-pulse" />
      </div>
    </div>
  </div>
);

const Products = memo(() => {
  const [products, setProducts] = useState <AllProducts[]> ([]);
  const router =useRouter()
  const [isLoading, setIsLoading] = useState(true);
  const [isLogin, setIsLogin] = useState<string | null>(null);
  const [isMobile, setIsMobile] = useState(false);
  const [selectedSizes, setSelectedSizes] = useState<{ [key: string]: string }>({});
  const { handleWishlist, wishlist, handleCart, profile } = useCart();
  const scrollRef = useRef(null)

useEffect(()=>{
setProducts(Product)
setIsLoading(false)
if (typeof window !== 'undefined') {
  setIsLogin(localStorage.getItem('user'));
  setIsMobile(window.innerWidth < 768);
  const handleResize = () => setIsMobile(window.innerWidth < 768);
  window.addEventListener('resize', handleResize);
  return () => window.removeEventListener('resize', handleResize);
}
  },[])
const checkLogged = (id:string)=>{
  router.push(`/productDetails/${id}`)
}
const filteredProduct = useMemo(() => products.filter((ele) => ele.product_original_price !== null), [products])
  return (
    <div className=" mx-auto px-7 py-8 bg-slate-50 dark:bg-gray-900 transition-colors duration-300">
      <div className="text-center py-12 px-4">
        <div className="animate-fade-in-up">
          <h2 className="text-3xl md:text-5xl lg:text-6xl font-extrabold text-foreground dark:text-white mb-6 leading-tight">
            Top Trending
          </h2>
          <div className="w-24 h-1 bg-linear-to-r from-orange-500 to-red-600 dark:from-cyan-500 dark:to-green-600 mx-auto mb-8 rounded-full"></div>
          <p className="text-gray-700 text-lg md:text-xl max-w-3xl mx-auto leading-relaxed">
            Discover the most popular products loved by our customers.
          </p>
        </div>
      </div>
      <div ref={scrollRef} className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
        {isLoading ? (
          // Show 8 skeleton loaders while loading
          [...Array(8)].map((_, index) => (
            <ProductSkeleton key={index} />
          ))
        ) : (
          // Show actual products when loaded
          topTrending.map((product , i) => (
     <MotionDiv
      initial={{opacity:0,y:50}}
      whileInView={{opacity:1,y:0}}
      viewport={{ once: true }}
      style={{ willChange: 'transform' }}
      key={i} className="bg-card relative shadow-lg overflow-hidden w-full max-w-sm hover:shadow-2xl transition-all duration-300 group  border border-border/50 hover:border-primary/20 hover:scale-105 transform-gpu animate-fade-in-up">
        
        <div className="w-full h-[300px] relative overflow-hidden">
          <Image
            className="object-cover group-hover:scale-105 transition-transform duration-300"
            src={`${product?.product_photo}`}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, (max-width: 1024px) 33vw, 20vw"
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
                aria-label={wishlist.some(item => item.product && item.product.asin === product.asin) ? 'Remove from wishlist' : 'Add to wishlist'}
              >
                <Heart className={`h-4 w-4 ${wishlist.some(item => item.product && item.product.asin === product.asin) ? 'fill-red-500 text-red-500' : ''}`} />
                <span className="sr-only">{wishlist.some(item => item.product && item.product.asin === product.asin) ? 'Remove from wishlist' : 'Add to wishlist'}</span>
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
            {/* Size selection buttons on hover */}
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
            {/* Size selection slider for shoes */}
            {shoesCategory.some(item => item.asin === product.asin) && (
              <div className={`w-full absolute bottom-[20%] left-1/2 transform -translate-x-1/2 hidden md:flex flex-col items-center gap-2 ${isMobile ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'} transition-opacity duration-300`}>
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
            {/* Bottom center button */}
            <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2">
              <Button onClick={()=>checkLogged(product.asin)}>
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

        </div>
    </MotionDiv>
        )))}
      </div>
        <div className="text-center py-16 px-4 mt-32">
          <div className="animate-fade-in-up">
            <h2 className="text-3xl md:text-5xl lg:text-6xl font-extrabold text-foreground dark:text-white mb-6 leading-tight">
              <span className="text-orange-700 dark:text-cyan-500">Hot Deals!</span>
              <span className="block text-2xl md:text-4xl lg:text-5xl font-bold text-gray-700 dark:text-gray-200 mt-2">
                Get our best prices
              </span>
            </h2>
            <div className="w-24 h-1 bg-linear-to-r from-orange-500 to-red-600 dark:from-cyan-500 dark:to-green-600 mx-auto mb-8 rounded-full"></div>
            <p className="text-gray-700 text-lg md:text-xl max-w-3xl mx-auto leading-relaxed">
              Don't miss out on our limited-time offers and exclusive discounts.
            </p>
          </div>
        </div>
  <div ref={scrollRef} className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 ">
        {isLoading ? (
          // Show 8 skeleton loaders while loading
          [...Array(8)].map((_, index) => (
            <ProductSkeleton key={index} />
          ))
        ) : (
          // Show actual products when loaded
          filteredProduct.map((product , i) => (
     <MotionDiv
        initial={{opacity:0,y:50}}
        whileInView={{opacity:1,y:0}}
        viewport={{ once: true }}
        style={{ willChange: 'transform' }}
     key={i} className="bg-card relative shadow-lg overflow-hidden w-full max-w-sm hover:shadow-2xl transition-all duration-300 group  border border-border/50 hover:border-primary/20 hover:scale-105 transform-gpu animate-fade-in-up">
        
        <div className="w-full h-[300px] relative overflow-hidden">
                <Image
            className="object-cover group-hover:scale-105 transition-transform duration-300"
            src={`${product?.product_photo}`}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, (max-width: 1024px) 33vw, 20vw"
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
                aria-label={wishlist.some(item => item.product && item.product.asin === product.asin) ? 'Remove from wishlist' : 'Add to wishlist'}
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
              </Button>
            </div>
            {/* Size selection buttons on hover */}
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
              <Button

                onClick={()=>checkLogged(product.asin)}
              >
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
          <div className="mt-4 flex gap-2 items-center">
            <p className=" text-[17px] font-bold text-orange-500 dark:text-cyan-500 ">
              {product?.product_price}
            </p>
              <p className="text-muted-foreground text-[14px] line-through">
              {product.product_original_price}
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
                    className="w-full h-2 bg-linear-to-r from-gray-200 to-gray-300 rounded-lg appearance-none cursor-pointer slider"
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
    </MotionDiv>

      )))}
        
      </div>
        {isLoading ? (
          // Show 8 skeleton loaders while loading
          [...Array(2)].map((_, index) => (
            <ProductSkeleton key={index} />
          ))
        ) : (
          <div ref={scrollRef} className='grid grid-cols-2 gap-5 mt-36 text-white'>
<MotionDiv
  initial={{opacity:0,y:50}}
  whileInView={{opacity:1,y:0}}
  transition={{duration:.8}}
  className='col-span-1 py-12 px-5 bg-cover bg-center banner-2 rounded-md'>
<div className='text-lg'>
  <p className='font-bold'>Super Sale</p>
<p className=' font-bold'>Men Clothes, Save Up To 40% OFF</p>
</div>
<div className='group inline-block mt-4 cursor-pointer'>
<Link href='/categories/clothes'><p className='inline text-xs font-bold'>Shop Clothes</p></Link>
<span className='block w-4 h-0.5 bg-white group-hover:w-full transition-all duration-300'></span>
</div>
</MotionDiv>
  <MotionDiv
  initial={{opacity:0,y:50}}
  whileInView={{opacity:1,y:0}}
  transition={{duration:.8}}
  className='col-span-1 py-12 px-5 bg-cover bg-center banner-1 rounded-md'>
<div className='text-lg'>
  <p className='font-bold'>The Best Headphones </p>
<p className=' font-bold'>Smart ai noise collection</p>
</div>
<div className='group inline-block mt-4 cursor-pointer'>
<Link href='/categories/electronics'><p className='inline text-xs font-bold'>Shop Headphone</p></Link>
<span className='block w-4 h-0.5 bg-white group-hover:w-full transition-all duration-300'></span>
</div>
</MotionDiv>
          </div>
        )}
    </div>
  )
});

export default Products
