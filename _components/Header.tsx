'use client'
import Link from "next/link";
import { useState, useEffect, useMemo, useCallback } from "react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Switch } from "@/components/ui/switch";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { Profile } from '@/types';
import { useCart } from '@/Context/context';
import { toast } from "sonner";
import { Heart, ShoppingCart } from 'lucide-react';
import { Button } from "@/components/ui/button";
import Search from "./Search";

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
     
        const { cartCount, resetCartCount, wishlist } = useCart();

        const profileDetails = useCallback(async () => {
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
        }, [router]);

        useEffect(() => {
            const savedTheme = localStorage.getItem('theme') || 'light'
            setTheme(savedTheme)
            document.documentElement.classList.toggle('dark', savedTheme === 'dark')
            if (typeof window !== 'undefined') {
                setIsLogin(localStorage.getItem('user'));
            }
            profileDetails()
        }, [profileDetails])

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
        }, [isLogin, profileDetails])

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

        const SignIn = useCallback(() => {
            router.push('/signIn');
        }, [router]);

        const SignOut = useCallback(() => {
            localStorage.removeItem('user');
            localStorage.removeItem('userId');
            localStorage.removeItem('userEmail');
            window.dispatchEvent(new Event('loginStateChanged'));
            resetCartCount()
            router.push('/');
        }, [router, resetCartCount]);

        const handleCartDetails = useCallback(() => {
            router.push('/cart', { scroll: false });
        }, [router]);

        const handleWishlistDetails = useCallback(() => {
            router.push('/wishList');
        }, [router]);

  return (
       <nav className="flex items-center justify-between gap-8 px-4 sm:px-6 md:px-16 lg:px-24 xl:px-28 py-3 sm:py-4 shadow-xl bg-background transition-colors duration-200 fixed z-50 w-full">

            <Link href="/" className="flex items-center shrink-0">
                <span style={{fontFamily:'"Pacifico", cursive'}} className="text-orange-500 dark:text-cyan-500 text-2xl sm:text-3xl lg:text-4xl font-bold mb-2">Orvex</span>
            </Link>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center gap-4 lg:gap-6 xl:gap-8 flex-1 justify-center">
                <Link href="/" className="text-foreground hover:text-primary transition-colors">Home</Link>
                <Link href="/about" className="text-foreground hover:text-primary transition-colors" >About</Link>
                <Link href="/testimonials" className="text-foreground hover:text-primary transition-colors">Testimonials</Link>
                <div className="relative">
                  <DropdownMenu>
                    <DropdownMenuTrigger className="text-foreground hover:text-primary transition-colors cursor-pointer">Categories</DropdownMenuTrigger>
                    <DropdownMenuContent side="bottom" align="start">
                      <Link href="/categories/clothes"><DropdownMenuItem>Clothes</DropdownMenuItem></Link>
                      <Link href="/categories/electronics"><DropdownMenuItem>Electronics</DropdownMenuItem></Link>
                      <Link href="/categories/furniture"><DropdownMenuItem>Furnitures</DropdownMenuItem></Link>
                      <Link href="/categories/shoes"><DropdownMenuItem>Shoes</DropdownMenuItem></Link>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>   
               <Search/>

            </div>

            <div className="hidden md:flex items-center gap-3 lg:gap-4">
                <div className="flex items-center gap-3 lg:gap-4">
                    <div className="relative cursor-pointer" onClick={handleWishlistDetails}>
                        <Heart className="h-5 w-5 hover:text-red-500 transition-colors" />
                        {wishlist.length > 0 && (
                            <span className="absolute -top-2 -right-2 text-xs text-white bg-red-500 w-5 h-5 rounded-full flex items-center justify-center">
                                {wishlist.length}
                            </span>
                        )}
                    </div>

                    <div className="relative cursor-pointer">
                        <ShoppingCart onClick={handleCartDetails} className="h-5 w-5 hover:text-cyan-500 transition-colors"/>
                        <span className="absolute -top-2 -right-2 text-xs text-white bg-cyan-500 w-5 h-5 rounded-full flex items-center justify-center">{cartCount}</span>
                    </div>
                </div>

                <Switch
                    checked={theme === 'dark'}
                    onCheckedChange={toggleTheme}
                    aria-label="Toggle theme"
                    className="ml-2"
                />

                {!isLogin ? (
                    <div className="flex items-center gap-2 ml-2">
                        <Button onClick={SignIn} size="sm" className="px-4 py-2 text-sm">
                            Login
                        </Button>
                        <Button onClick={() => router.push('/cart/orders')} size="sm" variant="outline" className="px-4 py-2 text-sm cursor-pointer">
                            Orders
                        </Button>
                    </div>
                ) : (
                    <div className="ml-2">
                        <DropdownMenu>
                            <DropdownMenuTrigger className="flex items-center">
                                <Image src='/profile.png' width={32} height={32} alt="profile" unoptimized={true} className="rounded-full border-2 border-gray-300 dark:border-gray-600" />
                            </DropdownMenuTrigger>
                            <DropdownMenuContent side="bottom" align="end">
                                <DropdownMenuItem className="font-medium">{profile?.name}</DropdownMenuItem>
                                <DropdownMenuItem>{profile?.email}</DropdownMenuItem>
                                <DropdownMenuItem onClick={() => router.push('/cart/orders')}>Orders ({orders.length})</DropdownMenuItem>
                                <DropdownMenuItem onClick={SignOut}>Log out</DropdownMenuItem>
                            </DropdownMenuContent>
                        </DropdownMenu>
                    </div>
                )}
            </div>

            <button onClick={() => setOpen(!open)} aria-label="Menu" className="md:hidden p-2">
                <svg width="24" height="18" viewBox="0 0 24 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <rect width="24" height="2" rx="1" fill="currentColor" />
                    <rect x="6" y="8" width="18" height="2" rx="1" fill="currentColor" />
                    <rect x="4" y="16" width="20" height="2" rx="1" fill="currentColor" />
                </svg>
            </button>

            {/* Mobile Menu */}
            <div className={`${open ? 'flex' : 'hidden'} absolute top-full left-0 w-full bg-background border-t border-gray-200 dark:border-gray-700 shadow-lg flex-col items-stretch gap-4 px-4 py-6 text-sm md:hidden`}>
                    <div className="flex flex-col gap-4">
                    <Link href="/" className="text-foreground hover:text-primary transition-colors py-2" onClick={() => setOpen(false)}>Home</Link>
                    <Link href="/about" className="text-foreground hover:text-primary transition-colors py-2" >About</Link>
                    <Link href="/testimonials" className="text-foreground hover:text-primary transition-colors py-2" >Testimonials</Link>
                    <DropdownMenu>
                        <DropdownMenuTrigger className="text-foreground hover:text-primary transition-colors py-2 text-left cursor-pointer">Categories</DropdownMenuTrigger>
                        <DropdownMenuContent className="">
                            <Link href="/categories/clothes"><DropdownMenuItem onClick={() => setOpen(false)}>Clothes</DropdownMenuItem></Link>
                            <Link href="/categories/electronics"><DropdownMenuItem onClick={() => setOpen(false)}>Electronics</DropdownMenuItem></Link>
                            <Link href="/categories/furniture"><DropdownMenuItem onClick={() => setOpen(false)}>Furnitures</DropdownMenuItem></Link>
                            <Link href="/categories/shoes"><DropdownMenuItem onClick={() => setOpen(false)}>Shoes</DropdownMenuItem></Link>
                        </DropdownMenuContent>
                    </DropdownMenu>
                </div>

                <Search />

                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        <div className="relative cursor-pointer" onClick={handleWishlistDetails}>
                            <Heart className="h-6 w-6 hover:text-red-500 transition-colors" />
                            {wishlist.length > 0 && (
                                <span className="absolute -top-2 -right-2 text-xs text-white bg-red-500 w-5 h-5 rounded-full flex items-center justify-center">
                                    {wishlist.length}
                                </span>
                            )}
                        </div>

                        <div className="relative cursor-pointer">
                            <ShoppingCart onClick={handleCartDetails} className="h-6 w-6 hover:text-cyan-500 transition-colors"/>
                            <span className="absolute -top-2 -right-2 text-xs text-white bg-cyan-500 w-5 h-5 rounded-full flex items-center justify-center">{cartCount}</span>
                        </div>
                    </div>

                    <Switch
                        checked={theme === 'dark'}
                        onCheckedChange={toggleTheme}
                        aria-label="Toggle theme"
                    />
                </div>

                {!isLogin ? (
                    <div className="flex flex-col gap-2">
                        <Button onClick={SignIn} className="w-full py-2 text-sm" size="sm">
                            Login
                        </Button>
                        <Button onClick={() => { router.push('/cart/orders'); setOpen(false); }} variant="outline" className="w-full py-2 text-sm cursor-pointer" size="sm">
                            Orders
                        </Button>
                    </div>
                ) : (
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <Image src='/profile.png' width={32} height={32} alt="profile" unoptimized={true} className="rounded-full border-2 border-gray-300 dark:border-gray-600" />
                            <div>
                                <p className="font-medium text-sm">{profile?.name}</p>
                                <p className="text-xs text-gray-500 dark:text-gray-400">{profile?.email}</p>
                            </div>
                        </div>
                        <div className="flex flex-col gap-1">
                            <Button onClick={() => { router.push('/cart/orders'); setOpen(false); }} variant="outline" size="sm" className="text-xs">
                                Orders ({orders.length})
                            </Button>
                            <Button onClick={SignOut} variant="destructive" size="sm" className="text-xs">
                                Log out
                            </Button>
                        </div>
                    </div>
                )}
            </div>

        </nav>
  )
}

export default Header
