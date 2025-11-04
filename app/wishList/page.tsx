'use client'
import { Button } from '@/components/ui/button';
import { useCart } from '@/Context/context';
import { CircleX } from 'lucide-react';
import Link from 'next/link';


const WishlistPage = () => {

    const {wishlist , setWishlist, handleCart}=useCart()

   

  return (
    <div className="flex flex-col md:flex-row py-28 max-w-6xl w-full px-6 mx-auto">
            <div className='flex-1 max-w-4xl'>
                <h1 className="text-3xl font-medium mb-6">
                    My Wishlist <span className="text-sm text-indigo-500">{wishlist.length} Items</span>
                </h1>

                <div className="grid grid-cols-[2fr_1fr_1fr] text-gray-500 text-base font-medium pb-3  ">
                    <p className="text-left">Product Details</p>
                    <p className="text-center">Price</p>
                    <p className="text-center">Action</p>
                </div>

                {wishlist.filter(item => item?.product).map((ele, index) => (
                    <div key={index} className="grid grid-cols-[2fr_1fr_1fr] text-gray-500 pb-3 border-b border-gray-400 items-center text-sm md:text-base font-medium pt-3">
                        <div className="flex items-center md:gap-6 gap-3">
                            <div className="cursor-pointer w-24 h-24 flex items-center justify-center border border-gray-300 rounded overflow-hidden">
                                <img className="w-24 h-24 object-cover" width={20} height={40} src={ele?.product?.product_photo} alt={ele?.product?.product_title} />
                            </div>
                            <div>
                                <p className="hidden md:block font-semibold">{ele?.product?.product_title.slice(0,40)}...</p>
                                <div className="font-normal text-gray-500/70">
                                    <p>Rate: <span>{ele?.product?.product_star_rating || "N/A"}</span></p>
                                </div>
                            </div>
                        </div>
                        <p className="text-center">{ele?.product?.product_price}</p>
                      <div className="flex justify-center items-center gap-2">
                        <Button onClick={() => handleCart(ele.product.asin, { id: parseInt(localStorage.getItem('userId') || '0') } as any, ele.product)} className="text-xs">
                          Add to Cart
                        </Button>
                        <CircleX className='text-red-600 cursor-pointer' onClick={() => {
                          setWishlist(prev => prev.filter(item => item.product && item.product.asin !== ele.product.asin));
                        }} />
                      </div>
                    </div>)
                )}

                <Link href='/'>
                <button className="group cursor-pointer flex items-center mt-8 gap-2 text-indigo-500 font-medium">
                    <svg width="15" height="11" viewBox="0 0 15 11" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M14.09 5.5H1M6.143 10 1 5.5 6.143 1" stroke="#615fff" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    Continue Shopping
                </button>
              </Link>

            </div>
        </div>
  )
}

export default WishlistPage
