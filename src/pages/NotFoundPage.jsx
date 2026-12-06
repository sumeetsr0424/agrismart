import { Link } from 'react-router-dom';
import { Sprout, ArrowLeft } from 'lucide-react';
import { DashboardLayout } from '../layouts/DashboardLayout';

export function NotFoundPage() {
  return (
    <DashboardLayout>
      <div className="card" style={{ textAlign: 'center', padding: '56px 24px', maxWidth: 560, margin: '40px auto' }}>
        <div className="stat-icon" style={{ margin: '0 auto 16px', width: 56, height: 56 }}>
          <Sprout size={28} />
        </div>
        <span className="badge badge-warning">404 — PAGE NOT FOUND</span>
        <h1 style={{ fontSize: '2rem', marginTop: 12 }}>Field Route Not Found</h1>
        <p style={{ color: 'var(--text-secondary)', marginTop: 10 }}>
          The AgriSmart page you requested does not exist or has moved. Return to the homepage or your farm dashboard.
        </p>
        <div style={{ display: 'flex', justifyContent: 'center', gap: 12, marginTop: 22, flexWrap: 'wrap' }}>
          <Link to="/" className="btn btn-outline"><ArrowLeft size={16} /> Home Page</Link>
          <Link to="/dashboard" className="btn btn-primary">Go to Dashboard</Link>
        </div>
      </div>
    </DashboardLayout>
  );
}
