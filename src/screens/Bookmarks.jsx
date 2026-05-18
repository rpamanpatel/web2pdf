import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Search, Plus, FolderPlus, SlidersHorizontal, Star, ArrowUpDown } from 'lucide-react';

const folders = [
  { id: '1', name: 'Work', count: 12, color: '#4A90E2', emoji: '💼' },
  { id: '2', name: 'Personal', count: 7, color: '#E06BAD', emoji: '💗' },
  { id: '3', name: 'Learning', count: 19, color: '#34C97E', emoji: '📚' },
  { id: '4', name: 'Development', count: 31, color: '#7C5CBF', emoji: '💻' },
];

const bookmarks = [
  { id: '1', title: 'React Hooks Documentation', url: 'reactjs.org', color: '#4A90E2', initials: 'R', category: 'Development', categoryColor: '#7C5CBF', time: '2h ago', starred: true },
  { id: '2', title: 'Tailwind CSS — Utility Classes', url: 'tailwindcss.com', color: '#34C97E', initials: 'T', category: 'Development', categoryColor: '#7C5CBF', time: '5h ago', starred: false },
  { id: '3', title: 'MDN Web Docs – JavaScript', url: 'developer.mozilla.org', color: '#F4A023', initials: 'M', category: 'Learning', categoryColor: '#34C97E', time: 'Yesterday', starred: true },
  { id: '4', title: 'Figma Design Components', url: 'figma.com/community', color: '#E06BAD', initials: 'F', category: 'Work', categoryColor: '#4A90E2', time: '2 days ago', starred: false },
  { id: '5', title: 'GitHub — Explore Projects', url: 'github.com/explore', color: '#1A1D23', initials: 'G', category: 'Development', categoryColor: '#7C5CBF', time: '3 days ago', starred: false },
  { id: '6', title: 'Notion Workspace', url: 'notion.so', color: '#1A1D23', initials: 'N', category: 'Work', categoryColor: '#4A90E2', time: '1 week ago', starred: true },
];

const tabs = ['All', 'Recent', 'Favorites', 'Unread'];

export default function Bookmarks() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('All');
  const [bookmarkList, setBookmarkList] = useState(bookmarks);

  const toggleStar = (id) => {
    setBookmarkList(list => list.map(b => b.id === id ? { ...b, starred: !b.starred } : b));
  };

  const displayed = activeTab === 'Favorites'
    ? bookmarkList.filter(b => b.starred)
    : bookmarkList;

  return (
    <div style={{ paddingBottom: 80 }}>
      {/* Top Bar */}
      <div className="top-bar" style={{ justifyContent: 'space-between' }}>
        <button onClick={() => navigate(-1)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--color-text-primary)', padding: 4 }}>
          <ArrowLeft size={20} />
        </button>
        <span style={{ fontSize: 16, fontWeight: 700 }}>Bookmarks</span>
        <button style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--color-text-secondary)', padding: 4 }}>
          <Search size={20} />
        </button>
      </div>

      <div style={{ padding: '16px 16px 0' }}>
        {/* Stats Row */}
        <div style={{ display: 'flex', gap: 8, marginBottom: 16 }}>
          {[
            { label: 'Links', count: bookmarks.length, color: '#4A90E2' },
            { label: 'Folders', count: folders.length, color: '#34C97E' },
            { label: 'Recent', count: 3, color: '#F4A023' },
          ].map(({ label, count, color }) => (
            <div key={label} style={{
              flex: 1, background: `${color}12`, border: `1px solid ${color}22`,
              borderRadius: 10, padding: '10px 8px', textAlign: 'center',
            }}>
              <div style={{ fontSize: 18, fontWeight: 700, color }}>{count}</div>
              <div style={{ fontSize: 10, color: 'var(--color-text-muted)', marginTop: 1 }}>{label}</div>
            </div>
          ))}
        </div>

        {/* Action Row */}
        <div style={{ display: 'flex', gap: 8, marginBottom: 16 }}>
          <button className="btn-primary" style={{ flex: 1, fontSize: 12, padding: '9px 10px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 5 }}>
            <Plus size={14} strokeWidth={2.5} /> Add Bookmark
          </button>
          <button className="btn-secondary" style={{ flex: 1, fontSize: 12, padding: '9px 10px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 5 }}>
            <FolderPlus size={14} /> New Folder
          </button>
          <button className="btn-secondary" style={{ padding: '9px 12px' }}>
            <SlidersHorizontal size={15} color="var(--color-text-secondary)" />
          </button>
        </div>

        {/* Tabs */}
        <div style={{ display: 'flex', gap: 4, marginBottom: 20, background: 'var(--color-surface)', padding: 3, borderRadius: 10, border: '1px solid var(--color-border)' }}>
          {tabs.map(tab => (
            <button key={tab} className={`pill-tab ${activeTab === tab ? 'active' : ''}`} onClick={() => setActiveTab(tab)} style={{ flex: 1, textAlign: 'center', padding: '6px 8px' }}>
              {tab}
            </button>
          ))}
        </div>

        {/* Folders */}
        <div style={{ marginBottom: 24 }}>
          <div className="section-header">
            <span className="section-title">Folders</span>
            <button className="section-link" style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 0 }}>View All</button>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
            {folders.map(folder => (
              <div
                key={folder.id}
                className="folder-card"
                style={{ background: `${folder.color}14`, border: `1px solid ${folder.color}22` }}
              >
                <div style={{ fontSize: 20, marginBottom: 6 }}>{folder.emoji}</div>
                <div style={{ fontWeight: 700, fontSize: 13, color: 'var(--color-text-primary)' }}>{folder.name}</div>
                <div style={{ fontSize: 10, color: 'var(--color-text-muted)', marginTop: 2 }}>{folder.count} bookmarks</div>
              </div>
            ))}
          </div>
        </div>

        {/* All Bookmarks */}
        <div>
          <div className="section-header" style={{ marginBottom: 12 }}>
            <span className="section-title">All Bookmarks</span>
            <button style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--color-text-secondary)', padding: 2 }}>
              <ArrowUpDown size={14} />
            </button>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 0 }}>
            {displayed.map((item, i) => (
              <div key={item.id}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '11px 0', cursor: 'pointer' }}>
                  <div style={{
                    width: 36, height: 36, borderRadius: 8, background: item.color,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    color: 'white', fontWeight: 700, fontSize: 13, flexShrink: 0,
                  }}>
                    {item.initials}
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 2 }}>
                      <span style={{ fontWeight: 600, fontSize: 13, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', maxWidth: 160 }}>{item.title}</span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                      <span style={{ fontSize: 11, color: 'var(--color-text-muted)' }}>{item.url}</span>
                      <span className="tag" style={{ background: `${item.categoryColor}18`, color: item.categoryColor }}>{item.category}</span>
                    </div>
                    <div style={{ fontSize: 10, color: 'var(--color-text-muted)', marginTop: 2 }}>{item.time}</div>
                  </div>
                  <button
                    onClick={() => toggleStar(item.id)}
                    style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 4, flexShrink: 0 }}
                  >
                    <Star size={16} color={item.starred ? '#F4A023' : 'var(--color-border)'} fill={item.starred ? '#F4A023' : 'none'} />
                  </button>
                </div>
                {i < displayed.length - 1 && <div className="divider" />}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
