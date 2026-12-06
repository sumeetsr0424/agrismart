import { useState } from 'react';
import { ShieldAlert, ExternalLink, Trash2 } from 'lucide-react';
import { DashboardLayout } from '../layouts/DashboardLayout';
import { DemoNotice } from '../components/DemoNotice';
import { AGRIMED_PRODUCTS } from '../data/agrimedData';
import { CROP_RECOMMENDATIONS_DB, OFFICIAL_SOURCES } from '../data/agriData';
import { useLocalStorage } from '../hooks/useLocalStorage';

export function AdminPage() {
  const [tab, setTab] = useState('overview');
  const [marketplace, setMarketplace] = useLocalStorage('agrismart_marketplace', []);
  const [posts, setPosts] = useLocalStorage('agrismart_community_posts', []);

  return (
    <DashboardLayout>
      <div className="page-header">
        <div>
          <span className="badge badge-danger">DEMO ADMIN INTERFACE ONLY</span>
          <h1 className="page-title" style={{ marginTop: 8 }}>Admin Demo Panel</h1>
          <p className="page-subtitle">
            Preview content moderation and catalog management tools. Clearly separated from production authentication.
          </p>
        </div>
      </div>

      <DemoNotice
        variant="danger"
        badge="NO PRODUCTION AUTH"
        title="Demonstration Admin View Only"
        message="This frontend demonstration panel does NOT enforce server-side authentication or role-based access control. A secure backend auth system must be added before production deployment."
      />

      <div className="pill-row" style={{ marginBottom: 20 }}>
        {[
          ['overview', 'User & System Overview'],
          ['agrimed', 'AgriMed Catalog'],
          ['crops', 'Crop Database'],
          ['marketplace', 'Marketplace Moderation'],
          ['community', 'Community Moderation'],
          ['sources', 'Official Data Sources'],
        ].map(([key, label]) => (
          <button key={key} type="button" className={`pill ${tab === key ? 'active' : ''}`} onClick={() => setTab(key)}>
            {label}
          </button>
        ))}
      </div>

      {tab === 'overview' && (
        <div className="grid grid-4">
          <div className="card stat-card">
            <span className="stat-label">Demo Registered Farmers</span>
            <div className="stat-value">1 (Local Profile)</div>
          </div>
          <div className="card stat-card">
            <span className="stat-label">AgriMed Reference Entries</span>
            <div className="stat-value">{AGRIMED_PRODUCTS.length}</div>
          </div>
          <div className="card stat-card">
            <span className="stat-label">Marketplace Listings</span>
            <div className="stat-value">{marketplace.length}</div>
          </div>
          <div className="card stat-card">
            <span className="stat-label">Community Posts</span>
            <div className="stat-value">{posts.length}</div>
          </div>
        </div>
      )}

      {tab === 'agrimed' && (
        <div className="card">
          <h2 className="card-title" style={{ marginBottom: 12 }}>AgriMed Product Catalog (Read-Only Demo View)</h2>
          <div className="table-wrap">
            <table className="table">
              <thead>
                <tr>
                  <th>Product</th>
                  <th>Category</th>
                  <th>Status</th>
                  <th>Record Type</th>
                </tr>
              </thead>
              <tbody>
                {AGRIMED_PRODUCTS.map((p) => (
                  <tr key={p.id}>
                    <td><strong>{p.productName}</strong></td>
                    <td>{p.category}</td>
                    <td>{p.verificationStatus}</td>
                    <td><span className="badge badge-demo">{p.recordType}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {tab === 'crops' && (
        <div className="card">
          <h2 className="card-title" style={{ marginBottom: 12 }}>Crop Knowledge Catalog</h2>
          <div className="table-wrap">
            <table className="table">
              <thead>
                <tr>
                  <th>Crop</th>
                  <th>Seasons</th>
                  <th>pH Range</th>
                  <th>Duration</th>
                </tr>
              </thead>
              <tbody>
                {CROP_RECOMMENDATIONS_DB.map((c) => (
                  <tr key={c.crop}>
                    <td><strong>{c.crop}</strong></td>
                    <td>{c.seasons.join(', ')}</td>
                    <td>{c.phRange[0]} – {c.phRange[1]}</td>
                    <td>{c.duration}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {tab === 'marketplace' && (
        <div className="card">
          <h2 className="card-title" style={{ marginBottom: 12 }}>Marketplace Listings Moderation (LocalStorage)</h2>
          {marketplace.length > 0 ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {marketplace.map((m) => (
                <div key={m.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: 12, borderRadius: 10, background: 'var(--bg-surface-muted)' }}>
                  <div>
                    <strong>{m.title}</strong>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{m.seller} • {m.price}</div>
                  </div>
                  <button
                    type="button"
                    className="btn btn-danger btn-sm"
                    onClick={() => setMarketplace((prev) => prev.filter((item) => item.id !== m.id))}
                  >
                    <Trash2 size={14} /> Remove
                  </button>
                </div>
              ))}
            </div>
          ) : (
            <div className="empty-state">No marketplace items in LocalStorage.</div>
          )}
        </div>
      )}

      {tab === 'community' && (
        <div className="card">
          <h2 className="card-title" style={{ marginBottom: 12 }}>Community Moderation (LocalStorage)</h2>
          {posts.length > 0 ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {posts.map((p) => (
                <div key={p.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: 12, borderRadius: 10, background: 'var(--bg-surface-muted)' }}>
                  <div>
                    <strong>{p.title}</strong>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{p.author} • {p.category}</div>
                  </div>
                  <button
                    type="button"
                    className="btn btn-danger btn-sm"
                    onClick={() => setPosts((prev) => prev.filter((item) => item.id !== p.id))}
                  >
                    <Trash2 size={14} /> Delete Post
                  </button>
                </div>
              ))}
            </div>
          ) : (
            <div className="empty-state">No community posts in LocalStorage.</div>
          )}
        </div>
      )}

      {tab === 'sources' && (
        <div className="card">
          <h2 className="card-title" style={{ marginBottom: 12 }}>Official Indian Agricultural Sources</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {OFFICIAL_SOURCES.map((s) => (
              <div key={s.url} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12, padding: 12, borderRadius: 12, background: 'var(--bg-surface-muted)' }}>
                <div>
                  <strong>{s.name}</strong>
                  <div style={{ fontSize: '0.84rem', color: 'var(--text-secondary)' }}>{s.desc}</div>
                </div>
                <a href={s.url} target="_blank" rel="noreferrer" className="btn btn-outline btn-sm">
                  Visit <ExternalLink size={13} />
                </a>
              </div>
            ))}
          </div>
          <div className="banner banner-info" style={{ marginTop: 16, marginBottom: 0 }}>
            <ShieldAlert size={18} />
            <span>AgriSmart respects official site terms and uses API-ready hooks instead of unauthorized scraping.</span>
          </div>
        </div>
      )}
    </DashboardLayout>
  );
}
