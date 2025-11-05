'use client'
import { useParams } from 'next/navigation';
import {useState,useEffect} from 'react'
import { AllProducts , Profile} from '../../../types';
import { clothescategory , electronicsCategory, shoesCategory ,furnitureCategory} from '@/utils';
import { useCart } from '@/Context/context';



const ThumbnailSkeleton = () => (
  <div className="w-24 h-24 bg-gray-200 animate-pulse rounded border border-gray-300" />
);

const MainImageSkeleton = () => (
  <div className="rounded-lg overflow-hidden shadow-lg bg-white">
    <div className="w-full h-64 bg-gray-200 animate-pulse" />
    <div className="p-4">
      <div className="h-6 bg-gray-200 rounded animate-pulse mb-4" />
      <div className="flex items-center justify-between">
        <div className="h-10 w-40 bg-gray-200 rounded animate-pulse" />
        <div className="h-8 w-32 bg-gray-200 rounded animate-pulse" />
      </div>
    </div>
  </div>);

const ProductDetailsPage = () => {
    const [isLoading, setIsLoading] = useState(true);
    const [product, setProduct] = useState(null as AllProducts | null);
    const [thumbnail, setThumbnail] = useState(null as string | null);
    const {itemId} = useParams();
    const [profile, setProfile] = useState<Profile | null>(null)
    const { handleCart, handleWishlist } = useCart();
    
const handleItem = ()=>{
const concatArray = clothescategory.concat(shoesCategory).concat(electronicsCategory).concat(furnitureCategory)    
const filtered: any = concatArray.filter((ele)=>{
            return ele.asin == itemId
        })
        setProduct(filtered[0] || null)
        if (filtered[0]?.product_photos && filtered[0].product_photos.length > 0) {
            setThumbnail(filtered[0].product_photos[0])
        }
        console.log(filtered[0])

        setIsLoading(false)
}
  const profileDetails = async ()=>{
            const user = localStorage.getItem('user');
            if (user) {
                const res = await fetch(`https://api.escuelajs.co/api/v1/auth/profile`, {
                    headers: {
                        "Authorization": `Bearer ${JSON.parse(user)}`
                    }
                });
                let result = await res.json();
                setProfile(result)
                
            }
        }

         useEffect(()=>{
        handleItem()
        profileDetails()
        
      },[])
  return (
    <div className='py-28'>
    <div className="max-w-6xl w-full px-6">
            <div className="flex flex-col md:flex-row gap-16 mt-4">
                <div className="flex gap-3">
                    <div className="flex flex-col gap-3">
                        {isLoading ? (
                            [...Array(3)].map((_, index) => (
                                <ThumbnailSkeleton key={index} />
                            ))
                        ) : (
                            product?.product_photos?.map((image, index) => (
                                image ? (
                                <div key={index} onClick={() => setThumbnail(image)} className=" rounded overflow-hidden cursor-pointer shadow-sm hover:shadow-md transition-shadow" >
                                    <img src={image} className='w-24 h-24 object-cover' alt={`Thumbnail ${index + 1}`} />
                                </div>
                                ) : null
                            ))
                        )}
                    </div>

                    <div className=" rounded overflow-hidden shadow-lg w-96 h-96">
                        {isLoading ? (
                            <MainImageSkeleton  />
                        ) : (
                            thumbnail ? (
                                <img src={thumbnail} alt="Selected product" className="w-full h-full object-cover" />
                            ) : (
                                <div className="w-full h-full bg-gray-200 flex items-center justify-center">No Image</div>
                            )
                        )}
                    </div>
                </div>

                <div className="text-sm w-full md:w-1/2">
                    <h1 className="text-3xl font-semibold text-foreground">{product?.product_title}</h1>

                    <div className="mt-6">
                        <p className="text-muted-foreground line-through">MRP: ${product?.product_original_price}</p>
                        <span className="text-muted-foreground">(inclusive of all taxes)</span>
                    </div>

                    <p className="text-lg font-medium mt-6 text-foreground">About Product</p>
                    <ul className="list-disc ml-4 text-muted-foreground mt-2">
                        {product?.about_product?.map((desc, index) => (
                            <li key={index}>{desc}</li>
                        ))}
                    </ul>

                    <div className="flex items-center mt-10 gap-4 text-base">
                        <button className="w-full py-4 cursor-pointer font-medium bg-secondary text-secondary-foreground hover:bg-secondary/80 transition rounded-lg shadow-sm" onClick={() => product && handleCart(itemId as string, profile, product)} >
                            Add to Cart
                        </button>
                        <button className="w-full py-4 cursor-pointer font-medium bg-primary text-primary-foreground hover:bg-primary/90 transition rounded-lg shadow-sm" onClick={() => product && handleWishlist(product)}>
                            Add to Wish List
                        </button>
                    </div>
                </div>
            </div>
        </div> 
    </div>
  )
}


export default ProductDetailsPage
