
import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Instagram, Twitter, UtensilsCrossed } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-white border-t border-gray-100 pt-16 pb-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="space-y-6">
            <Link to="/" className="flex items-center space-x-2">
              <UtensilsCrossed className="h-8 w-8 text-orange-500" />
              <span className="text-xl font-bold text-gray-800">Maha Kitchen</span>
            </Link>
            <p className="text-gray-500 leading-relaxed">
              Serving the finest home-style delicacies since 2018. Quality food, quick delivery, happy tummies.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="p-2 bg-gray-100 text-gray-600 rounded-full hover:bg-orange-100 hover:text-orange-500 transition"><Instagram className="h-5 w-5" /></a>
              <a href="#" className="p-2 bg-gray-100 text-gray-600 rounded-full hover:bg-orange-100 hover:text-orange-500 transition"><Facebook className="h-5 w-5" /></a>
              <a href="#" className="p-2 bg-gray-100 text-gray-600 rounded-full hover:bg-orange-100 hover:text-orange-500 transition"><Twitter className="h-5 w-5" /></a>
            </div>
          </div>

          <div>
            <h4 className="font-bold text-gray-800 mb-6">Explore</h4>
            <ul className="space-y-4 text-gray-500">
              <li><Link to="/" className="hover:text-orange-500 transition">Menu</Link></li>
              <li><Link to="/wishlist" className="hover:text-orange-500 transition">Wishlist</Link></li>
              <li><Link to="/contact" className="hover:text-orange-500 transition">Catering</Link></li>
              <li><Link to="/contact" className="hover:text-orange-500 transition">Reviews</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-gray-800 mb-6">Company</h4>
            <ul className="space-y-4 text-gray-500">
              <li><Link to="/contact" className="hover:text-orange-500 transition">About Us</Link></li>
              <li><Link to="/contact" className="hover:text-orange-500 transition">Contact Us</Link></li>
              <li><a href="#" className="hover:text-orange-500 transition">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-orange-500 transition">Terms of Service</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-gray-800 mb-6">Contact Us</h4>
            <ul className="space-y-4 text-gray-500">
              <li className="flex items-center space-x-3">
                <span className="font-bold text-gray-800">Call:</span>
                <span>9491541348</span>
              </li>
              <li className="flex flex-col">
                <span className="font-bold text-gray-800">Email:</span>
                <span className="break-all">mahakitchen485@gmail.com</span>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-gray-50 pt-8 text-center text-gray-400 text-sm">
          <p>© {new Date().getFullYear()} Maha Kitchen. Built with ❤️ for food lovers.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
