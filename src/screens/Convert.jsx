import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, RefreshCw, Link2, ChevronRight, RefreshCcw } from 'lucide-react';
import Toggle from '../components/Toggle';

const recentConversions = [
  { url: 'https://reactjs.org/docs/hooks-intro.html', time: '2 min ago' },
  { url: 'https://tailwindcss.com/docs/installation', time: '1 hour ago' },
  { url: 'https://developer.mozilla.org/en-US/docs/Web/API', time: 'Yesterday' },
];

export default function Convert() {
  const navigate = useNavigate();
  const [url, setUrl] = useState('');
  const [saveClipboard, setSaveClipboard] = useState(false);
  const [pageSize, setPageSize] = useState('A4');
  const [orientation, setOrientation] = useState('portrait');
  const [includeImages, setIncludeImages] = useState(true);
  const [includeLinks, setIncludeLinks] = useState(true);
  const [bgGraphics, setBgGraphics] = useState(false);
  const [optionsOpen, setOptionsOpen] = useState(true);

  return (
    <div style={{ paddingBottom: 100, background: 'var(--color-surface)', minHeight: '100vh' }}>
      {/* Top Bar */}
      <div className="top-bar" style={{ justifyContent: 'space-between' }}>
        <button onClick={() => navigate(-1)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--color-text-primary)', padding: 4 }}>
          <ArrowLeft size={20} />
        </button>
        <span style={{ fontSize: 16, fontWeight: 700 }}>URL to PDF</span>
        <button style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--color-text-secondary)', padding: 4 }}>
          <RefreshCw size={18} />
        </button>
      </div>

      <div style={{ padding: '24px 16px 0' }}>
        {/* Hero */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', marginBottom: 24 }}>
          <div style={{
            width: 72, height: 72, borderRadius: '50%',
            background: 'linear-gradient(135deg, #F4522A, #E03E1A)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: '0 4px 20px rgba(244,82,42,0.35)', marginBottom: 14,
          }}>
            <Link2 size={28} color="white" />
          </div>
          <h2 style={{ fontSize: 18, fontWeight: 700, marginBottom: 6, textAlign: 'center' }}>Convert Web to PDF</h2>
          <p style={{ fontSize: 13, color: 'var(--color-text-secondary)', textAlign: 'center', lineHeight: 1.6 }}>
            Enter any URL to convert it into a PDF document
          </p>
        </div>

        {/* Form Card */}
        <div className="card" style={{ padding: 16, marginBottom: 12 }}>
          <label style={{ fontSize: 11, fontWeight: 600, color: 'var(--color-text-secondary)', textTransform: 'uppercase', letterSpacing: '0.3px', marginBottom: 8, display: 'block' }}>
            Website URL
          </label>
          <div style={{ position: 'relative', marginBottom: 10 }}>
            <div style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: 'var(--color-text-muted)' }}>
              <Link2 size={15} />
            </div>
            <input
              className="input-field"
              style={{ paddingLeft: 36 }}
              type="url"
              placeholder="https://example.com/page"
              value={url}
              onChange={e => setUrl(e.target.value)}
            />
          </div>
          <label style={{ display: 'flex', alignItems: 'center', gap: 8, cursor: 'pointer', fontSize: 12, color: 'var(--color-text-secondary)' }}>
            <input type="checkbox" checked={saveClipboard} onChange={e => setSaveClipboard(e.target.checked)} style={{ accentColor: 'var(--color-primary)' }} />
            Save URL to clipboard
          </label>
        </div>

        {/* Conversion Options */}
        <div className="card" style={{ marginBottom: 12, overflow: 'hidden' }}>
          <button
            onClick={() => setOptionsOpen(!optionsOpen)}
            style={{ width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '14px 16px', background: 'none', border: 'none', cursor: 'pointer' }}
          >
            <span style={{ fontSize: 13, fontWeight: 700 }}>Conversion Options</span>
            <ChevronRight size={16} color="var(--color-text-muted)" style={{ transform: optionsOpen ? 'rotate(90deg)' : 'none', transition: 'transform 200ms' }} />
          </button>

          {optionsOpen && (
            <div style={{ borderTop: '1px solid var(--color-border)', padding: '4px 0 8px' }}>
              {/* Page Size */}
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '10px 16px' }}>
                <span style={{ fontSize: 13 }}>Page Size</span>
                <select
                  value={pageSize}
                  onChange={e => setPageSize(e.target.value)}
                  style={{ border: '1px solid var(--color-border)', borderRadius: 6, padding: '4px 8px', fontSize: 12, color: 'var(--color-text-primary)', background: 'var(--color-bg)', outline: 'none', cursor: 'pointer' }}
                >
                  {['A4', 'Letter', 'A3', 'Legal'].map(s => <option key={s}>{s}</option>)}
                </select>
              </div>
              <div className="divider" style={{ margin: '0 16px' }} />

              {/* Orientation */}
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '10px 16px' }}>
                <span style={{ fontSize: 13 }}>Orientation</span>
                <div style={{ display: 'flex', background: 'var(--color-surface)', borderRadius: 8, padding: 2, border: '1px solid var(--color-border)' }}>
                  {['portrait', 'landscape'].map(o => (
                    <button
                      key={o}
                      onClick={() => setOrientation(o)}
                      style={{
                        padding: '4px 10px', borderRadius: 6, border: 'none', cursor: 'pointer', fontSize: 11, fontWeight: 600,
                        background: orientation === o ? 'var(--color-primary)' : 'transparent',
                        color: orientation === o ? 'white' : 'var(--color-text-secondary)',
                        transition: 'background 150ms, color 150ms',
                      }}
                    >
                      {o.charAt(0).toUpperCase() + o.slice(1)}
                    </button>
                  ))}
                </div>
              </div>
              <div className="divider" style={{ margin: '0 16px' }} />

              {/* Toggles */}
              {[
                { label: 'Include Images', value: includeImages, onChange: setIncludeImages },
                { label: 'Include Links', value: includeLinks, onChange: setIncludeLinks },
                { label: 'Background Graphics', value: bgGraphics, onChange: setBgGraphics },
              ].map(({ label, value, onChange }) => (
                <div key={label}>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '10px 16px' }}>
                    <span style={{ fontSize: 13 }}>{label}</span>
                    <Toggle value={value} onChange={onChange} />
                  </div>
                  <div className="divider" style={{ margin: '0 16px' }} />
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Advanced Settings */}
        <div className="card" style={{ marginBottom: 16 }}>
          <button style={{ width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '14px 16px', background: 'none', border: 'none', cursor: 'pointer' }}>
            <span style={{ fontSize: 13, fontWeight: 700 }}>Advanced Settings</span>
            <ChevronRight size={16} color="var(--color-text-muted)" />
          </button>
        </div>

        {/* Recent Conversions */}
        <div style={{ marginBottom: 16 }}>
          <div className="section-header">
            <span className="section-title">Recent Conversions</span>
          </div>
          <div className="card" style={{ overflow: 'hidden' }}>
            {recentConversions.map((item, i) => (
              <div key={i}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '12px 14px', cursor: 'pointer' }}
                  onClick={() => setUrl(item.url)}>
                  <div style={{ width: 28, height: 28, borderRadius: 6, background: 'rgba(244,82,42,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                    <Link2 size={13} color="var(--color-primary)" />
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontSize: 12, fontWeight: 500, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{item.url}</div>
                    <div style={{ fontSize: 10, color: 'var(--color-text-muted)', marginTop: 1 }}>{item.time}</div>
                  </div>
                  <button style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--color-text-muted)', padding: 2 }}>
                    <RefreshCcw size={14} />
                  </button>
                </div>
                {i < recentConversions.length - 1 && <div className="divider" style={{ margin: '0 14px' }} />}
              </div>
            ))}
          </div>
        </div>

        {/* Pro Tips */}
        <div style={{ background: 'rgba(74,144,226,0.08)', border: '1px solid rgba(74,144,226,0.2)', borderRadius: 10, padding: 14, marginBottom: 12 }}>
          <div style={{ fontSize: 12, fontWeight: 700, color: '#2B6CB0', marginBottom: 8 }}>💡 Pro Tips</div>
          {[
            'Use full URLs including https:// for best results',
            'Enable background graphics for visually rich pages',
            'A4 format works great for most documentation sites',
          ].map((tip, i) => (
            <div key={i} style={{ display: 'flex', gap: 6, marginBottom: i < 2 ? 5 : 0 }}>
              <span style={{ color: '#4A90E2', fontWeight: 700, fontSize: 11, flexShrink: 0 }}>•</span>
              <span style={{ fontSize: 11, color: '#2B6CB0', lineHeight: 1.5 }}>{tip}</span>
            </div>
          ))}
        </div>
      </div>

      {/* CTA */}
      <div style={{ position: 'fixed', bottom: 0, left: '50%', transform: 'translateX(-50%)', width: '100%', maxWidth: 390, padding: '12px 16px', background: 'var(--color-bg)', borderTop: '1px solid var(--color-border)' }}>
        <button className="btn-primary" style={{ width: '100%', fontSize: 14, padding: '13px 20px', borderRadius: 10 }}>
          Convert to PDF
        </button>
      </div>
    </div>
  );
}
