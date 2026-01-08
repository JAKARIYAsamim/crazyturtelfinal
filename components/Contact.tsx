import React, { useState } from 'react';
import Reveal from './Reveal';

const BookingWidget: React.FC = () => {
    const [step, setStep] = useState<'date' | 'time' | 'details' | 'success'>('date');
    const [viewDate, setViewDate] = useState(new Date());
    const [selectedDate, setSelectedDate] = useState<Date | null>(null);
    const [selectedTime, setSelectedTime] = useState<string | null>(null);
    const [details, setDetails] = useState({ name: '', email: '', topic: '' });
    const [isSubmitting, setIsSubmitting] = useState(false);

    const monthNames = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
    const timeSlots = ["09:00 AM", "10:00 AM", "11:30 AM", "01:00 PM", "02:30 PM", "04:00 PM", "05:30 PM"];

    const getDaysInMonth = (date: Date) => new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate();
    const getFirstDayOfMonth = (date: Date) => new Date(date.getFullYear(), date.getMonth(), 1).getDay();

    const changeMonth = (offset: number) => {
        const newDate = new Date(viewDate.getFullYear(), viewDate.getMonth() + offset, 1);
        setViewDate(newDate);
    };

    const handleDateSelect = (day: number) => {
        const date = new Date(viewDate.getFullYear(), viewDate.getMonth(), day);
        setSelectedDate(date);
        setStep('time');
    };

    const handleTimeSelect = (time: string) => {
        setSelectedTime(time);
        setStep('details');
    };

    const handleBooking = (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);
        setTimeout(() => {
            setIsSubmitting(false);
            setStep('success');
        }, 1500);
    };

    const reset = () => {
        setStep('date');
        setSelectedDate(null);
        setSelectedTime(null);
        setDetails({ name: '', email: '', topic: '' });
        setViewDate(new Date());
    };

    const formatDate = (date: Date | null) => {
        if (!date) return '';
        return `${monthNames[date.getMonth()]} ${date.getDate()}, ${date.getFullYear()}`;
    };

    return (
        <div className="bg-[#111]/80 backdrop-blur-md min-h-[600px] p-8 md:p-10 border border-white/10 relative overflow-hidden flex flex-col group transition-colors duration-500 hover:border-white/20">
            <div className="flex items-center justify-between mb-8 relative z-10 h-8">
                 {step !== 'date' && step !== 'success' && (
                     <button onClick={() => setStep(step === 'details' ? 'time' : 'date')} className="text-gray-500 hover:text-brand-lime transition-colors text-xs font-mono uppercase tracking-widest flex items-center gap-2"><span>← Back</span></button>
                 )}
                 <div className="flex gap-2 ml-auto">
                     {['date', 'time', 'details', 'success'].map((s, i) => {
                         const stepIndex = ['date', 'time', 'details', 'success'].indexOf(step);
                         return (<div key={s} className={`w-2 h-2 rounded-full transition-all duration-300 ${stepIndex >= i ? 'bg-brand-lime scale-110' : 'bg-gray-800'}`} />);
                     })}
                 </div>
            </div>

            <div className="flex-grow relative z-10 flex flex-col">
                {step === 'date' && (
                    <div className="animate-fade-in flex flex-col h-full">
                        <div className="mb-6 flex justify-between items-end">
                            <div>
                                <h3 className="text-3xl font-serif italic text-white mb-2">Consultation Slot</h3>
                                <p className="text-gray-500 text-sm font-mono uppercase tracking-wide">{monthNames[viewDate.getMonth()]} {viewDate.getFullYear()}</p>
                            </div>
                            <div className="flex gap-2">
                                <button onClick={() => changeMonth(-1)} className="w-8 h-8 flex items-center justify-center border border-white/20 hover:bg-brand-lime hover:text-white transition-all">‹</button>
                                <button onClick={() => changeMonth(1)} className="w-8 h-8 flex items-center justify-center border border-white/20 hover:bg-brand-lime hover:text-white transition-all">›</button>
                            </div>
                        </div>
                        <div className="grid grid-cols-7 gap-2 mb-2">
                            {['S','M','T','W','T','F','S'].map(d => (<span key={d} className="text-center text-[10px] text-gray-600 font-mono font-bold">{d}</span>))}
                        </div>
                        <div className="grid grid-cols-7 gap-2">
                            {Array.from({ length: getFirstDayOfMonth(viewDate) }).map((_, i) => <div key={`empty-${i}`} />)}
                            {Array.from({ length: getDaysInMonth(viewDate) }, (_, i) => i + 1).map(day => {
                                const isSelected = selectedDate?.getDate() === day && selectedDate?.getMonth() === viewDate.getMonth();
                                return (
                                    <button key={day} onClick={() => handleDateSelect(day)} className={`aspect-square flex items-center justify-center text-sm rounded-sm border transition-all ${isSelected ? 'bg-brand-lime border-brand-lime text-white' : 'border-transparent text-gray-300 hover:border-white/20'}`}>
                                        {day}
                                    </button>
                                );
                            })}
                        </div>
                    </div>
                )}
                {step === 'time' && (
                    <div className="animate-fade-in flex flex-col h-full">
                        <div className="mb-6"><h3 className="text-3xl font-serif italic text-white mb-2">Select Time</h3><p className="text-gray-500 text-sm font-mono uppercase tracking-wide">{formatDate(selectedDate)}</p></div>
                        <div className="grid grid-cols-2 gap-3 overflow-y-auto pr-2 custom-scrollbar">
                            {timeSlots.map(time => (<button key={time} onClick={() => handleTimeSelect(time)} className="py-4 px-4 border border-white/10 bg-white/5 rounded-sm text-sm font-mono text-left hover:border-brand-lime hover:text-brand-lime hover:bg-brand-lime/5 transition-all"><span>{time}</span></button>))}
                        </div>
                    </div>
                )}
                {step === 'details' && (
                    <form onSubmit={handleBooking} className="animate-fade-in flex flex-col h-full">
                        <div className="mb-6"><h3 className="text-3xl font-serif italic text-white mb-2">Your Details</h3></div>
                        <div className="flex flex-col gap-4 mb-6">
                            <input required value={details.name} onChange={e => setDetails({...details, name: e.target.value})} className="w-full bg-white/5 border-b border-white/20 py-3 text-white focus:border-brand-lime focus:outline-none" placeholder="Full Name" />
                            <input required type="email" value={details.email} onChange={e => setDetails({...details, email: e.target.value})} className="w-full bg-white/5 border-b border-white/20 py-3 text-white focus:border-brand-lime focus:outline-none" placeholder="Email Address" />
                            <textarea value={details.topic} onChange={e => setDetails({...details, topic: e.target.value})} className="w-full bg-white/5 border-b border-white/20 py-3 text-white focus:border-brand-lime focus:outline-none resize-none h-20" placeholder="Consultation Objective" />
                        </div>
                        <button type="submit" disabled={isSubmitting} className="w-full py-4 bg-brand-lime text-white font-bold uppercase tracking-widest hover:bg-brand-lime/80 transition-all mt-auto flex items-center justify-center gap-2">
                            {isSubmitting ? "Processing..." : "Confirm Booking"}
                        </button>
                    </form>
                )}
                {step === 'success' && (
                     <div className="animate-fade-in flex flex-col items-center justify-center h-full text-center">
                        <div className="w-20 h-20 rounded-full border border-brand-lime text-brand-lime flex items-center justify-center mb-6"><svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20 6L9 17L4 12" /></svg></div>
                        <h3 className="text-3xl font-serif italic text-white mb-4">Request Received.</h3>
                        <p className="text-gray-400 mb-8 max-w-xs leading-relaxed">The turtles are preparing for your session. Confirmation sent to <span className="text-white">{details.email}</span>.</p>
                        <button onClick={reset} className="px-6 py-3 border border-white/20 hover:bg-white hover:text-black transition-colors text-xs font-mono uppercase tracking-widest">Done</button>
                     </div>
                )}
            </div>
            <div className="absolute top-0 right-0 w-40 h-40 bg-brand-lime/5 blur-[60px] rounded-full pointer-events-none"></div>
            <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)', backgroundSize: '20px 20px' }}></div>
        </div>
    )
}

