import { useState } from 'react';
import { CalendarDays, Plus, Pencil, Trash2, Check } from 'lucide-react';
import { DashboardLayout } from '../layouts/DashboardLayout';
import { useFarm } from '../context/FarmContext';

const ACTIVITY_TYPES = ['Sowing', 'Irrigation', 'Fertilizer', 'Monitoring', 'Spraying', 'Harvest'];

export function CalendarPage() {
  const { calendarEvents, setCalendarEvents, farmProfile } = useFarm();
  const [filterType, setFilterType] = useState('All');
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState({
    title: '',
    type: 'Irrigation',
    date: '2026-12-12',
    crop: farmProfile.primaryCrop || 'Tomato',
    notes: '',
  });
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.title.trim() || !form.date) {
      setError('Please enter an activity title and date.');
      return;
    }
    setError('');

    if (editingId) {
      setCalendarEvents((prev) =>
        prev.map((ev) => (ev.id === editingId ? { ...ev, ...form } : ev))
      );
      setEditingId(null);
    } else {
      setCalendarEvents((prev) => [
        { id: `cal-${Date.now()}`, ...form },
        ...prev,
      ]);
    }

    setForm({
      title: '',
      type: 'Irrigation',
      date: '2026-12-12',
      crop: farmProfile.primaryCrop || 'Tomato',
      notes: '',
    });
  };

  const handleEdit = (ev) => {
    setEditingId(ev.id);
    setForm({
      title: ev.title,
      type: ev.type,
      date: ev.date,
      crop: ev.crop,
      notes: ev.notes || '',
    });
  };

  const handleDelete = (id) => {
    setCalendarEvents((prev) => prev.filter((ev) => ev.id !== id));
    if (editingId === id) setEditingId(null);
  };

  const visibleEvents = calendarEvents
    .filter((ev) => filterType === 'All' || ev.type === filterType)
    .sort((a, b) => a.date.localeCompare(b.date));

  return (
    <DashboardLayout>
      <div className="page-header">
        <div>
          <span className="badge badge-success">SAVED IN LOCALSTORAGE</span>
          <h1 className="page-title" style={{ marginTop: 8 }}>Farming Calendar & Reminders</h1>
          <p className="page-subtitle">
            Plan sowing dates, irrigation cycles, fertilizer schedules, crop monitoring, spraying checks, and harvest dates.
          </p>
        </div>
      </div>

      <div className="grid grid-2">
        <form className="card" onSubmit={handleSubmit}>
          <h2 className="card-title" style={{ marginBottom: 14 }}>
            {editingId ? 'Edit Activity' : 'Add New Farming Activity'}
          </h2>
          <div className="form-grid">
            <div className="form-group full">
              <label className="form-label">Activity Title *</label>
              <input
                className="form-input"
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
                placeholder="e.g., Drip Fertigation Cycle 2"
              />
            </div>
            <div className="form-group">
              <label className="form-label">Category</label>
              <select className="form-select" value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })}>
                {ACTIVITY_TYPES.map((t) => <option key={t}>{t}</option>)}
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">Date *</label>
              <input type="date" className="form-input" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} />
            </div>
            <div className="form-group full">
              <label className="form-label">Crop</label>
              <input className="form-input" value={form.crop} onChange={(e) => setForm({ ...form, crop: e.target.value })} />
            </div>
            <div className="form-group full">
              <label className="form-label">Notes</label>
              <textarea className="form-textarea" value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} placeholder="Reminders, field block, safety check..." />
            </div>
          </div>
          {error && <div className="form-error" style={{ marginTop: 8 }}>{error}</div>}
          <div style={{ display: 'flex', gap: 10, marginTop: 16 }}>
            <button type="submit" className="btn btn-primary">
              {editingId ? <><Check size={16} /> Update Activity</> : <><Plus size={16} /> Add to Calendar</>}
            </button>
            {editingId && (
              <button
                type="button"
                className="btn btn-outline"
                onClick={() => {
                  setEditingId(null);
                  setForm({ title: '', type: 'Irrigation', date: '2026-12-12', crop: farmProfile.primaryCrop || 'Tomato', notes: '' });
                }}
              >
                Cancel
              </button>
            )}
          </div>
        </form>

        <div className="card">
          <div className="card-header" style={{ flexWrap: 'wrap' }}>
            <h2 className="card-title" style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <CalendarDays size={18} /> Scheduled Activities ({visibleEvents.length})
            </h2>
          </div>

          <div className="pill-row" style={{ marginBottom: 16 }}>
            {['All', ...ACTIVITY_TYPES].map((t) => (
              <button key={t} type="button" className={`pill ${filterType === t ? 'active' : ''}`} onClick={() => setFilterType(t)}>
                {t}
              </button>
            ))}
          </div>

          {visibleEvents.length > 0 ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {visibleEvents.map((ev) => (
                <div
                  key={ev.id}
                  style={{
                    padding: 14,
                    borderRadius: 12,
                    background: 'var(--bg-surface-muted)',
                    border: '1px solid var(--border-color)',
                    display: 'flex',
                    justifyContent: 'space-between',
                    gap: 12,
                    alignItems: 'flex-start',
                  }}
                >
                  <div>
                    <div style={{ display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap' }}>
                      <span className="badge badge-info">{ev.type}</span>
                      <span style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-muted)' }}>{ev.date}</span>
                    </div>
                    <strong style={{ display: 'block', marginTop: 6 }}>{ev.title}</strong>
                    <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>Crop: {ev.crop}</div>
                    {ev.notes && <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)', marginTop: 4 }}>{ev.notes}</div>}
                  </div>
                  <div style={{ display: 'flex', gap: 6 }}>
                    <button type="button" className="icon-btn" onClick={() => handleEdit(ev)} aria-label="Edit activity">
                      <Pencil size={15} />
                    </button>
                    <button type="button" className="icon-btn" onClick={() => handleDelete(ev.id)} aria-label="Delete activity">
                      <Trash2 size={15} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="empty-state">No activities in this category yet.</div>
          )}
        </div>
      </div>
    </DashboardLayout>
  );
}
