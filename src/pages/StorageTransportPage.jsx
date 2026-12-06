import { useState } from 'react';
import { Warehouse, Search, MapPin, Truck } from 'lucide-react';
import { DashboardLayout } from '../layouts/DashboardLayout';
import { DemoNotice } from '../components/DemoNotice';
import { DEMO_STORAGE_FACILITIES } from '../data/agriData';

export function StorageTransportPage() {
  const [search, setSearch] = useState('');
  const [typeFilter, setTypeFilter] = useState('All');

  const types = ['All', 'Cold Storage', 'Warehouse', 'Transport Service'];
  const filtered = DEMO_STORAGE_FACILITIES.filter((item) => {
    const matchType = typeFilter === 'All' || item.type === typeFilter;
    const q = search.trim().toLowerCase();
    const matchSearch =
      !q ||
      item.name.toLowerCase().includes(q) ||
      item.location.toLowerCase().includes(q) ||
      item.commodities.toLowerCase().includes(q);
    return matchType && matchSearch;
  });

  return (
    <DashboardLayout>
      <div className="page-header">
        <div>
          <span className="badge badge-demo">DEMO LOGISTICS DIRECTORY</span>
          <h1 className="page-title" style={{ marginTop: 8 }}>Storage & Transport Finder</h1>
          <p className="page-subtitle">
            Explore sample cold storages, dry warehouses, and farm-to-mandi transport placeholders with map-ready layout.
          </p>
        </div>
      </div>

      <DemoNotice
        variant="warning"
        badge="DIRECTORY PLACEHOLDER"
        title="Verify Facility Availability & WDRA Registration Locally"
        message="Entries below are demonstration placeholders and do not represent live capacity or confirmed booking availability."
      />

      <div className="card" style={{ marginBottom: 20 }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, alignItems: 'center', marginBottom: 12 }}>
          <div style={{ position: 'relative', flex: '1 1 260px' }}>
            <Search size={17} style={{ position: 'absolute', left: 13, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
            <input
              type="search"
              className="form-input"
              style={{ paddingLeft: 40 }}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by city, commodity (Onion, Wheat), or facility..."
            />
          </div>
        </div>
        <div className="pill-row">
          {types.map((t) => (
            <button key={t} type="button" className={`pill ${typeFilter === t ? 'active' : ''}`} onClick={() => setTypeFilter(t)}>
              {t}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-2">
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {filtered.map((fac) => (
            <div key={fac.id} className="card">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
                <span className="badge badge-info">{fac.type}</span>
                <span className="badge badge-demo">DEMO ENTRY</span>
              </div>
              <h3 style={{ fontSize: '1.1rem', marginTop: 10 }}>{fac.name}</h3>
              <div style={{ fontSize: '0.86rem', color: 'var(--text-secondary)', marginTop: 6, display: 'flex', alignItems: 'center', gap: 6 }}>
                <MapPin size={15} /> {fac.location}
              </div>
              <div style={{ fontSize: '0.86rem', marginTop: 8 }}>
                <strong>Capacity:</strong> {fac.capacity} • <strong>Condition:</strong> {fac.temperature}
              </div>
              <div style={{ fontSize: '0.86rem', marginTop: 4 }}>
                <strong>Suitable Commodities:</strong> {fac.commodities}
              </div>
              <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: 8 }}>{fac.contactNote}</p>
            </div>
          ))}
        </div>

        {/* Map-Ready Layout Panel */}
        <div className="card card-dark" style={{ minHeight: 360, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
          <div>
            <span className="badge badge-lime">MAP-READY CORRIDOR VIEW (PLACEHOLDER)</span>
            <h2 style={{ fontSize: '1.3rem', marginTop: 12 }}>Regional Storage & Mandi Logistics Grid</h2>
            <p style={{ color: '#A5B9A4', fontSize: '0.88rem', marginTop: 6 }}>
              Prepared for future Leaflet / MapLibre / GIS integration showing distance from farm coordinates.
            </p>
          </div>
          <div style={{ margin: '20px 0', padding: 20, borderRadius: 16, border: '1px dashed rgba(215,243,106,0.4)', background: 'rgba(0,0,0,0.2)' }}>
            {filtered.map((f) => (
              <div key={f.id} style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 0', borderBottom: '1px solid rgba(255,255,255,0.08)', fontSize: '0.86rem' }}>
                <span style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  {f.type === 'Transport Service' ? <Truck size={15} color="#D7F36A" /> : <Warehouse size={15} color="#D7F36A" />}
                  {f.location}
                </span>
                <span style={{ color: '#D7F36A' }}>{f.type}</span>
              </div>
            ))}
          </div>
          <div style={{ fontSize: '0.8rem', color: '#A5B9A4' }}>
            Tip: Verify government-accredited dry warehouses at wdra.gov.in.
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