const Contact: React.FC = () => {
    return (
        <section id="contact" className="bg-[#050505] text-white py-24 md:py-32 px-4 md:px-8 relative z-20 border-t border-white/10 overflow-hidden">
             {/* Simple, high-performance background replacement for the 3D element */}
             <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
                <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_50%_50%,_var(--brand-lime),transparent_70%)]"></div>
                <div className="absolute inset-0 opacity-[0.05]" style={{ backgroundImage: 'linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)', backgroundSize: '60px 60px' }}></div>
                <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-brand-lime/5 rounded-full blur-[120px] animate-pulse"></div>
                <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-brand-lime/10 rounded-full blur-[150px] animate-pulse" style={{ animationDelay: '2s' }}></div>
             </div>

             <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 md:gap-24 relative z-10">
                <Reveal>
                    <div className="flex flex-col gap-8 backdrop-blur-sm p-4 rounded-xl">
                        <div>
                            <div className="inline-block px-3 py-1 border border-brand-lime text-brand-lime rounded-full mb-6 bg-black/50 backdrop-blur-md">
                                <span className="font-mono text-xs uppercase tracking-widest">Get in Touch</span>
                            </div>
                            <h2 className="text-6xl md:text-8xl font-medium tracking-tight leading-none mb-6 drop-shadow-2xl">
                                Let's Stir<br/>The Spoons.
                            </h2>
                            <p className="text-gray-400 text-lg md:text-xl font-sans leading-relaxed max-w-md">
                                Ready to bring your imagination into reality? Book a free consultation slot with our experts and start your journey today.
                            </p>
                        </div>
                    </div>
                </Reveal>

                <Reveal delay={200}>
                    <div className="lg:sticky lg:top-32 h-fit flex flex-col gap-12">
                        <BookingWidget />
                        <div className="grid grid-cols-1 gap-8 border-t border-white/10 pt-8 bg-black/20 backdrop-blur-sm p-6 rounded-b-xl">
                            <div>
                                <span className="font-mono text-xs text-brand-lime uppercase block mb-2 font-bold"></span>
                                <p className="text-lg text-gray-300"><br/></p>
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <span className="font-mono text-xs text-gray-500 uppercase block mb-1">Email</span>
                                    <a href="mailto:info@crazy-turtle.com" className="hover:text-brand-lime transition-colors">info@crazy-turtle.com</a>
                                </div>
                                <div>
                                    <span className="font-mono text-xs text-gray-500 uppercase block mb-1">Phone</span>
                                    <a href="tel:01755944664" className="hover:text-brand-lime transition-colors">01755944664</a>
                                </div>
                            </div>
                        </div>
                    </div>
                </Reveal>
             </div>
        </section>
    )
}

export default Contact;