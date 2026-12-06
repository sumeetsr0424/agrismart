export const NAV_GROUPS = [
  {
    title: 'Overview',
    items: [
      { label: 'Home Landing', path: '/', icon: 'Home' },
      { label: 'Farm Dashboard', path: '/dashboard', icon: 'LayoutDashboard' },
      { label: 'My Farm Profile', path: '/my-farm', icon: 'Tractor' },
      { label: 'Notifications', path: '/notifications', icon: 'Bell', hasBadge: true },
    ],
  },
  {
    title: 'Crop Protection & AI',
    items: [
      { label: 'AgriMed Database', path: '/agrimed', icon: 'ShieldCheck' },
      { label: 'Dosage Calculator', path: '/dosage-calculator', icon: 'Calculator' },
      { label: 'AI Crop Doctor', path: '/crop-doctor', icon: 'ScanEye' },
      { label: 'Label Scanner', path: '/label-scanner', icon: 'FileScan' },
      { label: 'AgriBot Assistant', path: '/agribot', icon: 'Bot' },
    ],
  },
  {
    title: 'Smart Advisory',
    items: [
      { label: 'Crop Recommendation', path: '/crop-recommendation', icon: 'Sprout' },
      { label: 'Weather Intelligence', path: '/weather', icon: 'CloudSun' },
      { label: 'Soil Health Analyzer', path: '/soil-health', icon: 'FlaskConical' },
      { label: 'Smart Irrigation', path: '/irrigation', icon: 'Droplets' },
      { label: 'Farming Calendar', path: '/calendar', icon: 'CalendarDays' },
    ],
  },
  {
    title: 'Markets & Finance',
    items: [
      { label: 'Mandi Price Tracker', path: '/mandi-prices', icon: 'TrendingUp' },
      { label: 'Farm Profit Calculator', path: '/profit-calculator', icon: 'IndianRupee' },
      { label: 'Farmer Marketplace', path: '/marketplace', icon: 'Store' },
      { label: 'Storage & Transport', path: '/storage-transport', icon: 'Warehouse' },
      { label: 'Govt Scheme Finder', path: '/schemes', icon: 'Landmark' },
    ],
  },
  {
    title: 'Knowledge & Community',
    items: [
      { label: 'Expert Consultation', path: '/experts', icon: 'UserCheck' },
      { label: 'Farmer Learning Hub', path: '/learning', icon: 'BookOpen' },
      { label: 'Crop Waste Reuse', path: '/crop-waste', icon: 'Recycle' },
      { label: 'Farmer Community', path: '/community', icon: 'Users' },
      { label: 'Admin Demo Panel', path: '/admin', icon: 'Settings' },
    ],
  },
];

export const ALL_ROUTES = NAV_GROUPS.flatMap((group) =>
  group.items.map((item) => ({ ...item, group: group.title }))
);
