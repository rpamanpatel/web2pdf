import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import './index.css';
import BottomNav from './components/BottomNav';
import Home from './screens/Home';
import Viewer from './screens/Viewer';
import Files from './screens/Files';
import Convert from './screens/Convert';
import Bookmarks from './screens/Bookmarks';
import Settings from './screens/Settings';

function AppRoutes() {
  const location = useLocation();
  const hideNav = location.pathname.startsWith('/viewer');

  return (
    <div className="app-shell">
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/viewer/:fileId" element={<Viewer />} />
        <Route path="/files" element={<Files />} />
        <Route path="/convert" element={<Convert />} />
        <Route path="/bookmarks" element={<Bookmarks />} />
        <Route path="/settings" element={<Settings />} />
      </Routes>
      {!hideNav && <BottomNav />}
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter basename="/web2pdf">
      <AppRoutes />
    </BrowserRouter>
  );
}
