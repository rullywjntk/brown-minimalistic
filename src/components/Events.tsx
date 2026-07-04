import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import weddingData from '../data/weddingData.json';

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

export default function Events() {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    const targetDate = new Date(weddingData.events.countdownTarget).getTime();

    const interval = setInterval(() => {
      const now = new Date().getTime();
      const difference = targetDate - now;

      if (difference <= 0) {
        clearInterval(interval);
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
      } else {
        const d = Math.floor(difference / (1000 * 60 * 60 * 24));
        const h = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const m = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
        const s = Math.floor((difference % (1000 * 60)) / 1000);
        setTimeLeft({ days: d, hours: h, minutes: m, seconds: s });
      }
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="w-full h-[100dvh] flex flex-col justify-between py-12 px-6 snap-start flex-shrink-0 relative z-10">
      
      {/* Header Section */}
      <motion.div
        initial={{ opacity: 0, y: -15 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, amount: 0.25 }}
        transition={{ duration: 1.8, ease: [0.25, 1, 0.5, 1], delay: 0.2 }}
        className="text-center space-y-1 mt-6"
      >
        <h2 className="font-serif text-xs font-bold uppercase tracking-widest text-wedding-brown-medium">
          Agenda Acara
        </h2>
        <p className="font-sans text-xs leading-relaxed text-wedding-brown-dark/80 italic max-w-[280px] mx-auto">
          Dengan penuh hormat, kami mengundang Bapak/Ibu/Saudara/i untuk menghadiri momen istimewa kami yang akan diselenggarakan pada:
        </p>
      </motion.div>

      {/* Event Details Content */}
      <div className="flex flex-col items-center justify-center my-auto py-2 space-y-3.5 w-full">
        
        {/* Card 1: Akad Nikah */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: false, amount: 0.25 }}
          transition={{ duration: 1.5, ease: [0.25, 1, 0.5, 1], delay: 0.4 }}
          className="bg-white/70 backdrop-blur-sm border border-wedding-gold/20 p-3 rounded-lg w-full max-w-[280px] shadow-sm space-y-1.5 text-center"
        >
          <h3 className="font-serif text-xs font-bold uppercase tracking-wider text-wedding-gold-dark">
            Akad Nikah
          </h3>
          <div className="h-[1px] w-8 bg-wedding-gold/30 mx-auto"></div>
          
          <div className="space-y-0.5 font-sans text-xs">
            <p className="font-semibold text-wedding-brown-dark">{weddingData.events.akad.date}</p>
            <p className="text-xs text-wedding-brown-medium">{weddingData.events.akad.time}</p>
          </div>

          <div className="space-y-0.5 text-xs">
            <p className="font-serif font-bold text-wedding-brown-dark">{weddingData.events.akad.venue}</p>
            <p className="text-xs text-wedding-brown-soft leading-tight max-w-[210px] mx-auto">
              {weddingData.events.akad.address}
            </p>
          </div>
        </motion.div>

        {/* Card 2: Resepsi Pernikahan */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: false, amount: 0.25 }}
          transition={{ duration: 1.5, ease: [0.25, 1, 0.5, 1], delay: 0.6 }}
          className="bg-white/70 backdrop-blur-sm border border-wedding-gold/20 p-3 rounded-lg w-full max-w-[280px] shadow-sm space-y-1.5 text-center"
        >
          <h3 className="font-serif text-xs font-bold uppercase tracking-wider text-wedding-gold-dark">
            Resepsi Pernikahan
          </h3>
          <div className="h-[1px] w-8 bg-wedding-gold/30 mx-auto"></div>
          
          <div className="space-y-0.5 font-sans text-xs">
            <p className="font-semibold text-wedding-brown-dark">{weddingData.events.resepsi.date}</p>
            <p className="text-xs text-wedding-brown-medium">{weddingData.events.resepsi.time}</p>
          </div>

          <div className="space-y-0.5 text-xs">
            <p className="font-serif font-bold text-wedding-brown-dark">{weddingData.events.resepsi.venue}</p>
            <p className="text-xs text-wedding-brown-soft leading-tight max-w-[210px] mx-auto">
              {weddingData.events.resepsi.address}
            </p>
          </div>
        </motion.div>

        {/* Countdown Timer */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: false, amount: 0.25 }}
          transition={{ duration: 1.6, delay: 0.8 }}
          className="w-full max-w-[280px] space-y-2 mt-1"
        >
          <p className="font-serif text-xs uppercase tracking-widest text-center text-wedding-brown-medium font-bold">
            Menuju Hari Bahagia
          </p>
          
          <div className="grid grid-cols-4 gap-1.5 text-center">
            <div className="bg-white/75 backdrop-blur-sm border border-wedding-gold/25 p-1.5 rounded shadow-sm">
              <span className="block font-serif text-sm font-bold text-wedding-brown-dark">
                {String(timeLeft.days).padStart(2, '0')}
              </span>
              <span className="text-xs scale-90 block uppercase tracking-wider text-wedding-brown-soft">Hari</span>
            </div>
            <div className="bg-white/75 backdrop-blur-sm border border-wedding-gold/25 p-1.5 rounded shadow-sm">
              <span className="block font-serif text-sm font-bold text-wedding-brown-dark">
                {String(timeLeft.hours).padStart(2, '0')}
              </span>
              <span className="text-xs scale-90 block uppercase tracking-wider text-wedding-brown-soft">Jam</span>
            </div>
            <div className="bg-white/75 backdrop-blur-sm border border-wedding-gold/25 p-1.5 rounded shadow-sm">
              <span className="block font-serif text-sm font-bold text-wedding-brown-dark">
                {String(timeLeft.minutes).padStart(2, '0')}
              </span>
              <span className="text-xs scale-90 block uppercase tracking-wider text-wedding-brown-soft">Menit</span>
            </div>
            <div className="bg-white/75 backdrop-blur-sm border border-wedding-gold/25 p-1.5 rounded shadow-sm">
              <span className="block font-serif text-sm font-bold text-wedding-brown-dark">
                {String(timeLeft.seconds).padStart(2, '0')}
              </span>
              <span className="text-xs scale-90 block uppercase tracking-wider text-wedding-brown-soft">Detik</span>
            </div>
          </div>
        </motion.div>

      </div>

      {/* Footer Area */}
      <div className="space-y-4 mb-2 flex flex-col items-center">
        {/* Javanese Tribal/Ornament Divider inside this viewport */}
        <div className="w-full flex justify-center py-2 relative z-10 pointer-events-none">
          <svg className="w-48 h-8 text-wedding-gold" viewBox="0 0 200 30" fill="none" xmlns="http://www.w3.org/2000/svg">
            {/* Center Javanese Gunungan Crest Miniature */}
            <path d="M100 2 L106 14 L102 14 L104 22 L96 22 L98 14 L94 14 Z" fill="currentColor" />
            <circle cx="100" cy="26" r="1.5" fill="currentColor" />
            
            {/* Left wing spiral */}
            <path d="M15 15 C30 5, 55 25, 75 15 C82 11, 88 18, 92 15" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            <path d="M35 13 C45 8, 60 20, 70 13" stroke="currentColor" strokeWidth="1" strokeLinecap="round" opacity="0.5" />
            
            {/* Right wing spiral */}
            <path d="M185 15 C170 5, 145 25, 125 15 C118 11, 112 18, 108 15" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            <path d="M165 13 C155 8, 140 20, 130 13" stroke="currentColor" strokeWidth="1" strokeLinecap="round" opacity="0.5" />
          </svg>
        </div>
      </div>

    </div>
  );
}
