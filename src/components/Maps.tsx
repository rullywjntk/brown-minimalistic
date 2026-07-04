import { motion } from 'framer-motion';
import weddingData from '../data/weddingData.json';

export default function Maps() {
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
          Lokasi Acara
        </h2>
        <p className="font-serif font-bold text-xs text-wedding-brown-dark">
          {weddingData.location.venue}
        </p>
        <p className="font-sans text-xs text-wedding-brown-soft max-w-[260px] mx-auto leading-tight">
          {weddingData.location.address}
        </p>
      </motion.div>

      {/* Map Embed Frame */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: false, amount: 0.25 }}
        transition={{ duration: 1.6, delay: 0.4 }}
        className="w-full max-w-[280px] mx-auto bg-white/70 backdrop-blur-sm border border-wedding-gold/20 p-2 rounded-lg shadow-sm"
      >
        <div className="relative w-full h-44 overflow-hidden rounded border border-wedding-gold/10">
          <iframe
            title="Google Maps - Venue Location"
            src={weddingData.location.embedUrl}
            className="w-full h-full border-0"
            allowFullScreen={false}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </div>
      </motion.div>

      {/* Redirection Button & Buffer */}
      <div className="flex flex-col items-center justify-center space-y-8 mb-4">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.25 }}
          transition={{ duration: 1.5, delay: 0.6 }}
          className="flex justify-center"
        >
          <motion.a
            href={weddingData.location.redirectUrl}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-5 py-2 bg-wedding-brown-dark text-wedding-cream hover:bg-wedding-brown-medium transition-colors duration-300 font-sans text-xs tracking-wider uppercase rounded shadow flex items-center justify-center gap-1.5 cursor-pointer z-10"
          >
            <svg
              className="w-3.5 h-3.5 text-wedding-gold-light"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
              />
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
              />
            </svg>
            <span>Petunjuk Lokasi</span>
          </motion.a>
        </motion.div>
      </div>

    </div>
  );
}
