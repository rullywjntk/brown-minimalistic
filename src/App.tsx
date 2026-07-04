import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import Cover from './components/Cover';
import Brides from './components/Brides';
import Events from './components/Events';
import Maps from './components/Maps';
import Gallery from './components/Gallery';
import waveHeader from './assets/wave_border2.png';
import gununganBg from './assets/gunungan.png';

function App() {
  const [isOpen, setIsOpen] = useState(false);

  const handleOpen = () => {
    setIsOpen(true);
  };

  return (
    <div className="min-h-screen w-full flex justify-center bg-wedding-cream text-wedding-brown-dark selection:bg-wedding-gold/20 selection:text-wedding-brown-dark overflow-hidden">
      <AnimatePresence mode="wait">
        {!isOpen ? (
          <motion.div
            key="cover"
            initial={{ opacity: 1 }}
            exit={{ y: '-100%', opacity: 0 }}
            transition={{ duration: 1.0, ease: [0.25, 1, 0.5, 1] }}
            className="w-full z-50"
          >
            <Cover onOpen={handleOpen} />
          </motion.div>
        ) : (
          <motion.main
            key="content"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.25, 1, 0.5, 1] }}
            className="relative w-full md:max-w-md md:mx-auto md:shadow-2xl h-[100dvh] overflow-y-auto bg-wedding-cream text-wedding-brown-dark snap-y snap-mandatory scroll-smooth select-none scrollbar-none flex flex-col @container"
          >
            {/* Header Wave Border (Fixed at the absolute top of the scroll container) */}
            <div className="absolute top-0 left-0 right-0 rotate-180 translate-y-[-20px] pointer-events-none z-0">
              <img src={waveHeader} alt="" className="w-full object-cover" />
            </div>

            {/* Javanese Gunungan Background Watermark */}
            <div
              className="absolute inset-0 w-[60%] h-[60%] m-auto bg-contain bg-center bg-no-repeat opacity-[0.06] mix-blend-multiply pointer-events-none z-0"
              style={{ backgroundImage: `url(${gununganBg})` }}
            />

            {/* Combined Snapping Sections */}
            <div className="w-full h-full">
              <Brides />
              <Events />
              <Maps />
              <Gallery />
            </div>
          </motion.main>
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;
