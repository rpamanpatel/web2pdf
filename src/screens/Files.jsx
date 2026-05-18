import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Menu, Search, Share2, MoreHorizontal, Plus, Filter, Link2, Upload } from 'lucide-react';

const allFiles = [
  { id: '1', name: 'React-Documentation-v18.pdf', size: '2.4 MB', date: 'Today, 2:30 PM', type: 'PDF' },
  { id: '2', name: 'Design-System-Guide.pdf', size: '1.1 MB', date: 'Yesterday', type: 'PDF' },
  { id: '3', name: 'API-Reference-2026.pdf', size: '3.7 MB', date: 'May 16', type: 'PDF' },
  { id: '4', name: 'Product-Roadmap-Q2.pdf', size: '856 KB', date: 'May 15', type: 'PDF' },
  { id: '5', name: 'TypeScript-Handbook.pdf', size: '5.2 MB', date: 'May 14', type: 'PDF' },
  { id: '6', name: 'Architecture-Docs.pdf', size: '1.8 MB', date: 'May 13', type: 'PDF' },
  { id: '7', name: 'Interview-Notes.pdf', size: '420 KB', date: 'May 10', type: 'PDF' },
];

const folders = [
  { id: '1', name: 'Work', count: 14, color: '#4A90E2', emoji: '💼' },
  { id: '2', name: 'Personal', count: 8, color: '#E06BAD', emoji: '👤' },
  { id: '3', name: 'Projects', count: 23, color: '#7C5CBF', emoji: '📁' },
  { id: '4', name: 'Archive', count: 47, color: '#F4A023', emoji: '🗃️' },
];

const tabs = ['All Files', 'Recent', 'Favorited', 'Shared'];

export default function Files() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('All Files');

  return (
    <div style={{ paddingBottom: 80 }}>
      {/* Top Bar */}
      <div className="top-bar" style={{ justifyContent: 'space-between' }}>
        <button style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--color-text-primary)', padding: 4 }}>
          <Menu size={20} />
        </button>
        <div style={{ flex: 1, paddingLeft: 8 }}>
          <div style={{ fontSize: 16, fontWeight: 700 }}>My Files</div>
          <div style={{ fontSize: 10, color: 'var(--color-text-muted)' }}>{allFiles.length} documents</div>
        </div>
        <button style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--color-text-secondary)', padding: 4 }}>
          <Search size={20} />
        </button>
      </div>

      <div style={{ padding: '16px 16px 0' }}>
        {/* Storage Bar */}
        <div className="card" style={{ padding: 14, marginBottom: 16 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
            <span style={{ fontSize: 12, fontWeight: 600 }}>Storage Used</span>
            <span style={{ fontSize: 12, color: 'var(--color-text-muted)' }}>3.2 GB / 15 GB</span>
          </div>
          <div className="storage-bar">
            <div className="storage-fill" style={{ width: '21%' }} />
          </div>
          <div style={{ fontSize: 10, color: 'var(--color-text-muted)', marginTop: 5 }}>11.8 GB available</div>
        </div>

        {/* Tabs */}
        <div style={{ display: 'flex', gap: 6, overflowX: 'auto', marginBottom: 16, paddingBottom: 2 }}>
          {tabs.map(tab => (
            <button key={tab} className={`pill-tab ${activeTab === tab ? 'active' : ''}`} onClick={() => setActiveTab(tab)}>
              {tab}
            </button>
          ))}
        </div>

        {/* Quick Actions */}
        <div style={{ display: 'flex', gap: 10, marginBottom: 24 }}>
          <div
            className="card"
            style={{ flex: 1, padding: 14, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 10 }}
            onClick={() => navigate('/convert')}
          >
            <div style={{ width: 34, height: 34, borderRadius: 8, background: 'rgba(244,82,42,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Link2 size={17} color="var(--color-primary)" />
            </div>
            <div>
              <div style={{ fontWeight: 600, fontSize: 12 }}>Convert URL</div>
              <div style={{ fontSize: 10, color: 'var(--color-text-muted)' }}>Web → PDF</div>
            </div>
          </div>
          <div className="card" style={{ flex: 1, padding: 14, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 10 }}>
            <div style={{ width: 34, height: 34, borderRadius: 8, background: 'rgba(74,144,226,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Upload size={17} color="var(--color-blue)" />
            </div>
            <div>
              <div style={{ fontWeight: 600, fontSize: 12 }}>Upload File</div>
              <div style={{ fontSize: 10, color: 'var(--color-text-muted)' }}>Import doc</div>
            </div>
          </div>
        </div>

        {/* Recent Files */}
        <div style={{ marginBottom: 24 }}>
          <div className="section-header">
            <span className="section-title">Recent Files</span>
            <button className="section-link" style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 0 }}>View All</button>
          </div>
          {allFiles.slice(0, 3).map((file, i) => (
            <div key={file.id}>
              <div
                style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '10px 0', cursor: 'pointer' }}
                onClick={() => navigate(`/viewer/${file.id}`)}
              >
                <div className="file-icon" style={{ background: 'rgba(224,82,82,0.12)', color: 'var(--color-red)' }}>PDF</div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontWeight: 600, fontSize: 13, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{file.name}</div>
                  <div style={{ fontSize: 11, color: 'var(--color-text-muted)', marginTop: 1 }}>{file.size} · {file.date}</div>
                </div>
                <button style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--color-text-muted)', padding: 4 }}>
                  <Share2 size={15} />
                </button>
              </div>
              {i < 2 && <div className="divider" />}
            </div>
          ))}
        </div>

        {/* Folders */}
        <div style={{ marginBottom: 24 }}>
          <div className="section-header">
            <span className="section-title">Folders</span>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <button className="section-link" style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 0 }}>View All</button>
              <button style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--color-primary)', padding: 0 }}>
                <Plus size={16} />
              </button>
            </div>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
            {folders.map(folder => (
              <div
                key={folder.id}
                className="folder-card"
                style={{ background: `${folder.color}18`, border: `1px solid ${folder.color}22` }}
              >
                <div style={{ fontSize: 22, marginBottom: 8 }}>{folder.emoji}</div>
                <div style={{ fontWeight: 700, fontSize: 13, color: 'var(--color-text-primary)' }}>{folder.name}</div>
                <div style={{ fontSize: 11, color: 'var(--color-text-muted)', marginTop: 2 }}>{folder.count} files</div>
              </div>
            ))}
          </div>
        </div>

        {/* All Documents */}
        <div style={{ marginBottom: 24 }}>
          <div className="section-header">
            <span className="section-title">All Documents</span>
            <button style={{ display: 'flex', alignItems: 'center', gap: 4, background: 'none', border: '1px solid var(--color-border)', borderRadius: 6, padding: '4px 8px', cursor: 'pointer', fontSize: 11, color: 'var(--color-text-secondary)' }}>
              <Filter size={12} /> Filter
            </button>
          </div>
          {allFiles.map((file, i) => (
            <div key={file.id}>
              <div
                style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '10px 0', cursor: 'pointer' }}
                onClick={() => navigate(`/viewer/${file.id}`)}
              >
                <div className="file-icon" style={{ background: 'rgba(224,82,82,0.12)', color: 'var(--color-red)' }}>PDF</div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontWeight: 600, fontSize: 13, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{file.name}</div>
                  <div style={{ fontSize: 11, color: 'var(--color-text-muted)', marginTop: 1 }}>{file.size} · {file.date}</div>
                </div>
                <button style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--color-text-muted)', padding: 4 }}>
                  <MoreHorizontal size={16} />
                </button>
              </div>
              {i < allFiles.length - 1 && <div className="divider" />}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
