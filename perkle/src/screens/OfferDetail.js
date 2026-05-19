import React from 'react';
import StatusBar from '../components/StatusBar';

export default function OfferDetail({ offer, onBack }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', background: '#F2F2F7' }}>
      <StatusBar dark />
      {/* header */}
      <div style={{ padding: '10px 16px 14px', display: 'flex', alignItems: 'center', gap: 12, background: '#fff', borderBottom: '1px solid #eee' }}>
        <button onClick={onBack} style={{
          width: 34, height: 34, borderRadius: '50%', background: '#F2F2F7',
          border: 'none', fontSize: 18, cursor: 'pointer', display: 'flex',
          alignItems: 'center', justifyContent: 'center',
        }}>←</button>
        <span style={{ fontSize: 16, fontWeight: 700, color: '#000' }}>{offer.venue}</span>
      </div>

      {/* hero */}
      <div style={{
        background: `linear-gradient(135deg, #1a1040, #534AB7)`,
        margin: 14, borderRadius: 20, padding: 22,
        position: 'relative', overflow: 'hidden',
      }}>
        <div style={{ position: 'absolute', inset: 0, backgroundImage: 'radial-gradient(circle, rgba(255,243,196,0.07) 1px, transparent 1px)', backgroundSize: '18px 18px' }}/>
        <div style={{ position: 'relative', zIndex: 1 }}>
          <div style={{ fontSize: 40, marginBottom: 10 }}>{offer.emoji}</div>
          <div style={{ fontSize: 20, fontWeight: 800, color: '#FFF3C4', marginBottom: 6 }}>{offer.offer}</div>
          <div style={{ display: 'flex', gap: 10 }}>
            <span style={{ fontSize: 12, color: 'rgba(255,255,255,0.5)' }}>📍 {offer.distance}</span>
            <span style={{ fontSize: 12, color: 'rgba(255,255,255,0.5)' }}>🕐 {offer.time}</span>
          </div>
        </div>
      </div>

      {/* content */}
      <div style={{ flex: 1, overflowY: 'auto', padding: '0 14px 14px', display: 'flex', flexDirection: 'column', gap: 10 }}>
        {/* about */}
        <div style={{ background: '#fff', borderRadius: 16, padding: '14px 16px' }}>
          <div style={{ fontSize: 12, fontWeight: 700, color: '#000', marginBottom: 6 }}>About</div>
          <div style={{ fontSize: 12, color: '#555', lineHeight: 1.6 }}>{offer.about}</div>
        </div>

        {/* details */}
        <div style={{ background: '#fff', borderRadius: 16, overflow: 'hidden' }}>
          {[
            { icon: '📍', label: 'Address', value: offer.address },
            { icon: '🕐', label: 'Available', value: offer.time },
            { icon: '🗺', label: 'Get directions', value: '', action: true },
            { icon: '🔗', label: 'Share this offer', value: '', action: true },
          ].map((row, i) => (
            <div key={i} style={{
              display: 'flex', alignItems: 'center', justifyContent: 'space-between',
              padding: '13px 16px',
              borderTop: i > 0 ? '1px solid #f0f0f0' : 'none',
              cursor: row.action ? 'pointer' : 'default',
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <div style={{ width: 30, height: 30, borderRadius: 8, background: '#EDE9FF', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 14 }}>{row.icon}</div>
                <div>
                  <div style={{ fontSize: 13, fontWeight: 600, color: '#000' }}>{row.label}</div>
                  {row.value && <div style={{ fontSize: 10, color: '#999', marginTop: 1 }}>{row.value}</div>}
                </div>
              </div>
              {row.action && <span style={{ color: '#ccc', fontSize: 18 }}>›</span>}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
