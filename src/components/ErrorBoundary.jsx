import { Component } from 'react';

// Mencegah layar putih total: bila ada galat saat render, tampilkan pesannya (berguna untuk diagnosis).
export default class ErrorBoundary extends Component {
  state = { err: null };
  static getDerivedStateFromError(err) { return { err }; }
  componentDidCatch(err, info) { console.error('Galat render:', err, info?.componentStack); }
  render() {
    if (!this.state.err) return this.props.children;
    return (
      <div style={{ maxWidth: 560, margin: '12vh auto', padding: 24, font: '16px/1.5 system-ui, sans-serif' }}>
        <h2>Terjadi kesalahan</h2>
        <p>Halaman gagal ditampilkan. Muat ulang; bila berulang, kirim pesan di bawah ke pengembang.</p>
        <pre style={{ whiteSpace: 'pre-wrap', background: '#eee', padding: 12, borderRadius: 8 }}>{String(this.state.err?.stack || this.state.err)}</pre>
        <button onClick={() => { location.hash = '/'; location.reload(); }}>Muat ulang</button>
      </div>
    );
  }
}
