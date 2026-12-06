import { AlertTriangle, Info, ShieldAlert } from 'lucide-react';

export function DemoNotice({
  variant = 'info',
  badge = 'DEMO DATA',
  title,
  message,
}) {
  const Icon = variant === 'warning' ? AlertTriangle : variant === 'danger' ? ShieldAlert : Info;
  const cls =
    variant === 'warning'
      ? 'banner banner-warning'
      : variant === 'danger'
        ? 'banner banner-danger'
        : 'banner banner-info';

  return (
    <div className={cls} role="note">
      <Icon size={20} style={{ flexShrink: 0, marginTop: 2 }} />
      <div style={{ flex: 1 }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 8, marginBottom: 4 }}>
          <span className="badge badge-demo">{badge}</span>
          {title && <strong>{title}</strong>}
        </div>
        <div style={{ lineHeight: 1.5 }}>{message}</div>
      </div>
    </div>
  );
}
