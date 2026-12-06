import { Recycle, CheckCircle2 } from 'lucide-react';
import { DashboardLayout } from '../layouts/DashboardLayout';
import { CROP_WASTE_OPTIONS } from '../data/agriData';

export function CropWastePage() {
  return (
    <DashboardLayout>
      <div className="page-header">
        <div>
          <span className="badge badge-success">CIRCULAR FARMING</span>
          <h1 className="page-title" style={{ marginTop: 8 }}>Crop Waste & Residue Management</h1>
          <p className="page-subtitle">
            Turn straw, stalks, and organic farm waste into compost, mulch, vermicompost, biochar, or biomass value instead of burning.
          </p>
        </div>
      </div>

      <div className="grid grid-2">
        {CROP_WASTE_OPTIONS.map((item) => (
          <div key={item.id} className="card" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div className="stat-icon"><Recycle size={20} /></div>
              <span className="badge badge-lime">Eco Reuse</span>
            </div>
            <h2 style={{ fontSize: '1.15rem' }}>{item.material}</h2>
            <div style={{ fontSize: '0.9rem', fontWeight: 700, color: 'var(--dark-forest)' }}>
              Method: {item.method}
            </div>
            <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
              <strong>Benefits:</strong> {item.benefits}
            </p>
            <div style={{ padding: 12, borderRadius: 12, background: 'var(--bg-surface-muted)' }}>
              <strong style={{ fontSize: '0.84rem', display: 'block', marginBottom: 6 }}>Practical Steps:</strong>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                {item.steps.map((st, idx) => (
                  <div key={idx} style={{ display: 'flex', gap: 8, fontSize: '0.84rem' }}>
                    <CheckCircle2 size={15} color="#183D32" style={{ flexShrink: 0, marginTop: 2 }} />
                    <span>{st}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </DashboardLayout>
  );
}
