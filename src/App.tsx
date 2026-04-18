import confetti from 'canvas-confetti';
import { Heart, HeartHandshake } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useCallback, useEffect, useRef, useState } from 'react';

export default function App() {
  const [isYesClicked, setIsYesClicked] = useState(false);
  const [noButtonPos, setNoButtonPos] = useState({ x: 0, y: 0 });
  const [noCount, setNoCount] = useState(0);
  const [showHint, setShowHint] = useState(false);
  const noBtnRef = useRef<HTMLButtonElement>(null);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const moveNoButton = useCallback(() => {
    if (!noBtnRef.current) return;

    // Vibrate on mobile
    if (isMobile && typeof navigator.vibrate === 'function') {
      navigator.vibrate(50);
    }

    // Get button dimensions
    const btnWidth = noBtnRef.current.offsetWidth;
    const btnHeight = noBtnRef.current.offsetHeight;

    // Viewport dimensions with some padding
    const maxX = window.innerWidth - btnWidth - 40;
    const maxY = window.innerHeight - btnHeight - 40;

    // Generate random position
    const randomX = Math.max(20, Math.floor(Math.random() * maxX));
    const randomY = Math.max(20, Math.floor(Math.random() * maxY));

    setNoButtonPos({ x: randomX, y: randomY });
    setNoCount((prev) => prev + 1);

    if (isMobile) {
      setShowHint(true);
      setTimeout(() => setShowHint(false), 2000);
    }
  }, [isMobile]);

  const handleYes = () => {
    setIsYesClicked(true);
    const duration = 15 * 1000;
    const animationEnd = Date.now() + duration;
    const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

    const randomInRange = (min: number, max: number) => {
      return Math.random() * (max - min) + min;
    };

    const interval: any = setInterval(function () {
      const timeLeft = animationEnd - Date.now();

      if (timeLeft <= 0) {
        return clearInterval(interval);
      }

      const particleCount = 50 * (timeLeft / duration);
      confetti({
        ...defaults,
        particleCount,
        origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 },
      });
      confetti({
        ...defaults,
        particleCount,
        origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 },
      });
    }, 250);
  };

  return (
    <div className="min-h-screen w-full flex flex-col items-center justify-center p-4 relative overflow-hidden rose-petal-bg select-none">
      <AnimatePresence mode="wait">
        {!isYesClicked ? (
          <motion.div
            key="proposal"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.1 }}
            className="text-center z-10"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              className="font-cursive text-7xl text-[#ff4d6d] mb-2 drop-shadow-lg"
            >
              Love
            </motion.div>
            
            <div className="text-[12px] uppercase tracking-[0.5em] text-[#a4133c] mb-8 font-semibold">
              Always and Forever
            </div>

            <h1 className="font-serif text-6xl md:text-8xl font-bold mb-16 text-[#590d22] drop-shadow-sm px-4">
              Will you marry me?
            </h1>

            <div className="flex gap-8 items-center justify-center min-h-[120px]">
              <motion.button
                whileHover={{ scale: 1.1, backgroundColor: '#ff4d6d' }}
                whileTap={{ scale: 0.9 }}
                onClick={handleYes}
                className="px-14 py-5 bg-[#ff758f] text-white rounded-full text-xl font-bold shadow-[0_10px_30px_rgba(255,77,109,0.3)] hover:shadow-[0_15px_40px_rgba(255,77,109,0.5)] transition-all cursor-pointer border-none"
              >
                Yes!
              </motion.button>

              <motion.button
                ref={noBtnRef}
                style={{
                  position: noCount > 0 ? 'fixed' : 'static',
                  left: noCount > 0 ? noButtonPos.x : 'auto',
                  top: noCount > 0 ? noButtonPos.y : 'auto',
                }}
                onMouseEnter={!isMobile ? moveNoButton : undefined}
                whileTap={{ scale: 1.2 }}
                onClick={moveNoButton}
                animate={{
                  x: noCount > 0 ? 0 : 0,
                  y: noCount > 0 ? 0 : 0,
                }}
                transition={{
                  type: "spring",
                  stiffness: 400,
                  damping: 10,
                }}
                className="px-10 py-5 bg-white text-[#a4133c] rounded-full text-xl font-bold border-2 border-[#ffb3c1] shadow-lg cursor-pointer whitespace-nowrap active:bg-rose-100 transition-colors"
              >
                No
              </motion.button>
            </div>

            {showHint && (
              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="mt-12 text-[#ff4d6d] font-cursive text-4xl"
              >
                You can't say no to love! 😉
              </motion.p>
            )}
          </motion.div>
        ) : (
          <motion.div
            key="success"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1 }}
            className="text-center z-10 w-full max-w-4xl px-4 flex flex-col items-center justify-center"
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ 
                type: "spring",
                stiffness: 50,
                damping: 20,
                delay: 0.2 
              }}
              className="relative w-full mb-12 flex justify-center"
            >
              <div className="absolute inset-0 bg-[#ff4d6d]/10 blur-[100px] rounded-full -z-10 animate-pulse" />
              
              <motion.div
                initial={{ scale: 0, rotate: -45 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ type: "spring", delay: 1, stiffness: 200 }}
                className="bg-white text-[#ff4d6d] p-8 rounded-full shadow-2xl z-20 border-4 border-[#ffb3c1]"
              >
                 <HeartHandshake className="w-24 h-24" />
              </motion.div>
            </motion.div>

            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.6 }}
            >
              <div className="font-cursive text-5xl text-[#ff4d6d] mb-4">
                Happily ever after...
              </div>
              <h2 className="font-serif text-6xl md:text-8xl text-[#590d22] mb-6 font-bold tracking-tight">
                She said YES!
              </h2>
              <p className="text-[#a4133c]/60 text-lg font-medium italic">
                Our adventure begins today
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Rose Petals & Heart Balloons */}
      <div className="fixed inset-0 pointer-events-none z-0">
        {[...Array(30)].map((_, i) => (
          <motion.div
            key={`petal-${i}`}
            initial={{
              x: Math.random() * (typeof window !== 'undefined' ? window.innerWidth : 1000),
              y: window.innerHeight + 100,
              rotate: Math.random() * 360,
              scale: Math.random() * 0.3 + 0.2,
              opacity: 0,
            }}
            animate={{
              y: -200,
              x: (Math.random() - 0.5) * 200 + (Math.random() * window.innerWidth),
              rotate: Math.random() * 720,
              opacity: [0, 0.6, 0],
            }}
            transition={{
              duration: Math.random() * 15 + 10,
              repeat: Infinity,
              delay: Math.random() * 20,
              ease: "linear",
            }}
            className="absolute"
          >
            {/* Simple rose petal SVG shape */}
            <svg width="100" height="100" viewBox="0 0 100 100">
               <path d="M50 0 C20 0 0 30 0 50 C0 80 30 100 50 100 C70 100 100 80 100 50 C100 30 80 0 50 0" fill="#ff758f" />
            </svg>
          </motion.div>
        ))}

        {[...Array(15)].map((_, i) => (
          <motion.div
            key={`balloon-${i}`}
            initial={{
              x: Math.random() * (typeof window !== 'undefined' ? window.innerWidth : 1000),
              y: window.innerHeight + 100,
              scale: Math.random() * 0.5 + 0.5,
              opacity: 0,
            }}
            animate={{
              y: -200,
              x: [null, (Math.random() - 0.5) * 100 + (Math.random() * window.innerWidth)],
              opacity: [0, 0.8, 0],
            }}
            transition={{
              duration: Math.random() * 12 + 8,
              repeat: Infinity,
              delay: Math.random() * 30,
            }}
            className="absolute flex flex-col items-center"
          >
            <div className="relative">
              <Heart className="w-12 h-12 text-[#ff4d6d] fill-[#ff4d6d]" />
              <div className="w-0.5 h-16 bg-[#ffb3c1] absolute top-[90%] left-1/2 -translate-x-1/2" />
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
