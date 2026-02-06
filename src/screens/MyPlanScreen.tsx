import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

interface MyPlanScreenProps {
  committedServices: string[];
  toggleService: (serviceId: string) => void;
}

// Same mock data as MainScreen - in production would be shared
const mockServices = [
  {
    id: 'sun-9am',
    name: 'Sunday Morning Service',
    time: '9:00 AM',
    date: new Date(2026, 1, 8, 9, 0),
    type: 'sunday' as const,
    campus: 'Hope Elam',
  },
  {
    id: 'sun-11am',
    name: 'Sunday Late Service',
    time: '11:00 AM',
    date: new Date(2026, 1, 8, 11, 0),
    type: 'sunday' as const,
    campus: 'Hope Elam',
  },
  {
    id: 'wed-7pm',
    name: 'Wednesday Night',
    time: '7:00 PM',
    date: new Date(2026, 1, 11, 19, 0),
    type: 'wednesday' as const,
    campus: 'Hope Elam',
  },
  {
    id: 'mens-group',
    name: "Men's Group",
    time: '6:30 AM',
    date: new Date(2026, 1, 12, 6, 30),
    type: 'special' as const,
    campus: 'Hope Elam',
  },
  {
    id: 'sun-9am-next',
    name: 'Sunday Morning Service',
    time: '9:00 AM',
    date: new Date(2026, 1, 15, 9, 0),
    type: 'sunday' as const,
    campus: 'Hope Elam',
  },
];

