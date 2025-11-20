'use client'
import { useEffect, useState } from 'react'
import { toast } from 'sonner'
import { Button } from '@/components/ui/button'
import Image from 'next/image'

interface Order {
  id: string;
  userId: string;
  items: any[];
  total: string;
  paymentMethod: string;
  billingInfo: any;
  date: string;
}

const Orders = () => {
  const [orders, setOrders] = useState<Order[]>([]);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    const user = localStorage.getItem('user');
    const userId = localStorage.getItem('userId') || 'guest';
    setIsLoggedIn(!!user);
    const storedOrders = JSON.parse(localStorage.getItem(`orders_${userId}`) || '[]');
    setOrders(storedOrders);
  }, []);

  const handleRemoveOrder = (orderId: string) => {
    const userId = localStorage.getItem('userId') || 'guest';
    const updatedOrders = orders.filter(order => order.id !== orderId);
    localStorage.setItem(`orders_${userId}`, JSON.stringify(updatedOrders));
    setOrders(updatedOrders);
    toast.success('Order removed successfully');
    window.dispatchEvent(new Event('ordersUpdated'));
  };

  return (
    <div className='py-24 px-6 bg-gray-50 dark:bg-gray-900 min-h-screen'>
      <h1 className='font-extrabold text-3xl mb-7 dark:text-white'>My Orders</h1>
      {orders.length === 0 ? (
        <p className='text-gray-500 dark:text-gray-400'>No orders found.</p>
      ) : (
        <div className='space-y-6'>
          {orders.map((order) => (
            <div key={order.id} className='bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md border border-gray-200 dark:border-gray-700'>
              <div className='flex justify-between items-start mb-4'>
                <div>
                  <h2 className='text-xl font-semibold dark:text-white'>Order #{order.id}</h2>
                  <p className='text-sm text-gray-500 dark:text-gray-400'>Date: {new Date(order.date).toLocaleDateString()}</p>
                </div>
                <div className='text-right'>
                  <p className='text-lg font-bold text-green-600'>${order.total}</p>
                  <p className='text-sm text-gray-500 dark:text-gray-400'>{order.paymentMethod}</p>
                </div>
              </div>
              <div className='mb-4'>
                <h3 className='font-medium dark:text-white mb-2'>Items:</h3>
                <div className='space-y-2'>
                  {order.items.map((item, index) => (
                    <div key={index} className='flex items-center space-x-4 bg-gray-50 dark:bg-gray-700 p-3 rounded'>
                      <img src={item.product.product_photo} alt={item.product.product_title} className='w-16 h-16 object-cover rounded' />
                      <div className='flex-1'>
                        <p className='font-medium dark:text-white'>{item.product.product_title.slice(0, 50)}...</p>
                        <p className='text-sm text-gray-500 dark:text-gray-400'>Quantity: {item.quantity}</p>
                        {item.size && (
                          <p className='text-sm text-gray-500 dark:text-gray-400'>Size: {item.size}</p>
                        )}
                        <p className='text-sm text-gray-500 dark:text-gray-400'>Total Price: ${parseFloat(item.product.product_price.replace(/[^0-9.-]+/g, '') || '0').toFixed(2)}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div className='border-t border-gray-200 dark:border-gray-600 pt-4'>
                <h3 className='font-medium dark:text-white mb-2'>Billing Information:</h3>
                <div className='grid grid-cols-1 md:grid-cols-2 gap-4 text-sm'>
                  <div>
                    <p className='dark:text-gray-300'><strong>Email:</strong> {order.billingInfo.email}</p>
                    <p className='dark:text-gray-300'><strong>Name:</strong> {order.billingInfo.firstName} {order.billingInfo.lastName}</p>
                    <p className='dark:text-gray-300'><strong>Address:</strong> {order.billingInfo.address}</p>
                  </div>
                  <div>
                    <p className='dark:text-gray-300'><strong>Phone:</strong> {order.billingInfo.phone}</p>
                  </div>
                  {order.paymentMethod === 'Online' && (
                    <div className='md:col-span-2'>
                      <p className='dark:text-gray-300'><strong>Name on Card:</strong> {order.billingInfo.nameOnCard}</p>
                      <p className='dark:text-gray-300'><strong>Card Number:</strong> **** **** **** {order.billingInfo.cardNumber.slice(-4)}</p>
                      <p className='dark:text-gray-300'><strong>Expire Date:</strong> {order.billingInfo.expireDate}</p>
                      <p className='dark:text-gray-300'><strong>CVV:</strong> ***</p>
                    </div>
                  )}
                </div>
                <div className='mt-4'>
                  <Button onClick={() => handleRemoveOrder(order.id)} variant="destructive" className="w-full">
                    Remove Order
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default Orders
