import { Component } from 'react';

export class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  handleResetStorage = () => {
    try {
      Object.keys(window.localStorage)
        .filter((k) => k.startsWith('agrismart_'))
        .forEach((k) => window.localStorage.removeItem(k));
    } catch {
      // Ignore storage errors
    }
    window.location.href = '/';
  };

  render() {
    if (this.state.hasError) {
      return (
        <div
          style={{
            minHeight: '100vh',
            display: 'grid',
            placeItems: 'center',
            padding: 24,
            background: '#F3F0E7',
            color: '#242B28',
            fontFamily: 'system-ui, -apple-system, sans-serif',
          }}
        >
          <div
            style={{
              maxWidth: 560,
              width: '100%',
              background: '#FFFFFF',
              border: '1px solid #E1E6DC',
              borderRadius: 20,
              padding: 28,
              boxShadow: '0 12px 32px rgba(16,44,41,0.1)',
            }}
          >
            <div
              style={{
                display: 'inline-block',
                padding: '4px 10px',
                borderRadius: 999,
                background: '#FEE2E2',
                color: '#991B1B',
                fontSize: 12,
                fontWeight: 700,
              }}
            >
              AgriSmart Recovery Mode
            </div>
            <h1 style={{ margin: '12px 0 8px', fontSize: 22 }}>Something went wrong while rendering</h1>
            <p style={{ margin: '0 0 14px', color: '#4E5B55', fontSize: 14 }}>
              {this.state.error?.message || 'An unexpected UI error occurred.'}
            </p>
            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
              <button
                type="button"
                onClick={this.handleResetStorage}
                style={{
                  padding: '10px 16px',
                  borderRadius: 10,
                  border: 'none',
                  background: '#183D32',
                  color: '#FFFFFF',
                  fontWeight: 600,
                  cursor: 'pointer',
                }}
              >
                Reset Local Demo Data & Reload
              </button>
              <button
                type="button"
                onClick={() => (window.location.href = '/')}
                style={{
                  padding: '10px 16px',
                  borderRadius: 10,
                  border: '1px solid #C9D2C4',
                  background: '#FFFFFF',
                  color: '#242B28',
                  fontWeight: 600,
                  cursor: 'pointer',
                }}
              >
                Go to Homepage
              </button>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
