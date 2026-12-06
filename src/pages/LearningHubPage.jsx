import { useState } from 'react';
import { BookOpen, PlayCircle, Search, X } from 'lucide-react';
import { DashboardLayout } from '../layouts/DashboardLayout';
import { LEARNING_HUB_ITEMS } from '../data/agriData';

const CATEGORIES = [
  'All',
  'Modern farming',
  'Organic farming',
  'Crop protection',
  'Soil management',
  'Irrigation',
  'Machinery',
  'Harvesting',
  'Government schemes',
];

export function LearningHubPage() {
  const [category, setCategory] = useState('All');
  const [search, setSearch] = useState('');
  const [activeArticle, setActiveArticle] = useState(null);

  const filtered = LEARNING_HUB_ITEMS.filter((item) => {
    const matchCat = category === 'All' || item.category === category;
    const q = search.trim().toLowerCase();
    const matchSearch = !q || item.title.toLowerCase().includes(q) || item.summary.toLowerCase().includes(q);
    return matchCat && matchSearch;
  });

  return (
    <DashboardLayout>
      <div className="page-header">
        <div>
          <span className="badge badge-success">EDUCATIONAL LIBRARY</span>
          <h1 className="page-title" style={{ marginTop: 8 }}>Farmer Learning Hub</h1>
          <p className="page-subtitle">
            Structured field guides, IPM practices, soil literacy, irrigation tutorials, and video lesson modules.
          </p>
        </div>
      </div>

      <div className="card" style={{ marginBottom: 20 }}>
        <div style={{ position: 'relative', marginBottom: 12 }}>
          <Search size={17} style={{ position: 'absolute', left: 13, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
          <input
            type="search"
            className="form-input"
            style={{ paddingLeft: 40 }}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search guides on IPM, Soil Health Card, Drip, Composting..."
          />
        </div>
        <div className="pill-row">
          {CATEGORIES.map((cat) => (
            <button key={cat} type="button" className={`pill ${category === cat ? 'active' : ''}`} onClick={() => setCategory(cat)}>
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-3" style={{ marginBottom: 24 }}>
        {filtered.map((item) => (
          <div key={item.id} className="card card-hover" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span className="badge badge-info">{item.category}</span>
              <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>{item.readTime}</span>
            </div>
            <h3 style={{ fontSize: '1.08rem' }}>{item.title}</h3>
            <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', flex: 1 }}>{item.summary}</p>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: 6 }}>
              <span style={{ fontSize: '0.76rem', color: 'var(--text-muted)' }}>{item.source}</span>
              <button type="button" className="btn btn-primary btn-sm" onClick={() => setActiveArticle(item)}>
                <BookOpen size={14} /> Read Guide
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Video Module Placeholders */}
      <div className="card">
        <h2 className="card-title" style={{ marginBottom: 14 }}>Video Learning Modules (Placeholder Previews)</h2>
        <div className="grid grid-3">
          {[
            'How to Calibrate a Knapsack Sprayer Safely',
            'Reading Your Soil Health Card in 3 Minutes',
            'Setting Up Yellow Sticky Traps & Pheromone Lures',
          ].map((title) => (
            <div key={title} style={{ padding: 18, borderRadius: 14, background: 'var(--bg-surface-muted)', border: '1px solid var(--border-color)' }}>
              <div style={{ height: 100, borderRadius: 10, background: '#102C29', color: '#D7F36A', display: 'grid', placeItems: 'center', marginBottom: 12 }}>
                <PlayCircle size={36} />
              </div>
              <strong style={{ fontSize: '0.94rem' }}>{title}</strong>
              <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginTop: 4 }}>
                Video placeholder ready for training media embed
              </div>
            </div>
          ))}
        </div>
      </div>

      {activeArticle && (
        <div className="modal-backdrop" onClick={() => setActiveArticle(null)}>
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 12, marginBottom: 12 }}>
              <div>
                <span className="badge badge-info">{activeArticle.category}</span>
                <h2 style={{ fontSize: '1.3rem', marginTop: 8 }}>{activeArticle.title}</h2>
              </div>
              <button type="button" className="icon-btn" onClick={() => setActiveArticle(null)}><X size={18} /></button>
            </div>
            <p style={{ color: 'var(--text-secondary)', marginBottom: 14 }}>{activeArticle.summary}</p>
            <strong style={{ display: 'block', marginBottom: 8 }}>Key Field Takeaways:</strong>
            <ul style={{ paddingLeft: 20, margin: 0, display: 'grid', gap: 8 }}>
              {activeArticle.keyPoints.map((pt, i) => (
                <li key={i} style={{ fontSize: '0.92rem' }}>{pt}</li>
              ))}
            </ul>
            <div style={{ marginTop: 18, fontSize: '0.82rem', color: 'var(--text-muted)' }}>
              Source: {activeArticle.source}
            </div>
          </div>
        </div>
      )}
    </DashboardLayout>
  );
}
