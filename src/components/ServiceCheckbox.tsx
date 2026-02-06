import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface ServiceCheckboxProps {
  checked: boolean;
  onChange: () => void;
}

/**
 * The signature BarnaBus interaction: A checkbox that triggers a "burst of light/warmth"
 * animation when tapped - representing hope radiating outward as the user commits to
 * attending a service.
 */
export default function ServiceCheckbox({ checked, onChange }: ServiceCheckboxProps) {
  const [showBurst, setShowBurst] = useState(false);

  const handleClick = () => {
    if (!checked) {
      // Only show burst when checking (committing), not when unchecking
      setShowBurst(true);
      setTimeout(() => setShowBurst(false), 800);
    }
    onChange();
  };

  return (
    <button
      onClick={handleClick}
      className="relative w-12 h-12 flex items-center justify-center focus:outline-none"
      aria-label={checked ? 'Remove from plan' : 'Add to plan'}
    >
      {/* Burst effect - multiple expanding rings */}
      <AnimatePresence>
        {showBurst && (
          <>
            {/* Inner burst */}
            <motion.div
              initial={{ scale: 0.5, opacity: 1 }}
              animate={{ scale: 2, opacity: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.6, ease: 'easeOut' }}
              className="absolute inset-0 rounded-full"
              style={{
                background: 'radial-gradient(circle, rgba(212, 168, 75, 0.8) 0%, rgba(212, 168, 75, 0.4) 40%, transparent 70%)',
              }}
            />
            {/* Middle burst */}
            <motion.div
              initial={{ scale: 0.5, opacity: 0.8 }}
              animate={{ scale: 2.5, opacity: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.7, ease: 'easeOut', delay: 0.05 }}
              className="absolute inset-0 rounded-full"
              style={{
                background: 'radial-gradient(circle, rgba(227, 195, 123, 0.6) 0%, transparent 60%)',
              }}
            />
            {/* Outer burst */}
            <motion.div
              initial={{ scale: 0.5, opacity: 0.6 }}
              animate={{ scale: 3, opacity: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.8, ease: 'easeOut', delay: 0.1 }}
              className="absolute inset-0 rounded-full"
              style={{
                background: 'radial-gradient(circle, rgba(250, 248, 245, 0.4) 0%, transparent 50%)',
              }}
            />
            {/* Ring effect */}
            <motion.div
              initial={{ scale: 0.8, opacity: 1 }}
              animate={{ scale: 2.5, opacity: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.6, ease: 'easeOut' }}
              className="absolute inset-1 rounded-full border-2 border-hope-gold-300"
            />
          </>
        )}
      </AnimatePresence>

      {/* Checkbox circle */}
      <motion.div
        className={`relative w-8 h-8 rounded-full border-2 flex items-center justify-center transition-colors ${
          checked
            ? 'bg-hope-gold-400 border-hope-gold-400'
            : 'bg-transparent border-hope-gold-400/50 hover:border-hope-gold-400'
        }`}
        animate={{
          scale: checked ? [1, 1.15, 1] : 1,
        }}
        transition={{ duration: 0.3 }}
      >
        {/* Ambient glow when checked */}
        {checked && (
          <motion.div
            className="absolute inset-0 rounded-full"
            initial={{ opacity: 0 }}
            animate={{
              opacity: [0.4, 0.6, 0.4],
              boxShadow: [
                '0 0 15px rgba(212, 168, 75, 0.4)',
                '0 0 25px rgba(212, 168, 75, 0.6)',
                '0 0 15px rgba(212, 168, 75, 0.4)',
              ],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              repeatType: 'reverse',
            }}
          />
        )}

        {/* Checkmark */}
        <AnimatePresence>
          {checked && (
            <motion.svg
              width="16"
              height="16"
              viewBox="0 0 16 16"
              fill="none"
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0, opacity: 0 }}
              transition={{ duration: 0.2, type: 'spring', stiffness: 500, damping: 25 }}
            >
              <motion.path
                d="M3 8L6.5 11.5L13 5"
                stroke="#1A1714"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.3, delay: 0.1 }}
              />
            </motion.svg>
          )}
        </AnimatePresence>
      </motion.div>
    </button>
  );
}
