import { useState, useMemo } from 'react';
import { Calculator, AlertTriangle, RotateCcw, Sparkles } from 'lucide-react';
import { DashboardLayout } from '../layouts/DashboardLayout';
import { DemoNotice } from '../components/DemoNotice';
import { calculateSmartDosage, convertArea } from '../utils/calculations';
import { formatNumber } from '../utils/formatters';

export function DosageCalculatorPage() {
  const [form, setForm] = useState({
    productName: '',
    labelDosage: '200',
    dosageUnit: 'ml_per_acre',
    farmArea: '2',
    areaUnit: 'acre',
    waterPerAcre: '200',
    tankCapacity: '16',
  });

  const result = useMemo(() => {
    return calculateSmartDosage({
      dosageValue: form.labelDosage,
      dosageUnit: form.dosageUnit,
      farmArea: form.farmArea,
      areaUnit: form.areaUnit,
      waterPerAcreLitres: form.waterPerAcre,
      tankCapacityLitres: form.tankCapacity,
    });
  }, [form]);

  const loadArithmeticExample = () => {
    setForm({
      productName: 'Sample Arithmetic Example (Not a Real Recommendation)',
      labelDosage: '200',
      dosageUnit: 'ml_per_acre',
      farmArea: '2',
      areaUnit: 'acre',
      waterPerAcre: '200',
      tankCapacity: '16',
    });
  };

  const resetForm = () => {
    setForm({
      productName: '',
      labelDosage: '',
      dosageUnit: 'ml_per_acre',
      farmArea: '',
      areaUnit: 'acre',
      waterPerAcre: '',
      tankCapacity: '16',
    });
  };

  const areaNum = Number(form.farmArea) || 0;

  return (
    <DashboardLayout>
      <div className="page-header">
        <div>
          <span className="badge badge-info">PRECISION ARITHMETIC TOOL</span>
          <h1 className="page-title" style={{ marginTop: 8 }}>Smart Dosage Calculator</h1>
          <p className="page-subtitle">
            Calculate total product quantity, water volume, and spray tanks strictly from the verified dosage printed on your official product label.
          </p>
        </div>
        <div className="page-actions">
          <button type="button" className="btn btn-outline" onClick={loadArithmeticExample}>
            <Sparkles size={15} /> Load 200 ml/acre × 2 acre Example
          </button>
          <button type="button" className="btn btn-outline" onClick={resetForm}>
            <RotateCcw size={15} /> Clear
          </button>
        </div>
      </div>

      <DemoNotice
        variant="warning"
        badge="SAFETY REQUIREMENT"
        title="User-Entered / Verified Label Values Only"
        message="This calculator performs pure arithmetic (e.g., 200 ml/acre × 2 acres = 400 ml). It never invents or recommends a pesticide dosage. Always match units and application method to the official registered pack label."
      />

      <div className="grid grid-2">
        <div className="card">
          <h2 className="card-title" style={{ marginBottom: 16 }}>Enter Official Label & Field Values</h2>
          <div className="form-grid">
            <div className="form-group full">
              <label className="form-label" htmlFor="calc-product">Product Name (from your pack label)</label>
              <input
                id="calc-product"
                className="form-input"
                value={form.productName}
                onChange={(e) => setForm({ ...form, productName: e.target.value })}
                placeholder="e.g., Registered Bio-Input or Label Name"
              />
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="calc-dosage">Label Dosage *</label>
              <input
                id="calc-dosage"
                type="number"
                min="0"
                step="any"
                className="form-input"
                value={form.labelDosage}
                onChange={(e) => setForm({ ...form, labelDosage: e.target.value })}
                placeholder="e.g., 200"
              />
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="calc-unit">Dosage Unit</label>
              <select
                id="calc-unit"
                className="form-select"
                value={form.dosageUnit}
                onChange={(e) => setForm({ ...form, dosageUnit: e.target.value })}
              >
                <option value="ml_per_acre">ml per Acre</option>
                <option value="g_per_acre">grams (g) per Acre</option>
                <option value="ml_per_hectare">ml per Hectare</option>
                <option value="g_per_hectare">grams (g) per Hectare</option>
                <option value="ml_per_litre">ml per Litre of Water</option>
              </select>
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="calc-area">Farm Area *</label>
              <input
                id="calc-area"
                type="number"
                min="0"
                step="any"
                className="form-input"
                value={form.farmArea}
                onChange={(e) => setForm({ ...form, farmArea: e.target.value })}
                placeholder="e.g., 2"
              />
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="calc-area-unit">Area Unit</label>
              <select
                id="calc-area-unit"
                className="form-select"
                value={form.areaUnit}
                onChange={(e) => setForm({ ...form, areaUnit: e.target.value })}
              >
                <option value="acre">Acre</option>
                <option value="hectare">Hectare</option>
                <option value="guntha">Guntha (40 Guntha = 1 Acre)</option>
              </select>
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="calc-water">Label Water Quantity (Litres / Acre)</label>
              <input
                id="calc-water"
                type="number"
                min="0"
                step="any"
                className="form-input"
                value={form.waterPerAcre}
                onChange={(e) => setForm({ ...form, waterPerAcre: e.target.value })}
                placeholder="Optional unless using ml/L"
              />
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="calc-tank">Sprayer Tank Capacity (Litres)</label>
              <input
                id="calc-tank"
                type="number"
                min="1"
                step="any"
                className="form-input"
                value={form.tankCapacity}
                onChange={(e) => setForm({ ...form, tankCapacity: e.target.value })}
                placeholder="e.g., 15 or 16"
              />
            </div>
          </div>

          <div style={{ marginTop: 18, padding: 14, borderRadius: 12, background: 'var(--bg-surface-muted)', fontSize: '0.84rem' }}>
            <strong>Live Area Conversion:</strong>{' '}
            {formatNumber(convertArea(areaNum, form.areaUnit, 'acre'), 3)} Acres ={' '}
            {formatNumber(convertArea(areaNum, form.areaUnit, 'hectare'), 3)} Hectares ={' '}
            {formatNumber(convertArea(areaNum, form.areaUnit, 'guntha'), 1)} Gunthas
          </div>
        </div>

        <div className="card card-dark" style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <Calculator size={22} color="#D7F36A" />
            <h2 style={{ fontSize: '1.25rem' }}>Calculation Results</h2>
          </div>

          {!result ? (
            <div style={{ padding: 24, borderRadius: 14, background: 'rgba(255,255,255,0.06)', color: '#A5B9A4' }}>
              Enter valid positive numbers for Label Dosage and Farm Area to compute exact quantities.
            </div>
          ) : result.error ? (
            <div className="banner banner-warning">{result.error}</div>
          ) : (
            <>
              {form.productName && (
                <div style={{ fontSize: '0.9rem', color: '#D7F36A', fontWeight: 600 }}>
                  Product: {form.productName}
                </div>
              )}

              <div className="grid grid-2" style={{ gap: 14 }}>
                <div style={{ padding: 16, borderRadius: 14, background: 'rgba(255,255,255,0.08)' }}>
                  <div style={{ fontSize: '0.78rem', color: '#A5B9A4' }}>Required Product Quantity</div>
                  <div style={{ fontSize: '1.85rem', fontWeight: 800, color: '#D7F36A', marginTop: 4 }}>
                    {formatNumber(result.rawAmount, 2)} {result.baseUnit}
                  </div>
                  <div style={{ fontSize: '0.84rem', color: '#F3F0E7', marginTop: 2 }}>
                    ({formatNumber(result.convertedAmount, 3)} {result.convertedUnit})
                  </div>
                </div>

                <div style={{ padding: 16, borderRadius: 14, background: 'rgba(255,255,255,0.08)' }}>
                  <div style={{ fontSize: '0.78rem', color: '#A5B9A4' }}>Required Water (if label supplied)</div>
                  <div style={{ fontSize: '1.85rem', fontWeight: 800, marginTop: 4 }}>
                    {result.totalWaterLitres ? `${formatNumber(result.totalWaterLitres, 1)} L` : 'Not specified'}
                  </div>
                  <div style={{ fontSize: '0.84rem', color: '#A5B9A4', marginTop: 2 }}>
                    {result.tanksNeeded
                      ? `${result.tanksNeeded} tank(s) (${formatNumber(result.exactTanks, 2)} exact @ ${form.tankCapacity}L)`
                      : 'Enter water & tank size'}
                  </div>
                </div>
              </div>

              <div style={{ padding: 14, borderRadius: 12, background: 'rgba(0,0,0,0.22)', border: '1px solid rgba(215,243,106,0.25)' }}>
                <div style={{ fontSize: '0.76rem', color: '#D7F36A', fontWeight: 700, textTransform: 'uppercase' }}>
                  Calculation Formula
                </div>
                <div style={{ marginTop: 6, fontFamily: 'monospace', fontSize: '0.92rem', color: '#FFFFFF' }}>
                  {result.formula}
                </div>
              </div>

              <div style={{ marginTop: 'auto', padding: 14, borderRadius: 12, background: 'rgba(254, 243, 199, 0.14)', border: '1px solid rgba(252, 211, 77, 0.35)', fontSize: '0.84rem', display: 'flex', gap: 10 }}>
                <AlertTriangle size={18} color="#FCD34D" style={{ flexShrink: 0, marginTop: 2 }} />
                <div>
                  <strong>Safety Reminder:</strong> Wear gloves, goggles, and mask. Never mix incompatible products. Verify crop stage, Pre-Harvest Interval (PHI), and water volume on the official printed label.
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </DashboardLayout>
  );
}
