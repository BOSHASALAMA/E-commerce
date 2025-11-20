'use client'
import { useParams } from 'next/navigation';
import {useState,useEffect} from 'react'
import { AllProducts } from '../../../types';
import { furnitureCategory } from '@/utils/furniture'
import { clothescategory } from '@/utils/clothes'
import { shoesCategory } from '@/utils/shoes'
import { electronicsCategory } from '@/utils/electronics'
import { useCart } from '@/Context/context';
import { toast } from 'sonner';
import Image from 'next/image';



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
    const [selectedSize, setSelectedSize] = useState<string>('');
    const {itemId} = useParams();
    const { handleCart, handleWishlist, profile } = useCart();

    const isClothesProduct = product && clothescategory.some(item => item.asin === product.asin);
    const isShoesProduct = product && shoesCategory.some(item => item.asin === product.asin);
    const sizes = ['M', 'L', 'XL', '2X', '3X'];
    const shoeSizes = Array.from({ length: 10 }, (_, i) => (36 + i).toString()); // 36 to 45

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

         useEffect(()=>{
        handleItem()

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
                                    <Image src={image} width={96} height={96} className='w-24 h-24 object-cover' alt={`Thumbnail ${index + 1}`} />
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
                                <Image src={thumbnail} width={384} height={384} alt="Selected product" className="w-full h-full object-cover" />
                            ) : (
                                <div className="w-full h-full bg-gray-200 flex items-center justify-center">No Image</div>
                            )
                        )}
                    </div>
                </div>

                <div className="text-sm w-full md:w-1/2">
                    <h1 className="text-3xl font-semibold text-foreground">{product?.product_title}</h1>

                    <div className="mt-6">
                        <p className="text-muted-foreground line-through">MRP: {product?.product_price}</p>
                        <span className="text-muted-foreground">(inclusive of all taxes)</span>
                    </div>

                    <p className="text-lg font-medium mt-6 text-foreground">About Product</p>
                    <ul className="list-disc ml-4 text-muted-foreground mt-2">
                        {product?.about_product?.map((desc, index) => (
                            <li key={index}>{desc}</li>
                        ))}
                    </ul>

                    {isClothesProduct && (
                        <div className="mt-6">
                            <p className="text-lg font-medium text-foreground mb-3">Select Size</p>
                            <div className="flex flex-wrap gap-2">
                                {sizes.map((size) => (
                                    <button
                                        key={size}
                                        onClick={() => setSelectedSize(size)}
                                        className={`px-4 py-2 border rounded-lg transition-colors ${
                                            selectedSize === size
                                                ? 'bg-primary text-primary-foreground border-primary'
                                                : 'bg-background text-foreground border-border hover:bg-accent'
                                        }`}
                                    >
                                        {size}
                                    </button>
                                ))}
                            </div>
                        </div>
                    )}

                    {isShoesProduct && (
                        <div className="mt-6">
                            <p className="text-lg font-medium text-foreground mb-3">Select Shoe Size</p>
                            <div className="relative">
                                <input
                                    type="range"
                                    min="36"
                                    max="45"
                                    value={selectedSize || '36'}
                                    onChange={(e) => setSelectedSize(e.target.value)}
                                    className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer slider"
                                />
                                <div className="flex justify-between text-xs text-gray-500 mt-1">
                                    {shoeSizes.map((size) => (
                                        <span key={size} className={selectedSize === size ? 'font-bold text-primary' : ''}>
                                            {size}
                                        </span>
                                    ))}
                                </div>
                                <div className="text-center mt-2">
                                    <span className="text-sm font-medium">Selected Size: {selectedSize || '36'}</span>
                                </div>
                            </div>
                        </div>
                    )}

                    <div className="flex items-center mt-10 gap-4 text-base">
                        <button
                            className="w-full py-4 cursor-pointer font-medium bg-secondary text-secondary-foreground hover:bg-secondary/80 transition rounded-lg shadow-sm disabled:opacity-50 disabled:cursor-not-allowed"
                            onClick={() => {
                                if (product) {
                                    if ((isClothesProduct || isShoesProduct) && !selectedSize) {
                                        toast.error('Please select a size before adding to cart.');
                                        return;
                                    }
                                    handleCart(itemId as string, profile, product, selectedSize || undefined);
                                }
                            }}
                            disabled={!product}
                        >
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
