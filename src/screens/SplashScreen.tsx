import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import heroRoad from '../assets/hero-road.jpg';

interface SplashScreenProps {
  onComplete: () => void;
}

export default function SplashScreen({ onComplete }: SplashScreenProps) {
  const [phase, setPhase] = useState<'logo' | 'tagline' | 'exit'>('logo');

  useEffect(() => {
    const t1 = setTimeout(() => setPhase('tagline'), 1200);
    const t2 = setTimeout(() => setPhase('exit'), 2800);
    const t3 = setTimeout(onComplete, 3400);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, [onComplete]);

  return (
    <AnimatePresence>
      {phase !== 'exit' && (
        <motion.div
          className="fixed inset-0 z-50 flex flex-col items-center justify-center overflow-hidden"
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6 }}
        >
          {/* Full-bleed background image with warm overlay */}
          <div className="absolute inset-0">
            <img
              src={heroRoad}
              alt=""
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-deep-charcoal/60 via-deep-charcoal/40 to-deep-charcoal/70" />
          </div>

          {/* Golden glow behind logo */}
          <motion.div
            className="absolute w-64 h-64 rounded-full"
            style={{
              background: 'radial-gradient(circle, rgba(212, 168, 75, 0.4) 0%, rgba(212, 168, 75, 0) 70%)',
            }}
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1.5, opacity: 1 }}
            transition={{ duration: 1.5, ease: 'easeOut' }}
          />

          {/* Logo / Brand */}
          <motion.div
            className="relative z-10 flex flex-col items-center"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
          >
            {/* Bus icon */}
            <motion.div
              className="mb-4 flex h-20 w-20 items-center justify-center rounded-2xl bg-hope-gold-400 shadow-lg"
              initial={{ y: -20 }}
              animate={{ y: 0 }}
              transition={{ delay: 0.3, type: 'spring', stiffness: 200 }}
            >
              <svg width="44" height="44" viewBox="0 0 24 24" fill="none" className="text-deep-charcoal">
                <path
                  d="M4 16V8a4 4 0 0 1 4-4h8a4 4 0 0 1 4 4v8m-16 0h16m-16 0a2 2 0 0 0 2 2h2m-4-2v2m16-2a2 2 0 0 1-2 2h-2m4-2v2M8 18h8M7 12h10M7 8h10"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <circle cx="7.5" cy="15.5" r="1" fill="currentColor" />
                <circle cx="16.5" cy="15.5" r="1" fill="currentColor" />
              </svg>
            </motion.div>

            <motion.h1
              className="font-display text-5xl font-bold tracking-tight text-warm-white"
              initial={{ y: 10, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.5, duration: 0.6 }}
            >
              Barna<span className="text-hope-gold-400">Bus</span>
            </motion.h1>
          </motion.div>

          {/* Tagline */}
          <AnimatePresence>
            {phase === 'tagline' && (
              <motion.p
                className="relative z-10 mt-6 font-display text-xl italic tracking-wide text-hope-gold-200"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.5 }}
              >
                Hope Is On The Way
              </motion.p>
            )}
          </AnimatePresence>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
