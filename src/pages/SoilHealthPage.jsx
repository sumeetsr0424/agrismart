import { useState, useMemo } from 'react';
import { FlaskConical, Upload, ExternalLink, CheckCircle2 } from 'lucide-react';
import { DashboardLayout } from '../layouts/DashboardLayout';
import { DemoNotice } from '../components/DemoNotice';

export function SoilHealthPage() {
  const [soil, setSoil] = useState({
    soilType: 'Black Cotton (Vertisol)',
    ph: '6.8',
    nitrogen: '240',
    phosphorus: '18',
    potassium: '210',
    organicCarbon: '0.52',
    moisture: '42',
  });
  const [reportFile, setReportFile] = useState('');

  const insights = useMemo(() => {
    const ph = Number(soil.ph) || 7;
    const n = Number(soil.nitrogen) || 0;
    const p = Number(soil.phosphorus) || 0;
    const k = Number(soil.potassium) || 0;
    const oc = Number(soil.organicCarbon) || 0;
    const m = Number(soil.moisture) || 0;

    const list = [];

    if (ph < 6.0) {
      list.push({ title: 'Acidic pH Range', status: 'warning', note: 'Soil pH below 6.0 can reduce phosphorus availability. Confirm liming need via a laboratory Soil Health Card.' });
    } else if (ph > 7.8) {
      list.push({ title: 'Alkaline pH Range', status: 'warning', note: 'pH above 7.8 can lock micronutrients like zinc & iron. Organic compost and lab-guided gypsum assessment help.' });
    } else {
      list.push({ title: 'Balanced Soil pH', status: 'success', note: 'pH 6.0–7.8 supports optimal nutrient uptake for most field and vegetable crops.' });
    }

    if (oc < 0.5) {
      list.push({ title: 'Low Organic Carbon (<0.5%)', status: 'warning', note: 'Consider adding well-decomposed FYM, vermicompost, or green manuring crops (dhaincha/sunhemp).' });
    } else {
      list.push({ title: 'Moderate–Good Organic Carbon', status: 'success', note: 'Continue crop residue mulching and compost additions to sustain microbial life.' });
    }

    list.push({
      title: 'NPK Reference Snapshot (kg/ha)',
      status: 'info',
      note: `Nitrogen: ${n < 280 ? 'Low (<280)' : n <= 560 ? 'Medium' : 'High'} • Phosphorus: ${p < 10 ? 'Low' : p <= 25 ? 'Medium' : 'High'} • Potassium: ${k < 108 ? 'Low' : k <= 280 ? 'Medium' : 'High'}.`,
    });

    list.push({
      title: `Soil Moisture: ${m}%`,
      status: m < 25 ? 'warning' : 'success',
      note: m < 25 ? 'Topsoil looks dry — check root-zone moisture before next irrigation.' : 'Adequate moisture band for active root uptake.',
    });

    return list;
  }, [soil]);

  return (
    <DashboardLayout>
      <div className="page-header">
        <div>
          <span className="badge badge-info">EDUCATIONAL SOIL INSIGHTS</span>
          <h1 className="page-title" style={{ marginTop: 8 }}>Soil Health Analyzer</h1>
          <p className="page-subtitle">
            Enter your Soil Health Card numbers or soil readings to review general agronomic interpretation.
          </p>
        </div>
        <a href="https://soilhealth.dac.gov.in/" target="_blank" rel="noreferrer" className="btn btn-primary">
          Soil Health Card Portal <ExternalLink size={15} />
        </a>
      </div>

      <DemoNotice
        variant="info"
        badge="EDUCATIONAL VS LAB RESULTS"
        title="Not a Laboratory Diagnosis"
        message="Insights generated here are educational interpretations of the numbers you enter. Official fertilizer recommendations must be based on an accredited Soil Testing Lab report."
      />

      <div className="grid grid-2">
        <div className="card">
          <h2 className="card-title" style={{ marginBottom: 14 }}>Soil Parameters Input</h2>
          <div className="form-grid">
            <div className="form-group full">
              <label className="form-label">Soil Type</label>
              <select className="form-select" value={soil.soilType} onChange={(e) => setSoil({ ...soil, soilType: e.target.value })}>
                <option>Black Cotton (Vertisol)</option>
                <option>Loamy</option>
                <option>Sandy Loam</option>
                <option>Clay Loam</option>
                <option>Alluvial</option>
                <option>Red Loam</option>
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">Soil pH</label>
              <input type="number" step="0.1" className="form-input" value={soil.ph} onChange={(e) => setSoil({ ...soil, ph: e.target.value })} />
            </div>
            <div className="form-group">
              <label className="form-label">Organic Carbon (%)</label>
              <input type="number" step="0.01" className="form-input" value={soil.organicCarbon} onChange={(e) => setSoil({ ...soil, organicCarbon: e.target.value })} />
            </div>
            <div className="form-group">
              <label className="form-label">Nitrogen N (kg/ha)</label>
              <input type="number" className="form-input" value={soil.nitrogen} onChange={(e) => setSoil({ ...soil, nitrogen: e.target.value })} />
            </div>
            <div className="form-group">
              <label className="form-label">Phosphorus P (kg/ha)</label>
              <input type="number" className="form-input" value={soil.phosphorus} onChange={(e) => setSoil({ ...soil, phosphorus: e.target.value })} />
            </div>
            <div className="form-group">
              <label className="form-label">Potassium K (kg/ha)</label>
              <input type="number" className="form-input" value={soil.potassium} onChange={(e) => setSoil({ ...soil, potassium: e.target.value })} />
            </div>
            <div className="form-group">
              <label className="form-label">Soil Moisture (%)</label>
              <input type="number" className="form-input" value={soil.moisture} onChange={(e) => setSoil({ ...soil, moisture: e.target.value })} />
            </div>
          </div>

          <div style={{ marginTop: 18 }}>
            <label className="form-label" style={{ display: 'block', marginBottom: 6 }}>
              Future Lab Soil Report Upload (PDF/Image Preview Placeholder)
            </label>
            <label className="dropzone" style={{ display: 'block', padding: 16 }}>
              <input
                type="file"
                accept=".pdf,image/*"
                onChange={(e) => setReportFile(e.target.files?.[0]?.name || '')}
                style={{ display: 'none' }}
              />
              <Upload size={20} style={{ margin: '0 auto 6px' }} />
              <div style={{ fontSize: '0.84rem', fontWeight: 600 }}>
                {reportFile ? `Attached for future OCR: ${reportFile}` : 'Attach Soil Health Card PDF or Photo'}
              </div>
            </label>
          </div>
        </div>

        <div className="card">
          <div className="card-header">
            <h2 className="card-title" style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <FlaskConical size={18} /> Educational Soil Insights
            </h2>
            <span className="badge badge-demo">Educational</span>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {insights.map((item) => (
              <div
                key={item.title}
                style={{
                  padding: 14,
                  borderRadius: 12,
                  background: 'var(--bg-surface-muted)',
                  border: '1px solid var(--border-color)',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
                  <strong>{item.title}</strong>
                  <span className={`badge badge-${item.status}`}>{item.status.toUpperCase()}</span>
                </div>
                <p style={{ fontSize: '0.86rem', color: 'var(--text-secondary)', marginTop: 6 }}>{item.note}</p>
              </div>
            ))}
          </div>
          <div style={{ marginTop: 16, fontSize: '0.84rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: 6 }}>
            <CheckCircle2 size={15} /> Collect soil samples at 15 cm depth in a zig-zag pattern for lab testing.
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
