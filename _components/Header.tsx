'use client'
import Link from "next/link";
import { useState, useEffect } from "react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Switch } from "@/components/ui/switch";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { Profile, AllProducts } from '@/types';
import { useCart } from '@/Context/context';
import { clothescategory, shoesCategory, electronicsCategory, furnitureCategory } from '@/utils';
import { toast } from "sonner";
import { Heart } from 'lucide-react';
import { Button } from "@/components/ui/button";

interface Order {
  id: string;
  total: string;
  date: string;
  items: any[];
}

const Header = () => {
        const [open, setOpen] = useState(false)
        const [theme, setTheme] = useState('light')
        const router = useRouter();
        const [isLogin, setIsLogin] = useState<string | null>(null);
        const [profile, setProfile] = useState<Profile | null>(null)
        const [orders, setOrders] = useState<Order[]>([]);
        const [searchQuery, setSearchQuery] = useState('');
        const [searchResults, setSearchResults] = useState<AllProducts[]>([]);
        const [showResults, setShowResults] = useState(false);
        const { cartCount, resetCartCount, wishlist } = useCart();
        const concatedProducts = clothescategory.concat(electronicsCategory).concat(shoesCategory).concat(furnitureCategory)
        
        const profileDetails = async ()=>{
            const user = localStorage.getItem('user');
            if (user) {
                try {
                    const res = await fetch(`https://api.escuelajs.co/api/v1/auth/profile`, {
                        headers: {
                            "Authorization": `Bearer ${JSON.parse(user)}`
                        }
                    });
                    if (!res.ok) {
                        throw new Error('Token expired or invalid');
                    }
                    let result = await res.json();
                    console.log(result);
                    setProfile(result)
                    localStorage.setItem('userId', result.id)
                    localStorage.setItem('userEmail', result.email)
                    window.dispatchEvent(new Event('userEmailSet'))
                    return result.id;
                } catch (error) {
                    console.error('Profile fetch failed:', error);
                    // Clear authentication data and log out
                    localStorage.removeItem('user');
                    localStorage.removeItem('userId');
                    localStorage.removeItem('userEmail');
                    setProfile(null);
                    setIsLogin(null);
                    window.dispatchEvent(new Event('loginStateChanged'));
                    toast.error('Session expired. Please sign in again.');
                    router.push('/signIn');
                    return null;
                }
            }
        }

        useEffect(() => {
            const savedTheme = localStorage.getItem('theme') || 'light'
            setTheme(savedTheme)
            document.documentElement.classList.toggle('dark', savedTheme === 'dark')
            if (typeof window !== 'undefined') {
                setIsLogin(localStorage.getItem('user'));
            }
            profileDetails()
        }, [])

        useEffect(() => {
            const handleLoginStateChange = () => {
                setIsLogin(localStorage.getItem('user'));

            };

            window.addEventListener('loginStateChanged', handleLoginStateChange);
            return () => {
                window.removeEventListener('loginStateChanged', handleLoginStateChange);
            };
        }, [])

        useEffect(() => {
            if (isLogin) {
                profileDetails().then((userId) => {
                    if (userId) {
                        const storedOrders = JSON.parse(localStorage.getItem(`orders_${userId}`) || '[]');
                        setOrders(storedOrders);
                    }
                });
            } else {
                setProfile(null);
                setOrders([]);
            }
        }, [isLogin])

        useEffect(() => {
            const handleOrdersUpdated = () => {
                const userId = localStorage.getItem('userId');
                if (userId) {
                    const storedOrders = JSON.parse(localStorage.getItem(`orders_${userId}`) || '[]');
                    setOrders(storedOrders);
                }
            };

            window.addEventListener('ordersUpdated', handleOrdersUpdated);
            return () => {
                window.removeEventListener('ordersUpdated', handleOrdersUpdated);
            };
        }, [])

        const toggleTheme = () => {
            const newTheme = theme === 'light' ? 'dark' : 'light'
            setTheme(newTheme)
            localStorage.setItem('theme', newTheme)
            document.documentElement.classList.toggle('dark', newTheme === 'dark')
        }

        const SignIn = () => {
            router.push('/signIn');
        }

        const SignOut = () => {
            localStorage.removeItem('user');
            localStorage.removeItem('userId');
            localStorage.removeItem('userEmail');
            window.dispatchEvent(new Event('loginStateChanged'));
            resetCartCount()
            router.push('/');
        }
        const handleCartDetails = ()=>{
            const user = localStorage.getItem('user')
            if(!user){
                toast.error('please log in first')
            }else{
                router.push('/cart',{scroll:false})
            }
        }
        const handleWishlistDetails = ()=>{
            const user = localStorage.getItem('user')
            if(!user){
                toast.error('Please log in first')
            }else{
                router.push('/wishList')
            }
        }

        const handleSearch = (query: string) => {
            setSearchQuery(query);
            if (query.trim() === '') {
                setSearchResults([]);
                setShowResults(false);
                return;
            }
            const filteredProducts = concatedProducts.filter(product =>
                product.product_title.toLowerCase().includes(query.toLowerCase())
            ).slice(0, 5); // Limit to 5 results
            setSearchResults(filteredProducts);
            setShowResults(filteredProducts.length > 0);
        };

        const handleProductClick = (product: AllProducts) => {
            if (!isLogin) {
                toast.error('Please log in first');
                return;
            }
            router.push(`/productDetails/${product.asin}`);
            setShowResults(false);
            setSearchQuery('');
        };

  return (
       <nav className="flex items-center justify-between px-6 md:px-16 lg:px-24 xl:px-32 py-4 shadow-xl  bg-background fixed z-50 w-full">

            <Link href="/" className="flex items-center">
                <img src="/logo3.png"  alt="Logo" className="w-[50px] "  />
                <span className="text-orange-500 text-2xl font-medium">Orvex</span>
            </Link>

            {/* Desktop Menu */}
            <div className="hidden sm:flex items-center gap-8 ">
                <Link href="/" className="text-foreground">Home</Link>
                <Link href="#" className="text-foreground " onClick={() => window.scrollTo(0, 700)}>About</Link>
                <Link href="" className="text-foreground">Orders</Link>
                <div className="relative">
                  <DropdownMenu>
                    <DropdownMenuTrigger className="text-foreground">Categories</DropdownMenuTrigger>
                    <DropdownMenuContent side="bottom" align="start" >
                      <Link href="/categories/clothes"><DropdownMenuItem>Clothes</DropdownMenuItem></Link>
                      <Link href="/categories/electronics"><DropdownMenuItem>Electronics</DropdownMenuItem></Link>
                      <Link href="/categories/furniture"><DropdownMenuItem>Furnitures</DropdownMenuItem></Link>
                      <Link href="/categories/shoes"><DropdownMenuItem>Shoes</DropdownMenuItem></Link>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>

                <div className="relative hidden lg:flex items-center text-sm gap-2 border border-gray-300 px-3 rounded-full">
                    <input
                        className="py-1.5 w-full bg-transparent outline-none placeholder-gray-500"
                        type="text"
                        placeholder="Search products"
                        value={searchQuery}
                        onChange={(e) => handleSearch(e.target.value)}
                    />
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M10.836 10.615 15 14.695" stroke="#7A7B7D" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
                        <path clipRule="evenodd" d="M9.141 11.738c2.729-1.136 4.001-4.224 2.841-6.898S7.67.921 4.942 2.057C2.211 3.193.94 6.281 2.1 8.955s4.312 3.92 7.041 2.783" stroke="#7A7B7D" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    {showResults && searchResults.length > 0 && (
                        <div className="absolute top-full left-0 right-0 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-md shadow-lg z-50 max-h-60 overflow-y-auto">
                            {searchResults.map((product) => (
                                <div
                                    key={product.asin}
                                    className="flex items-center gap-3 p-3 hover:bg-gray-100 dark:hover:bg-gray-700 cursor-pointer"
                                    onClick={() => handleProductClick(product)}
                                >
                                    <img src={product.product_photo} alt={product.product_title} className="w-10 h-10 object-cover rounded" />
                                    <div>
                                        <p className="text-sm font-medium text-gray-900 dark:text-white">{product.product_title}</p>
                                        <p className="text-xs text-gray-500 dark:text-gray-400">{product.product_price}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                <div className="flex items-center gap-4 ">
                    <div className="relative cursor-pointer" onClick={handleWishlistDetails}>
                        <Heart className="h-5 w-5 text-[#615fff] hover:text-red-500 transition-colors" />
                        {wishlist.length > 0 && (
                            <button className="absolute -top-2 -right-3 text-xs text-white bg-red-500 w-[18px] h-[18px] rounded-full">
                                {wishlist.length}
                            </button>
                        )}
                    </div>

                    <div className="relative cursor-pointer">
                        <svg width="18" height="18" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg"onClick={handleCartDetails}>
                            <path d="M.583.583h2.333l1.564 7.81a1.17 1.17 0 0 0 1.166.94h5.67a1.17 1.17 0 0 0 1.167-.94l.933-4.893H3.5m2.333 8.75a.583.583 0 1 1-1.167 0 .583.583 0 0 1 1.167 0m6.417 0a.583.583 0 1 1-1.167 0 .583.583 0 0 1 1.167 0" stroke="#615fff" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                        <button className="absolute -top-2 -right-3 text-xs text-white bg-indigo-500 w-[18px] h-[18px] rounded-full" >{cartCount}</button>
                    </div>
                </div>

                <Switch
                    checked={theme === 'dark'}
                    onCheckedChange={toggleTheme}
                    aria-label="Toggle theme"
                />

            {
                !isLogin ? (
                    <Button onClick={SignIn} className="cursor-pointer px-8 py-2 transition text-white rounded-full">
                        Login
                    </Button>
                ) : (
                    <div className="flex items-center gap-11">
                   
                     <DropdownMenu>
                    <DropdownMenuTrigger className="text-foreground"><Image src='/OIP.jfif' width={30} height={30} unoptimized={true} alt="profile" className="rounded-full"/></DropdownMenuTrigger>
                    <DropdownMenuContent side="bottom" align="start" >
                  <DropdownMenuItem>{profile?.name}</DropdownMenuItem>
                  <DropdownMenuItem>{profile?.email}</DropdownMenuItem>
                  <DropdownMenuItem onClick={() => router.push('/cart/orders')}>Orders ({orders.length})</DropdownMenuItem>
                  <DropdownMenuItem onClick={SignOut}>Log out</DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                    </div>
                )
            }
            </div>

            <button onClick={() => open ? setOpen(false) : setOpen(true)} aria-label="Menu" className="sm:hidden">
                {/* Menu Icon SVG */}
                <svg width="21" height="15" viewBox="0 0 21 15" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <rect width="21" height="1.5" rx=".75" fill="#426287" />
                    <rect x="8" y="6" width="13" height="1.5" rx=".75" fill="#426287" />
                    <rect x="6" y="13" width="15" height="1.5" rx=".75" fill="#426287" />
                </svg>
            </button>

            {/* Mobile Menu */}
            <div className={`${open ? 'flex' : 'hidden'} absolute top-[60px] left-0 w-full bg-background shadow-md py-4 flex-col items-start gap-2 px-5 text-sm md:hidden`}>
                <Link href="/" className="block text-foreground">Home</Link>
                <Link href="#" className="block text-foreground" onClick={() => window.scrollTo(0, 500)}>About</Link>
                <Link href="#" className="block text-foreground">Contact</Link>
                                <DropdownMenu>
  <DropdownMenuTrigger className="text-foreground">Categories</DropdownMenuTrigger>
  <DropdownMenuContent>
    <Link href="/categories/clothes"><DropdownMenuItem>Clothes</DropdownMenuItem></Link>
    <Link href="/categories/electronics"><DropdownMenuItem>Electronics</DropdownMenuItem></Link>
    <Link href="/categories/furniture"><DropdownMenuItem>Furnitures</DropdownMenuItem></Link>
    <Link href="/categories/shoes"><DropdownMenuItem>Shoes</DropdownMenuItem></Link>
  </DropdownMenuContent>
</DropdownMenu>
 <div className="hidden lg:flex items-center text-sm gap-2 border border-gray-300 px-3 rounded-full ">
                    <input className="py-1.5 w-full bg-transparent outline-none placeholder-gray-500" type="text" placeholder="Search products" />
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M10.836 10.615 15 14.695" stroke="#7A7B7D" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
                        <path clipRule="evenodd" d="M9.141 11.738c2.729-1.136 4.001-4.224 2.841-6.898S7.67.921 4.942 2.057C2.211 3.193.94 6.281 2.1 8.955s4.312 3.92 7.041 2.783" stroke="#7A7B7D" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                </div>

                <div className="flex items-center gap-4 mt-3">
                    <div className="relative cursor-pointer" onClick={handleWishlistDetails}>
                        <Heart className="h-5 w-5 text-[#615fff] hover:text-red-500 transition-colors" />
                        {wishlist.length > 0 && (
                            <button className="absolute -top-2 -right-3 text-xs text-white bg-red-500 w-[18px] h-[18px] rounded-full">
                                {wishlist.length}
                            </button>
                        )}
                    </div>

                    <div className="relative cursor-pointer">
                        <svg width="18" height="18" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg"onClick={handleCartDetails}>
                            <path d="M.583.583h2.333l1.564 7.81a1.17 1.17 0 0 0 1.166.94h5.67a1.17 1.17 0 0 0 1.167-.94l.933-4.893H3.5m2.333 8.75a.583.583 0 1 1-1.167 0 .583.583 0 0 1 1.167 0m6.417 0a.583.583 0 1 1-1.167 0 .583.583 0 0 1 1.167 0" stroke="#615fff" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                        <button className="absolute -top-2 -right-3 text-xs text-white bg-indigo-500 w-[18px] h-[18px] rounded-full" >{cartCount}</button>
                    </div>
                </div>
                <Switch
                    checked={theme === 'dark'}
                    onCheckedChange={toggleTheme}
                    aria-label="Toggle theme"
                />
                {
                    !isLogin ? (
                        <button onClick={SignIn} className="cursor-pointer px-6 py-2 mt-2 bg-indigo-500 hover:bg-indigo-600 transition text-white rounded-full text-sm">
                            Login
                        </button>
                    ) : (
                    <div className="flex items-center gap-11">
                   
                     <DropdownMenu>
                    <DropdownMenuTrigger className="text-foreground"><Image src='/OIP.jfif' width={30} height={30} alt="profile" className="rounded-full"/></DropdownMenuTrigger>
                    <DropdownMenuContent side="bottom" align="start" >
                  <DropdownMenuItem>{profile?.name}</DropdownMenuItem>
                  <DropdownMenuItem>{profile?.email}</DropdownMenuItem>
                  <DropdownMenuItem onClick={() => router.push('/cart/orders')}>Orders ({orders.length})</DropdownMenuItem>
                  <DropdownMenuItem onClick={SignOut}>Log out</DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                    </div>
                )
                }
            </div>

        </nav>
  )
}

export default Header
