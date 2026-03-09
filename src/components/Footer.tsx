
import { MapPin, User } from 'lucide-react';
import { Link } from 'react-router-dom';

const BOOKSY_URL = "https://booksy.com/en-gb/116772_jq-barbers_barber_1276035_birmingham";

export default function Footer() {
  return (
    <footer className="bg-black py-16 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          <div>
            <Link to="/" className="inline-flex items-center space-x-4 group mb-8">
              <div className="w-12 h-12 border border-white/20 flex items-center justify-center group-hover:border-white transition-colors duration-500">
                <span className="text-white font-serif text-2xl tracking-widest ml-1">JQ</span>
              </div>
              <span className="text-white font-light text-lg tracking-[0.4em] uppercase group-hover:text-gray-300 transition-colors duration-500">Barbers</span>
            </Link>
            <p className="text-gray-500 text-sm leading-relaxed max-w-xs">
              Your local barber shop in the heart of the Jewellery Quarter. Professional cuts, great vibes.
            </p>
          </div>

          <div>
            <h4 className="text-white text-sm font-bold uppercase tracking-widest mb-6">Location</h4>
            <ul className="space-y-4">
              <li className="flex items-start space-x-3 text-gray-400">
                <MapPin className="w-5 h-5 text-white mt-0.5 flex-shrink-0" />
                <span>Unit 6, 166 Warstone Lane, Jewellery Quarter, Birmingham B18 6NN</span>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-white text-sm font-bold uppercase tracking-widest mb-6">Opening Hours</h4>
            <ul className="space-y-3 text-gray-400 text-sm">
              <li className="flex justify-between items-center border-b border-white/5 pb-2">
                <span>Monday - Saturday</span>
                <span className="text-white font-medium">09:30 AM - 07:00 PM</span>
              </li>
              <li className="flex justify-between items-center border-b border-white/5 pb-2">
                <span>Sunday</span>
                <span className="text-white font-medium">09:30 AM - 06:00 PM</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 mt-16 pt-8 text-center text-gray-600 text-xs uppercase tracking-wider">
          &copy; {new Date().getFullYear()} JQ Barbers Birmingham. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
