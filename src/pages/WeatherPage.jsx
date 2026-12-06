import { useState } from 'react';
import { Search, CloudSun, Droplets, Wind, CloudRain, ExternalLink, AlertTriangle } from 'lucide-react';
import { DashboardLayout } from '../layouts/DashboardLayout';
import { DemoNotice } from '../components/DemoNotice';
import { DEMO_WEATHER_LOCATIONS } from '../data/agriData';

export function WeatherPage() {
  const [search, setSearch] = useState('');
  const [selectedCity, setSelectedCity] = useState(DEMO_WEATHER_LOCATIONS[0].city);

  const isWeatherApiConfigured = import.meta.env.VITE_WEATHER_API_CONFIGURED === 'true';

  const filteredLocations = DEMO_WEATHER_LOCATIONS.filter((w) =>
    w.city.toLowerCase().includes(search.trim().toLowerCase())
  );

  const activeWeather =
    DEMO_WEATHER_LOCATIONS.find((w) => w.city === selectedCity) ||
    filteredLocations[0] ||
    DEMO_WEATHER_LOCATIONS[0];

  return (
    <DashboardLayout>
      <div className="page-header">
        <div>
          <span className="badge badge-demo">
            {isWeatherApiConfigured ? 'WEATHER API READY' : 'SAMPLE DEMO WEATHER'}
          </span>
          <h1 className="page-title" style={{ marginTop: 8 }}>Weather Intelligence</h1>
          <p className="page-subtitle">
            Monitor temperature, humidity, rainfall, wind speed, and field irrigation advisories.
          </p>
        </div>
        <a href="https://mausam.imd.gov.in/" target="_blank" rel="noreferrer" className="btn btn-primary">
          Official IMD Forecast <ExternalLink size={15} />
        </a>
      </div>

      <DemoNotice
        variant="warning"
        badge="SAMPLE WEATHER DATA"
        title="No Live Weather API Connected"
        message="All weather figures shown below are sample demonstration data and must not be treated as live forecasts. Configure a backend weather proxy or visit mausam.imd.gov.in for official IMD advisories."
      />

      <div className="card" style={{ marginBottom: 20 }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ position: 'relative', flex: '1 1 260px' }}>
            <Search size={17} style={{ position: 'absolute', left: 13, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
            <input
              type="search"
              className="form-input"
              style={{ paddingLeft: 40 }}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search sample city (Nashik, Ludhiana, Indore, Guntur)..."
            />
          </div>
          <div className="pill-row">
            {filteredLocations.map((loc) => (
              <button
                key={loc.city}
                type="button"
                className={`pill ${activeWeather.city === loc.city ? 'active' : ''}`}
                onClick={() => setSelectedCity(loc.city)}
              >
                {loc.city.split(',')[0]}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-4" style={{ marginBottom: 20 }}>
        <div className="card stat-card card-dark">
          <div className="stat-top">
            <span style={{ color: '#A5B9A4', fontSize: '0.84rem' }}>{activeWeather.city} (DEMO)</span>
            <CloudSun size={22} color="#D7F36A" />
          </div>
          <div className="stat-value" style={{ color: '#D7F36A' }}>{activeWeather.tempC}°C</div>
          <span style={{ fontSize: '0.84rem', color: '#F3F0E7' }}>
            {activeWeather.condition} • Feels {activeWeather.feelsLikeC}°C
          </span>
        </div>

        <div className="card stat-card">
          <div className="stat-top">
            <span className="stat-label">Humidity (Demo)</span>
            <div className="stat-icon"><Droplets size={19} /></div>
          </div>
          <div className="stat-value">{activeWeather.humidity}%</div>
          <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>Relative humidity</span>
        </div>

        <div className="card stat-card">
          <div className="stat-top">
            <span className="stat-label">Rainfall (Demo)</span>
            <div className="stat-icon"><CloudRain size={19} /></div>
          </div>
          <div className="stat-value">{activeWeather.rainfallMm} mm</div>
          <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>24h sample reading</span>
        </div>

        <div className="card stat-card">
          <div className="stat-top">
            <span className="stat-label">Wind Speed (Demo)</span>
            <div className="stat-icon"><Wind size={19} /></div>
          </div>
          <div className="stat-value">{activeWeather.windKmh} km/h</div>
          <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>Spray drift check: {activeWeather.windKmh <= 12 ? 'Calm' : 'Breezy'}</span>
        </div>
      </div>

      <div className="grid grid-2" style={{ marginBottom: 20 }}>
        <div className="card">
          <h2 className="card-title" style={{ marginBottom: 12, display: 'flex', alignItems: 'center', gap: 8 }}>
            <AlertTriangle size={18} /> Farming Alert (Demo)
          </h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem' }}>{activeWeather.alert}</p>
        </div>
        <div className="card">
          <h2 className="card-title" style={{ marginBottom: 12, display: 'flex', alignItems: 'center', gap: 8 }}>
            <Droplets size={18} /> Irrigation Suggestion (Demo)
          </h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem' }}>{activeWeather.irrigationTip}</p>
        </div>
      </div>

      <div className="card">
        <div className="card-header">
          <h2 className="card-title">5-Day Sample Forecast — {activeWeather.city}</h2>
          <span className="badge badge-demo">DEMO DATA</span>
        </div>
        <div className="grid grid-4" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))' }}>
          {activeWeather.forecast.map((f) => (
            <div key={f.day} style={{ padding: 14, borderRadius: 14, background: 'var(--bg-surface-muted)', textAlign: 'center' }}>
              <div style={{ fontWeight: 700 }}>{f.day}</div>
              <div style={{ fontSize: '1.25rem', fontWeight: 800, margin: '6px 0' }}>
                {f.high}° / {f.low}°C
              </div>
              <div style={{ fontSize: '0.84rem', color: 'var(--text-secondary)' }}>{f.cond}</div>
              <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginTop: 4 }}>Rain: {f.rainChance}</div>
            </div>
          ))}
        </div>
      </div>
    </DashboardLayout>
  );
}
