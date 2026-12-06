import { createContext, useContext } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';

const defaultFarmProfile = {
  farmerName: 'Rajesh Patil (Demo)',
  farmName: 'Sahyadri Green Valley Farm',
  location: 'Nashik, Maharashtra',
  state: 'Maharashtra',
  district: 'Nashik',
  landArea: 4.5,
  areaUnit: 'acre',
  soilType: 'Black Cotton (Vertisol)',
  primaryCrop: 'Tomato',
  secondaryCrops: ['Onion', 'Wheat'],
  irrigationMethod: 'Drip Irrigation',
  season: 'Rabi',
  registeredFarmsCount: 2,
};

const defaultCalendarEvents = [
  {
    id: 'cal-1',
    title: 'Drip Irrigation Check - Plot A',
    type: 'Irrigation',
    date: '2026-12-08',
    crop: 'Tomato',
    notes: 'Inspect emitters and pressure gauge (Demo reminder).',
  },
  {
    id: 'cal-2',
    title: 'Sticky Trap Monitoring',
    type: 'Monitoring',
    date: '2026-12-10',
    crop: 'Tomato',
    notes: 'Count whitefly & thrips traps per ICAR-NCIPM scouting guide.',
  },
  {
    id: 'cal-3',
    title: 'Basal Compost Top-up',
    type: 'Fertilizer',
    date: '2026-12-14',
    crop: 'Onion',
    notes: 'Based on soil health card demo profile.',
  },
  {
    id: 'cal-4',
    title: 'Harvest Readiness Inspection',
    type: 'Harvest',
    date: '2026-12-22',
    crop: 'Tomato',
    notes: 'Check grading crates and local mandi transport.',
  },
];

const defaultNotifications = [
  {
    id: 'notif-1',
    category: 'Weather Alert',
    title: 'Demo: Light evening wind & dew advisory',
    message: 'Sample forecast indicates 72% night humidity in Nashik demo zone. Inspect lower canopy leaves.',
    time: 'Today, 08:30 AM',
    read: false,
    severity: 'warning',
  },
  {
    id: 'notif-2',
    category: 'Calendar Reminder',
    title: 'Drip Irrigation Check scheduled',
    message: 'Scheduled maintenance for Plot A (Tomato) on 2026-12-08.',
    time: 'Today, 07:00 AM',
    read: false,
    severity: 'info',
  },
  {
    id: 'notif-3',
    category: 'Market Update',
    title: 'Demo Mandi Trend: Tomato modal rate steady',
    message: 'Sample AGMARKNET-style reference shows Lasalgaon/Nashik demo rates updated.',
    time: 'Yesterday',
    read: true,
    severity: 'success',
  },
  {
    id: 'notif-4',
    category: 'Crop Health',
    title: 'Weekly Scouting Reminder',
    message: 'Upload leaf photos to AI Crop Doctor if spotting or curling appears.',
    time: '2 days ago',
    read: true,
    severity: 'info',
  },
];

const FarmContext = createContext(null);

export function FarmProvider({ children }) {
  const [farmProfile, setFarmProfile] = useLocalStorage('agrismart_farm_profile', defaultFarmProfile);
  const [calendarEvents, setCalendarEvents] = useLocalStorage('agrismart_calendar_events', defaultCalendarEvents);
  const [notifications, setNotifications] = useLocalStorage('agrismart_notifications', defaultNotifications);

  const unreadCount = notifications.filter((n) => !n.read).length;

  const markNotificationRead = (id) => {
    setNotifications((prev) => prev.map((n) => (n.id === id ? { ...n, read: true } : n)));
  };

  const markAllRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  return (
    <FarmContext.Provider
      value={{
        farmProfile,
        setFarmProfile,
        calendarEvents,
        setCalendarEvents,
        notifications,
        setNotifications,
        unreadCount,
        markNotificationRead,
        markAllRead,
      }}
    >
      {children}
    </FarmContext.Provider>
  );
}

export function useFarm() {
  return useContext(FarmContext);
}
