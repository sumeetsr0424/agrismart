import { useState } from 'react';
import { Store, Plus, Trash2, Search, PhoneCall, X, Image as ImageIcon } from 'lucide-react';
import { DashboardLayout } from '../layouts/DashboardLayout';
import { DemoNotice } from '../components/DemoNotice';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { DEMO_MARKETPLACE_ITEMS } from '../data/agriData';

const CATEGORIES = ['All', 'Vegetables', 'Grains & Pulses', 'Organic Inputs', 'Equipment'];

export function MarketplacePage() {
  const [listings, setListings] = useLocalStorage('agrismart_marketplace', DEMO_MARKETPLACE_ITEMS);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [showAddForm, setShowAddForm] = useState(false);
  const [contactModal, setContactModal] = useState(null);
  const [contactMsg, setContactMsg] = useState('');
  const [contactSent, setContactSent] = useState(false);
  const [form, setForm] = useState({
    title: '',
    category: 'Vegetables',
    quantity: '',
    price: '',
    location: '',
    seller: '',
    description: '',
    photoDataUrl: '',
  });
  const [error, setError] = useState('');

  const handlePhotoUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => setForm((prev) => ({ ...prev, photoDataUrl: String(reader.result || '') }));
    reader.readAsDataURL(file);
  };

  const handleAddListing = (e) => {
    e.preventDefault();
    if (!form.title.trim() || !form.quantity.trim() || !form.price.trim() || !form.location.trim()) {
      setError('Please fill in Product Title, Quantity, Price, and Location.');
      return;
    }
    setError('');
    const newItem = {
      id: `mp-${Date.now()}`,
      ...form,
      seller: form.seller.trim() || 'Local Farmer (You)',
      isUserCreated: true,
      imageTint: '#183D32',
    };
    setListings((prev) => [newItem, ...prev]);
    setForm({
      title: '',
      category: 'Vegetables',
      quantity: '',
      price: '',
      location: '',
      seller: '',
      description: '',
      photoDataUrl: '',
    });
    setShowAddForm(false);
  };

  const removeListing = (id) => {
    setListings((prev) => prev.filter((item) => item.id !== id));
  };

  const filtered = listings.filter((item) => {
    const matchCat = category === 'All' || item.category === category;
    const q = search.trim().toLowerCase();
    const matchSearch =
      !q ||
      item.title.toLowerCase().includes(q) ||
      item.location.toLowerCase().includes(q) ||
      item.category.toLowerCase().includes(q);
    return matchCat && matchSearch;
  });

  return (
    <DashboardLayout>
      <div className="page-header">
        <div>
          <span className="badge badge-demo">DEMO MARKETPLACE • LOCALSTORAGE</span>
          <h1 className="page-title" style={{ marginTop: 8 }}>Farmer Marketplace</h1>
          <p className="page-subtitle">
            Browse agricultural produce & inputs, publish your own demo produce listings, and save them locally.
          </p>
        </div>
        <button type="button" className="btn btn-lime" onClick={() => setShowAddForm((s) => !s)}>
          <Plus size={16} /> {showAddForm ? 'Close Form' : 'Add Produce Listing'}
        </button>
      </div>

      <DemoNotice
        variant="info"
        badge="DEMO TRANSACTIONS"
        title="No Payment Gateway Active"
        message="This marketplace operates as a local demonstration board using browser LocalStorage. Contact actions are simulated and no online payments are processed."
      />

      {showAddForm && (
        <form className="card" style={{ marginBottom: 20 }} onSubmit={handleAddListing}>
          <h2 className="card-title" style={{ marginBottom: 14 }}>Create New Produce Listing</h2>
          <div className="form-grid">
            <div className="form-group">
              <label className="form-label">Product Title *</label>
              <input className="form-input" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} placeholder="e.g., Fresh Grade-A Pomegranates" />
            </div>
            <div className="form-group">
              <label className="form-label">Category</label>
              <select className="form-select" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}>
                {CATEGORIES.filter((c) => c !== 'All').map((c) => <option key={c}>{c}</option>)}
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">Quantity *</label>
              <input className="form-input" value={form.quantity} onChange={(e) => setForm({ ...form, quantity: e.target.value })} placeholder="e.g., 15 Quintals" />
            </div>
            <div className="form-group">
              <label className="form-label">Expected Price *</label>
              <input className="form-input" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} placeholder="e.g., ₹2,400 / Quintal" />
            </div>
            <div className="form-group">
              <label className="form-label">Location *</label>
              <input className="form-input" value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} placeholder="Village, District, State" />
            </div>
            <div className="form-group">
              <label className="form-label">Product Photo (optional)</label>
              <input type="file" accept="image/*" className="form-input" onChange={handlePhotoUpload} />
            </div>
            <div className="form-group full">
              <label className="form-label">Description</label>
              <textarea className="form-textarea" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} placeholder="Grade, packaging, harvest date..." />
            </div>
          </div>
          {error && <div className="form-error" style={{ marginTop: 8 }}>{error}</div>}
          <button type="submit" className="btn btn-primary" style={{ marginTop: 14 }}>Publish Demo Listing</button>
        </form>
      )}

      <div className="card" style={{ marginBottom: 20 }}>
        <div style={{ position: 'relative', marginBottom: 12 }}>
          <Search size={17} style={{ position: 'absolute', left: 13, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
          <input
            type="search"
            className="form-input"
            style={{ paddingLeft: 40 }}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search listings by crop, title, or location..."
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

      {filtered.length > 0 ? (
        <div className="grid grid-3">
          {filtered.map((item) => (
            <div key={item.id} className="card card-hover" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {item.photoDataUrl ? (
                <img src={item.photoDataUrl} alt={item.title} style={{ width: '100%', height: 150, objectFit: 'cover', borderRadius: 12 }} />
              ) : (
                <div
                  style={{
                    height: 120,
                    borderRadius: 12,
                    background: `linear-gradient(135deg, ${item.imageTint || '#183D32'}, #102C29)`,
                    color: '#D7F36A',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: 6,
                  }}
                >
                  <ImageIcon size={24} />
                  <span style={{ fontSize: '0.76rem', color: '#F3F0E7' }}>{item.category} • Demo Visual</span>
                </div>
              )}

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
                <span className="badge badge-info">{item.category}</span>
                {item.isUserCreated ? <span className="badge badge-lime">Your Listing</span> : <span className="badge badge-demo">DEMO</span>}
              </div>

              <h3 style={{ fontSize: '1.05rem' }}>{item.title}</h3>
              <div style={{ fontSize: '1.15rem', fontWeight: 800, color: 'var(--dark-forest)' }}>{item.price}</div>
              <div style={{ fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
                <strong>Qty:</strong> {item.quantity} • <strong>Location:</strong> {item.location}
              </div>
              <p style={{ fontSize: '0.84rem', color: 'var(--text-muted)', flex: 1 }}>{item.description}</p>

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8, paddingTop: 6 }}>
                <button
                  type="button"
                  className="btn btn-primary btn-sm"
                  style={{ flex: 1 }}
                  onClick={() => {
                    setContactModal(item);
                    setContactSent(false);
                    setContactMsg('');
                  }}
                >
                  <PhoneCall size={14} /> Demo Contact Seller
                </button>
                {item.isUserCreated && (
                  <button type="button" className="icon-btn" onClick={() => removeListing(item.id)} aria-label="Delete listing">
                    <Trash2 size={15} />
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="empty-state">No listings matched your search.</div>
      )}

      {contactModal && (
        <div className="modal-backdrop" onClick={() => setContactModal(null)}>
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
              <h2 style={{ fontSize: '1.2rem' }}>Demo Seller Inquiry</h2>
              <button type="button" className="icon-btn" onClick={() => setContactModal(null)}><X size={18} /></button>
            </div>
            <div className="banner banner-info">
              <Store size={18} />
              <div>This is a clearly labeled <strong>demo contact</strong> preview. No live SMS, call, or payment is sent.</div>
            </div>
            <p style={{ marginBottom: 12, fontSize: '0.9rem' }}>
              <strong>Listing:</strong> {contactModal.title} ({contactModal.seller})
            </p>
            {contactSent ? (
              <div className="banner banner-success">Demo inquiry preview recorded locally!</div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setContactSent(true);
                }}
              >
                <textarea
                  className="form-textarea"
                  required
                  value={contactMsg}
                  onChange={(e) => setContactMsg(e.target.value)}
                  placeholder="Write a sample inquiry about pickup date or grading..."
                />
                <button type="submit" className="btn btn-primary" style={{ marginTop: 12 }}>
                  Send Demo Inquiry
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </DashboardLayout>
  );
}
