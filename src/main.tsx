import { Component, StrictMode, type ErrorInfo, type ReactNode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { isChunkLoadError, tryReloadOnStaleChunk } from './utils/lazyWithRetry'
import { initImageFade } from './utils/imageFade'

initImageFade();

window.addEventListener('vite:preloadError', (event) => {
  event.preventDefault();
  tryReloadOnStaleChunk();
});

window.addEventListener('unhandledrejection', (event) => {
  if (isChunkLoadError(event.reason)) {
    event.preventDefault();
    tryReloadOnStaleChunk();
  }
});

if ('serviceWorker' in navigator && window.location.protocol === 'https:') {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js').catch(() => {});
  });
}

class AppErrorBoundary extends Component<{ children: ReactNode }, { hasError: boolean; reloading: boolean }> {
  state = { hasError: false, reloading: false };
  static getDerivedStateFromError(): { hasError: boolean; reloading: boolean } {
    return { hasError: true, reloading: true };
  }
  componentDidCatch(err: Error, info: ErrorInfo) {
    console.error('SOBEK UI ErrorBoundary caught:', err, info.componentStack);
    // Always attempt ONE silent reload on stale deploy chunks or transient UI crashes
    // (protected by sessionStorage cooldown so it can never loop).
    if (tryReloadOnStaleChunk()) {
      this.setState({ reloading: true });
      return;
    }
    this.setState({ reloading: false });
  }
  render() {
    if (!this.state.hasError) return this.props.children;
    const isEn = typeof window !== 'undefined' && (window.location.pathname === '/en' || window.location.pathname.startsWith('/en/'));
    if (this.state.reloading) {
      return (
        <div
          dir={isEn ? 'ltr' : 'rtl'}
          style={{
            minHeight: '100vh',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            background: 'var(--bg-base, #080c14)',
            color: 'var(--text-secondary, #94a3b8)',
            fontFamily: 'system-ui, sans-serif',
            fontSize: '14px',
          }}
        >
          {isEn ? 'Loading...' : 'جارٍ التحميل...'}
        </div>
      );
    }
    return (
      <div
        dir={isEn ? 'ltr' : 'rtl'}
        style={{
          minHeight: '100vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '24px',
          background: 'var(--bg-base, #0a0a0a)',
          color: 'var(--text-primary, #f4f4f5)',
          fontFamily: 'system-ui, sans-serif',
        }}
      >
        <div
          style={{
            maxWidth: '420px',
            width: '100%',
            padding: '24px',
            borderRadius: '16px',
            border: '1px solid var(--border-subtle, rgba(255,255,255,0.1))',
            background: 'var(--bg-surface, #141414)',
            textAlign: 'center',
          }}
        >
          <h2 style={{ fontSize: '18px', fontWeight: 800, marginBottom: '8px' }}>
            {isEn ? 'Something went wrong on this page' : 'حدث خطأ غير متوقع في هذه الصفحة'}
          </h2>
          <p style={{ fontSize: '13px', opacity: 0.75, marginBottom: '18px', lineHeight: 1.6 }}>
            {isEn
              ? 'You can reload or return to the homepage without losing your settings.'
              : 'يمكنك إعادة تحميل الصفحة أو العودة إلى الرئيسية، وستبقى إعداداتك محفوظة كما هي.'}
          </p>
          <div style={{ display: 'flex', gap: '10px', justifyContent: 'center' }}>
            <button
              type="button"
              onClick={() => window.location.reload()}
              style={{
                padding: '9px 18px',
                borderRadius: '10px',
                fontWeight: 700,
                fontSize: '13px',
                background: '#d9a84e',
                color: '#0a0a0a',
                border: 'none',
                cursor: 'pointer',
              }}
            >
              {isEn ? 'Reload' : 'إعادة تحميل'}
            </button>
            <button
              type="button"
              onClick={() => {
                window.location.href = isEn ? '/en' : '/';
              }}
              style={{
                padding: '9px 18px',
                borderRadius: '10px',
                fontWeight: 700,
                fontSize: '13px',
                background: 'transparent',
                color: 'var(--text-primary, #f4f4f5)',
                border: '1px solid var(--border-subtle, rgba(255,255,255,0.16))',
                cursor: 'pointer',
              }}
            >
              {isEn ? 'Home' : 'الرئيسية'}
            </button>
          </div>
        </div>
      </div>
    );
  }
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <AppErrorBoundary>
      <App />
    </AppErrorBoundary>
  </StrictMode>,
);
(window as unknown as { __SOBEK_MOUNTED__?: boolean }).__SOBEK_MOUNTED__ = true;
