'use client'
import { Button } from '@/components/ui/button'
import React, { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { useCart } from '@/Context/context'
import { toast } from 'sonner'

const placeOrder = () => {
  const [loading, setLoading] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState('Online'); // Default to Online for card payment
  const [formData, setFormData] = useState({
    email: '',
    firstName: '',
    lastName: '',
    address: '',
    phone: '',
    cardNumber: '',
    expireDate: '',
    cvv: '',
    nameOnCard: ''
  });
  const router = useRouter();
  const { cart, setCart } = useCart();

  useEffect(() => {
    const user = localStorage.getItem('user');
    if (!user) {
      toast.error('Please sign in to place an order');
      router.push('/signIn');
      return;
    }
  }, [router]);

  useEffect(() => {
    const storedPaymentMethod = localStorage.getItem('paymentMethod');
    if (storedPaymentMethod) {
      setPaymentMethod(storedPaymentMethod);
    }
  }, []);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const userId = localStorage.getItem('userId');
      if (!userId) {
        toast.error('User not logged in');
        return;
      }

      const totalPrice = cart.reduce((total, item) => {
        const price = parseFloat(item.product.product_price.replace(/[^0-9.-]+/g, '') || '0');
        const quantity = item.quantity || 1;
        return total + (price * quantity);
      }, 0).toFixed(2);

      const order = {
        id: Date.now().toString(),
        userId,
        items: cart,
        total: totalPrice,
        paymentMethod,
        billingInfo: {
          email: formData.email,
          firstName: formData.firstName,
          lastName: formData.lastName,
          address: formData.address,
          phone: formData.phone,
          cardNumber: formData.cardNumber,
          expireDate: formData.expireDate,
          cvv: formData.cvv,
          nameOnCard: formData.nameOnCard
        },
        date: new Date().toISOString()
      };

      const existingOrders = JSON.parse(localStorage.getItem(`orders_${userId}`) || '[]');
      existingOrders.push(order);
      localStorage.setItem(`orders_${userId}`, JSON.stringify(existingOrders));

      setCart([]); // Clear the cart after placing order

      toast.success('Order placed successfully!');
      window.dispatchEvent(new Event('ordersUpdated'));
      router.push('/cart/orders');
    } finally {
      setLoading(false);
    }
  };

  const totalPrice = cart.reduce((total, item) => {
    const price = parseFloat(item.product.product_price.replace(/[^0-9.-]+/g, '') || '0');
    const quantity = item.quantity || 1;
    return total + (price * quantity);
  }, 0).toFixed(2);

  return (
    <div className='py-24 px-6 bg-gray-50 dark:bg-gray-900 min-h-screen'>
      <div className='max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8'>
        {/* Left Side: Form */}
        <div className='space-y-8'>
          <h1 className='font-extrabold text-3xl mb-7 dark:text-white'>Checkout</h1>
          <form onSubmit={handleSubmit} className='space-y-8'>
            {/* Contact Section */}
            <div className='bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md'>
              <h2 className='text-xl font-semibold mb-4 dark:text-white'>Contact Information</h2>
              <input
                type="email"
                name="email"
                placeholder='Email Address'
                value={formData.email}
                onChange={handleInputChange}
                className='w-full px-4 py-3 bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white rounded-md border border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 dark:focus:ring-blue-800 focus:outline-none transition'
                required
              />
            </div>

            {/* Delivery Section */}
            <div className='bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md'>
              <h2 className='text-xl font-semibold mb-4 dark:text-white'>Delivery Information</h2>
              <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
                <input
                  type="text"
                  name="firstName"
                  placeholder='First Name'
                  value={formData.firstName}
                  onChange={handleInputChange}
                  className='px-4 py-3 bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white rounded-md border border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 dark:focus:ring-blue-800 focus:outline-none transition'
                  required
                />
                <input
                  type="text"
                  name="lastName"
                  placeholder='Last Name'
                  value={formData.lastName}
                  onChange={handleInputChange}
                  className='px-4 py-3 bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white rounded-md border border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 dark:focus:ring-blue-800 focus:outline-none transition'
                  required
                />
              </div>
              <input
                type="text"
                name="address"
                placeholder='Address'
                value={formData.address}
                onChange={handleInputChange}
                className='w-full px-4 py-3 mt-4 bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white rounded-md border border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 dark:focus:ring-blue-800 focus:outline-none transition'
                required
              />
              <input
                type="tel"
                name="phone"
                placeholder='Phone Number'
                value={formData.phone}
                onChange={handleInputChange}
                className='w-full px-4 py-3 mt-4 bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white rounded-md border border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 dark:focus:ring-blue-800 focus:outline-none transition'
                required
              />
            </div>

            {/* Payment Section */}
            {paymentMethod === 'Online' && (
              <div className='bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md'>
                <h2 className='text-xl font-semibold mb-4 dark:text-white'>Payment Information</h2>
                <input
                  type="text"
                  name="nameOnCard"
                  placeholder='Name on Card'
                  value={formData.nameOnCard}
                  onChange={handleInputChange}
                  className='w-full px-4 py-3 mb-4 bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white rounded-md border border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 dark:focus:ring-blue-800 focus:outline-none transition'
                  required={paymentMethod === 'Online'}
                />
                <input
                  type="text"
                  name="cardNumber"
                  placeholder='Card Number'
                  value={formData.cardNumber}
                  onChange={handleInputChange}
                  className='w-full px-4 py-3 mb-4 bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white rounded-md border border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 dark:focus:ring-blue-800 focus:outline-none transition'
                  required={paymentMethod === 'Online'}
                />
                <div className='grid grid-cols-2 gap-4'>
                  <input
                    type="text"
                    name="expireDate"
                    placeholder='MM/YY'
                    value={formData.expireDate}
                    onChange={handleInputChange}
                    className='px-4 py-3 bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white rounded-md border border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 dark:focus:ring-blue-800 focus:outline-none transition'
                    required={paymentMethod === 'Online'}
                  />
                  <input
                    type="text"
                    name="cvv"
                    placeholder='CVV'
                    value={formData.cvv}
                    onChange={handleInputChange}
                    className='px-4 py-3 bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white rounded-md border border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 dark:focus:ring-blue-800 focus:outline-none transition'
                    required={paymentMethod === 'Online'}
                  />
                </div>
              </div>
            )}

            <Button type='submit' disabled={loading} className='w-full py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-md transition'>
              {loading ? 'Processing Payment...' : 'Pay Now'}
            </Button>
          </form>
        </div>

        {/* Right Side: Order Details */}
        <div className='bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md h-fit'>
          <h2 className='text-xl font-semibold mb-4 dark:text-white'>Order Summary</h2>
          <div className='space-y-4'>
            {cart.map((item, index) => (
              <div key={index} className='flex items-center space-x-4'>
                <img src={item.product.product_photo} alt={item.product.product_title} className='w-16 h-16 object-cover rounded-md' />
                <div className='flex-1'>
                  <p className='font-medium dark:text-white'>{item.product.product_title.slice(0, 30)}...</p>
                  <p className='text-sm text-gray-500 dark:text-gray-400'>Qty: {item.quantity || 1}</p>
                </div>
                <p className='font-semibold dark:text-white'>${(parseFloat(item.product.product_price.replace(/[^0-9.-]+/g, '') || '0') * (item.quantity || 1)).toFixed(2)}</p>
              </div>
            ))}
          </div>
          <div className='border-t border-gray-200 dark:border-gray-600 mt-4 pt-4'>
            <div className='flex justify-between text-lg font-semibold dark:text-white'>
              <span>Total:</span>
              <span>${totalPrice}</span>
            </div>
                        <div className='flex justify-between text-lg font-semibold dark:text-white'>
              <span>Tax (2%):</span>
              <span>${((parseFloat(totalPrice) * 2) / 100).toFixed(2)}</span>            </div>
                        <div className='flex justify-between text-lg font-semibold dark:text-white'>
              <span>Total Amount:</span>
              <span>${(parseFloat(totalPrice) + ((parseFloat(totalPrice) * 2) / 100)).toFixed(2)}</span>            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default placeOrder
