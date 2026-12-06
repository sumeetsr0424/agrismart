import { useState } from 'react';
import { ExternalLink, Search, FileCheck2 } from 'lucide-react';
import { DashboardLayout } from '../layouts/DashboardLayout';
import { DemoNotice } from '../components/DemoNotice';
import { GOVT_SCHEMES } from '../data/agriData';

export function SchemesPage() {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');

  const categories = ['All', ...new Set(GOVT_SCHEMES.map((s) => s.category))];
  const filtered = GOVT_SCHEMES.filter((s) => {
    const matchCat = category === 'All' || s.category === category;
    const q = search.trim().toLowerCase();
    const matchSearch = !q || s.name.toLowerCase().includes(q) || s.description.toLowerCase().includes(q);
    return matchCat && matchSearch;
  });

  return (
    <DashboardLayout>
      <div className="page-header">
        <div>
          <span className="badge badge-success">OFFICIAL .GOV.IN LINKS</span>
          <h1 className="page-title" style={{ marginTop: 8 }}>Government Scheme Finder</h1>
          <p className="page-subtitle">
            Explore Indian agricultural support programs, required documents, and official government portals.
          </p>
        </div>
      </div>

      <DemoNotice
        variant="info"
        badge="OFFICIAL VERIFICATION"
        title="Verify Final Eligibility & Deadlines on Official Portals"
        message="AgriSmart does not submit applications on your behalf. Always verify current state/central circulars, cut-off dates, and eligibility directly on the linked .gov.in websites or nearest CSC."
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
              placeholder="Search schemes (PM-KISAN, PMFBY, Soil Health, e-NAM)..."
            />
          </div>
        </div>
        <div className="pill-row">
          {categories.map((cat) => (
            <button key={cat} type="button" className={`pill ${category === cat ? 'active' : ''}`} onClick={() => setCategory(cat)}>
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-2">
        {filtered.map((scheme) => (
          <div key={scheme.id} className="card" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
              <span className="badge badge-info">{scheme.category}</span>
              <a href={scheme.officialUrl} target="_blank" rel="noreferrer" className="btn btn-lime btn-sm">
                Official Site <ExternalLink size={14} />
              </a>
            </div>
            <h2 style={{ fontSize: '1.18rem' }}>{scheme.name}</h2>
            <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>{scheme.description}</p>
            <div style={{ fontSize: '0.86rem' }}>
              <strong>Eligibility Summary:</strong> {scheme.eligibility}
            </div>
            <div style={{ fontSize: '0.86rem' }}>
              <strong>Required Documents:</strong>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginTop: 6 }}>
                {scheme.documents.map((doc) => (
                  <span key={doc} className="badge badge-demo">
                    <FileCheck2 size={12} /> {doc}
                  </span>
                ))}
              </div>
            </div>
            <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', padding: 12, borderRadius: 10, background: 'var(--bg-surface-muted)' }}>
              <strong>Application Process:</strong> {scheme.process}
            </div>
          </div>
        ))}
      </div>
    </DashboardLayout>
  );
}
