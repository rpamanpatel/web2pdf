import { useNavigate } from 'react-router-dom';
import { ArrowLeft, FileText, Bell, Shield, HelpCircle, LogOut, ChevronRight, User } from 'lucide-react';
import Toggle from '../components/Toggle';
import { useState } from 'react';

const settingsSections = [
  {
    title: 'Account',
    items: [
      { icon: User, label: 'Profile', value: 'John Doe' },
    ],
  },
  {
    title: 'Preferences',
    items: [
      { icon: FileText, label: 'Default PDF Format', value: 'A4' },
      { icon: Bell, label: 'Notifications', toggle: true, key: 'notifications' },
      { icon: Shield, label: 'Auto-save PDFs', toggle: true, key: 'autosave' },
    ],
  },
  {
    title: 'Support',
    items: [
      { icon: HelpCircle, label: 'Help & Feedback', value: '' },
    ],
  },
];

export default function Settings() {
  const navigate = useNavigate();
  const [notifications, setNotifications] = useState(true);
  const [autosave, setAutosave] = useState(false);

  const getToggle = (key) => ({ notifications, autosave }[key]);
  const setToggle = (key, val) => ({ notifications: setNotifications, autosave: setAutosave }[key])(val);

  return (
    <div style={{ paddingBottom: 80 }}>
      <div className="top-bar" style={{ justifyContent: 'space-between' }}>
        <button onClick={() => navigate(-1)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--color-text-primary)', padding: 4 }}>
          <ArrowLeft size={20} />
        </button>
        <span style={{ fontSize: 16, fontWeight: 700 }}>Settings</span>
        <div style={{ width: 28 }} />
      </div>

      <div style={{ padding: '16px 16px 0' }}>
        {/* Profile Card */}
        <div className="card" style={{ padding: 16, marginBottom: 20, display: 'flex', alignItems: 'center', gap: 14 }}>
          <div style={{ width: 52, height: 52, borderRadius: 14, background: 'linear-gradient(135deg, #F4522A, #E03E1A)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontWeight: 700, fontSize: 20 }}>
            J
          </div>
          <div>
            <div style={{ fontWeight: 700, fontSize: 15 }}>John Doe</div>
            <div style={{ fontSize: 12, color: 'var(--color-text-muted)' }}>john.doe@example.com</div>
            <div style={{ marginTop: 4 }}>
              <span className="tag" style={{ background: 'rgba(244,82,42,0.1)', color: 'var(--color-primary)' }}>Pro Plan</span>
            </div>
          </div>
        </div>

        {settingsSections.map(section => (
          <div key={section.title} style={{ marginBottom: 20 }}>
            <div className="section-header" style={{ marginBottom: 8 }}>
              <span className="section-title">{section.title}</span>
            </div>
            <div className="card" style={{ overflow: 'hidden' }}>
              {section.items.map((item, i) => {
                const Icon = item.icon;
                return (
                  <div key={item.label}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '13px 16px', cursor: 'pointer' }}>
                      <div style={{ width: 30, height: 30, borderRadius: 8, background: 'var(--color-surface)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <Icon size={15} color="var(--color-text-secondary)" />
                      </div>
                      <span style={{ flex: 1, fontSize: 13, fontWeight: 500 }}>{item.label}</span>
                      {item.toggle ? (
                        <Toggle value={getToggle(item.key)} onChange={val => setToggle(item.key, val)} />
                      ) : (
                        <>
                          {item.value && <span style={{ fontSize: 12, color: 'var(--color-text-muted)', marginRight: 4 }}>{item.value}</span>}
                          <ChevronRight size={15} color="var(--color-text-muted)" />
                        </>
                      )}
                    </div>
                    {i < section.items.length - 1 && <div className="divider" style={{ margin: '0 16px' }} />}
                  </div>
                );
              })}
            </div>
          </div>
        ))}

        {/* Logout */}
        <div className="card" style={{ overflow: 'hidden', marginBottom: 20 }}>
          <button style={{ width: '100%', display: 'flex', alignItems: 'center', gap: 12, padding: '13px 16px', background: 'none', border: 'none', cursor: 'pointer' }}>
            <div style={{ width: 30, height: 30, borderRadius: 8, background: 'rgba(224,82,82,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <LogOut size={15} color="var(--color-red)" />
            </div>
            <span style={{ fontSize: 13, fontWeight: 500, color: 'var(--color-red)' }}>Sign Out</span>
          </button>
        </div>

        <div style={{ textAlign: 'center', fontSize: 11, color: 'var(--color-text-muted)' }}>
          Web2PDF v1.0.0 · © 2026
        </div>
      </div>
    </div>
  );
}
