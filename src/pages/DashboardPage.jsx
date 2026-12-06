import { Link } from 'react-router-dom';
import {
  Tractor,
  Sprout,
  MapPin,
  CalendarRange,
  CloudSun,
  HeartPulse,
  FlaskConical,
  Droplets,
  TrendingUp,
  IndianRupee,
  AlertTriangle,
  ArrowRight,
} from 'lucide-react';
import { DashboardLayout } from '../layouts/DashboardLayout';
import { DemoNotice } from '../components/DemoNotice';
import { BarChart, LineTrendChart } from '../components/Charts';
import { useFarm } from '../context/FarmContext';
import { DEMO_DASHBOARD_CHARTS, DEMO_MANDI_PRICES } from '../data/agriData';
import { formatCurrencyINR } from '../utils/formatters';

export function DashboardPage() {
  const { farmProfile, calendarEvents, notifications } = useFarm();
  const totalDemoExpenses = DEMO_DASHBOARD_CHARTS.expenses.reduce((s, e) => s + e.value, 0);
  const matchingMandi =
    DEMO_MANDI_PRICES.find((m) => m.crop.toLowerCase().includes(farmProfile.primaryCrop.toLowerCase())) ||
    DEMO_MANDI_PRICES[0];

  return (
    <DashboardLayout>
      <div className="page-header">
        <div>
          <span className="badge badge-demo">MY FARM INTELLIGENCE • DEMO TELEMETRY</span>
          <h1 className="page-title" style={{ marginTop: 8 }}>My Farm Intelligence</h1>
          <p className="page-subtitle">
            Personalized overview for <strong>{farmProfile.farmName}</strong>. Sample sensor, weather, and market metrics below are clearly marked DEMO DATA until connected to live APIs.
          </p>
        </div>
        <div className="page-actions">
          <Link to="/my-farm" className="btn btn-outline">Edit Farm Profile</Link>
          <Link to="/crop-doctor" className="btn btn-lime">Run Crop Check</Link>
        </div>
      </div>

      <DemoNotice
        variant="info"
        badge="DEMO DATA NOTICE"
        title="Simulated Dashboard Telemetry"
        message="Farm profile details and calendar activities come from your saved LocalStorage data. Weather, soil telemetry, crop growth index, and mandi trends are demonstration values."
      />

      {/* Top 4 Profile Cards */}
      <div className="grid grid-4" style={{ marginBottom: 20 }}>
        <div className="card stat-card">
          <div className="stat-top">
            <span className="stat-label">Total Registered Farms</span>
            <div className="stat-icon"><Tractor size={19} /></div>
          </div>
          <div className="stat-value">{farmProfile.registeredFarmsCount} Plots</div>
          <span className="badge badge-success" style={{ alignSelf: 'flex-start' }}>
            {farmProfile.landArea} {farmProfile.areaUnit} (Saved)
          </span>
        </div>

        <div className="card stat-card">
          <div className="stat-top">
            <span className="stat-label">Selected Primary Crop</span>
            <div className="stat-icon"><Sprout size={19} /></div>
          </div>
          <div className="stat-value">{farmProfile.primaryCrop}</div>
          <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
            Also: {(farmProfile.secondaryCrops || []).join(', ') || 'None'}
          </span>
        </div>

        <div className="card stat-card">
          <div className="stat-top">
            <span className="stat-label">Farm Location</span>
            <div className="stat-icon"><MapPin size={19} /></div>
          </div>
          <div className="stat-value" style={{ fontSize: '1.22rem' }}>{farmProfile.location}</div>
          <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>Soil: {farmProfile.soilType}</span>
        </div>

        <div className="card stat-card">
          <div className="stat-top">
            <span className="stat-label">Current Farming Season</span>
            <div className="stat-icon"><CalendarRange size={19} /></div>
          </div>
          <div className="stat-value">{farmProfile.season} 2026</div>
          <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>Method: {farmProfile.irrigationMethod}</span>
        </div>
      </div>

      {/* Middle Status Summary Cards */}
      <div className="grid grid-3" style={{ marginBottom: 20 }}>
        <div className="card">
          <div className="card-header">
            <span className="card-title" style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <CloudSun size={18} /> Weather Overview
            </span>
            <span className="badge badge-demo">DEMO</span>
          </div>
          <div style={{ fontSize: '1.7rem', fontWeight: 800 }}>27°C • Partly Cloudy</div>
          <p style={{ fontSize: '0.86rem', color: 'var(--text-secondary)', marginTop: 6 }}>
            Humidity 62% • Wind 11 km/h • Light evening dew expected.
          </p>
          <Link to="/weather" style={{ display: 'inline-flex', alignItems: 'center', gap: 5, marginTop: 12, fontSize: '0.85rem', fontWeight: 700, color: 'var(--dark-forest)' }}>
            Open Weather Intelligence <ArrowRight size={14} />
          </Link>
        </div>

        <div className="card">
          <div className="card-header">
            <span className="card-title" style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <HeartPulse size={18} /> Crop & Soil Health
            </span>
            <span className="badge badge-demo">DEMO</span>
          </div>
          <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap' }}>
            <div>
              <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>Crop Health</div>
              <strong style={{ fontSize: '1.2rem', color: 'var(--status-success-text)' }}>91% Good</strong>
            </div>
            <div>
              <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>Soil pH (Demo)</div>
              <strong style={{ fontSize: '1.2rem' }}>6.8 pH</strong>
            </div>
            <div>
              <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>Irrigation</div>
              <strong style={{ fontSize: '1.2rem' }}>Active</strong>
            </div>
          </div>
          <div style={{ display: 'flex', gap: 12, marginTop: 12 }}>
            <Link to="/soil-health" style={{ fontSize: '0.84rem', fontWeight: 700, color: 'var(--dark-forest)' }}>
              <FlaskConical size={13} style={{ display: 'inline', marginRight: 4 }} />Soil Analyzer
            </Link>
            <Link to="/irrigation" style={{ fontSize: '0.84rem', fontWeight: 700, color: 'var(--dark-forest)' }}>
              <Droplets size={13} style={{ display: 'inline', marginRight: 4 }} />Irrigation
            </Link>
          </div>
        </div>

        <div className="card">
          <div className="card-header">
            <span className="card-title" style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <TrendingUp size={18} /> Market & Expenses
            </span>
            <span className="badge badge-demo">DEMO</span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', gap: 12 }}>
            <div>
              <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>{matchingMandi.crop} Modal</div>
              <strong style={{ fontSize: '1.25rem' }}>{formatCurrencyINR(matchingMandi.modalPrice)}/qtl</strong>
            </div>
            <div>
              <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>Season Spend</div>
              <strong style={{ fontSize: '1.25rem' }}>{formatCurrencyINR(totalDemoExpenses)}</strong>
            </div>
          </div>
          <div style={{ display: 'flex', gap: 12, marginTop: 12 }}>
            <Link to="/mandi-prices" style={{ fontSize: '0.84rem', fontWeight: 700, color: 'var(--dark-forest)' }}>
              Mandi Tracker
            </Link>
            <Link to="/profit-calculator" style={{ fontSize: '0.84rem', fontWeight: 700, color: 'var(--dark-forest)' }}>
              <IndianRupee size={13} style={{ display: 'inline' }} />Profit Calculator
            </Link>
          </div>
        </div>
      </div>

      {/* 4 Required Charts */}
      <div className="grid grid-2" style={{ marginBottom: 20 }}>
        <div className="card">
          <div className="card-header">
            <h3 className="card-title">Farming Expenses Breakdown (DEMO DATA)</h3>
            <span className="badge badge-demo">₹ INR</span>
          </div>
          <BarChart data={DEMO_DASHBOARD_CHARTS.expenses} unit="₹" barColor="#183D32" />
        </div>

        <div className="card">
          <div className="card-header">
            <h3 className="card-title">Crop Growth Index % (DEMO DATA)</h3>
            <span className="badge badge-demo">Canopy Score</span>
          </div>
          <LineTrendChart data={DEMO_DASHBOARD_CHARTS.cropGrowth} unit="" stroke="#183D32" />
        </div>

        <div className="card">
          <div className="card-header">
            <h3 className="card-title">Market Price Trend — {matchingMandi.crop} (DEMO DATA)</h3>
            <span className="badge badge-demo">₹ / Quintal</span>
          </div>
          <LineTrendChart data={DEMO_DASHBOARD_CHARTS.marketTrend} unit="₹" stroke="#102C29" />
        </div>

        <div className="card">
          <div className="card-header">
            <h3 className="card-title">Water Consumption — Litres/Day (DEMO DATA)</h3>
            <span className="badge badge-demo">Litres</span>
          </div>
          <BarChart data={DEMO_DASHBOARD_CHARTS.waterUsage} unit="" barColor="#2C6B57" />
        </div>
      </div>

      {/* Upcoming Activities & Crop Alerts */}
      <div className="grid grid-2">
        <div className="card">
          <div className="card-header">
            <h3 className="card-title">Upcoming Farming Activities</h3>
            <Link to="/calendar" className="btn btn-outline btn-sm">Manage Calendar</Link>
          </div>
          {calendarEvents.length > 0 ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {calendarEvents.slice(0, 4).map((ev) => (
                <div
                  key={ev.id}
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    gap: 12,
                    padding: 12,
                    borderRadius: 12,
                    background: 'var(--bg-surface-muted)',
                  }}
                >
                  <div>
                    <strong style={{ fontSize: '0.92rem' }}>{ev.title}</strong>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                      {ev.crop} • {ev.type}
                    </div>
                  </div>
                  <span className="badge badge-info">{ev.date}</span>
                </div>
              ))}
            </div>
          ) : (
            <div className="empty-state">No upcoming tasks. Add reminders in Farming Calendar.</div>
          )}
        </div>

        <div className="card">
          <div className="card-header">
            <h3 className="card-title" style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <AlertTriangle size={18} /> Important Crop Alerts (Demo)
            </h3>
            <Link to="/notifications" className="btn btn-outline btn-sm">All Alerts</Link>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {notifications.slice(0, 3).map((n) => (
              <div
                key={n.id}
                style={{
                  padding: 12,
                  borderRadius: 12,
                  background: 'var(--bg-surface-muted)',
                  borderLeft: '4px solid #D7F36A',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8 }}>
                  <strong style={{ fontSize: '0.9rem' }}>{n.title}</strong>
                  <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{n.time}</span>
                </div>
                <p style={{ fontSize: '0.84rem', color: 'var(--text-secondary)', marginTop: 4 }}>{n.message}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
