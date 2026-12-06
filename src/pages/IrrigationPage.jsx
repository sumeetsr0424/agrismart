import { useState, useMemo } from 'react';
import { Droplets, CheckCircle2 } from 'lucide-react';
import { DashboardLayout } from '../layouts/DashboardLayout';
import { DemoNotice } from '../components/DemoNotice';

export function IrrigationPage() {
  const [form, setForm] = useState({
    crop: 'Tomato',
    soilType: 'Black Cotton (Vertisol)',
    landArea: '2',
    weather: 'Warm & Dry',
    waterAvailability: 'Drip (Controlled)',
    growthStage: 'Flowering / Fruit Set',
  });

  const plan = useMemo(() => {
    const soilFactor =
      form.soilType === 'Sandy Loam'
        ? { freq: 'Every 2–3 days (shorter cycles)', reason: 'Sandy soils drain fast and hold less moisture.' }
        : form.soilType === 'Black Cotton (Vertisol)' || form.soilType === 'Clay Loam'
          ? { freq: 'Every 5–7 days (or light drip pulses)', reason: 'Clay-rich soils retain water longer; avoid waterlogging.' }
          : { freq: 'Every 3–5 days', reason: 'Loamy soil balances drainage and retention.' };

    const stageTip =
      form.growthStage === 'Germination / Seedling'
        ? 'Keep top 5–8 cm evenly moist with gentle applications; avoid flooding young roots.'
        : form.growthStage === 'Flowering / Fruit Set'
          ? 'Critical moisture-sensitive stage — avoid sudden dry-to-wet stress to prevent flower drop or fruit cracking.'
          : form.growthStage === 'Maturity / Pre-Harvest'
            ? 'Gradually taper watering before harvest to improve fruit firmness, shelf life, and grain drying.'
            : 'Support steady root expansion with deep, well-spaced irrigation cycles.';

    const weatherAdjustment =
      form.weather === 'Rainy / Humid'
        ? 'Delay scheduled watering if rainfall >10 mm occurred in the past 48 hours.'
        : form.weather === 'Hot & Windy'
          ? 'Irrigate strictly in early morning or late evening to reduce evaporation.'
          : 'Standard morning irrigation window recommended.';

    return { soilFactor, stageTip, weatherAdjustment };
  }, [form]);

  return (
    <DashboardLayout>
      <div className="page-header">
        <div>
          <span className="badge badge-info">WATER MANAGEMENT PLANNER</span>
          <h1 className="page-title" style={{ marginTop: 8 }}>Smart Irrigation Assistant</h1>
          <p className="page-subtitle">
            Build an estimated irrigation rhythm based on crop stage, soil texture, and local weather conditions.
          </p>
        </div>
      </div>

      <DemoNotice
        variant="info"
        badge="PLANNING ESTIMATE"
        title="Exact Water Volume Requires Local Sensor / Evapotranspiration Data"
        message="This tool provides an educational scheduling guide rather than exact litre-per-plant prescriptions. Check root-zone moisture manually at 15 cm depth before operating pumps."
      />

      <div className="grid grid-2">
        <div className="card">
          <h2 className="card-title" style={{ marginBottom: 14 }}>Field & Crop Conditions</h2>
          <div className="form-grid">
            <div className="form-group">
              <label className="form-label">Crop</label>
              <input className="form-input" value={form.crop} onChange={(e) => setForm({ ...form, crop: e.target.value })} />
            </div>
            <div className="form-group">
              <label className="form-label">Land Area (Acres)</label>
              <input type="number" min="0.1" step="0.1" className="form-input" value={form.landArea} onChange={(e) => setForm({ ...form, landArea: e.target.value })} />
            </div>
            <div className="form-group">
              <label className="form-label">Soil Type</label>
              <select className="form-select" value={form.soilType} onChange={(e) => setForm({ ...form, soilType: e.target.value })}>
                <option>Black Cotton (Vertisol)</option>
                <option>Loamy</option>
                <option>Sandy Loam</option>
                <option>Clay Loam</option>
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">Weather Conditions</label>
              <select className="form-select" value={form.weather} onChange={(e) => setForm({ ...form, weather: e.target.value })}>
                <option>Warm & Dry</option>
                <option>Hot & Windy</option>
                <option>Cool / Mild</option>
                <option>Rainy / Humid</option>
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">Water / System Availability</label>
              <select className="form-select" value={form.waterAvailability} onChange={(e) => setForm({ ...form, waterAvailability: e.target.value })}>
                <option>Drip (Controlled)</option>
                <option>Sprinkler</option>
                <option>Furrow / Flood</option>
                <option>Limited Borewell</option>
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">Crop Growth Stage</label>
              <select className="form-select" value={form.growthStage} onChange={(e) => setForm({ ...form, growthStage: e.target.value })}>
                <option>Germination / Seedling</option>
                <option>Vegetative Growth</option>
                <option>Flowering / Fruit Set</option>
                <option>Maturity / Pre-Harvest</option>
              </select>
            </div>
          </div>
        </div>

        <div className="card card-dark" style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <Droplets size={22} color="#D7F36A" />
            <h2 style={{ fontSize: '1.25rem' }}>Estimated Schedule — {form.crop} ({form.landArea} ac)</h2>
          </div>

          <div style={{ padding: 14, borderRadius: 12, background: 'rgba(255,255,255,0.08)' }}>
            <div style={{ fontSize: '0.78rem', color: '#D7F36A', fontWeight: 700 }}>SUGGESTED INTERVAL</div>
            <div style={{ fontSize: '1.25rem', fontWeight: 800, marginTop: 4 }}>{plan.soilFactor.freq}</div>
            <div style={{ fontSize: '0.84rem', color: '#A5B9A4', marginTop: 4 }}>{plan.soilFactor.reason}</div>
          </div>

          <div style={{ padding: 14, borderRadius: 12, background: 'rgba(255,255,255,0.06)' }}>
            <strong style={{ color: '#D7F36A' }}>Stage Priority ({form.growthStage}):</strong>
            <p style={{ fontSize: '0.88rem', marginTop: 4, color: '#F3F0E7' }}>{plan.stageTip}</p>
          </div>

          <div style={{ padding: 14, borderRadius: 12, background: 'rgba(255,255,255,0.06)' }}>
            <strong style={{ color: '#D7F36A' }}>Weather & Timing Adjustment:</strong>
            <p style={{ fontSize: '0.88rem', marginTop: 4, color: '#F3F0E7' }}>{plan.weatherAdjustment}</p>
          </div>

          <div style={{ marginTop: 'auto', fontSize: '0.83rem', color: '#A5B9A4', display: 'flex', gap: 8 }}>
            <CheckCircle2 size={16} color="#D7F36A" style={{ flexShrink: 0 }} />
            <span>Tip: Using crop-straw mulch between rows cuts soil evaporation and keeps root temperature stable.</span>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
