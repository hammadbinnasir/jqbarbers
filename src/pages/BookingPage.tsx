import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowLeft, Clock, Scissors, Calendar as CalendarIcon, User, CheckCircle2, ChevronRight, ChevronLeft } from 'lucide-react';
import { staffMembers } from '../data/staff';

const steps = ['Service', 'Barber', 'Date & Time', 'Details'];

// Extract unique services from all staff
const allServices = Array.from(new Set(staffMembers.flatMap(s => s.services.map(srv => srv.name))));

// Generate next 14 days
const generateDates = () => {
    const dates = [];
    const today = new Date();
    for (let i = 0; i < 14; i++) {
        const d = new Date(today);
        d.setDate(today.getDate() + i);
        dates.push(d);
    }
    return dates;
};

const availableDates = generateDates();
const availableTimes = ['10:00 AM', '10:30 AM', '11:00 AM', '11:30 AM', '12:00 PM', '1:00 PM', '1:30 PM', '2:00 PM', '3:00 PM', '4:00 PM', '5:00 PM'];

const isTimePassed = (timeStr: string, selectedDate: Date) => {
    const now = new Date();
    const todayStr = now.toDateString();
    const selectedDateStr = selectedDate.toDateString();

    if (selectedDateStr !== todayStr) {
        return false;
    }

    const [time, period] = timeStr.split(' ');
    let [hours, minutes] = time.split(':').map(Number);

    if (period === 'PM' && hours !== 12) hours += 12;
    if (period === 'AM' && hours === 12) hours = 0;

    const slotTime = new Date(now);
    slotTime.setHours(hours, minutes, 0, 0);

    return slotTime <= now;
};

