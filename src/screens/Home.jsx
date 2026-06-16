import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Link2, Settings, MoreHorizontal, Bookmark, FileText } from 'lucide-react';
import ExpertiseCarousel from '../components/ExpertiseCarousel';

const recentFiles = [
  { id: '1', name: 'React-Documentation-v18.pdf', size: '2.4 MB', date: 'Today, 2:30 PM', type: 'PDF' },
  { id: '2', name: 'Design-System-Guide.pdf', size: '1.1 MB', date: 'Yesterday', type: 'PDF' },
];

const savedUrls = [
  { id: '1', title: 'MDN Web Docs – JavaScript', url: 'developer.mozilla.org', color: '#4A90E2', initials: 'M' },
  { id: '2', title: 'Tailwind CSS Documentation', url: 'tailwindcss.com/docs', color: '#34C97E', initials: 'T' },
];

export default function Home() {
  const navigate = useNavigate();
  const [url, setUrl] = useState('');

  return (
    <div style={{ paddingBottom: 80 }}>
      {/* Top Bar */}
      <div className="top-bar">
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <div className="logo-icon">
            <FileText size={16} color="white" strokeWidth={2.5} />
          </div>
          <span style={{ fontSize: 18, fontWeight: 700, color: 'var(--color-text-primary)' }}>Web2PDF</span>
        </div>
        <button
          style={{ marginLeft: 'auto', background: 'none', border: 'none', cursor: 'pointer', color: 'var(--color-text-secondary)', padding: 4 }}
          onClick={() => navigate('/settings')}
        >
          <Settings size={20} />
        </button>
      </div>

      <div style={{ padding: '20px 16px 0' }}>
        {/* Hero */}
        <div style={{ marginBottom: 28 }}>
          <h1 style={{ fontSize: 20, fontWeight: 700, color: 'var(--color-text-primary)', marginBottom: 6 }}>
            Convert any webpage
          </h1>
          <p style={{ fontSize: 13, color: 'var(--color-text-secondary)', marginBottom: 16, lineHeight: 1.6 }}>
            Enter a URL to instantly generate a high-quality PDF document.
          </p>

          {/* URL Input */}
          <div style={{ position: 'relative', marginBottom: 12 }}>
            <div style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: 'var(--color-text-muted)' }}>
              <Link2 size={15} />
            </div>
            <input
              className="input-field"
              style={{ paddingLeft: 36 }}
              type="url"
              placeholder="https://example.com/article"
              value={url}
              onChange={e => setUrl(e.target.value)}
            />
          </div>

          {/* Buttons */}
          <div style={{ display: 'flex', gap: 8 }}>
            <button className="btn-secondary" style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6 }}
              onClick={() => navigate('/convert')}>
              <Settings size={14} />
              Options
            </button>
            <button
              className="btn-primary"
              style={{ flex: 2, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6 }}
              onClick={() => navigate('/convert')}
            >
              Convert →
            </button>
          </div>
        </div>

        <div className="divider" style={{ marginBottom: 24 }} />

        {/* Recent Files */}
        <div style={{ marginBottom: 24 }}>
          <div className="section-header">
            <span className="section-title">Recent Files</span>
            <button className="section-link" style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 0 }} onClick={() => navigate('/files')}>View All</button>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 0 }}>
            {recentFiles.map((file, i) => (
              <div key={file.id}>
                <div
                  style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '10px 0', cursor: 'pointer' }}
                  onClick={() => navigate(`/viewer/${file.id}`)}
                >
                  <div className="file-icon" style={{ background: 'rgba(224,82,82,0.12)', color: 'var(--color-red)' }}>
                    PDF
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontWeight: 600, fontSize: 13, color: 'var(--color-text-primary)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                      {file.name}
                    </div>
                    <div style={{ fontSize: 11, color: 'var(--color-text-muted)', marginTop: 1 }}>
                      {file.size} · {file.date}
                    </div>
                  </div>
                  <button style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--color-text-muted)', padding: 4 }}>
                    <MoreHorizontal size={16} />
                  </button>
                </div>
                {i < recentFiles.length - 1 && <div className="divider" />}
              </div>
            ))}
          </div>
        </div>

        {/* Expertise Carousel */}
        <div style={{ margin: '0 -16px 24px' }}>
          <ExpertiseCarousel />
        </div>

        {/* Saved URLs */}
        <div style={{ marginBottom: 24 }}>
          <div className="section-header">
            <span className="section-title">Saved URLs</span>
            <button className="section-link" style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 0 }} onClick={() => navigate('/bookmarks')}>Add New</button>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 0 }}>
            {savedUrls.map((item, i) => (
              <div key={item.id}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '10px 0', cursor: 'pointer' }}>
                  <div style={{
                    width: 32, height: 32, borderRadius: 8, background: item.color,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    color: 'white', fontWeight: 700, fontSize: 12, flexShrink: 0,
                  }}>
                    {item.initials}
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontWeight: 600, fontSize: 13, color: 'var(--color-text-primary)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                      {item.title}
                    </div>
                    <div style={{ fontSize: 11, color: 'var(--color-text-muted)', marginTop: 1 }}>
                      {item.url}
                    </div>
                  </div>
                  <button style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--color-primary)', padding: 4 }}>
                    <Bookmark size={16} fill="var(--color-primary)" />
                  </button>
                </div>
                {i < savedUrls.length - 1 && <div className="divider" />}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
