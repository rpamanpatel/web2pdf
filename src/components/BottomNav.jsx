import { Link, useLocation } from 'react-router-dom';
import { Home, Files, Bookmark, Settings, Plus } from 'lucide-react';
import { useState } from 'react';
import NewConversionSheet from './NewConversionSheet';

export default function BottomNav() {
  const location = useLocation();
  const [sheetOpen, setSheetOpen] = useState(false);
  const path = location.pathname;

  return (
    <>
      <nav className="bottom-nav">
        <Link to="/" className={`nav-item ${path === '/' ? 'active' : ''}`}>
          <Home size={20} />
          <span>Home</span>
        </Link>
        <Link to="/files" className={`nav-item ${path === '/files' ? 'active' : ''}`}>
          <Files size={20} />
          <span>Files</span>
        </Link>
        <button className="fab" onClick={() => setSheetOpen(true)} aria-label="New Conversion">
          <Plus size={22} strokeWidth={2.5} />
        </button>
        <Link to="/bookmarks" className={`nav-item ${path === '/bookmarks' ? 'active' : ''}`}>
          <Bookmark size={20} />
          <span>Bookmarks</span>
        </Link>
        <Link to="/settings" className={`nav-item ${path === '/settings' ? 'active' : ''}`}>
          <Settings size={20} />
          <span>Settings</span>
        </Link>
      </nav>

      {sheetOpen && <NewConversionSheet onClose={() => setSheetOpen(false)} />}
    </>
  );
}
