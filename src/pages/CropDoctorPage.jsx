import { useState, useRef } from 'react';
import { Upload, Image as ImageIcon, Video, ShieldAlert, CheckCircle2, Loader2 } from 'lucide-react';
import { DashboardLayout } from '../layouts/DashboardLayout';
import { DemoNotice } from '../components/DemoNotice';

const MAX_IMAGE_MB = 10;
const MAX_VIDEO_MB = 50;

export function CropDoctorPage() {
  const [mediaType, setMediaType] = useState('image');
  const [fileInfo, setFileInfo] = useState(null);
  const [previewUrl, setPreviewUrl] = useState('');
  const [extractedFrames, setExtractedFrames] = useState([]);
  const [cropName, setCropName] = useState('Tomato');
  const [location, setLocation] = useState('Nashik, Maharashtra');
  const [symptoms, setSymptoms] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [analysis, setAnalysis] = useState(null);
  const videoRef = useRef(null);

  const isApiConfigured = import.meta.env.VITE_AI_VISION_CONFIGURED === 'true';

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    setError('');
    setAnalysis(null);
    setExtractedFrames([]);
    if (!file) return;

    const isImg = file.type.startsWith('image/');
    const isVid = file.type.startsWith('video/');

    if (!isImg && !isVid) {
      setError('Unsupported file type. Please upload a JPG/PNG/WEBP crop photo or MP4/WEBM crop video.');
      return;
    }

    const sizeMb = file.size / (1024 * 1024);
    if (isImg && sizeMb > MAX_IMAGE_MB) {
      setError(`Image exceeds ${MAX_IMAGE_MB} MB limit.`);
      return;
    }
    if (isVid && sizeMb > MAX_VIDEO_MB) {
      setError(`Video exceeds ${MAX_VIDEO_MB} MB limit.`);
      return;
    }

    setMediaType(isVid ? 'video' : 'image');
    setFileInfo({ name: file.name, sizeMb: sizeMb.toFixed(2), type: file.type });
    setPreviewUrl(URL.createObjectURL(file));
  };

  const prepareVideoFrames = async () => {
    const video = videoRef.current;
    if (!video || !video.duration) return [];
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    canvas.width = 240;
    canvas.height = 140;

    const timestamps = [0.15, 0.5, 0.85].map((r) => Math.min(video.duration - 0.1, video.duration * r));
    const frames = [];

    for (const t of timestamps) {
      await new Promise((resolve) => {
        const onSeeked = () => {
          video.removeEventListener('seeked', onSeeked);
          ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
          frames.push(canvas.toDataURL('image/jpeg', 0.7));
          resolve();
        };
        video.addEventListener('seeked', onSeeked);
        video.currentTime = Math.max(0, t);
      });
    }
    return frames;
  };

  const handleAnalyze = async (e) => {
    e.preventDefault();
    setError('');
    if (!previewUrl) {
      setError('Please upload a crop photograph or video first.');
      return;
    }
    if (!cropName.trim()) {
      setError('Please enter the crop name.');
      return;
    }

    setLoading(true);
    try {
      let frames = [];
      if (mediaType === 'video') {
        frames = await prepareVideoFrames();
        setExtractedFrames(frames);
      }

      // Simulate async handoff when backend is not configured
      await new Promise((r) => setTimeout(r, 700));

      const symLower = symptoms.toLowerCase();
      let possibleCondition = 'Leaf Stress / Early Spot Observation (Demo Output)';
      let observed = symptoms.trim() || 'Visual inspection requested for leaf discoloration/spotting.';

      if (symLower.includes('yellow') || symLower.includes('curl')) {
        possibleCondition = 'Possible Viral Vector Stress / Sucking Pest or Nitrogen Imbalance (Demo Output)';
      } else if (symLower.includes('spot') || symLower.includes('blight') || symLower.includes('powder')) {
        possibleCondition = 'Possible Fungal Foliar Spot / Blight Symptoms (Demo Output)';
      } else if (symLower.includes('hole') || symLower.includes('chew') || symLower.includes('worm')) {
        possibleCondition = 'Possible Chewing Pest / Caterpillar Feeding Damage (Demo Output)';
      }

      setAnalysis({
        mode: isApiConfigured ? 'API Connected' : 'DEMO MODE (No AI Vision Backend Connected)',
        crop: cropName,
        location,
        mediaChecked: mediaType === 'video' ? `Video (${frames.length} preview frames prepared)` : 'Uploaded Photograph',
        possibleCondition,
        symptomsObserved: observed,
        affectedParts: 'Foliage / Upper & Lower Canopy (verify in field)',
        confidence: 'Not Scored in Demo Mode (Connect AI Vision API)',
        nextSteps: [
          'Inspect undersides of 15–20 leaves across different rows with a hand lens.',
          'Check soil moisture and recent weather humidity before assuming disease.',
          'Use yellow/blue sticky traps for pest scouting per ICAR-NCIPM guidelines.',
          'Do NOT apply any chemical spray without verifying the cause with a local KVK agronomist and reading the official PPQS label.',
        ],
        expertVerificationNeeded: true,
      });
    } catch {
      setError('Could not process media preview. Please try a standard JPG/PNG or MP4 file.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <DashboardLayout>
      <div className="page-header">
        <div>
          <span className="badge badge-demo">
            {isApiConfigured ? 'AI VISION CONNECTED' : 'DEMO MODE — NO AI BACKEND'}
          </span>
          <h1 className="page-title" style={{ marginTop: 8 }}>AI Crop Doctor — Photo & Video Inspection</h1>
          <p className="page-subtitle">
            Upload a crop photograph or field video to prepare visual inspection and symptom documentation.
          </p>
        </div>
      </div>

      <DemoNotice
        variant="warning"
        badge="AI TRANSPARENCY NOTICE"
        title="Demo Inspection Mode Active"
        message="No external AI vision API key or backend is currently connected (VITE_AI_VISION_CONFIGURED=false). Video frame preparation and image previews run locally in your browser, while findings shown are clearly labeled demo guidance — never a guaranteed diagnosis or pesticide prescription."
      />

      <div className="grid grid-2">
        <form className="card" onSubmit={handleAnalyze}>
          <h2 className="card-title" style={{ marginBottom: 14 }}>1. Upload Crop Photo or Video</h2>

          <label className="dropzone" style={{ display: 'block', marginBottom: 16 }}>
            <input
              type="file"
              accept="image/*,video/*"
              onChange={handleFileChange}
              style={{ display: 'none' }}
            />
            <Upload size={28} style={{ margin: '0 auto 8px', color: 'var(--dark-forest)' }} />
            <div style={{ fontWeight: 700 }}>Click to upload Crop Photo (≤10MB) or Video (≤50MB)</div>
            <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)', marginTop: 4 }}>
              Supports JPG, PNG, WEBP, MP4, WEBM
            </div>
          </label>

          {previewUrl && (
            <div style={{ marginBottom: 16 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6, fontSize: '0.82rem' }}>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontWeight: 700 }}>
                  {mediaType === 'video' ? <Video size={15} /> : <ImageIcon size={15} />}
                  {fileInfo?.name} ({fileInfo?.sizeMb} MB)
                </span>
                <span className="badge badge-success">Preview Ready</span>
              </div>
              {mediaType === 'video' ? (
                <video
                  ref={videoRef}
                  src={previewUrl}
                  controls
                  style={{ width: '100%', maxHeight: 240, borderRadius: 12, background: '#000' }}
                />
              ) : (
                <img
                  src={previewUrl}
                  alt="Uploaded crop preview"
                  style={{ width: '100%', maxHeight: 240, objectFit: 'cover', borderRadius: 12 }}
                />
              )}
            </div>
          )}

          <div className="form-grid">
            <div className="form-group">
              <label className="form-label" htmlFor="cd-crop">Crop Name *</label>
              <input
                id="cd-crop"
                className="form-input"
                value={cropName}
                onChange={(e) => setCropName(e.target.value)}
                placeholder="e.g., Tomato, Cotton, Wheat"
              />
            </div>
            <div className="form-group">
              <label className="form-label" htmlFor="cd-loc">Farm Location</label>
              <input
                id="cd-loc"
                className="form-input"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="District, State"
              />
            </div>
            <div className="form-group full">
              <label className="form-label" htmlFor="cd-sym">Describe Visible Symptoms</label>
              <textarea
                id="cd-sym"
                className="form-textarea"
                value={symptoms}
                onChange={(e) => setSymptoms(e.target.value)}
                placeholder="e.g., Yellowing on lower leaves, concentric brown spots, curling tips, or chewed holes..."
              />
            </div>
          </div>

          {error && <div className="form-error" style={{ marginTop: 10 }}>{error}</div>}

          <button type="submit" className="btn btn-primary" style={{ marginTop: 16, width: '100%' }} disabled={loading}>
            {loading ? <><Loader2 size={16} /> Preparing Inspection...</> : 'Submit for Inspection'}
          </button>
        </form>

        <div className="card">
          <h2 className="card-title" style={{ marginBottom: 14 }}>2. Inspection Results</h2>

          {extractedFrames.length > 0 && (
            <div style={{ marginBottom: 16 }}>
              <div style={{ fontSize: '0.82rem', fontWeight: 700, marginBottom: 8 }}>
                Extracted Video Frames Prepared for Analysis ({extractedFrames.length})
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 8 }}>
                {extractedFrames.map((src, i) => (
                  <img key={i} src={src} alt={`Frame ${i + 1}`} style={{ borderRadius: 8, border: '1px solid var(--border-color)' }} />
                ))}
              </div>
            </div>
          )}

          {!analysis ? (
            <div className="empty-state">
              Upload a photo or video and describe symptoms to view structured inspection guidance.
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                <span className="badge badge-demo">{analysis.mode}</span>
                <span className="badge badge-warning">Expert Verification Recommended</span>
              </div>

              <div style={{ padding: 14, borderRadius: 12, background: 'var(--bg-surface-muted)' }}>
                <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>Possible Finding (Not Guaranteed)</div>
                <strong style={{ fontSize: '1.08rem' }}>{analysis.possibleCondition}</strong>
              </div>

              <div style={{ fontSize: '0.88rem', display: 'grid', gap: 8 }}>
                <div><strong>Crop & Location:</strong> {analysis.crop} ({analysis.location})</div>
                <div><strong>Input Checked:</strong> {analysis.mediaChecked}</div>
                <div><strong>Symptoms Observed:</strong> {analysis.symptomsObserved}</div>
                <div><strong>Affected Plant Parts:</strong> {analysis.affectedParts}</div>
                <div><strong>AI Confidence:</strong> {analysis.confidence}</div>
              </div>

              <div>
                <strong style={{ fontSize: '0.9rem', display: 'block', marginBottom: 6 }}>Recommended Safe Next Steps:</strong>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                  {analysis.nextSteps.map((step, idx) => (
                    <div key={idx} style={{ display: 'flex', gap: 8, fontSize: '0.86rem', color: 'var(--text-secondary)' }}>
                      <CheckCircle2 size={16} color="#183D32" style={{ flexShrink: 0, marginTop: 2 }} />
                      <span>{step}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="banner banner-danger" style={{ marginBottom: 0 }}>
                <ShieldAlert size={18} />
                <div>
                  AgriSmart does not prescribe chemical pesticide dosages from images. Consult your local KVK / Agriculture Officer and verified PPQS label.
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </DashboardLayout>
  );
}
