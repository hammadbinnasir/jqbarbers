
import { useParams, Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowLeft, Clock, Scissors, Star } from 'lucide-react';
import { staffMembers } from '../data/staff';

const BOOKSY_URL = "https://booksy.com/en-gb/116772_jq-barbers_barber_1276035_birmingham";

export default function StaffPage() {
  const { id } = useParams();
  const staff = staffMembers.find(s => s.id === id);

  if (!staff) {
    return (
      <div className="min-h-screen bg-neutral-900 flex items-center justify-center text-white">
        <div className="text-center">
          <h2 className="text-3xl font-bold mb-4 tracking-tight">Staff Member Not Found</h2>
          <p className="text-gray-400 mb-8">The requested team member could not be found.</p>
          <Link to="/" className="inline-flex items-center text-white border-b border-white pb-1 hover:text-gray-300 transition-colors uppercase tracking-widest text-sm">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Return Home
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-neutral-900 text-gray-100 font-sans pt-24 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] right-[-5%] w-[500px] h-[500px] bg-white/5 rounded-full blur-[100px]"></div>
        <div className="absolute bottom-[-10%] left-[-5%] w-[500px] h-[500px] bg-white/5 rounded-full blur-[100px]"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 relative z-10">
        <Link to="/#team" className="inline-flex items-center text-gray-400 hover:text-white mb-12 transition-colors uppercase tracking-widest text-xs font-medium group">
          <ArrowLeft className="w-4 h-4 mr-2 group-hover:-translate-x-1 transition-transform" />
          Back to Team
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20">
          {/* Profile Image & Info */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5"
          >
            <div className="relative aspect-[3/4] mb-8 group">
              <div className="absolute inset-0 border border-white/10 translate-x-3 translate-y-3 transition-transform duration-500 group-hover:translate-x-2 group-hover:translate-y-2"></div>
              <img
                src={staff.image}
                alt={staff.name}
                className="relative w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700 shadow-2xl"
              />
            </div>

            <div className="text-center lg:text-left">
              <h1 className="text-5xl md:text-6xl font-bold text-white mb-2 tracking-tight">{staff.name}</h1>
              <p className="text-xl text-gray-400 uppercase tracking-[0.2em] mb-8 font-light">{staff.role}</p>

              <blockquote className="relative border-l-2 border-white/20 pl-6 italic text-gray-300 text-lg leading-relaxed">
                <span className="absolute -top-4 -left-2 text-4xl text-white/10 font-serif">"</span>
                {staff.quote}
              </blockquote>
            </div>
          </motion.div>

          {/* Services List */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-7"
          >
            <div className="bg-neutral-800/50 backdrop-blur-sm p-8 md:p-10 border border-white/5 shadow-xl">
              <div className="flex items-center justify-between mb-10 border-b border-white/10 pb-6">
                <div>
                  <h2 className="text-3xl font-bold text-white mb-1">Services & Pricing</h2>
                  <p className="text-gray-400 text-sm uppercase tracking-wider">Expert Grooming</p>
                </div>
                <Scissors className="text-white/20 w-8 h-8" />
              </div>

              <ul className="space-y-8">
                {staff.services.map((service, idx) => (
                  <li key={idx} className="group">
                    <div className="flex justify-between items-baseline mb-1">
                      <span className="text-white font-medium text-lg tracking-wide group-hover:text-gray-300 transition-colors">{service.name}</span>
                      <div className="flex-grow mx-4 border-b border-white/10 border-dashed relative top-[-4px]"></div>
                      <span className="text-white font-bold text-xl">{service.price}</span>
                    </div>
                    <div className="flex items-center text-xs text-gray-500 uppercase tracking-wider font-medium">
                      <Clock className="w-3 h-3 mr-1.5" />
                      {service.duration}
                    </div>
                  </li>
                ))}
              </ul>

              <div className="mt-12 pt-8 border-t border-white/10 text-center">
                <Link
                  to={`/book?barber=${encodeURIComponent(staff.name)}`}
                  className="inline-block w-full bg-white text-black px-8 py-5 uppercase text-sm font-bold tracking-[0.2em] hover:bg-gray-200 transition-all duration-300 shadow-lg hover:shadow-white/10 transform hover:-translate-y-0.5"
                >
                  Book Appointment with {staff.name}
                </Link>
                <div className="flex items-center justify-center mt-6 space-x-2 text-gray-500 text-xs uppercase tracking-wider">
                  <Star className="w-3 h-3 text-yellow-500 fill-current" />
                  <span>Premium Service Guaranteed</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
