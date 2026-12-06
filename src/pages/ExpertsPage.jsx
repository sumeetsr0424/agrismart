import { useState } from 'react';
import { UserCheck, Calendar } from 'lucide-react';
import { DashboardLayout } from '../layouts/DashboardLayout';
import { DemoNotice } from '../components/DemoNotice';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { DEMO_EXPERTS } from '../data/agriData';

export function ExpertsPage() {
  const [requests, setRequests] = useLocalStorage('agrismart_expert_requests', []);
  const [form, setForm] = useState({
    expertName: DEMO_EXPERTS[0].name,
    crop: 'Tomato',
    preferredDate: '2026-12-15',
    question: '',
  });
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.question.trim()) {
      setError('Please describe your farming question before submitting.');
      return;
    }
    setError('');
    setRequests((prev) => [
      {
        id: `req-${Date.now()}`,
        ...form,
        status: 'Demo Request Saved Locally (Not a Real Booking)',
      },
      ...prev,
    ]);
    setForm((prev) => ({ ...prev, question: '' }));
  };

  return (
    <DashboardLayout>
      <div className="page-header">
        <div>
          <span className="badge badge-demo">DEMONSTRATION PROFILES</span>
          <h1 className="page-title" style={{ marginTop: 8 }}>Expert Consultation</h1>
          <p className="page-subtitle">
            Browse sample agronomy specialist profiles and draft consultation questions locally.
          </p>
        </div>
      </div>

      <DemoNotice
        variant="warning"
        badge="DEMO CONSULTATION"
        title="Demonstration Profiles Only"
        message="Profiles below are demonstration entries. Submitting the form saves a local draft request and does not book a real live appointment."
      />

      <div className="grid grid-3" style={{ marginBottom: 20 }}>
        {DEMO_EXPERTS.map((exp) => (
          <div key={exp.id} className="card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div className="stat-icon"><UserCheck size={20} /></div>
              <span className="badge badge-demo">DEMO PROFILE</span>
            </div>
            <h3 style={{ fontSize: '1.08rem', marginTop: 12 }}>{exp.name}</h3>
            <div style={{ fontSize: '0.84rem', color: 'var(--dark-forest)', fontWeight: 700, marginTop: 4 }}>
              {exp.specialty}
            </div>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginTop: 8 }}>{exp.focus}</p>
            <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: 10 }}>
              {exp.experience} • Languages: {exp.languages}
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-2">
        <form className="card" onSubmit={handleSubmit}>
          <h2 className="card-title" style={{ marginBottom: 14 }}>Draft Appointment & Question Request</h2>
          <div className="form-grid">
            <div className="form-group full">
              <label className="form-label">Select Demo Expert</label>
              <select className="form-select" value={form.expertName} onChange={(e) => setForm({ ...form, expertName: e.target.value })}>
                {DEMO_EXPERTS.map((exp) => <option key={exp.id}>{exp.name}</option>)}
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">Crop</label>
              <input className="form-input" value={form.crop} onChange={(e) => setForm({ ...form, crop: e.target.value })} />
            </div>
            <div className="form-group">
              <label className="form-label">Preferred Date</label>
              <input type="date" className="form-input" value={form.preferredDate} onChange={(e) => setForm({ ...form, preferredDate: e.target.value })} />
            </div>
            <div className="form-group full">
              <label className="form-label">Your Question *</label>
              <textarea
                className="form-textarea"
                value={form.question}
                onChange={(e) => setForm({ ...form, question: e.target.value })}
                placeholder="Describe crop stage, symptoms, or soil question..."
              />
            </div>
          </div>
          {error && <div className="form-error" style={{ marginTop: 8 }}>{error}</div>}
          <button type="submit" className="btn btn-primary" style={{ marginTop: 14 }}>
            <Calendar size={16} /> Save Demo Request
          </button>
        </form>

        <div className="card">
          <h2 className="card-title" style={{ marginBottom: 14 }}>Consultation Request History ({requests.length})</h2>
          {requests.length > 0 ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {requests.map((r) => (
                <div key={r.id} style={{ padding: 14, borderRadius: 12, background: 'var(--bg-surface-muted)' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8, flexWrap: 'wrap' }}>
                    <strong>{r.expertName}</strong>
                    <span className="badge badge-warning">{r.status}</span>
                  </div>
                  <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)', marginTop: 4 }}>
                    Crop: {r.crop} • Requested Date: {r.preferredDate}
                  </div>
                  <p style={{ fontSize: '0.88rem', marginTop: 6 }}>{r.question}</p>
                </div>
              ))}
            </div>
          ) : (
            <div className="empty-state">No demo consultation requests yet.</div>
          )}
        </div>
      </div>
    </DashboardLayout>
  );
}
