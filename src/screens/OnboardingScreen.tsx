import { useState } from 'react';
import { motion, AnimatePresence, PanInfo } from 'framer-motion';
import heroRoad from '../assets/hero-road.jpg';
import onboardingRide from '../assets/onboarding-ride.jpg';
import onboardingCommunity from '../assets/onboarding-community.jpg';

interface OnboardingScreenProps {
  onComplete: () => void;
}

interface Slide {
  image: string;
  title: string;
  subtitle: string;
  body: string;
}

const slides: Slide[] = [
  {
    image: heroRoad,
    title: 'Welcome to BarnaBus',
    subtitle: 'Hope Is On The Way',
    body: 'A faith-based rideshare connecting people with their church community. Because everyone deserves a seat on Sunday.',
  },
  {
    image: onboardingRide,
    title: 'How It Works',
    subtitle: 'Simple. Warm. Connected.',
    body: 'Drivers offer rides. Riders request them. We match you with someone heading to the same service. It\'s that easy.',
  },
  {
    image: onboardingCommunity,
    title: 'Community Beyond Walls',
    subtitle: 'The service doesn\'t end at the door.',
    body: 'It\'s in the car. It\'s on the way. Every ride is an opportunity for encouragement, connection, and hope.',
  },
];

export default function OnboardingScreen({ onComplete }: OnboardingScreenProps) {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(0);

  const goTo = (index: number) => {
    if (index < 0 || index >= slides.length) return;
    setDirection(index > current ? 1 : -1);
    setCurrent(index);
  };

  const handleDragEnd = (_: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    if (info.offset.x < -50) goTo(current + 1);
    else if (info.offset.x > 50) goTo(current - 1);
  };

  const isLast = current === slides.length - 1;

  const variants = {
    enter: (dir: number) => ({ x: dir > 0 ? 300 : -300, opacity: 0 }),
    center: { x: 0, opacity: 1 },
    exit: (dir: number) => ({ x: dir > 0 ? -300 : 300, opacity: 0 }),
  };

  return (
    <div className="fixed inset-0 z-40 flex flex-col bg-deep-charcoal">
      {/* Skip button */}
      <div className="absolute right-4 top-4 z-50">
        <button
          onClick={onComplete}
          className="rounded-full px-4 py-2 text-sm font-medium text-warm-white/60 transition-colors hover:text-warm-white"
        >
          Skip
        </button>
      </div>

      {/* Slide content */}
      <div className="relative flex-1 overflow-hidden">
        <AnimatePresence custom={direction} mode="wait">
          <motion.div
            key={current}
            custom={direction}
            variants={variants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.4, ease: 'easeInOut' }}
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.2}
            onDragEnd={handleDragEnd}
            className="absolute inset-0 flex flex-col cursor-grab active:cursor-grabbing"
          >
            {/* Image area - 55% of screen */}
            <div className="relative h-[55%] w-full overflow-hidden">
              <img
                src={slides[current].image}
                alt={slides[current].title}
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-deep-charcoal" />
            </div>

            {/* Text area */}
            <div className="flex flex-1 flex-col items-center justify-center px-8 pb-8 text-center">
              <motion.p
                className="mb-2 text-sm font-semibold uppercase tracking-widest text-hope-gold-400"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
              >
                {slides[current].subtitle}
              </motion.p>
              <motion.h2
                className="mb-4 font-display text-3xl font-bold text-gradient"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
              >
                {slides[current].title}
              </motion.h2>
              <motion.p
                className="max-w-sm text-base leading-relaxed text-warm-white/80"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
              >
                {slides[current].body}
              </motion.p>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Bottom navigation */}
      <div className="flex items-center justify-between px-8 pb-8">
        {/* Dots */}
        <div className="flex gap-2">
          {slides.map((_, i) => (
            <button
              key={i}
              onClick={() => goTo(i)}
              className={`h-2 rounded-full transition-all duration-300 ${
                i === current
                  ? 'w-8 bg-hope-gold-400'
                  : 'w-2 bg-hope-gold-400/30'
              }`}
            />
          ))}
        </div>

        {/* Next / Get Started button */}
        <motion.button
          onClick={() => (isLast ? onComplete() : goTo(current + 1))}
          className="flex items-center gap-2 rounded-full bg-hope-gold-400 px-6 py-3 font-semibold text-deep-charcoal shadow-lg transition-all hover:shadow-xl"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          {isLast ? 'Get Started' : 'Next'}
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="9 18 15 12 9 6"></polyline>
          </svg>
        </motion.button>
      </div>
    </div>
  );
}
