import { useState } from 'react';
import { Save, CheckCircle2, Tractor } from 'lucide-react';
import { DashboardLayout } from '../layouts/DashboardLayout';
import { useFarm } from '../context/FarmContext';

export function MyFarmPage() {
  const { farmProfile, setFarmProfile } = useFarm();
  const [form, setForm] = useState({
    ...farmProfile,
    secondaryCropsText: (farmProfile.secondaryCrops || []).join(', '),
  });
  const [saved, setSaved] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    const secondaryCrops = form.secondaryCropsText
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);

    setFarmProfile({
      farmerName: form.farmerName.trim() || 'Farmer',
      farmName: form.farmName.trim() || 'My Farm',
      location: form.location.trim() || 'India',
      state: form.state.trim(),
      district: form.district.trim(),
      landArea: Number(form.landArea) || 1,
      areaUnit: form.areaUnit,
      soilType: form.soilType,
      primaryCrop: form.primaryCrop.trim() || 'Wheat',
      secondaryCrops,
      irrigationMethod: form.irrigationMethod,
      season: form.season,
      registeredFarmsCount: Number(form.registeredFarmsCount) || 1,
    });
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <DashboardLayout>
      <div className="page-header">
        <div>
          <span className="badge badge-success">PERSONALIZED PROFILE • LOCALSTORAGE</span>
          <h1 className="page-title" style={{ marginTop: 8 }}>My Farm Intelligence Profile</h1>
          <p className="page-subtitle">
            Save your farm details below. Your Dashboard, Sidebar, and Profile Header update immediately from this saved profile.
          </p>
        </div>
      </div>

      {saved && (
        <div className="banner banner-success">
          <CheckCircle2 size={18} />
          <span>Farm profile saved to LocalStorage and synced across the dashboard!</span>
        </div>
      )}

      <div className="grid grid-2">
        <form className="card" onSubmit={handleSubmit}>
          <h2 className="card-title" style={{ marginBottom: 14 }}>Edit Farm Details</h2>
          <div className="form-grid">
            <div className="form-group">
              <label className="form-label">Farmer Name</label>
              <input className="form-input" value={form.farmerName} onChange={(e) => setForm({ ...form, farmerName: e.target.value })} />
            </div>
            <div className="form-group">
              <label className="form-label">Farm Name</label>
              <input className="form-input" value={form.farmName} onChange={(e) => setForm({ ...form, farmName: e.target.value })} />
            </div>
            <div className="form-group">
              <label className="form-label">Location Summary</label>
              <input className="form-input" value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} />
            </div>
            <div className="form-group">
              <label className="form-label">Registered Farm Plots</label>
              <input type="number" min="1" className="form-input" value={form.registeredFarmsCount} onChange={(e) => setForm({ ...form, registeredFarmsCount: e.target.value })} />
            </div>
            <div className="form-group">
              <label className="form-label">Land Area</label>
              <input type="number" min="0.1" step="0.1" className="form-input" value={form.landArea} onChange={(e) => setForm({ ...form, landArea: e.target.value })} />
            </div>
            <div className="form-group">
              <label className="form-label">Area Unit</label>
              <select className="form-select" value={form.areaUnit} onChange={(e) => setForm({ ...form, areaUnit: e.target.value })}>
                <option value="acre">acre</option>
                <option value="hectare">hectare</option>
                <option value="guntha">guntha</option>
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">Soil Type</label>
              <select className="form-select" value={form.soilType} onChange={(e) => setForm({ ...form, soilType: e.target.value })}>
                <option>Black Cotton (Vertisol)</option>
                <option>Loamy</option>
                <option>Sandy Loam</option>
                <option>Clay Loam</option>
                <option>Alluvial</option>
                <option>Red Loam</option>
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">Irrigation Method</label>
              <select className="form-select" value={form.irrigationMethod} onChange={(e) => setForm({ ...form, irrigationMethod: e.target.value })}>
                <option>Drip Irrigation</option>
                <option>Sprinkler</option>
                <option>Furrow / Canal</option>
                <option>Rainfed</option>
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">Primary Crop</label>
              <input className="form-input" value={form.primaryCrop} onChange={(e) => setForm({ ...form, primaryCrop: e.target.value })} />
            </div>
            <div className="form-group">
              <label className="form-label">Farming Season</label>
              <select className="form-select" value={form.season} onChange={(e) => setForm({ ...form, season: e.target.value })}>
                <option>Rabi</option>
                <option>Kharif</option>
                <option>Zaid</option>
              </select>
            </div>
            <div className="form-group full">
              <label className="form-label">Secondary Crops (comma separated)</label>
              <input className="form-input" value={form.secondaryCropsText} onChange={(e) => setForm({ ...form, secondaryCropsText: e.target.value })} />
            </div>
          </div>

          <button type="submit" className="btn btn-primary" style={{ marginTop: 16 }}>
            <Save size={16} /> Save Farm Profile
          </button>
        </form>

        <div className="card card-dark" style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <Tractor size={22} color="#D7F36A" />
            <h2 style={{ fontSize: '1.25rem' }}>Active Farm Card</h2>
          </div>
          <div style={{ padding: 16, borderRadius: 14, background: 'rgba(255,255,255,0.08)' }}>
            <div style={{ fontSize: '0.8rem', color: '#A5B9A4' }}>Farm & Grower</div>
            <div style={{ fontSize: '1.3rem', fontWeight: 800, color: '#D7F36A' }}>{farmProfile.farmName}</div>
            <div style={{ fontSize: '0.9rem', marginTop: 4 }}>{farmProfile.farmerName} • {farmProfile.location}</div>
          </div>
          <div style={{ display: 'grid', gap: 8, fontSize: '0.9rem' }}>
            <div><strong>Total Area:</strong> {farmProfile.landArea} {farmProfile.areaUnit} ({farmProfile.registeredFarmsCount} plots)</div>
            <div><strong>Soil Type:</strong> {farmProfile.soilType}</div>
            <div><strong>Primary Crop:</strong> {farmProfile.primaryCrop}</div>
            <div><strong>Secondary Crops:</strong> {(farmProfile.secondaryCrops || []).join(', ') || 'None'}</div>
            <div><strong>Irrigation:</strong> {farmProfile.irrigationMethod}</div>
            <div><strong>Season:</strong> {farmProfile.season}</div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
