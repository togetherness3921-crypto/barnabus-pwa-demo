import { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import ServiceCheckbox from '../components/ServiceCheckbox';

interface MainScreenProps {
  selectedCampus: string;
  setCampus: (campus: string) => void;
  committedServices: string[];
  toggleService: (serviceId: string) => void;
}

// Mock data for Hope Church services
const mockServices = [
  {
    id: 'sun-9am',
    name: 'Sunday Morning Service',
    time: '9:00 AM',
    date: new Date(2026, 1, 8, 9, 0), // Feb 8, 2026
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
    date: new Date(2026, 1, 11, 19, 0), // Feb 11, 2026
    type: 'wednesday' as const,
    campus: 'Hope Elam',
  },
  {
    id: 'mens-group',
    name: "Men's Group",
    time: '6:30 AM',
    date: new Date(2026, 1, 12, 6, 30), // Feb 12, 2026
    type: 'special' as const,
    campus: 'Hope Elam',
  },
  {
    id: 'sun-9am-next',
    name: 'Sunday Morning Service',
    time: '9:00 AM',
    date: new Date(2026, 1, 15, 9, 0), // Feb 15, 2026
    type: 'sunday' as const,
    campus: 'Hope Elam',
  },
];

const campuses = ['Hope Elam', 'Hope Downtown', 'Hope Ankeny', 'Hope West Des Moines'];

export default function MainScreen({
  selectedCampus,
  setCampus,
  committedServices,
  toggleService,
}: MainScreenProps) {
  const navigate = useNavigate();
  const [showCampusDropdown, setShowCampusDropdown] = useState(false);

  const filteredServices = mockServices.filter(s => s.campus === selectedCampus);
  const committedCount = committedServices.length;

  const formatDate = (date: Date) => {
    const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    return `${days[date.getDay()]}, ${months[date.getMonth()]} ${date.getDate()}`;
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
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-display font-bold text-gradient">BarnaBus</h1>
            <p className="text-hope-gold-300/70 text-sm">Plan your journey</p>
          </div>

          {/* My Plan button */}
          <motion.button
            onClick={() => navigate('/my-plan')}
            className="relative px-4 py-2 rounded-xl bg-hope-gold-400/20 border border-hope-gold-400/40"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <span className="text-hope-gold-300 font-medium">My Plan</span>
            {committedCount > 0 && (
              <motion.span
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="absolute -top-2 -right-2 w-5 h-5 rounded-full bg-hope-gold-400 text-deep-charcoal text-xs font-bold flex items-center justify-center"
              >
                {committedCount}
              </motion.span>
            )}
          </motion.button>
        </div>

        {/* Campus Selector */}
        <div className="mt-4 relative">
          <button
            onClick={() => setShowCampusDropdown(!showCampusDropdown)}
            className="w-full flex items-center justify-between px-4 py-3 rounded-xl glass"
          >
            <div className="flex items-center gap-3">
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                className="text-hope-gold-400"
              >
                <path
                  d="M12 2L3 9V22H21V9L12 2Z"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M12 2V8"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
                <path
                  d="M9 6H15"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>
              <span className="text-warm-white font-medium">{selectedCampus}</span>
            </div>
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              className={`text-hope-gold-400 transition-transform ${showCampusDropdown ? 'rotate-180' : ''}`}
            >
              <path
                d="M6 9L12 15L18 9"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>

          {/* Dropdown */}
          {showCampusDropdown && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="absolute top-full left-0 right-0 mt-2 z-50 rounded-xl glass overflow-hidden"
            >
              {campuses.map((campus) => (
                <button
                  key={campus}
                  onClick={() => {
                    setCampus(campus);
                    setShowCampusDropdown(false);
                  }}
                  className={`w-full px-4 py-3 text-left transition-colors ${
                    campus === selectedCampus
                      ? 'bg-hope-gold-400/20 text-hope-gold-300'
                      : 'text-warm-white/80 hover:bg-white/5'
                  }`}
                >
                  {campus}
                </button>
              ))}
            </motion.div>
          )}
        </div>
      </div>

      {/* Main content area */}
      <div className="flex-1 flex flex-col lg:flex-row overflow-hidden">
        {/* Service list */}
        <div className="flex-1 overflow-y-auto px-4 py-4">
          <h2 className="text-lg font-semibold text-hope-gold-200 mb-4">Upcoming Services</h2>

          <div className="space-y-3">
            {filteredServices.map((service, index) => (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="relative rounded-2xl glass p-4 overflow-hidden"
              >
                {/* Background glow when committed */}
                {committedServices.includes(service.id) && (
                  <motion.div
                    className="absolute inset-0 bg-warm-gradient opacity-50"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 0.5 }}
                  />
                )}

                <div className="relative flex items-center gap-4">
                  {/* Checkbox */}
                  <ServiceCheckbox
                    checked={committedServices.includes(service.id)}
                    onChange={() => toggleService(service.id)}
                  />

                  {/* Service info */}
                  <div className="flex-1">
                    <h3 className="text-warm-white font-semibold">{service.name}</h3>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="text-hope-gold-300 text-sm">{formatDate(service.date)}</span>
                      <span className="text-hope-gold-400/50">•</span>
                      <span className="text-hope-gold-300/70 text-sm">{service.time}</span>
                    </div>
                  </div>

                  {/* Service type badge */}
                  <div
                    className={`px-3 py-1 rounded-full text-xs font-medium ${
                      service.type === 'sunday'
                        ? 'bg-hope-gold-400/20 text-hope-gold-300'
                        : service.type === 'wednesday'
                        ? 'bg-hope-blue-400/20 text-hope-blue-300'
                        : 'bg-white/10 text-warm-white/70'
                    }`}
                  >
                    {service.type === 'sunday'
                      ? 'Sunday'
                      : service.type === 'wednesday'
                      ? 'Midweek'
                      : 'Special'}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Empty state */}
          {filteredServices.length === 0 && (
            <div className="text-center py-12">
              <p className="text-warm-white/50">No services found for this campus.</p>
            </div>
          )}
        </div>

        {/* Map placeholder (visible on larger screens) */}
        <div className="hidden lg:flex flex-1 items-center justify-center bg-gradient-to-br from-hope-gold-900/20 to-hope-blue-900/20 m-4 rounded-2xl">
          <div className="text-center">
            <svg
              width="80"
              height="80"
              viewBox="0 0 24 24"
              fill="none"
              className="mx-auto text-hope-gold-400/40 mb-4"
            >
              <path
                d="M12 2C8.13 2 5 5.13 5 9C5 14.25 12 22 12 22C12 22 19 14.25 19 9C19 5.13 15.87 2 12 2Z"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <circle cx="12" cy="9" r="3" stroke="currentColor" strokeWidth="2" />
            </svg>
            <p className="text-hope-gold-400/60 font-medium">Map View</p>
            <p className="text-warm-white/40 text-sm mt-1">Coming soon</p>
          </div>
        </div>
      </div>

      {/* Bottom safe area */}
      <div className="safe-bottom" />
    </motion.div>
  );
}
