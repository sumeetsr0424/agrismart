import { useState } from 'react';
import { Bell, CheckCheck } from 'lucide-react';
import { DashboardLayout } from '../layouts/DashboardLayout';
import { DemoNotice } from '../components/DemoNotice';
import { useFarm } from '../context/FarmContext';

export function NotificationsPage() {
  const { notifications, unreadCount, markNotificationRead, markAllRead } = useFarm();
  const [filter, setFilter] = useState('All');

  const categories = ['All', 'Weather Alert', 'Calendar Reminder', 'Crop Health', 'Market Update'];
  const visible = notifications.filter((n) => filter === 'All' || n.category === filter);

  return (
    <DashboardLayout>
      <div className="page-header">
        <div>
          <span className="badge badge-demo">DEMO NOTIFICATION CENTER</span>
          <h1 className="page-title" style={{ marginTop: 8 }}>Notifications & Alerts</h1>
          <p className="page-subtitle">
            Review weather alerts, calendar reminders, crop health notices, and market updates ({unreadCount} unread).
          </p>
        </div>
        <button type="button" className="btn btn-outline" onClick={markAllRead} disabled={unreadCount === 0}>
          <CheckCheck size={16} /> Mark All Read
        </button>
      </div>

      <DemoNotice
        variant="info"
        badge="DEMO ALERTS"
        title="Simulated Notification Feed"
        message="Alerts shown here are demonstration notifications until live weather, mandi, and backend alert pipelines are connected."
      />

      <div className="pill-row" style={{ marginBottom: 18 }}>
        {categories.map((cat) => (
          <button key={cat} type="button" className={`pill ${filter === cat ? 'active' : ''}`} onClick={() => setFilter(cat)}>
            {cat}
          </button>
        ))}
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        {visible.map((n) => (
          <div
            key={n.id}
            className="card"
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'flex-start',
              gap: 16,
              borderLeft: n.read ? '1px solid var(--border-color)' : '5px solid #D7F36A',
            }}
          >
            <div style={{ display: 'flex', gap: 12 }}>
              <div className="stat-icon"><Bell size={18} /></div>
              <div>
                <div style={{ display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap' }}>
                  <span className={`badge badge-${n.severity || 'info'}`}>{n.category}</span>
                  {!n.read && <span className="badge badge-lime">Unread</span>}
                  <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>{n.time}</span>
                </div>
                <h3 style={{ fontSize: '1.02rem', marginTop: 6 }}>{n.title}</h3>
                <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', marginTop: 4 }}>{n.message}</p>
              </div>
            </div>
            {!n.read && (
              <button type="button" className="btn btn-outline btn-sm" onClick={() => markNotificationRead(n.id)}>
                Mark Read
              </button>
            )}
          </div>
        ))}
      </div>
    </DashboardLayout>
  );
}
