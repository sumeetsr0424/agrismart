import { useState } from 'react';
import { Upload, FileScan, CheckCircle2, AlertTriangle, ShieldAlert } from 'lucide-react';
import { DashboardLayout } from '../layouts/DashboardLayout';
import { DemoNotice } from '../components/DemoNotice';
import { AGRIMED_PRODUCTS } from '../data/agrimedData';

export function LabelScannerPage() {
  const [previewUrl, setPreviewUrl] = useState('');
  const [fileName, setFileName] = useState('');
  const [scanState, setScanState] = useState({
    productName: '',
    activeIngredient: '',
    formulation: '',
    dosageText: '',
    cropPestInfo: '',
    safetyInstructions: '',
    expiryDate: '',
  });
  const [matchedRecord, setMatchedRecord] = useState(null);
  const [compared, setCompared] = useState(false);

  const handleImageUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setFileName(file.name);
    setPreviewUrl(URL.createObjectURL(file));
    setCompared(false);
  };

  const simulateOcrFill = () => {
    setScanState({
      productName: 'Copper Oxychloride 50% WP',
      activeIngredient: 'Copper Oxychloride 50% WP',
      formulation: 'WP (Wettable Powder)',
      dosageText: 'Check printed pack leaflet (user must verify)',
      cropPestInfo: 'Tomato / Potato — Leaf Spot & Blight',
      safetyInstructions: 'Wear gloves & mask. Keep away from water bodies.',
      expiryDate: '10/2027 (Verify physical pack stamp)',
    });
    setCompared(false);
  };

  const handleCompare = (e) => {
    e.preventDefault();
    const q = (scanState.activeIngredient || scanState.productName).trim().toLowerCase();
    const match = q
      ? AGRIMED_PRODUCTS.find(
          (p) =>
            p.productName.toLowerCase().includes(q) ||
            p.activeIngredient.toLowerCase().includes(q) ||
            q.includes(p.activeIngredient.toLowerCase().split(' ')[0])
        )
      : null;
    setMatchedRecord(match || null);
    setCompared(true);
  };

  return (
    <DashboardLayout>
      <div className="page-header">
        <div>
          <span className="badge badge-demo">OCR-READY DEMO INTERFACE</span>
          <h1 className="page-title" style={{ marginTop: 8 }}>Product Label Scanner</h1>
          <p className="page-subtitle">
            Upload a photograph of an agricultural product label, review extracted details, and compare against AgriMed safety records.
          </p>
        </div>
        <button type="button" className="btn btn-outline" onClick={simulateOcrFill}>
          <FileScan size={16} /> Fill Sample OCR Demo Text
        </button>
      </div>

      <DemoNotice
        variant="warning"
        badge="VERIFICATION POLICY"
        title="Photo Upload Is Not Proof of Registration"
        message="An uploaded label photograph never proves official product registration or authenticity. No live OCR backend is connected in this build; review and verify every field manually against the physical CIB&RC / PPQS pack leaflet."
      />

      <div className="grid grid-2">
        <div className="card">
          <h2 className="card-title" style={{ marginBottom: 14 }}>1. Upload Label Photograph</h2>
          <label className="dropzone" style={{ display: 'block', marginBottom: 16 }}>
            <input type="file" accept="image/*" onChange={handleImageUpload} style={{ display: 'none' }} />
            <Upload size={26} style={{ margin: '0 auto 8px', color: 'var(--dark-forest)' }} />
            <div style={{ fontWeight: 700 }}>Upload Front / Back Label Photo</div>
            <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)', marginTop: 4 }}>
              Ensure active ingredient, CIB registration number, and expiry date are legible
            </div>
          </label>

          {previewUrl ? (
            <div>
              <div style={{ fontSize: '0.82rem', fontWeight: 600, marginBottom: 6 }}>Preview: {fileName}</div>
              <img
                src={previewUrl}
                alt="Uploaded product label"
                style={{ width: '100%', maxHeight: 300, objectFit: 'contain', borderRadius: 12, background: 'var(--bg-surface-muted)' }}
              />
            </div>
          ) : (
            <div className="empty-state">No label image uploaded yet.</div>
          )}
        </div>

        <form className="card" onSubmit={handleCompare}>
          <h2 className="card-title" style={{ marginBottom: 14 }}>2. Extracted / Reviewed Label Fields</h2>
          <div className="form-grid">
            <div className="form-group">
              <label className="form-label">Product Name</label>
              <input
                className="form-input"
                value={scanState.productName}
                onChange={(e) => setScanState({ ...scanState, productName: e.target.value })}
                placeholder="Enter or OCR-extracted product name"
              />
            </div>
            <div className="form-group">
              <label className="form-label">Active Ingredient</label>
              <input
                className="form-input"
                value={scanState.activeIngredient}
                onChange={(e) => setScanState({ ...scanState, activeIngredient: e.target.value })}
                placeholder="e.g., Azadirachtin / Copper Oxychloride"
              />
            </div>
            <div className="form-group">
              <label className="form-label">Formulation</label>
              <input
                className="form-input"
                value={scanState.formulation}
                onChange={(e) => setScanState({ ...scanState, formulation: e.target.value })}
                placeholder="e.g., EC, WP, SL, WG"
              />
            </div>
            <div className="form-group">
              <label className="form-label">Expiry Date (when readable)</label>
              <input
                className="form-input"
                value={scanState.expiryDate}
                onChange={(e) => setScanState({ ...scanState, expiryDate: e.target.value })}
                placeholder="MM/YYYY"
              />
            </div>
            <div className="form-group full">
              <label className="form-label">Printed Dosage Text</label>
              <input
                className="form-input"
                value={scanState.dosageText}
                onChange={(e) => setScanState({ ...scanState, dosageText: e.target.value })}
                placeholder="Exact dosage printed on physical leaflet"
              />
            </div>
            <div className="form-group full">
              <label className="form-label">Crop & Target Pest Info</label>
              <input
                className="form-input"
                value={scanState.cropPestInfo}
                onChange={(e) => setScanState({ ...scanState, cropPestInfo: e.target.value })}
                placeholder="Crops & pests listed on pack"
              />
            </div>
            <div className="form-group full">
              <label className="form-label">Safety Instructions</label>
              <textarea
                className="form-textarea"
                value={scanState.safetyInstructions}
                onChange={(e) => setScanState({ ...scanState, safetyInstructions: e.target.value })}
                placeholder="PPE, toxicity triangle color, PHI..."
              />
            </div>
          </div>

          <button type="submit" className="btn btn-primary" style={{ marginTop: 16, width: '100%' }}>
            Compare With AgriMed Database
          </button>

          {compared && (
            <div style={{ marginTop: 18, padding: 16, borderRadius: 14, background: 'var(--bg-surface-muted)', border: '1px solid var(--border-color)' }}>
              <h3 style={{ fontSize: '1rem', marginBottom: 10 }}>Comparison Summary</h3>
              {matchedRecord ? (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 8, fontSize: '0.86rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: 'var(--status-success-text)' }}>
                    <CheckCircle2 size={16} />
                    <span><strong>AgriMed Reference Match:</strong> {matchedRecord.productName} ({matchedRecord.recordType})</span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: 'var(--status-warning-text)' }}>
                    <AlertTriangle size={16} />
                    <span><strong>Dosage Verification:</strong> {matchedRecord.verifiedDosageDisplay}</span>
                  </div>
                  <div><strong>Official Source:</strong> {matchedRecord.officialSource}</div>
                </div>
              ) : (
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: 8, fontSize: '0.86rem', color: 'var(--status-danger-text)' }}>
                  <ShieldAlert size={18} style={{ flexShrink: 0 }} />
                  <span>
                    No matching record found in local AgriMed demo database. All entered fields remain <strong>UNVERIFIED</strong> — check official CIB&RC / PPQS records before use.
                  </span>
                </div>
              )}
            </div>
          )}
        </form>
      </div>
    </DashboardLayout>
  );
}
