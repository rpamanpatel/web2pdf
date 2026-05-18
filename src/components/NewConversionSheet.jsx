import { useNavigate } from 'react-router-dom';
import { Link2, Upload, FileText, X } from 'lucide-react';

export default function NewConversionSheet({ onClose }) {
  const navigate = useNavigate();

  const handleConvert = () => {
    onClose();
    navigate('/convert');
  };

  return (
    <div className="sheet-overlay" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="sheet" style={{ maxWidth: 390 }}>
        <div className="sheet-handle" />
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 20 }}>
          <span style={{ fontSize: 16, fontWeight: 700 }}>New Conversion</span>
          <button onClick={onClose} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--color-text-muted)', padding: 4 }}>
            <X size={20} />
          </button>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <div
            onClick={handleConvert}
            style={{
              display: 'flex', alignItems: 'center', gap: 14, padding: '14px 16px',
              background: 'var(--color-surface)', borderRadius: 10, cursor: 'pointer',
              border: '1px solid var(--color-border)',
            }}
          >
            <div style={{ width: 40, height: 40, borderRadius: 10, background: 'rgba(244,82,42,0.12)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Link2 size={20} color="var(--color-primary)" />
            </div>
            <div>
              <div style={{ fontWeight: 600, fontSize: 14 }}>Convert URL to PDF</div>
              <div style={{ fontSize: 11, color: 'var(--color-text-muted)', marginTop: 1 }}>Enter any webpage URL</div>
            </div>
          </div>

          <div
            style={{
              display: 'flex', alignItems: 'center', gap: 14, padding: '14px 16px',
              background: 'var(--color-surface)', borderRadius: 10, cursor: 'pointer',
              border: '1px solid var(--color-border)',
            }}
          >
            <div style={{ width: 40, height: 40, borderRadius: 10, background: 'rgba(74,144,226,0.12)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Upload size={20} color="var(--color-blue)" />
            </div>
            <div>
              <div style={{ fontWeight: 600, fontSize: 14 }}>Upload File</div>
              <div style={{ fontSize: 11, color: 'var(--color-text-muted)', marginTop: 1 }}>Import existing document</div>
            </div>
          </div>

          <div
            style={{
              display: 'flex', alignItems: 'center', gap: 14, padding: '14px 16px',
              background: 'var(--color-surface)', borderRadius: 10, cursor: 'pointer',
              border: '1px solid var(--color-border)',
            }}
          >
            <div style={{ width: 40, height: 40, borderRadius: 10, background: 'rgba(52,201,126,0.12)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <FileText size={20} color="var(--color-green)" />
            </div>
            <div>
              <div style={{ fontWeight: 600, fontSize: 14 }}>New Document</div>
              <div style={{ fontSize: 11, color: 'var(--color-text-muted)', marginTop: 1 }}>Create from template</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
