import { Component } from 'react';

export class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error, errorInfo) {
    console.error('Theme load error:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div style={{
          position: 'fixed', inset: 0, display: 'flex', flexDirection: 'column',
          alignItems: 'center', justifyContent: 'center', background: '#0a0a0a',
          color: '#fff', fontFamily: "'JetBrains Mono', monospace", textAlign: 'center', padding: '2rem'
        }}>
          <h2 style={{ fontSize: '1.5rem', marginBottom: '1rem', color: '#ff4444' }}>
            Something went wrong
          </h2>
          <p style={{ color: '#888', marginBottom: '1.5rem', maxWidth: '400px' }}>
            The theme failed to load. This might be a temporary network issue.
          </p>
          <button
            onClick={() => window.location.reload()}
            style={{
              padding: '0.75rem 1.5rem', background: '#00f0ff', color: '#000',
              borderRadius: '8px', fontWeight: 600, cursor: 'pointer', border: 'none'
            }}
          >
            Refresh Page
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}
