'use client'
import { Button } from '@/components/ui/button';
import { AllProducts  } from '@/types';
import { electronicsCategory } from '@/utils';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from "react";
import { ShoppingCart, Heart } from 'lucide-react';
import { useCart } from '@/Context/context';
import Footer from '@/_components/Footer';
const ProductSkeleton = () => (
  <div className="rounded-lg overflow-hidden shadow-lg bg-card">
    <div className="w-full h-64 bg-muted animate-pulse" />
    <div className="p-4">
      <div className="h-6 bg-muted rounded animate-pulse mb-4" />
      <div className="flex items-center justify-between">
        <div className="h-8 w-24 bg-muted rounded animate-pulse" />
        <div className="h-6 w-20 bg-muted rounded animate-pulse" />
      </div>
    </div>
  </div>
);

const page = () => {
    const [products, setProducts] = useState <AllProducts[]> ([]);
    const [isLoading, setIsLoading] = useState(true);
    const [isLogin, setIsLogin] = useState<string | null>(null);
    const [isMobile, setIsMobile] = useState(false);
    const router =useRouter()
    const { handleWishlist, wishlist, handleCart, profile } = useCart();
    
    const checkLogged = (id:string)=>{
  if(!isLogin){
router.push('/signIn')
  }else{
router.push(`/productDetails/${id}`)
  }
}
  useEffect(()=>{
        setProducts(electronicsCategory)
        setIsLoading(false)
        if (typeof window !== 'undefined') {
  setIsLogin(localStorage.getItem('user'));
  setIsMobile(window.innerWidth < 768);
  const handleResize = () => setIsMobile(window.innerWidth < 768);
  window.addEventListener('resize', handleResize);
  return () => window.removeEventListener('resize', handleResize);
}
      },[])
  return (
    <>
    <div className="mx-auto px-7 py-36 bg-slate-50 dark:bg-gray-900 transition-colors duration-300">
      <h1 className="text-3xl md:text-4xl font-bold text-center mb-4 text-gray-900 dark:text-white animate-fade-in-up">Electronics Collection</h1>
       <div className="w-24 h-1 bg-linear-to-r from-orange-500 to-red-600 dark:from-cyan-500 dark:to-green-600 mx-auto mb-8 rounded-full"></div>
       <div className=" flex pt-28 md:pt-16 pb-12 text-white animate-fade-in-up">
                      <div className="bg-cyan-600 p-4 md:p-0 flex flex-col md:flex-row justify-evenly flex-1 rounded-3xl relative animate-fade-in-up">
                                 <div className='w-[300px] h-[200px] pt-32 relative'>      
                  <Image src="https://kitpapa.net/audibee/wp-content/uploads/2024/10/Hero-Main-Image.png" width={400} height={300} alt='' className="absolute left-0 bottom-0"/>
              </div>
                    <div className='pt-8 flex flex-col w-[75%] md:w-[50%]'>
                         <h3 className="text-2xl md:text-4xl font-bold">Unleash the Power of Sound</h3>
                        <p className='py-3'>Shop premium gadgets and smartphones at Telemobile Electronics. Find the newest models.</p>
                          <Button variant="destructive" className='relative z-2 md:w-[40%] w-[70%] bg-green-50 text-cyan-600 dark:text-cyan-600'> EXPLORE NOW</Button>
       
                    </div>
              
                      </div>
                      
                    </div> 
       <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
         {isLoading ? (
           // Show 8 skeleton loaders while loading
           [...Array(8)].map((_, index) => (
             <ProductSkeleton key={index} />
           ))
         ) : (
           // Show actual products when loaded
           products.map((product , i) => (
      <div key={i} className="bg-card relative shadow-lg overflow-hidden w-full max-w-sm hover:shadow-2xl transition-all duration-300 group border border-border/50 hover:border-primary/20 hover:scale-105 transform-gpu animate-fade-in-up">
         <div className="w-full h-[300px] relative overflow-hidden">
           <Image
             className={`object-fill ${!isMobile ? 'group-hover:scale-105' : ''} transition-transform duration-300`}
             src={`${product?.product_photo}`}
             fill
             sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
             priority={i < 4}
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
                 onClick={() => handleCart(product.asin, profile, product)}
               >
                 <ShoppingCart className="h-4 w-4" />
               </Button>
             </div>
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
           <div className="mt-4 flex justify-between items-center">
             <p className="text-muted-foreground text-[12px] font-light">
               Price:{product.product_price}
             </p>
           </div>
         </div>
     </div>
 
           ))
         )}
       </div>
     </div>
     <Footer/>
     </>
  )
}

export default page