export default function BookingPage() {
    const [searchParams] = useSearchParams();
    const preselectedBarber = searchParams.get('barber');

    const [currentStep, setCurrentStep] = useState(0);

    // Form State
    const [selectedService, setSelectedService] = useState('');
    const [selectedBarber, setSelectedBarber] = useState(preselectedBarber || '');
    const [selectedDate, setSelectedDate] = useState<Date | null>(null);
    const [selectedTime, setSelectedTime] = useState('');
    const [details, setDetails] = useState({ name: '', email: '', phone: '' });

    const isStepValid = () => {
        switch (currentStep) {
            case 0: return selectedService !== '';
            case 1: return selectedBarber !== '';
            case 2: return selectedDate !== null && selectedTime !== '';
            case 3: return details.name !== '' && details.phone !== '';
            default: return true;
        }
    };

    // Scroll to top when step changes for mobile-first experience
    React.useEffect(() => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }, [currentStep]);

    const nextStep = () => {
        if (isStepValid() && currentStep < steps.length) {
            if (currentStep === 0 && preselectedBarber) {
                // Automatically skip the Barber Selection logic
                setCurrentStep(2);
            } else {
                setCurrentStep(s => s + 1);
            }
        }
    };

    const prevStep = () => {
        if (currentStep > 0) {
            if (currentStep === 2 && preselectedBarber) {
                // Skip back over the Barber Selection logic back to Service
                setCurrentStep(0);
            } else {
                setCurrentStep(s => s - 1);
            }
        }
    };

    const handleBooking = (e: React.FormEvent) => {
        e.preventDefault();
        nextStep(); // Go to success screen (step 4)
    };

    return (
        <div className="min-h-screen bg-neutral-950 text-gray-100 font-sans pt-24 pb-12">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">

                {/* Header */}
                <div className="mb-12 text-center">
                    <h1 className="text-4xl md:text-5xl font-bold text-white mb-4 tracking-tight">Book Appointment</h1>
                    <p className="text-gray-400">Reserve your spot at JQ Barbers</p>
                </div>

                {/* Progress Bar */}
                {currentStep < 4 && (
                    <div className="mb-12 relative">
                        <div className="flex justify-between items-center mb-2">
                            {steps.map((step, idx) => (
                                <div key={idx} className={`text-xs font-bold tracking-widest uppercase ${idx <= currentStep ? 'text-white' : 'text-gray-600'}`}>
                                    {step}
                                </div>
                            ))}
                        </div>
                        <div className="h-1 bg-white/10 w-full relative">
                            <motion.div
                                className="absolute top-0 left-0 h-full bg-white"
                                initial={{ width: '0%' }}
                                animate={{ width: `${(currentStep / (steps.length - 1)) * 100}%` }}
                                transition={{ duration: 0.3 }}
                            />
                        </div>
                    </div>
                )}

                {/* Main Content Area */}
                <div className="bg-neutral-900 border border-white/5 p-6 md:p-10 shadow-2xl relative overflow-hidden min-h-[500px]">
                    <AnimatePresence mode="wait">

                        {/* STEP 1: SERVICE */}
                        {currentStep === 0 && (
                            <motion.div
                                key="step1"
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -20 }}
                                className="space-y-6"
                            >
                                <h2 className="text-2xl font-bold text-white mb-6 flex items-center">
                                    <Scissors className="mr-3 w-6 h-6 text-gray-400" />
                                    Select Service
                                </h2>
                                <div className="grid gap-4">
                                    {allServices.map((service, idx) => (
                                        <button
                                            key={idx}
                                            onClick={() => setSelectedService(service)}
                                            className={`flex justify-between items-center p-5 border text-left transition-all duration-300 ${selectedService === service
                                                ? 'border-white bg-white/10'
                                                : 'border-white/10 hover:border-white/30 cursor-pointer'
                                                }`}
                                        >
                                            <span className="font-medium text-lg text-white">{service}</span>
                                            <div className={`w-6 h-6 rounded-full border flex items-center justify-center ${selectedService === service ? 'border-white bg-white text-black' : 'border-gray-500'}`}>
                                                {selectedService === service && <CheckCircle2 className="w-4 h-4" />}
                                            </div>
                                        </button>
                                    ))}
                                </div>
                            </motion.div>
                        )}

                        {/* STEP 2: BARBER */}
                        {currentStep === 1 && (
                            <motion.div
                                key="step2"
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -20 }}
                                className="space-y-6"
                            >
                                <h2 className="text-2xl font-bold text-white mb-6 flex items-center">
                                    <User className="mr-3 w-6 h-6 text-gray-400" />
                                    Select Professional
                                </h2>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <button
                                        onClick={() => setSelectedBarber('Any')}
                                        className={`flex items-center p-4 border transition-all duration-300 ${selectedBarber === 'Any' ? 'border-white bg-white/10' : 'border-white/10 hover:border-white/30 cursor-pointer'
                                            }`}
                                    >
                                        <div className="w-16 h-16 rounded-full bg-neutral-800 flex items-center justify-center mr-4">
                                            <User className="text-gray-400" />
                                        </div>
                                        <div className="text-left">
                                            <span className="block font-bold text-white text-lg">Anyone Available</span>
                                            <span className="text-sm text-gray-500">Maximum flexibility</span>
                                        </div>
                                    </button>

                                    {staffMembers.map((staff, idx) => (
                                        <button
                                            key={idx}
                                            onClick={() => setSelectedBarber(staff.name)}
                                            className={`flex items-center p-4 border transition-all duration-300 ${selectedBarber === staff.name ? 'border-white bg-white/10' : 'border-white/10 hover:border-white/30 cursor-pointer'
                                                }`}
                                        >
                                            <img src={staff.image} alt={staff.name} className="w-16 h-16 rounded-full object-cover mr-4 grayscale" />
                                            <div className="text-left">
                                                <span className="block font-bold text-white text-lg">{staff.name}</span>
                                                <span className="text-sm text-gray-500">{staff.role}</span>
                                            </div>
                                        </button>
                                    ))}
                                </div>
                            </motion.div>
                        )}

                        {/* STEP 3: DATE & TIME */}
                        {currentStep === 2 && (
                            <motion.div
                                key="step3"
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -20 }}
                                className="space-y-8"
                            >
                                <h2 className="text-2xl font-bold text-white mb-6 flex items-center">
                                    <CalendarIcon className="mr-3 w-6 h-6 text-gray-400" />
                                    Select Date & Time
                                </h2>

                                <div>
                                    <h3 className="text-sm uppercase tracking-widest text-gray-400 mb-4">Date</h3>
                                    <div className="flex overflow-x-auto pb-4 space-x-3 scrollbar-hide">
                                        {availableDates.map((date, idx) => {
                                            const isSelected = selectedDate?.toDateString() === date.toDateString();
                                            return (
                                                <button
                                                    key={idx}
                                                    onClick={() => {
                                                        setSelectedDate(date);
                                                        setSelectedTime('');
                                                    }}
                                                    className={`flex-shrink-0 w-20 h-24 flex flex-col items-center justify-center border transition-all duration-300 ${isSelected ? 'bg-white text-black border-white' : 'border-white/10 text-white hover:border-white/30'
                                                        }`}
                                                >
                                                    <span className={`text-xs uppercase font-bold tracking-widest mb-1 ${isSelected ? 'text-gray-600' : 'text-gray-400'}`}>
                                                        {date.toLocaleDateString('en-US', { weekday: 'short' })}
                                                    </span>
                                                    <span className="text-2xl font-bold">
                                                        {date.getDate()}
                                                    </span>
                                                    <span className={`text-xs ${isSelected ? 'text-gray-600' : 'text-gray-500'}`}>
                                                        {date.toLocaleDateString('en-US', { month: 'short' })}
                                                    </span>
                                                </button>
                                            );
                                        })}
                                    </div>
                                </div>

                                {selectedDate && (
                                    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
                                        <h3 className="text-sm uppercase tracking-widest text-gray-400 mb-4 flex items-center">
                                            <Clock className="w-4 h-4 mr-2" /> Time
                                        </h3>

                                        {availableTimes.filter(time => !isTimePassed(time, selectedDate)).length === 0 ? (
                                            <div className="p-8 border border-white/10 bg-white/5 text-center">
                                                <Clock className="w-12 h-12 text-gray-600 mx-auto mb-4 opacity-50" />
                                                <p className="text-gray-400 font-medium">No more appointments left for today.</p>
                                                <p className="text-sm text-gray-600 mt-1">Please select another date above.</p>
                                            </div>
                                        ) : (
                                            <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-3">
                                                {availableTimes.map((time, idx) => {
                                                    const isPassed = selectedDate && isTimePassed(time, selectedDate);
                                                    return (
                                                        <button
                                                            key={idx}
                                                            disabled={isPassed}
                                                            onClick={() => setSelectedTime(time)}
                                                            className={`py-3 px-2 border text-center font-bold text-sm transition-all duration-300 ${selectedTime === time
                                                                ? 'bg-white text-black border-white'
                                                                : isPassed
                                                                    ? 'hidden' // Hide passed times to avoid confusion
                                                                    : 'border-white/10 text-white hover:border-white/30 cursor-pointer'
                                                                }`}
                                                        >
                                                            {time}
                                                        </button>
                                                    );
                                                })}
                                            </div>
                                        )}
                                    </motion.div>
                                )}
                            </motion.div>
                        )}

                        {/* STEP 4: DETAILS */}
                        {currentStep === 3 && (
                            <motion.div
                                key="step4"
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -20 }}
                                className="space-y-6"
                            >
                                <div className="bg-white/5 p-6 mb-8 border border-white/10 flex flex-col md:flex-row md:items-center justify-between">
                                    <div>
                                        <p className="text-sm text-gray-400 uppercase tracking-widest mb-1">Summary</p>
                                        <h3 className="text-xl font-bold text-white">{selectedService} <span className="text-gray-500 font-normal">with</span> {selectedBarber}</h3>
                                        <p className="text-white mt-2">
                                            {selectedDate?.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })} at {selectedTime}
                                        </p>
                                    </div>
                                    <button onClick={() => setCurrentStep(0)} className="text-sm underline text-gray-400 hover:text-white mt-4 md:mt-0">Edit Details</button>
                                </div>

                                <form id="booking-form" onSubmit={handleBooking} className="space-y-5">
                                    <div>
                                        <label className="block text-sm font-bold tracking-widest uppercase text-gray-400 mb-2">Full Name *</label>
                                        <input
                                            type="text"
                                            required
                                            value={details.name}
                                            onChange={e => setDetails({ ...details, name: e.target.value })}
                                            className="w-full bg-neutral-950 border border-white/10 text-white p-4 focus:outline-none focus:border-white transition-colors"
                                            placeholder="John Doe"
                                        />
                                    </div>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                                        <div>
                                            <label className="block text-sm font-bold tracking-widest uppercase text-gray-400 mb-2">Phone Number *</label>
                                            <input
                                                type="tel"
                                                required
                                                value={details.phone}
                                                onChange={e => setDetails({ ...details, phone: e.target.value })}
                                                className="w-full bg-neutral-950 border border-white/10 text-white p-4 focus:outline-none focus:border-white transition-colors"
                                                placeholder="07123 456789"
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-sm font-bold tracking-widest uppercase text-gray-400 mb-2">Email Address</label>
                                            <input
                                                type="email"
                                                value={details.email}
                                                onChange={e => setDetails({ ...details, email: e.target.value })}
                                                className="w-full bg-neutral-950 border border-white/10 text-white p-4 focus:outline-none focus:border-white transition-colors"
                                                placeholder="john@example.com"
                                            />
                                        </div>
                                    </div>
                                </form>
                            </motion.div>
                        )}

                        {/* STEP 5: SUCCESS */}
                        {currentStep === 4 && (
                            <motion.div
                                key="step5"
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                className="text-center py-12"
                            >
                                <div className="w-24 h-24 rounded-full bg-white/10 mx-auto flex items-center justify-center mb-6">
                                    <CheckCircle2 className="w-12 h-12 text-white" />
                                </div>
                                <h2 className="text-4xl font-bold text-white mb-4">Booking Confirmed!</h2>
                                <p className="text-gray-400 text-lg mb-8 max-w-md mx-auto">
                                    Thank you, {details.name}. We have received your booking details and will send you a confirmation message shortly.
                                </p>
                                <div className="bg-white/5 border border-white/10 p-6 inline-block text-left mb-10">
                                    <p className="border-b border-white/10 pb-3 mb-3"><span className="text-gray-500 w-24 inline-block">Service:</span> <strong className="text-white">{selectedService}</strong></p>
                                    <p className="border-b border-white/10 pb-3 mb-3"><span className="text-gray-500 w-24 inline-block">Barber:</span> <strong className="text-white">{selectedBarber}</strong></p>
                                    <p><span className="text-gray-500 w-24 inline-block">Time:</span> <strong className="text-white">{selectedDate?.toLocaleDateString()} at {selectedTime}</strong></p>
                                </div>
                                <br />
                                <Link to="/" className="inline-block bg-white text-black px-10 py-4 uppercase text-sm font-bold tracking-widest hover:bg-gray-200 transition-colors">
                                    Return to Home
                                </Link>
                            </motion.div>
                        )}

                    </AnimatePresence>
                </div>

                {/* Footer Navigation */}
                {currentStep < 4 && (
                    <div className="mt-8 flex justify-between items-center">
                        {currentStep > 0 ? (
                            <button onClick={prevStep} className="flex items-center text-gray-400 hover:text-white uppercase tracking-widest text-xs font-bold transition-colors">
                                <ChevronLeft className="w-4 h-4 mr-2" /> Back
                            </button>
                        ) : <div></div>}

                        <button
                            onClick={currentStep === 3 ? handleBooking : nextStep}
                            disabled={!isStepValid()}
                            className={`flex items-center px-8 py-4 uppercase tracking-widest text-xs font-bold transition-all duration-300 ${isStepValid()
                                ? 'bg-white text-black hover:bg-gray-200 cursor-pointer shadow-[0_0_20px_rgba(255,255,255,0.3)]'
                                : 'bg-white/10 text-gray-500 cursor-not-allowed'
                                }`}
                        >
                            {currentStep === 3 ? 'Confirm Booking' : 'Continue'} <ChevronRight className="w-4 h-4 ml-2" />
                        </button>
                    </div>
                )}

            </div>
        </div>
    );
}
