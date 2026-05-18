import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, MoreHorizontal, ZoomIn, ZoomOut, RotateCw, Download, Share2, Save, Printer, PenLine } from 'lucide-react';
import { useState } from 'react';

export default function Viewer() {
  const navigate = useNavigate();
  useParams();
  const [zoom, setZoom] = useState(100);

  const zoomIn = () => setZoom(z => Math.min(z + 10, 200));
  const zoomOut = () => setZoom(z => Math.max(z - 10, 50));

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100vh', background: 'var(--color-surface)' }}>
      {/* Top Bar */}
      <div className="top-bar" style={{ gap: 10, justifyContent: 'space-between' }}>
        <button onClick={() => navigate(-1)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--color-text-primary)', padding: 4 }}>
          <ArrowLeft size={20} />
        </button>
        <div style={{ flex: 1, textAlign: 'center' }}>
          <div style={{ fontSize: 13, fontWeight: 700, lineHeight: 1.2 }}>React-Docs-v18.pdf</div>
          <div style={{ fontSize: 10, color: 'var(--color-text-muted)' }}>Page 1 of 24</div>
        </div>
        <button style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--color-text-secondary)', padding: 4 }}>
          <MoreHorizontal size={20} />
        </button>
      </div>

      {/* PDF Toolbar */}
      <div style={{
        display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
        padding: '8px 16px', background: 'var(--color-bg)', borderBottom: '1px solid var(--color-border)',
      }}>
        <button onClick={zoomOut} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--color-text-secondary)', padding: 6, borderRadius: 6 }}>
          <ZoomOut size={18} />
        </button>
        <span style={{ fontSize: 12, fontWeight: 600, minWidth: 44, textAlign: 'center', color: 'var(--color-text-primary)' }}>{zoom}%</span>
        <button onClick={zoomIn} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--color-text-secondary)', padding: 6, borderRadius: 6 }}>
          <ZoomIn size={18} />
        </button>
        <div style={{ width: 1, height: 18, background: 'var(--color-border)', margin: '0 4px' }} />
        <button style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--color-text-secondary)', padding: 6, borderRadius: 6 }}>
          <RotateCw size={18} />
        </button>
        <button style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--color-text-secondary)', padding: 6, borderRadius: 6 }}>
          <Download size={18} />
        </button>
      </div>

      {/* PDF Content */}
      <div className="scroll-area" style={{ flex: 1, padding: '12px 12px 80px' }}>
        <div className="card" style={{ padding: 20, transformOrigin: 'top center', transform: `scale(${zoom / 100})` }}>
          {/* Doc Header */}
          <div style={{ borderBottom: '2px solid var(--color-primary)', paddingBottom: 16, marginBottom: 16 }}>
            <div style={{ fontSize: 18, fontWeight: 700, marginBottom: 4 }}>React v18 — Documentation</div>
            <div style={{ fontSize: 11, color: 'var(--color-text-muted)' }}>Generated via Web2PDF · May 18, 2026</div>
          </div>

          {/* Meta */}
          <div style={{ display: 'flex', gap: 16, marginBottom: 16 }}>
            {[
              { label: 'Primary', color: '#4A90E2' },
              { label: 'Success', color: '#34C97E' },
              { label: 'Error', color: '#E05252' },
            ].map(({ label, color }) => (
              <div key={label} style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                <div style={{ width: 10, height: 10, borderRadius: '50%', background: color }} />
                <span style={{ fontSize: 11, color: 'var(--color-text-muted)' }}>{label}</span>
              </div>
            ))}
          </div>

          {/* Body text */}
          <p style={{ fontSize: 12, color: 'var(--color-text-secondary)', lineHeight: 1.7, marginBottom: 12 }}>
            React 18 introduces a new concurrent renderer and several new APIs. The update focuses on improving user experience through automatic batching, transitions, and streaming server-side rendering.
          </p>
          <p style={{ fontSize: 12, color: 'var(--color-text-secondary)', lineHeight: 1.7, marginBottom: 16 }}>
            The new root API (<code style={{ background: '#F0F0F0', padding: '1px 5px', borderRadius: 3, fontSize: 11 }}>createRoot</code>) enables concurrent features and is recommended for all new applications going forward.
          </p>

          {/* Important Note */}
          <div style={{ background: 'rgba(244,162,35,0.08)', border: '1px solid rgba(244,162,35,0.3)', borderRadius: 8, padding: 12, marginBottom: 16 }}>
            <div style={{ fontSize: 12, fontWeight: 700, color: '#B87A00', marginBottom: 4 }}>⚠ Important Note</div>
            <div style={{ fontSize: 11, color: '#B87A00', lineHeight: 1.6 }}>
              Upgrading to React 18 requires migrating from <code style={{ fontFamily: 'monospace' }}>ReactDOM.render</code> to <code style={{ fontFamily: 'monospace' }}>createRoot</code>. Existing behavior is preserved in legacy mode.
            </div>
          </div>

          {/* Typography scale */}
          <div style={{ marginBottom: 16 }}>
            <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--color-text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: 10 }}>Typography Scale</div>
            {[
              { label: 'Heading 1', size: 22, weight: 700 },
              { label: 'Heading 2', size: 18, weight: 700 },
              { label: 'Heading 3', size: 15, weight: 600 },
              { label: 'Body Large', size: 14, weight: 400 },
              { label: 'Body Regular', size: 13, weight: 400 },
            ].map(({ label, size, weight }) => (
              <div key={label} style={{ display: 'flex', alignItems: 'baseline', gap: 10, marginBottom: 8 }}>
                <span style={{ fontSize: 10, color: 'var(--color-text-muted)', width: 80, flexShrink: 0 }}>{label}</span>
                <span style={{ fontSize: size, fontWeight: weight, color: 'var(--color-text-primary)' }}>
                  The quick brown fox
                </span>
              </div>
            ))}
          </div>

          {/* Component Library */}
          <div>
            <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--color-text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: 10 }}>Component Library</div>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 12 }}>
              <button className="btn-primary" style={{ fontSize: 11, padding: '6px 14px' }}>Primary</button>
              <button className="btn-secondary" style={{ fontSize: 11, padding: '6px 14px' }}>Secondary</button>
              <button style={{ fontSize: 11, padding: '6px 14px', background: 'none', border: 'none', cursor: 'pointer', color: 'var(--color-primary)', fontWeight: 600 }}>Tertiary</button>
            </div>
            <input className="input-field" style={{ marginBottom: 12, fontSize: 12 }} placeholder="Input field example..." />
            <div className="card" style={{ padding: 10 }}>
              <div style={{ fontWeight: 600, fontSize: 12, marginBottom: 4 }}>Card Example</div>
              <div style={{ fontSize: 11, color: 'var(--color-text-muted)' }}>Cards use border + subtle shadow for elevation.</div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom action bar */}
      <div style={{
        display: 'flex', justifyContent: 'space-around', padding: '10px 16px',
        background: 'var(--color-bg)', borderTop: '1px solid var(--color-border)',
        position: 'fixed', bottom: 0, left: '50%', transform: 'translateX(-50%)',
        width: '100%', maxWidth: 390,
      }}>
        {[
          { icon: Share2, label: 'Share' },
          { icon: Save, label: 'Save' },
          { icon: Printer, label: 'Print' },
          { icon: PenLine, label: 'Annotate' },
        ].map(({ icon: Icon, label }) => (
          <button key={label} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 3, background: 'none', border: 'none', cursor: 'pointer', color: 'var(--color-text-secondary)', fontSize: 10, padding: '6px 12px' }}>
            <Icon size={20} />
            {label}
          </button>
        ))}
      </div>
    </div>
  );
}
