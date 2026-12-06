import { useState, useMemo } from 'react';
import { Sprout, CheckCircle2 } from 'lucide-react';
import { DashboardLayout } from '../layouts/DashboardLayout';
import { DemoNotice } from '../components/DemoNotice';
import { CROP_RECOMMENDATIONS_DB } from '../data/agriData';

export function CropRecommendationPage() {
  const [inputs, setInputs] = useState({
    state: 'Maharashtra',
    district: 'Nashik',
    soilType: 'Black Cotton (Vertisol)',
    soilPh: '6.8',
    waterAvailability: 'Medium',
    season: 'Rabi',
    landArea: '3',
    temperature: '24',
    rainfall: 'Low-Moderate',
  });

  const recommendations = useMemo(() => {
    const ph = Number(inputs.soilPh) || 6.8;
    const temp = Number(inputs.temperature) || 24;

    return CROP_RECOMMENDATIONS_DB.map((crop) => {
      let score = 0;
      if (crop.seasons.includes(inputs.season)) score += 3;
      if (crop.soils.includes(inputs.soilType)) score += 2;
      if (crop.waterNeeds.includes(inputs.waterAvailability)) score += 2;
      if (ph >= crop.phRange[0] && ph <= crop.phRange[1]) score += 2;
      if (temp >= crop.tempRange[0] && temp <= crop.tempRange[1]) score += 1;
      return { ...crop, score };
    })
      .filter((c) => c.score >= 4)
      .sort((a, b) => b.score - a.score);
  }, [inputs]);

  return (
    <DashboardLayout>
      <div className="page-header">
        <div>
          <span className="badge badge-info">EDUCATIONAL ADVISORY TOOL</span>
          <h1 className="page-title" style={{ marginTop: 8 }}>Crop Recommendation Tool</h1>
          <p className="page-subtitle">
            Explore crop options aligned with your season, soil type, pH, temperature, and water availability.
          </p>
        </div>
      </div>

      <DemoNotice
        variant="info"
        badge="LOCAL CONDITIONS DISCLAIMER"
        title="Informational Suggestions Only"
        message="Crop suitability depends strongly on local microclimate, seed variety, drainage, pest pressure, and market demand. Confirm final variety selection with your district Krishi Vigyan Kendra (KVK)."
      />

      <div className="grid grid-2">
        <div className="card">
          <h2 className="card-title" style={{ marginBottom: 14 }}>Field & Climate Inputs</h2>
          <div className="form-grid">
            <div className="form-group">
              <label className="form-label">State</label>
              <input className="form-input" value={inputs.state} onChange={(e) => setInputs({ ...inputs, state: e.target.value })} />
            </div>
            <div className="form-group">
              <label className="form-label">District</label>
              <input className="form-input" value={inputs.district} onChange={(e) => setInputs({ ...inputs, district: e.target.value })} />
            </div>
            <div className="form-group">
              <label className="form-label">Soil Type</label>
              <select className="form-select" value={inputs.soilType} onChange={(e) => setInputs({ ...inputs, soilType: e.target.value })}>
                <option>Black Cotton (Vertisol)</option>
                <option>Loamy</option>
                <option>Sandy Loam</option>
                <option>Clay Loam</option>
                <option>Alluvial</option>
                <option>Red Loam</option>
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">Soil pH (4.5 – 9.0)</label>
              <input type="number" step="0.1" min="4" max="9.5" className="form-input" value={inputs.soilPh} onChange={(e) => setInputs({ ...inputs, soilPh: e.target.value })} />
            </div>
            <div className="form-group">
              <label className="form-label">Season</label>
              <select className="form-select" value={inputs.season} onChange={(e) => setInputs({ ...inputs, season: e.target.value })}>
                <option value="Rabi">Rabi (Winter)</option>
                <option value="Kharif">Kharif (Monsoon)</option>
                <option value="Zaid">Zaid (Summer)</option>
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">Water Availability</label>
              <select className="form-select" value={inputs.waterAvailability} onChange={(e) => setInputs({ ...inputs, waterAvailability: e.target.value })}>
                <option value="Low">Low (Rainfed / Limited)</option>
                <option value="Medium">Medium (Supplemental / Drip)</option>
                <option value="High">High (Assured Canal / Borewell)</option>
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">Avg Temperature (°C)</label>
              <input type="number" className="form-input" value={inputs.temperature} onChange={(e) => setInputs({ ...inputs, temperature: e.target.value })} />
            </div>
            <div className="form-group">
              <label className="form-label">Rainfall Condition</label>
              <select className="form-select" value={inputs.rainfall} onChange={(e) => setInputs({ ...inputs, rainfall: e.target.value })}>
                <option>Low-Moderate</option>
                <option>Moderate</option>
                <option>Heavy Monsoon</option>
              </select>
            </div>
            <div className="form-group full">
              <label className="form-label">Land Area (Acres)</label>
              <input type="number" min="0.1" step="0.1" className="form-input" value={inputs.landArea} onChange={(e) => setInputs({ ...inputs, landArea: e.target.value })} />
            </div>
          </div>
        </div>

        <div className="card">
          <div className="card-header">
            <h2 className="card-title">Suitable Crops for {inputs.district}, {inputs.state}</h2>
            <span className="badge badge-success">{recommendations.length} Matches</span>
          </div>

          {recommendations.length > 0 ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {recommendations.map((crop) => (
                <div
                  key={crop.crop}
                  style={{
                    padding: 16,
                    borderRadius: 14,
                    background: 'var(--bg-surface-muted)',
                    border: '1px solid var(--border-color)',
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
                    <strong style={{ fontSize: '1.05rem', display: 'flex', alignItems: 'center', gap: 8 }}>
                      <Sprout size={18} color="#183D32" /> {crop.crop}
                    </strong>
                    <span className="badge badge-lime">Duration: {crop.duration}</span>
                  </div>
                  <p style={{ fontSize: '0.86rem', color: 'var(--text-secondary)', marginTop: 8 }}>
                    <strong>Why it fits:</strong> {crop.reason}
                  </p>
                  <p style={{ fontSize: '0.84rem', color: 'var(--text-secondary)', marginTop: 6, display: 'flex', gap: 6 }}>
                    <CheckCircle2 size={15} color="#183D32" style={{ flexShrink: 0, marginTop: 2 }} />
                    <span><strong>Growing Needs:</strong> {crop.requirements}</span>
                  </p>
                </div>
              ))}
            </div>
          ) : (
            <div className="empty-state">
              No high-confidence matches for that exact combination. Adjust pH, temperature, or water availability to explore options.
            </div>
          )}
        </div>
      </div>
    </DashboardLayout>
  );
}
