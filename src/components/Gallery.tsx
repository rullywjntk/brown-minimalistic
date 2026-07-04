import { motion } from 'framer-motion';
import waveFooter from '../assets/wave_border1.png';
import gallery1 from '../assets/gallery1.png';
import gallery2 from '../assets/gallery2.png';
import gallery3 from '../assets/gallery3.png';
import gallery4 from '../assets/gallery4.png';

export default function Gallery() {
  const images = [gallery1, gallery2, gallery3, gallery4];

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
          Galeri Momen
        </h2>
        <p className="font-sans text-xs text-wedding-brown-soft leading-relaxed max-w-[280px] mx-auto">
          Kisah bahagia kami yang terabadikan dalam lembaran gambar hangat penuh kenangan.
        </p>
      </motion.div>

      {/* Grid Images Content */}
      <div className="grid grid-cols-2 gap-3 w-full max-w-[290px] mx-auto my-auto py-4">
        {images.map((img, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: false, amount: 0.25 }}
            whileHover={{ scale: 1.04, transition: { duration: 0.2 } }}
            transition={{
              opacity: { duration: 1.5, delay: 0.3 + index * 0.15 },
              scale: { duration: 1.5, ease: [0.25, 1, 0.5, 1], delay: 0.3 + index * 0.15 },
            }}
            className="relative aspect-square w-full overflow-hidden rounded-lg border border-wedding-gold/20 shadow-sm bg-wedding-cream-dark cursor-pointer group"
          >
            <img
              src={img}
              alt={`Wedding Gallery ${index + 1}`}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
          </motion.div>
        ))}
      </div>

      {/* Footer Area with Quote and Wave Footer */}
      <div className="space-y-4 mb-2 flex flex-col items-center">
        {/* Quote */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 0.8 }}
          viewport={{ once: false, amount: 0.25 }}
          transition={{ duration: 1.8, delay: 0.8 }}
          className="text-center z-10"
        >
          <p className="font-cursive text-base text-wedding-gold">Terima kasih atas doa restu Anda</p>
        </motion.div>
      </div>

      {/* Wave Footer (Fixed at the absolute bottom of the entire scroll flow) */}
      <motion.div
        initial={{ y: 80, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        viewport={{ once: false, amount: 0.25 }}
        transition={{ duration: 2.2, ease: [0.25, 1, 0.5, 1] }}
        className="absolute bottom-0 left-0 right-0 translate-y-[50px] pointer-events-none z-0"
      >
        <img src={waveFooter} alt="" className="w-full object-cover" />
      </motion.div>

    </div>
  );
}
