'use client'
import { Button } from '@/components/ui/button';
import { useCart } from '@/Context/context';
import { CircleX } from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';

const Cart = () => {

    const {cart , cartCount, setCart}=useCart()
    const [paymentMethod, setPaymentMethod] = useState('COD');
    const [loading, setLoading] = useState(false);
    console.log(cart)
    console.log(cart)

    const totalPrice = cart.reduce((total, item) => {
      const price = parseFloat(item.product.product_price.replace(/[^0-9.-]+/g, '') || '0');
      const quantity = item.quantity || 1;
      return total + (price * quantity);
    }, 0).toFixed(2);

    const router = useRouter();

    const handlePlaceOrder = async () => {
      if (cart.length === 0) {
        toast.error('There are no items in the cart');
        return;
      }
      setLoading(true);
      try {
        localStorage.setItem('paymentMethod', paymentMethod);
        router.push('/cart/placeOrder');
      } finally {
        setLoading(false);
      }
    };
  return (
    <div className="flex flex-col md:flex-row py-28 max-w-6xl w-full px-6 mx-auto">
            <div className='flex-1 max-w-4xl'>
                <h1 className="text-3xl font-medium mb-6">
                    Shopping Cart <span className="text-sm text-indigo-500">{cartCount} Items</span>
                </h1>

                <div className="grid grid-cols-[2fr_1fr_1fr] text-gray-500 text-base font-medium pb-3  ">
                    <p className="text-left">Product Details</p>
                    <p className="text-center">Subtotal</p>
                    <p className="text-center">Action</p>
                </div>

                {cart.map((ele, index) => (
                    <div key={index} className="grid grid-cols-[2fr_1fr_1fr] text-gray-500 pb-3 border-b border-gray-400 items-center text-sm md:text-base font-medium pt-3">
                        <div className="flex items-center md:gap-6 gap-3">
                            <div className="cursor-pointer w-24 h-24 flex items-center justify-center border border-gray-300 rounded overflow-hidden">
                                <img className="w-24 h-24 object-cover" width={20} height={40} src={ele?.product?.product_photo} alt={ele?.product?.product_title} />
                            </div>
                            <div>
                                <p className="hidden md:block font-semibold">{ele?.product?.product_title.slice(0,40)}...</p>
                                <div className="font-normal text-gray-500/70">
                                    <p>Rate: <span>{ele?.product?.product_star_rating || "N/A"}</span></p>
                                    <div className='flex items-center gap-5'>
                                        <Button onClick={() => {
                                          setCart(prev => prev.map(item =>
                                            item.product.asin === ele.product.asin
                                              ? { ...item, quantity: Math.max(1, (item.quantity || 1) - 1) }
                                              : item
                                          ));
                                        }}>-</Button>
                                        <p>{ele?.quantity}</p>
                                      <Button onClick={() => {
                                        setCart(prev => prev.map(item =>
                                          item.product.asin === ele.product.asin
                                            ? { ...item, quantity: (item.quantity || 1) + 1 }
                                            : item
                                        ));
                                      }}>+</Button>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <p className="text-center">{(parseFloat(ele?.product?.product_price?.replace(/[^0-9.-]+/g, '') || '0') * (ele?.quantity || 1)).toFixed(2)}</p>
                      <CircleX className='mx-auto text-red-600 cursor-pointer' onClick={() => {
                        setCart(prev => prev.filter(item => item.product.asin !== ele.product.asin));
                      }} />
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

            <div className="max-w-[360px] w-full bg-gray-100/40 dark:bg-gray-800/40 p-5 md:ml-5 max-md:mt-16 mx-auto border border-gray-300/70 dark:border-gray-600/70 rounded-md">
                <h2 className="text-xl md:text-xl font-medium dark:text-white">Order Summary</h2>
                <hr className="border-gray-300 dark:border-gray-600 my-5" />

                <div className="mb-6">
                    <p className="text-sm font-medium uppercase mt-6 dark:text-gray-300">Payment Method</p>

                    <select
                      className="w-full border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 px-3 py-2 mt-2 outline-none dark:text-white"
                      value={paymentMethod}
                      onChange={(e) => setPaymentMethod(e.target.value)}
                    >
                        <option value="COD">Cash On Delivery</option>
                        <option value="Online">Online Payment</option>
                    </select>
                </div>

                <hr className="border-gray-300 dark:border-gray-600" />

                <div className="text-gray-500 dark:text-gray-400 mt-4 space-y-2">
                    <p className="flex justify-between">
                        <span>Price</span><span>${totalPrice}</span>
                    </p>
                    <p className="flex justify-between">
                        <span>Shipping Fee</span><span className="text-green-600">Free</span>
                    </p>
                    <p className="flex justify-between">
                        <span>Tax (2%)</span><span>${((parseFloat(totalPrice) * 2) / 100).toFixed(2)}</span>
                    </p>
                    <p className="flex justify-between text-lg font-medium mt-3">
                        <span>Total Amount:</span><span>${(parseFloat(totalPrice) + ((parseFloat(totalPrice) * 2) / 100)).toFixed(2)}</span>
                    </p>
                </div>
                <Button onClick={handlePlaceOrder} disabled={loading} className="w-full py-3 mt-6 cursor-pointer transition">
                    {loading ? 'Placing Order...' : 'Place Order'}
                </Button>
            </div>
        </div>
  )
}

export default Cart
