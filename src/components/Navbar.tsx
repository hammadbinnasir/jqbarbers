
import { Link } from 'react-router-dom';
import { Scissors, Clock } from 'lucide-react';

const BOOKSY_URL = "https://booksy.com/en-gb/116772_jq-barbers_barber_1276035_birmingham";

export default function Navbar() {
  return (
    <nav className="fixed w-full z-50 bg-neutral-900/90 backdrop-blur-md border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="flex-shrink-0 flex items-center">
            <Link to="/" className="flex items-center space-x-3 group">
              <div className="w-10 h-10 border border-white/20 flex items-center justify-center group-hover:border-white transition-colors duration-500">
                <span className="text-white font-serif text-xl tracking-widest ml-1">JQ</span>
              </div>
              <span className="text-white font-light text-sm tracking-[0.4em] uppercase group-hover:text-gray-300 transition-colors duration-500">Barbers</span>
            </Link>
          </div>

          <div className="flex items-center md:hidden">
            <Link
              to="/book"
              className="bg-white hover:bg-gray-200 text-black px-4 py-2 rounded-sm uppercase text-[10px] font-bold tracking-widest transition-colors"
            >
              Book Now
            </Link>
          </div>

          <div className="hidden md:flex items-center space-x-8">
            <Link to="/#experience" className="text-sm uppercase tracking-wider hover:text-gray-400 transition-colors">Experience</Link>
            <Link to="/#services" className="text-sm uppercase tracking-wider hover:text-gray-400 transition-colors">Services</Link>
            <Link to="/#team" className="text-sm uppercase tracking-wider hover:text-gray-400 transition-colors">Team</Link>
            <Link to="/#reviews" className="text-sm uppercase tracking-wider hover:text-gray-400 transition-colors">Reviews</Link>
            <Link
              to="/book"
              className="bg-white hover:bg-gray-200 text-black px-6 py-2 rounded-sm uppercase text-xs font-bold tracking-widest transition-colors"
            >
              Book Now
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
