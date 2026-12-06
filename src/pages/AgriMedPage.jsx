import { useState, useMemo } from 'react';
import { Search, ShieldAlert, ExternalLink, X, CheckCircle2, Info } from 'lucide-react';
import { DashboardLayout } from '../layouts/DashboardLayout';
import { DemoNotice } from '../components/DemoNotice';
import { AGRIMED_CATEGORIES, AGRIMED_PRODUCTS } from '../data/agrimedData';

export function AgriMedPage() {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [selectedProduct, setSelectedProduct] = useState(null);

  const filteredProducts = useMemo(() => {
    return AGRIMED_PRODUCTS.filter((item) => {
      const matchesCat = category === 'All' || item.category === category;
      const q = search.trim().toLowerCase();
      const matchesSearch =
        !q ||
        item.productName.toLowerCase().includes(q) ||
        item.activeIngredient.toLowerCase().includes(q) ||
        item.targetPestOrDisease.toLowerCase().includes(q) ||
        item.suitableCrops.some((c) => c.toLowerCase().includes(q));
      return matchesCat && matchesSearch;
    });
  }, [search, category]);

  return (
    <DashboardLayout>
      <div className="page-header">
        <div>
          <span className="badge badge-warning">AGRIMED SAFETY REFERENCE</span>
          <h1 className="page-title" style={{ marginTop: 8 }}>AgriMed — Agricultural Medicine Database</h1>
          <p className="page-subtitle">
            Understand crop-protection categories, active ingredients, PPE, pre-harvest intervals, and official label verification rules.
          </p>
        </div>
        <a
          href="https://ppqs.gov.in/"
          target="_blank"
          rel="noreferrer"
          className="btn btn-primary"
        >
          Verify at PPQS Portal <ExternalLink size={15} />
        </a>
      </div>

      <DemoNotice
        variant="danger"
        badge="SAFETY DISCLAIMER"
        title="Consult Official Product Labels & Local Agronomists"
        message="AgriMed never invents pesticide dosages, never recommends banned/unregistered chemicals, and never recommends human or veterinary antibiotics for crops. Records below are demonstration references — always read the physical CIB&RC / PPQS-approved container leaflet before mixing or spraying."
      />

      {/* Search & Category Filter */}
      <div className="card" style={{ marginBottom: 20 }}>
        <div style={{ position: 'relative', marginBottom: 14 }}>
          <Search size={18} style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
          <input
            type="search"
            className="form-input"
            style={{ paddingLeft: 42 }}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by product, active ingredient, crop (e.g. Tomato), or pest..."
          />
        </div>
        <div className="pill-row">
          {AGRIMED_CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              className={`pill ${category === cat ? 'active' : ''}`}
              onClick={() => setCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Product Grid */}
      {filteredProducts.length > 0 ? (
        <div className="grid grid-3">
          {filteredProducts.map((product) => (
            <div key={product.id} className="card card-hover" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 8 }}>
                <span className="badge badge-info">{product.category}</span>
                <span className="badge badge-demo">{product.recordType}</span>
              </div>

              <div>
                <h3 style={{ fontSize: '1.06rem' }}>{product.productName}</h3>
                <div style={{ fontSize: '0.84rem', color: 'var(--text-secondary)', marginTop: 4 }}>
                  <strong>Active Ingredient:</strong> {product.activeIngredient}
                </div>
              </div>

              <div style={{ fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
                <strong>Crops:</strong> {product.suitableCrops.join(', ')}
              </div>

              <div
                style={{
                  padding: 10,
                  borderRadius: 10,
                  background: 'var(--status-warning-bg)',
                  color: 'var(--status-warning-text)',
                  fontSize: '0.82rem',
                  fontWeight: 600,
                }}
              >
                {product.verifiedDosage ? product.verifiedDosage : product.verifiedDosageDisplay}
              </div>

              <div style={{ marginTop: 'auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: 6 }}>
                <span style={{ fontSize: '0.76rem', color: 'var(--text-muted)' }}>
                  {product.verificationStatus}
                </span>
                <button
                  type="button"
                  className="btn btn-primary btn-sm"
                  onClick={() => setSelectedProduct(product)}
                >
                  View Safety Sheet
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="empty-state">
          No AgriMed records matched your search. Try clearing the search box or switching categories.
        </div>
      )}

      {/* Product Detail Modal */}
      {selectedProduct && (
        <div className="modal-backdrop" onClick={() => setSelectedProduct(null)}>
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 12, marginBottom: 14 }}>
              <div>
                <div style={{ display: 'flex', gap: 8, marginBottom: 8, flexWrap: 'wrap' }}>
                  <span className="badge badge-info">{selectedProduct.category}</span>
                  <span className="badge badge-demo">{selectedProduct.recordType}</span>
                </div>
                <h2 style={{ fontSize: '1.35rem' }}>{selectedProduct.productName}</h2>
              </div>
              <button type="button" className="icon-btn" onClick={() => setSelectedProduct(null)} aria-label="Close modal">
                <X size={18} />
              </button>
            </div>

            <div className="banner banner-warning" style={{ marginBottom: 16 }}>
              <ShieldAlert size={18} />
              <div>
                <strong>{selectedProduct.verifiedDosageDisplay}</strong> — Do not invent mixing ratios. Follow official leaflet only.
              </div>
            </div>

            <div style={{ display: 'grid', gap: 10, fontSize: '0.89rem' }}>
              {[
                ['Active Ingredient', selectedProduct.activeIngredient],
                ['Brand Reference', selectedProduct.brandName],
                ['Formulation', selectedProduct.formulation],
                ['Suitable Crops', selectedProduct.suitableCrops.join(', ')],
                ['Target Pest / Disease', selectedProduct.targetPestOrDisease],
                ['Application Method', selectedProduct.applicationMethod],
                ['Water Quantity', selectedProduct.waterQuantity],
                ['Application Frequency', selectedProduct.applicationFrequency],
                ['Pre-Harvest Interval (PHI)', selectedProduct.preHarvestInterval],
                ['Re-Entry Interval (REI)', selectedProduct.reEntryInterval],
                ['Protective Equipment (PPE)', selectedProduct.protectiveEquipment],
                ['Safety Precautions', selectedProduct.safetyPrecautions],
                ['First-Aid Information', selectedProduct.firstAid],
                ['Storage Instructions', selectedProduct.storageInstructions],
                ['Official Source', selectedProduct.officialSource],
                ['Verification Status', selectedProduct.verificationStatus],
              ].map(([label, value]) => (
                <div
                  key={label}
                  style={{
                    display: 'grid',
                    gridTemplateColumns: '175px 1fr',
                    gap: 10,
                    padding: '8px 10px',
                    borderRadius: 10,
                    background: 'var(--bg-surface-muted)',
                  }}
                >
                  <strong style={{ color: 'var(--text-secondary)' }}>{label}</strong>
                  <span>{value}</span>
                </div>
              ))}
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 20, flexWrap: 'wrap', gap: 10 }}>
              <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: 6 }}>
                <Info size={14} /> Check official PPQS label before use
              </span>
              <button type="button" className="btn btn-primary" onClick={() => setSelectedProduct(null)}>
                <CheckCircle2 size={16} /> Close
              </button>
            </div>
          </div>
        </div>
      )}
    </DashboardLayout>
  );
}
