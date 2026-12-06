import { useState, useMemo } from 'react';
import { Search, ExternalLink } from 'lucide-react';
import { DashboardLayout } from '../layouts/DashboardLayout';
import { DemoNotice } from '../components/DemoNotice';
import { LineTrendChart } from '../components/Charts';
import { DEMO_MANDI_PRICES } from '../data/agriData';
import { formatCurrencyINR } from '../utils/formatters';

export function MandiPricesPage() {
  const [search, setSearch] = useState('');
  const [stateFilter, setStateFilter] = useState('All');
  const [selectedId, setSelectedId] = useState(DEMO_MANDI_PRICES[0].id);

  const states = ['All', ...new Set(DEMO_MANDI_PRICES.map((m) => m.state))];

  const filtered = useMemo(() => {
    return DEMO_MANDI_PRICES.filter((item) => {
      const matchState = stateFilter === 'All' || item.state === stateFilter;
      const q = search.trim().toLowerCase();
      const matchSearch =
        !q ||
        item.crop.toLowerCase().includes(q) ||
        item.district.toLowerCase().includes(q) ||
        item.market.toLowerCase().includes(q);
      return matchState && matchSearch;
    });
  }, [search, stateFilter]);

  const activeMandi = filtered.find((m) => m.id === selectedId) || filtered[0] || DEMO_MANDI_PRICES[0];
  const trendData = activeMandi.trend.map((val, idx) => ({
    label: `Day ${idx + 1}`,
    value: val,
  }));

  return (
    <DashboardLayout>
      <div className="page-header">
        <div>
          <span className="badge badge-demo">DEMO DATA • AGMARKNET READY</span>
          <h1 className="page-title" style={{ marginTop: 8 }}>Mandi Price Tracker</h1>
          <p className="page-subtitle">
            Search crops, states, and APMC markets to inspect minimum, maximum, and modal price trends.
          </p>
        </div>
        <a href="https://agmarknet.gov.in/" target="_blank" rel="noreferrer" className="btn btn-primary">
          Official AGMARKNET <ExternalLink size={15} />
        </a>
      </div>

      <DemoNotice
        variant="warning"
        badge="DEMO MARKET RATES"
        title="Sample Mandi Prices Only"
        message="Prices displayed below are demonstration records and not live APMC feeds (VITE_AGMARKNET_CONFIGURED=false). Always confirm live auction rates on agmarknet.gov.in or enam.gov.in."
      />

      <div className="card" style={{ marginBottom: 20 }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, alignItems: 'center' }}>
          <div style={{ position: 'relative', flex: '1 1 260px' }}>
            <Search size={17} style={{ position: 'absolute', left: 13, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
            <input
              type="search"
              className="form-input"
              style={{ paddingLeft: 40 }}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search crop, district, or mandi name..."
            />
          </div>
          <select
            className="form-select"
            style={{ width: 'auto', minWidth: 180 }}
            value={stateFilter}
            onChange={(e) => setStateFilter(e.target.value)}
            aria-label="Filter by state"
          >
            {states.map((st) => (
              <option key={st} value={st}>{st === 'All' ? 'All States' : st}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid grid-2" style={{ marginBottom: 20 }}>
        <div className="card">
          <div className="card-header">
            <h2 className="card-title">Price Trend — {activeMandi.crop} ({activeMandi.district})</h2>
            <span className="badge badge-demo">DEMO DATA</span>
          </div>
          <LineTrendChart data={trendData} unit="₹" stroke="#183D32" />
        </div>

        <div className="card card-dark" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
          <div>
            <span className="badge badge-lime">Selected Market Snapshot (Demo)</span>
            <h2 style={{ fontSize: '1.35rem', marginTop: 12 }}>{activeMandi.market}</h2>
            <div style={{ color: '#A5B9A4', fontSize: '0.88rem', marginTop: 4 }}>
              {activeMandi.crop} ({activeMandi.variety}) • {activeMandi.district}, {activeMandi.state}
            </div>
          </div>
          <div className="grid grid-3" style={{ gap: 12, marginTop: 18 }}>
            <div style={{ padding: 12, borderRadius: 12, background: 'rgba(255,255,255,0.08)' }}>
              <div style={{ fontSize: '0.75rem', color: '#A5B9A4' }}>Min Price</div>
              <strong style={{ fontSize: '1.15rem' }}>{formatCurrencyINR(activeMandi.minPrice)}</strong>
            </div>
            <div style={{ padding: 12, borderRadius: 12, background: 'rgba(215,243,106,0.16)', border: '1px solid rgba(215,243,106,0.35)' }}>
              <div style={{ fontSize: '0.75rem', color: '#D7F36A' }}>Modal Price</div>
              <strong style={{ fontSize: '1.25rem', color: '#D7F36A' }}>{formatCurrencyINR(activeMandi.modalPrice)}</strong>
            </div>
            <div style={{ padding: 12, borderRadius: 12, background: 'rgba(255,255,255,0.08)' }}>
              <div style={{ fontSize: '0.75rem', color: '#A5B9A4' }}>Max Price</div>
              <strong style={{ fontSize: '1.15rem' }}>{formatCurrencyINR(activeMandi.maxPrice)}</strong>
            </div>
          </div>
          <div style={{ marginTop: 14, fontSize: '0.8rem', color: '#A5B9A4' }}>
            Last Updated: {activeMandi.updated} • Unit: {activeMandi.unit}
          </div>
        </div>
      </div>

      <div className="card">
        <div className="table-wrap">
          <table className="table">
            <thead>
              <tr>
                <th>Crop</th>
                <th>Market & District</th>
                <th>Min</th>
                <th>Modal</th>
                <th>Max</th>
                <th>Updated</th>
                <th>Trend</th>
              </tr>
            </thead>
            <tbody>
              {filtered.length > 0 ? (
                filtered.map((item) => (
                  <tr key={item.id}>
                    <td>
                      <strong>{item.crop}</strong>
                      <div style={{ fontSize: '0.76rem', color: 'var(--text-muted)' }}>{item.variety}</div>
                    </td>
                    <td>
                      {item.market}
                      <div style={{ fontSize: '0.76rem', color: 'var(--text-muted)' }}>{item.district}, {item.state}</div>
                    </td>
                    <td>{formatCurrencyINR(item.minPrice)}</td>
                    <td><strong>{formatCurrencyINR(item.modalPrice)}</strong></td>
                    <td>{formatCurrencyINR(item.maxPrice)}</td>
                    <td style={{ fontSize: '0.78rem' }}>{item.updated}</td>
                    <td>
                      <button
                        type="button"
                        className="btn btn-outline btn-sm"
                        onClick={() => setSelectedId(item.id)}
                      >
                        View Chart
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="7" style={{ textAlign: 'center', padding: 24 }}>No matching mandi records found.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </DashboardLayout>
  );
}
