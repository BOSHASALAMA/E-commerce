import Link from 'next/link'
import { Facebook, Twitter, Instagram, Mail, Phone, MapPin } from 'lucide-react'

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-4">
            <h3 className="text-2xl font-bold text-orange-500 dark:text-cyan-600">ShopHub</h3>
            <p className="text-gray-300 text-sm leading-relaxed">
              Your one-stop destination for quality products. Discover amazing deals on electronics, fashion, home goods, and more.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-orange-500 dark:hover:text-cyan-600 transition-colors duration-300">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-orange-500 dark:hover:text-cyan-600 transition-colors duration-300">
                <Twitter className="h-5 w-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-orange-500 dark:hover:text-cyan-600 transition-colors duration-300">
                <Instagram className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/" className="text-gray-300 hover:text-orange-500 dark:hover:text-cyan-600 transition-colors duration-300">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/categories/clothes" className="text-gray-300 hover:text-orange-500 dark:hover:text-cyan-600 transition-colors duration-300">
                  Clothes
                </Link>
              </li>
              <li>
                <Link href="/categories/electronics" className="text-gray-300 hover:text-orange-500 dark:hover:text-cyan-600 transition-colors duration-300">
                  Electronics
                </Link>
              </li>
              <li>
                <Link href="/categories/furniture" className="text-gray-300 hover:text-orange-500 dark:hover:text-cyan-600 transition-colors duration-300">
                  Furniture
                </Link>
              </li>
              <li>
                <Link href="/categories/shoes" className="text-gray-300 hover:text-orange-500 dark:hover:text-cyan-600 transition-colors duration-300">
                  Shoes
                </Link>
              </li>
            </ul>
          </div>

          {/* Customer Service */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold">Customer Service</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="#" className="text-gray-300 hover:text-orange-500 dark:hover:text-cyan-600 transition-colors duration-300">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link href="#" className="text-gray-300 hover:text-orange-500 dark:hover:text-cyan-600 transition-colors duration-300">
                  Shipping Info
                </Link>
              </li>
              <li>
                <Link href="#" className="text-gray-300 hover:text-orange-500 dark:hover:text-cyan-600 transition-colors duration-300">
                  Returns & Exchanges
                </Link>
              </li>
              <li>
                <Link href="#" className="text-gray-300 hover:text-orange-500 dark:hover:text-cyan-600 transition-colors duration-300">
                  Size Guide
                </Link>
              </li>
              <li>
                <Link href="#" className="text-gray-300 hover:text-orange-500 dark:hover:text-cyan-600 transition-colors duration-300">
                  FAQ
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold">Contact Info</h4>
            <div className="space-y-3 text-sm">
              <div className="flex items-center space-x-3">
                <MapPin className="h-4 w-4 text-orange-500 dark:text-cyan-600 shrink-0" />
                <span className="text-gray-300">123 Commerce St, City, State 12345</span>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="h-4 w-4 text-orange-500 dark:text-cyan-600 shrink-0" />
                <span className="text-gray-300">+1 (555) 123-4567</span>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="h-4 w-4 text-orange-500 dark:text-cyan-600 shrink-0" />
                <span className="text-gray-300">support@shophub.com</span>
              </div>
            </div>
          </div>
        </div>

        {/* Newsletter Signup */}
        <div className="mt-8 pt-8 border-t border-gray-800">
          <div className="max-w-md mx-auto text-center">
            <h4 className="text-lg font-semibold mb-4">Stay Updated</h4>
            <p className="text-gray-300 text-sm mb-4">Subscribe to our newsletter for the latest deals and updates</p>
            <div className="flex">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-2 bg-gray-800 border border-gray-700 rounded-l-lg text-white placeholder-gray-400 focus:outline-none focus:border-orange-500"
              />
              <button className="px-6 py-2 bg-orange-500 dark:bg-cyan-600 hover:bg-orange-600 dark:hover:bg-cyan-500  text-white rounded-r-lg transition-colors duration-300">
                Subscribe
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-8 pt-8 border-t border-gray-800">
          <div className="flex flex-col md:flex-row justify-between items-center text-sm text-gray-400">
            <p>&copy; 2024 ShopHub. All rights reserved.</p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <Link href="#" className="hover:text-orange-500 dark:hover:text-cyan-600 transition-colors duration-300">
                Privacy Policy
              </Link>
              <Link href="#" className="hover:text-orange-500 dark:hover:text-cyan-600 transition-colors duration-300">
                Terms of Service
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