interface CountdownTime {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

export default function MyPlanScreen({ committedServices, toggleService }: MyPlanScreenProps) {
  const navigate = useNavigate();
  const [countdown, setCountdown] = useState<CountdownTime | null>(null);

  // Get committed services with their data
  const myServices = mockServices
    .filter((s) => committedServices.includes(s.id))
    .sort((a, b) => a.date.getTime() - b.date.getTime());

  const nextService = myServices[0];

  // Countdown timer
  useEffect(() => {
    if (!nextService) {
      setCountdown(null);
      return;
    }

    const updateCountdown = () => {
      const now = new Date();
      const diff = nextService.date.getTime() - now.getTime();

      if (diff <= 0) {
        setCountdown(null);
        return;
      }

      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((diff % (1000 * 60)) / 1000);

      setCountdown({ days, hours, minutes, seconds });
    };

    updateCountdown();
    const interval = setInterval(updateCountdown, 1000);

    return () => clearInterval(interval);
  }, [nextService]);

  const formatDate = (date: Date) => {
    const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
    return `${days[date.getDay()]}, ${months[date.getMonth()]} ${date.getDate()}`;
  };

  const formatShortDate = (date: Date) => {
    const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    return `${days[date.getDay()]}, ${date.getMonth() + 1}/${date.getDate()}`;
  };

  return (
    <motion.div
      className="fixed inset-0 flex flex-col bg-deep-charcoal"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      {/* Header */}
      <div className="safe-top px-4 pt-4 pb-2">
        <div className="flex items-center gap-4">
          <motion.button
            onClick={() => navigate('/main')}
            className="w-10 h-10 rounded-full glass flex items-center justify-center"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" className="text-hope-gold-400">
              <path
                d="M15 18L9 12L15 6"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </motion.button>
          <div>
            <h1 className="text-2xl font-display font-bold text-gradient">My Plan</h1>
            <p className="text-hope-gold-300/70 text-sm">
              {myServices.length} service{myServices.length !== 1 ? 's' : ''} planned
            </p>
          </div>
        </div>
      </div>

      {/* Main content */}
      <div className="flex-1 overflow-y-auto px-4 py-4">
        {/* Countdown section */}
        {nextService && countdown && (
          <motion.div
            className="rounded-2xl bg-warm-gradient p-6 mb-6 hope-glow"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <p className="text-hope-gold-300/80 text-sm mb-2">Next up</p>
            <h2 className="text-xl font-semibold text-warm-white mb-1">{nextService.name}</h2>
            <p className="text-hope-gold-300 mb-4">
              {formatDate(nextService.date)} at {nextService.time}
            </p>

            {/* Countdown timer */}
            <div className="flex justify-center gap-4">
              {countdown.days > 0 && (
                <CountdownUnit value={countdown.days} label="days" />
              )}
              <CountdownUnit value={countdown.hours} label="hours" />
              <CountdownUnit value={countdown.minutes} label="min" />
              <CountdownUnit value={countdown.seconds} label="sec" />
            </div>
          </motion.div>
        )}

        {/* Services list */}
        {myServices.length > 0 ? (
          <div className="space-y-3">
            <h3 className="text-lg font-semibold text-hope-gold-200 mb-4">Your Journey</h3>
            {myServices.map((service, index) => (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className="relative rounded-2xl glass p-4"
              >
                <div className="flex items-start gap-4">
                  {/* Timeline dot */}
                  <div className="flex flex-col items-center">
                    <div
                      className={`w-4 h-4 rounded-full ${
                        index === 0 ? 'bg-hope-gold-400 hope-glow' : 'bg-hope-gold-400/40'
                      }`}
                    />
                    {index < myServices.length - 1 && (
                      <div className="w-0.5 h-12 bg-hope-gold-400/20 mt-2" />
                    )}
                  </div>

                  {/* Service info */}
                  <div className="flex-1">
                    <h4 className="text-warm-white font-semibold">{service.name}</h4>
                    <p className="text-hope-gold-300/80 text-sm mt-1">
                      {formatShortDate(service.date)} • {service.time}
                    </p>
                    <p className="text-hope-gold-400/60 text-sm mt-0.5">{service.campus}</p>
                  </div>

                  {/* Remove button */}
                  <button
                    onClick={() => toggleService(service.id)}
                    className="p-2 text-hope-gold-400/50 hover:text-hope-gold-400 transition-colors"
                    aria-label="Remove from plan"
                  >
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                      <path
                        d="M18 6L6 18M6 6L18 18"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        ) : (
          /* Empty state */
          <motion.div
            className="flex flex-col items-center justify-center py-16 text-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <div className="relative mb-6">
              <div
                className="absolute inset-0 rounded-full blur-2xl opacity-20"
                style={{
                  background: 'radial-gradient(circle, rgba(212, 168, 75, 0.5) 0%, transparent 70%)',
                  width: '160px',
                  height: '160px',
                  left: '-30px',
                  top: '-30px',
                }}
              />
              <svg
                width="100"
                height="100"
                viewBox="0 0 120 120"
                fill="none"
                className="relative z-10"
              >
                <path
                  d="M60 20L60 40"
                  stroke="#D4A84B"
                  strokeWidth="4"
                  strokeLinecap="round"
                  opacity="0.4"
                />
                <path
                  d="M52 30L68 30"
                  stroke="#D4A84B"
                  strokeWidth="4"
                  strokeLinecap="round"
                  opacity="0.4"
                />
                <path
                  d="M30 60L60 40L90 60V100H30V60Z"
                  stroke="#D4A84B"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  fill="none"
                  opacity="0.4"
                />
              </svg>
            </div>
            <h3 className="text-xl font-display font-semibold text-hope-gold-300 mb-2">
              No services planned yet
            </h3>
            <p className="text-warm-white/60 text-sm mb-6 max-w-xs">
              Browse upcoming services and tap to add them to your journey.
            </p>
            <motion.button
              onClick={() => navigate('/main')}
              className="px-6 py-3 rounded-xl bg-hope-gold-400 text-deep-charcoal font-semibold btn-press"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Browse Services
            </motion.button>
          </motion.div>
        )}
      </div>

      {/* Bottom CTA */}
      {myServices.length > 0 && (
        <div className="px-4 pb-4 safe-bottom">
          <motion.button
            className="w-full py-4 rounded-2xl bg-hope-gold-400 text-deep-charcoal font-semibold text-lg btn-press hope-glow"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            Request a Ride
          </motion.button>
          <p className="text-center text-hope-gold-400/50 text-sm mt-2">
            Coming soon - for demo purposes
          </p>
        </div>
      )}
    </motion.div>
  );
}

// Countdown unit component
function CountdownUnit({ value, label }: { value: number; label: string }) {
  return (
    <div className="flex flex-col items-center">
      <motion.div
        key={value}
        initial={{ scale: 1.1, opacity: 0.5 }}
        animate={{ scale: 1, opacity: 1 }}
        className="w-16 h-16 rounded-xl glass flex items-center justify-center"
      >
        <span className="text-2xl font-display font-bold text-hope-gold-400">
          {String(value).padStart(2, '0')}
        </span>
      </motion.div>
      <span className="text-xs text-hope-gold-300/60 mt-1">{label}</span>
    </div>
  );
}
