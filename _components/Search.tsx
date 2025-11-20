'use client'
import React, { useState, useMemo, useCallback, memo } from 'react'

import {
  Drawer,
  DrawerContent,
  DrawerBody,
  DrawerFooter,
  useDisclosure,
} from "@heroui/react";
import { SearchIcon } from 'lucide-react';
import { AllProducts } from '@/types';
import { furnitureCategory } from '@/utils/furniture'
import { clothescategory } from '@/utils/clothes'
import { shoesCategory } from '@/utils/shoes'
import { electronicsCategory } from '@/utils/electronics'
import { useRouter } from 'next/navigation';

const Search = memo(() => {
      const {isOpen, onOpen, onOpenChange} = useDisclosure();
  const [placement, setPlacement] = React.useState("top");
     const [searchQuery, setSearchQuery] = useState('');
          const [searchResults, setSearchResults] = useState<AllProducts[]>([]);
          const [showResults, setShowResults] = useState(false);
          const router= useRouter()
    const handleOpen = (placement:string) => {
    setPlacement(placement);
    onOpen();
  };
        const concatedProducts = useMemo(() => clothescategory.concat(electronicsCategory).concat(shoesCategory).concat(furnitureCategory), []);

        const handleSearch = useCallback((query: string) => {
            setSearchQuery(query);
            if (query.trim() === '') {
                setSearchResults([]);
                setShowResults(false);
                return;
            }
            const filteredProducts = concatedProducts.filter(product =>
                product.product_title.toLowerCase().includes(query.toLowerCase())
            ).slice(0,10); // Limit to 5 results
            setSearchResults(filteredProducts);
            setShowResults(filteredProducts.length > 0);
        }, [concatedProducts]);

        const handleProductClick = useCallback((product: AllProducts) => {
            router.push(`/productDetails/${product.asin}`);
            setShowResults(false);
            setSearchQuery('');
            onOpenChange();
        }, [router, onOpenChange]);
  return (
    <>
      <div className="flex flex-wrap gap-3 ">

          <SearchIcon key={placement} className="capitalize my-2 " onClick={() => handleOpen('top')}/>

      </div>
      <Drawer className='md:h-96 h-screen shadow-lg shadow-gray-400 dark:shadow-slate-800 w-full' isOpen={isOpen} placement={'top'} onOpenChange={onOpenChange}>
        <DrawerContent className="bg-white dark:bg-slate-900">
          {(onClose) => (
            <>
              <DrawerBody>
                <div className="w-full px-4">
                  <div className="mt-3 flex items-center text-sm gap-2 border-2 border-gray-300 dark:border-gray-600 px-4 py-2 rounded-full w-full bg-white dark:bg-gray-900 shadow-lg focus-within:border-blue-500 focus-within:shadow-xl transition-all duration-300">
                      <input
                          className="py-1 w-full bg-transparent outline-none placeholder-gray-500 dark:placeholder-gray-400 text-foreground text-base"
                          type="text"
                          placeholder="Search products"
                          value={searchQuery}
                          onChange={(e) => handleSearch(e.target.value)}
                      />
                      <svg width="18" height="18" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-gray-700 dark:text-gray-300">
                          <path d="M10.836 10.615 15 14.695" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
                          <path clipRule="evenodd" d="M9.141 11.738c2.729-1.136 4.001-4.224 2.841-6.898S7.67.921 4.942 2.057C2.211 3.193.94 6.281 2.1 8.955s4.312 3.92 7.041 2.783" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                  </div>
                </div>
                {showResults && searchResults.length > 0 && (
                    <div className="mt-4 space-y-2">
                        {searchResults.map((product) => (
                            <div
                                key={product.asin}
                                className="flex items-center gap-3 p-4 bg-white dark:bg-gray-800 rounded-lg shadow-md hover:bg-blue-50 dark:hover:bg-gray-700 cursor-pointer transition-colors duration-200"
                                onClick={() => handleProductClick(product)}
                            >
                                <img src={product.product_photo} alt={product.product_title} className="w-12 h-12 object-cover rounded-lg shadow-sm" />
                                <div className="flex-1 min-w-0">
                                    <p className="text-sm font-semibold text-gray-900 dark:text-white truncate">{product.product_title}</p>
                                    <p className="text-xs text-green-600 dark:text-green-400 font-medium">{product.product_price}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
              </DrawerBody>
              <DrawerFooter>
          
              </DrawerFooter>
            </>
          )}
        </DrawerContent>
      </Drawer>
    </>
  )
});

export default Search
