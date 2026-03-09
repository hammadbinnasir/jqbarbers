
import { motion } from 'motion/react';
import { Star, Scissors, Clock, Quote, CheckCircle2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { staffMembers } from '../data/staff';
import { reviews } from '../data/reviews';

const BOOKSY_URL = "https://booksy.com/en-gb/116772_jq-barbers_barber_1276035_birmingham";

const fadeIn = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6 }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2
    }
  }
};

export default function Home() {
  return (
    <div className="min-h-screen bg-neutral-900 text-gray-100 overflow-x-hidden font-sans">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="/images/header%20image.jpeg"
            alt="JQ Barber Shop"
            className="w-full h-full object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-neutral-900/90 via-neutral-900/70 to-neutral-900"></div>
        </div>

        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto mt-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-gray-300 text-sm md:text-base uppercase tracking-[0.3em] mb-4 font-semibold drop-shadow-md">Jewellery Quarter, Birmingham</h2>
            <h1 className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-black text-white mb-6 tracking-tight leading-tight drop-shadow-2xl">
              SHARP CUTS <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-gray-300 to-gray-500 drop-shadow-xl">MODERN STYLE</span>
            </h1>
            <p className="text-gray-300 text-base md:text-xl max-w-2xl mx-auto mb-10 font-light px-2">
              Precision grooming for the modern man in the heart of the JQ.
            </p>
            <Link to="/book">
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="inline-block bg-white text-black px-10 py-4 uppercase text-sm font-bold tracking-widest hover:bg-gray-200 transition-colors duration-300"
              >
                Book Your Appointment
              </motion.div>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* The Experience */}
      <section id="experience" className="py-24 bg-neutral-900 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              {...fadeIn}
              className="relative"
            >
              <div className="absolute -inset-4 border border-white/10 translate-x-4 translate-y-4 hidden md:block"></div>
              <img
                src="/images/13.jpeg"
                alt="Barber Experience"
                className="relative w-full h-[500px] object-cover grayscale hover:grayscale-0 transition-all duration-700"
              />
            </motion.div>

            <motion.div
              {...fadeIn}
              className="space-y-8"
            >
              <div className="w-20 h-1 bg-white"></div>
              <h2 className="text-4xl md:text-5xl font-bold text-white">Quality & <span className="text-gray-400">Precision</span></h2>
              <p className="text-gray-400 text-lg leading-relaxed">
                Located in Birmingham's historic Jewellery Quarter, JQ Barbers offers a modern grooming experience. We combine traditional barbering techniques with contemporary styling to deliver the sharpest cuts in the city.
              </p>
              <p className="text-gray-400 text-lg leading-relaxed">
                Whether you're looking for a classic scissor cut, a fresh skin fade, or a complete beard sculpt, our expert team is dedicated to ensuring you leave looking your absolute best.
              </p>

              <div className="grid grid-cols-2 gap-6 pt-4">
                <div className="flex items-start space-x-3">
                  <div className="p-2 bg-white/10 rounded-full text-white">
                    <Scissors size={20} />
                  </div>
                  <div>
                    <h4 className="text-white font-bold uppercase text-sm tracking-wider">Expert Stylists</h4>
                    <p className="text-gray-500 text-sm mt-1">Skilled in all hair types</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="p-2 bg-white/10 rounded-full text-white">
                    <Clock size={20} />
                  </div>
                  <div>
                    <h4 className="text-white font-bold uppercase text-sm tracking-wider">Efficient Service</h4>
                    <p className="text-gray-500 text-sm mt-1">Book online, skip the wait</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Service Menu */}
      <section id="services" className="py-24 bg-neutral-800 border-y border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-gray-400 text-sm uppercase tracking-[0.2em] mb-3">Our Services</h2>
            <h3 className="text-4xl md:text-5xl font-bold text-white">Price List</h3>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-4xl mx-auto">
            {/* Hair Services */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="bg-neutral-900 p-8 border border-white/5"
            >
              <div className="mb-8 border-b border-white/10 pb-4">
                <h4 className="text-2xl font-bold text-white">Haircuts</h4>
              </div>
              <ul className="space-y-6">
                <li className="flex justify-between items-baseline border-b border-white/5 pb-4">
                  <div>
                    <span className="text-gray-200 font-medium block">Skinfade</span>
                    <span className="text-xs text-gray-500">30min</span>
                  </div>
                  <span className="text-white font-bold text-lg">£21.00</span>
                </li>
                <li className="flex justify-between items-baseline border-b border-white/5 pb-4">
                  <div>
                    <span className="text-gray-200 font-medium block">Classic Haircut</span>
                    <span className="text-xs text-gray-500">25min</span>
                  </div>
                  <span className="text-white font-bold text-lg">£19.00</span>
                </li>
                <li className="flex justify-between items-baseline border-b border-white/5 pb-4">
                  <div>
                    <span className="text-gray-200 font-medium block">Scissor Cut</span>
                    <span className="text-xs text-gray-500">35min</span>
                  </div>
                  <span className="text-white font-bold text-lg">£21.00</span>
                </li>
                <li className="flex justify-between items-baseline border-b border-white/5 pb-4">
                  <div>
                    <span className="text-gray-200 font-medium block">Long Haircut</span>
                    <span className="text-xs text-gray-500">Shoulder length • 40min</span>
                  </div>
                  <span className="text-white font-bold text-lg">£30.00</span>
                </li>
                <li className="flex justify-between items-baseline border-b border-white/5 pb-4">
                  <div>
                    <span className="text-gray-200 font-medium block">Child (U12)</span>
                    <span className="text-xs text-gray-500">25min</span>
                  </div>
                  <span className="text-white font-bold text-lg">£17.00</span>
                </li>
              </ul>
            </motion.div>

            {/* Beard & Packages */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="bg-neutral-900 p-8 border border-white/5"
            >
              <div className="mb-8 border-b border-white/10 pb-4">
                <h4 className="text-2xl font-bold text-white">Beard & Packages</h4>
              </div>
              <ul className="space-y-6">
                <li className="flex justify-between items-baseline border-b border-white/5 pb-4">
                  <div>
                    <span className="text-gray-200 font-medium block">Skin Fade & Beard</span>
                    <span className="text-xs text-gray-500">45min</span>
                  </div>
                  <span className="text-white font-bold text-lg">£32.00</span>
                </li>
                <li className="flex justify-between items-baseline border-b border-white/5 pb-4">
                  <div>
                    <span className="text-gray-200 font-medium block">Classic Haircut & Beard</span>
                    <span className="text-xs text-gray-500">40min</span>
                  </div>
                  <span className="text-white font-bold text-lg">£29.00</span>
                </li>
                <li className="flex justify-between items-baseline border-b border-white/5 pb-4">
                  <div>
                    <span className="text-gray-200 font-medium block">Beard Treatment</span>
                    <span className="text-xs text-gray-500">15min</span>
                  </div>
                  <span className="text-white font-bold text-lg">£15.00</span>
                </li>
                <li className="flex justify-between items-baseline border-b border-white/5 pb-4">
                  <div>
                    <span className="text-gray-200 font-medium block">Full Service Package</span>
                    <span className="text-xs text-gray-500">Facial steam, Haircut, Beard, Hot towel • 1h 15min</span>
                  </div>
                  <span className="text-white font-bold text-lg">£65.00</span>
                </li>
                <li className="flex justify-between items-baseline border-b border-white/5 pb-4">
                  <div>
                    <span className="text-gray-200 font-medium block">Face Wax / Mask</span>
                    <span className="text-xs text-gray-500">Add-on service</span>
                  </div>
                  <span className="text-white font-bold text-lg">£8.00</span>
                </li>
                <li className="flex justify-between items-baseline border-b border-white/5 pb-4">
                  <div>
                    <span className="text-gray-200 font-medium block">Head Wash & Styling</span>
                    <span className="text-xs text-gray-500">10min</span>
                  </div>
                  <span className="text-white font-bold text-lg">£5.00</span>
                </li>
                <li className="flex justify-between items-baseline border-b border-white/5 pb-4">
                  <div>
                    <span className="text-gray-200 font-medium block">Hot Towel</span>
                    <span className="text-xs text-gray-500">5min</span>
                  </div>
                  <span className="text-white font-bold text-lg">£5.00</span>
                </li>
              </ul>
            </motion.div>
          </div>

          <div className="mt-16 text-center">
            <Link
              to="/book"
              className="inline-block bg-white text-black px-8 py-3 uppercase text-sm font-bold tracking-widest hover:bg-gray-200 transition-all duration-300"
            >
              Book Appointment
            </Link>
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section id="gallery" className="py-24 bg-neutral-950 relative border-t border-white/5 overflow-hidden">
        <div className="max-w-[100rem] mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-gray-400 text-sm uppercase tracking-[0.2em] mb-3">Our Work</h2>
            <h3 className="text-4xl md:text-5xl font-bold text-white">Latest Cuts</h3>
          </motion.div>

          {/* Grid Gallery */}
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            {[1, 2, 3, 4, 5, 6, 7, 10, 11, 12].map((num, idx) => (
              <motion.div
                key={num}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.05 * (idx % 4) }}
                className="group relative aspect-square overflow-hidden"
              >
                <img
                  src={`/images/${num}.jpeg`}
                  alt={`Haircut ${num}`}
                  className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <div className="w-12 h-12 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center border border-white/20">
                    <Scissors className="text-white w-5 h-5" />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="mt-16 text-center">
            <a
              href="https://www.instagram.com/jq.barbers/"
              target="_blank"
              rel="noreferrer"
              className="inline-block border border-white text-white px-8 py-3 uppercase text-sm font-bold tracking-widest hover:bg-white hover:text-black transition-all duration-300"
            >
              Follow Our Instagram
            </a>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section id="team" className="py-24 bg-neutral-900 relative border-t border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-gray-400 text-sm uppercase tracking-[0.2em] mb-3">Expert Barbers</h2>
            <h3 className="text-4xl md:text-5xl font-bold text-white">Meet The Team</h3>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 justify-center max-w-4xl mx-auto">
            {staffMembers.map((staff, idx) => (
              <motion.div
                key={staff.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 * (idx + 1) }}
                className="group text-center"
              >
                <Link to={`/team/${staff.id}`} className="block">
                  <div className="relative overflow-hidden mb-6 aspect-[3/4] mx-auto max-w-sm">
                    <img
                      src={staff.image}
                      alt={staff.name}
                      className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6 justify-center">
                      <p className="text-white text-sm">View Profile & Services</p>
                    </div>
                  </div>
                  <h4 className="text-2xl font-bold text-white mb-1 group-hover:text-gray-300 transition-colors">{staff.name}</h4>
                  <p className="text-gray-400 text-sm uppercase tracking-wider">{staff.role}</p>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Reviews / Trust Signals */}
      <section id="reviews" className="py-20 bg-neutral-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="flex justify-center space-x-1 mb-4">
              {[1, 2, 3, 4, 5].map((i) => (
                <Star key={i} className="w-6 h-6 text-yellow-500 fill-current" />
              ))}
            </div>
            <h2 className="text-2xl font-bold text-white uppercase tracking-widest">Top Rated in Birmingham</h2>
            <p className="text-gray-400 mt-2">Over 200 5-Star Reviews on Booksy</p>
          </div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {reviews.map((review, idx) => (
              <motion.div
                key={review.id}
                variants={fadeIn}
                className="bg-neutral-800 p-8 border border-white/5 relative rounded-sm flex flex-col h-full"
              >
                <div className="flex items-center mb-6">
                  <div className="w-10 h-10 rounded-full bg-neutral-700 flex items-center justify-center text-white font-bold mr-3 border border-white/10">
                    {review.author.split(' ').map(n => n[0]).join('')}
                  </div>
                  <div>
                    <div className="flex items-center">
                      <p className="text-white text-sm font-bold uppercase tracking-wider mr-2">{review.author}</p>
                      <CheckCircle2 className="w-3 h-3 text-blue-400" />
                    </div>
                    <p className="text-[10px] text-gray-500 uppercase tracking-widest">Verified Customer</p>
                  </div>
                </div>

                <div className="relative flex-grow">
                  <Quote className="text-white/5 w-8 h-8 absolute -top-2 -left-2" />
                  <p className="text-gray-300 italic mb-6 relative z-10 text-sm leading-relaxed pl-4">"{review.quote}"</p>
                </div>

                <div className="border-t border-white/10 pt-4 mt-auto">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex space-x-0.5">
                      {[...Array(review.rating)].map((_, i) => (
                        <Star key={i} className="w-3 h-3 text-yellow-500 fill-current" />
                      ))}
                    </div>
                    <span className="text-xs text-gray-500">{review.date}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>

          <div className="text-center mt-12">
            <a
              href={BOOKSY_URL}
              target="_blank"
              rel="noreferrer"
              className="text-white border-b border-white pb-1 hover:text-gray-300 transition-colors uppercase tracking-widest text-sm"
            >
              Read all reviews on Booksy
            </a>
          </div>
        </div>
      </section>

      {/* Map & Location Section */}
      <section id="location" className="relative bg-neutral-950 border-t border-white/5">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center py-16 px-4"
          >
            <h2 className="text-gray-400 text-sm uppercase tracking-[0.2em] mb-3">Visit Us</h2>
            <h3 className="text-4xl md:text-5xl font-bold text-white">Find Us</h3>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5">
          {/* Info Card */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-2 bg-neutral-900 p-10 md:p-14 flex flex-col justify-center border-t border-white/5 lg:border-t-0 lg:border-r lg:border-white/5"
          >
            <div className="space-y-8">
              <div>
                <h4 className="text-white text-xs font-bold uppercase tracking-[0.3em] mb-4 flex items-center">
                  <span className="w-6 h-[1px] bg-white/30 mr-3"></span>
                  Address
                </h4>
                <p className="text-gray-300 text-lg leading-relaxed">
                  Unit 6, 166 Warstone Lane<br />
                  Jewellery Quarter<br />
                  Birmingham B18 6NN<br />
                  United Kingdom
                </p>
              </div>

              <div>
                <h4 className="text-white text-xs font-bold uppercase tracking-[0.3em] mb-4 flex items-center">
                  <span className="w-6 h-[1px] bg-white/30 mr-3"></span>
                  Opening Hours
                </h4>
                <ul className="space-y-2 text-gray-400">
                  <li className="flex justify-between">
                    <span>Monday – Saturday</span>
                    <span className="text-white font-medium">09:30 – 19:00</span>
                  </li>
                  <li className="flex justify-between">
                    <span>Sunday</span>
                    <span className="text-white font-medium">09:30 – 18:00</span>
                  </li>
                </ul>
              </div>

              <div className="pt-4">
                <Link
                  to="/book"
                  className="inline-block w-full text-center bg-white text-black px-8 py-4 uppercase text-sm font-bold tracking-widest hover:bg-gray-200 transition-all duration-300"
                >
                  Book Your Visit
                </Link>
                <a
                  href="https://www.google.com/maps/dir//Unit+6,+166+Warstone+Ln,+Birmingham+B18+6NN,+UK"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-block w-full text-center border border-white/20 text-white px-8 py-4 uppercase text-sm font-bold tracking-widest hover:bg-white/10 transition-all duration-300 mt-3"
                >
                  Get Directions
                </a>
              </div>
            </div>
          </motion.div>

          {/* Map Embed */}
          <div className="lg:col-span-3 h-[400px] lg:h-auto min-h-[450px] relative">
            <iframe
              title="JQ Barbers Location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2430.0!2d-1.911!3d52.489!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x4870bc8b1b6b2a5f%3A0x0!2sUnit%206%2C%20166%20Warstone%20Ln%2C%20Birmingham%20B18%206NN%2C%20UK!5e0!3m2!1sen!2suk!4v1709000000000"
              className="absolute inset-0 w-full h-full border-0 grayscale contrast-125 opacity-80 hover:grayscale-0 hover:opacity-100 transition-all duration-700"
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
