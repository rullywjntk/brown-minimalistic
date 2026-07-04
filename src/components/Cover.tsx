import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import gununganBg from '../assets/gunungan.png';
import waveHeader from '../assets/wave_border2.png';
import waveFooter from '../assets/wave_border1.png';
import wayangFooter from '../assets/wayang_1.png';
import ChineseClouds from './ChineseClouds';
import weddingData from '../data/weddingData.json';

interface CoverProps {
  onOpen: () => void;
}

export default function Cover({ onOpen }: CoverProps) {
  const [guestName, setGuestName] = useState<string>('');

  // Retrieve guest name from URL query parameter '?to=Name'
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const toParam = params.get('to');
    if (toParam) {
      setGuestName(decodeURIComponent(toParam));
    }
  }, []);

  return (
    <div className="relative w-full md:max-w-md md:mx-auto md:shadow-2xl h-[100dvh] flex flex-col items-center justify-between bg-wedding-cream text-wedding-brown-dark overflow-hidden @container">



      {/* Header Banner Animation */}
      <motion.div
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 0.8 }}
        exit={{ y: -100, opacity: 0 }}
        transition={{ duration: 2.5, ease: [0.25, 1, 0.5, 1] }}
        className="absolute top-0 rotate-180 translate-y-[-25px] pointer-events-none z-10"
      >
        <img src={waveHeader} alt="" />
      </motion.div>

      {/* Header Illustration (Gunungan + Bismillah) Animation */}
      <motion.div
        initial={{ scale: 0.85, opacity: 0, y: -20 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ y: -50, scale: 0.85, opacity: 0 }}
        transition={{ duration: 2.2, ease: [0.25, 1, 0.5, 1], delay: 0.3 }}
        className="absolute top-15 left-0 right-0 flex flex-col items-center justify-center text-center z-10 pointer-events-none"
      >
        <img
          src={gununganBg}
          alt="Gunungan"
          className="w-16 h-16 object-contain opacity-85 drop-shadow-sm mb-1"
        />
        <p className="font-serif tracking-widest text-sm text-wedding-brown-dark/90 select-text">
          بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
        </p>
      </motion.div>

      {/* Main Text Content — centered vertically, fills available space */}
      <div className="text-center z-10 flex flex-col items-center justify-center flex-1 mt-16 mb-4 px-4">

        {/* Name: Rangga (Slide in/out) */}
        <motion.h1
          initial={{ x: -60, opacity: 0 }}
          animate={{ x: -32, opacity: 1 }}
          exit={{ x: -60, opacity: 0 }}
          transition={{ duration: 2.0, ease: [0.25, 1, 0.5, 1], delay: 0.6 }}
          className="font-cursive text-4xl text-wedding-gold"
        >
          {weddingData.couple.groom.shortName}
        </motion.h1>

        {/* Ampersand */}
        <motion.h1
          initial={{ scale: 0.4, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.4, opacity: 0 }}
          transition={{ duration: 1.8, ease: [0.25, 1, 0.5, 1], delay: 0.9 }}
          className="font-cursive text-3xl text-wedding-gold my-1"
        >
          &
        </motion.h1>

        {/* Name: Annisa */}
        <motion.h1
          initial={{ x: 60, opacity: 0 }}
          animate={{ x: 32, opacity: 1 }}
          exit={{ x: 60, opacity: 0 }}
          transition={{ duration: 2.0, ease: [0.25, 1, 0.5, 1], delay: 0.75 }}
          className="font-cursive text-4xl text-wedding-gold"
        >
          {weddingData.couple.bride.shortName}
        </motion.h1>

        {/* Wedding Date Animation */}
        <motion.p
          initial={{ y: 15, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 15, opacity: 0 }}
          transition={{ duration: 2.0, ease: [0.25, 1, 0.5, 1], delay: 1.2 }}
          className="font-serif text-sm tracking-[0.25em] text-wedding-brown-medium font-semibold mt-5 mb-3 select-text"
        >
          {weddingData.events.generalDate}
        </motion.p>

        {/* Guest Name Box Animation */}
        <motion.div
          initial={{ scale: 0.92, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.92, opacity: 0 }}
          transition={{ duration: 2.0, ease: [0.25, 1, 0.5, 1], delay: 1.5 }}
          className="bg-white/70 backdrop-blur-sm border border-wedding-gold/20 p-3 rounded-lg max-w-[210px] w-full shadow-sm my-2"
        >
          <p className="font-serif italic text-[10px] text-wedding-brown-medium mb-1">
            Kepada Yth. Bapak/Ibu/Saudara/i:
          </p>
          <h2 className="font-serif text-sm font-semibold text-wedding-brown-dark min-h-[1.25rem] border-b border-dashed border-wedding-gold/30 pb-1">
            {guestName || 'Tamu Undangan'}
          </h2>
          <p className="font-sans text-[7.5px] tracking-wide text-wedding-brown-soft mt-1">
            *Mohon maaf bila ada kesalahan penulisan nama/gelar
          </p>
        </motion.div>

        {/* Buka Undangan Button Animation */}
        <motion.button
          onClick={onOpen}
          initial={{ y: 25, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 25, opacity: 0 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          transition={{
            y: { duration: 2.0, ease: [0.25, 1, 0.5, 1], delay: 1.8 },
            opacity: { duration: 2.0, delay: 1.8 },
            scale: { duration: 0.2 },
          }}
          className="mt-3 px-5 py-2.5 bg-wedding-brown-dark text-wedding-cream hover:bg-wedding-brown-medium transition-colors duration-300 font-sans text-xs tracking-wider uppercase rounded shadow flex items-center justify-center gap-1.5 cursor-pointer"
        >
          <svg
            className="w-3.5 h-3.5 text-wedding-gold-light animate-bounce"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M3 19v-8.93a2 2 0 01.89-1.664l8-5.333a2 2 0 012.22 0l8 5.333A2 2 0 0121 10.07V19M3 19a2 2 0 002 2h14a2 2 0 002-2M3 19l6.75-4.5M21 19l-6.75-4.5M3 10l6.75 4.5M21 10l-6.75 4.5m0 0l-2.25-1.5a2 2 0 00-2.22 0l-2.25 1.5"
            />
          </svg>
          <span>Buka Undangan</span>
        </motion.button>
      </div>

      <ChineseClouds />

      {/* wayang footer */}
      <motion.div
        initial={{ opacity: 0, rotateZ: -4 }}
        animate={{ opacity: 1, rotateZ: 4 }}
        exit={{ opacity: 0 }}
        transition={{
          opacity: { duration: 2.0, ease: [0.25, 1, 0.5, 1], delay: 1.8 },
          rotateZ: {
            duration: 1.5,
            ease: 'easeInOut',
            repeat: Infinity,
            repeatType: 'mirror',
            delay: 2.0,
          },
        }}
        style={{ transformOrigin: 'bottom center' }}
        className="absolute bottom-0 right-0 w-[20%] translate-x-[-10%] translate-y-[10%] pointer-events-none z-10"
      >
        <img
          src={wayangFooter}
          alt=""
          style={{ filter: 'grayscale(1) brightness(0) invert(21%) sepia(21%) saturate(983%) hue-rotate(334deg) brightness(94%) contrast(92%)' }}
        />
      </motion.div>

      {/* Footer Banner Animation */}
      <motion.div
        initial={{ y: 80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 100, opacity: 0 }}
        transition={{ duration: 2.5, ease: [0.25, 1, 0.5, 1] }}
        className="absolute bottom-0 translate-y-[50px] pointer-events-none z-10"
      >
        <img src={waveFooter} alt="" />
      </motion.div>

    </div>
  );
}
