import React from 'react';
import StatusBar from '../components/StatusBar';

export default function ProfileScreen() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      <StatusBar dark />
      <div style={{ padding: '4px 20px 16px', background: '#F2F2F7', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <span style={{ fontSize: 26, fontWeight: 800, color: '#000' }}>Profile</span>
      </div>
      <div style={{ flex: 1, overflowY: 'auto', padding: '0 16px 16px', display: 'flex', flexDirection: 'column', gap: 12 }}>

        {/* avatar */}
        <div style={{ background: '#fff', borderRadius: 20, padding: 20, display: 'flex', alignItems: 'center', gap: 16, boxShadow: '0 1px 6px rgba(0,0,0,0.06)' }}>
          <div style={{ width: 60, height: 60, borderRadius: '50%', background: 'linear-gradient(135deg,#534AB7,#3C3489)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <span style={{ fontSize: 22, fontWeight: 800, color: '#FAC775' }}>JD</span>
          </div>
          <div>
            <div style={{ fontSize: 17, fontWeight: 800, color: '#000', marginBottom: 3 }}>Jamie Doe</div>
            <div style={{ fontSize: 12, color: '#534AB7', fontWeight: 600 }}>✦ City Explorer</div>
            <div style={{ fontSize: 11, color: '#aaa', marginTop: 2 }}>📍 Manchester</div>
          </div>
        </div>

        {/* stats */}
        <div style={{ display: 'flex', gap: 10 }}>
          {[
            { value: '8', label: 'Venues visited' },
            { value: '3', label: 'Passes active' },
            { value: '14', label: 'Offers viewed' },
          ].map((s, i) => (
            <div key={i} style={{ flex: 1, background: '#fff', borderRadius: 14, padding: '12px 10px', textAlign: 'center', boxShadow: '0 1px 4px rgba(0,0,0,0.06)' }}>
              <div style={{ fontSize: 22, fontWeight: 800, color: '#534AB7' }}>{s.value}</div>
              <div style={{ fontSize: 9, fontWeight: 600, color: '#aaa', marginTop: 2 }}>{s.label}</div>
            </div>
          ))}
        </div>

        {/* taste profile */}
        <div style={{ background: 'linear-gradient(135deg,#1a1040,#2d1f6e)', borderRadius: 18, padding: 18 }}>
          <div style={{ fontSize: 11, fontWeight: 600, color: 'rgba(255,255,255,0.5)', letterSpacing: 1, textTransform: 'uppercase', marginBottom: 8 }}>Your taste profile</div>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            {['🍸 Cocktails', '☕ Coffee', '🍔 Food', '🎉 Happy Hour'].map((t, i) => (
              <div key={i} style={{ background: 'rgba(250,199,117,0.15)', borderRadius: 50, padding: '5px 12px', fontSize: 11, fontWeight: 600, color: '#FAC775' }}>{t}</div>
            ))}
          </div>
          <button style={{ marginTop: 14, background: 'transparent', border: '1px solid rgba(255,255,255,0.15)', borderRadius: 50, padding: '8px 16px', fontSize: 11, fontWeight: 600, color: 'rgba(255,255,255,0.5)', cursor: 'pointer', fontFamily: "'Poppins',sans-serif" }}>Edit preferences</button>
        </div>

        {/* settings */}
        <div style={{ background: '#fff', borderRadius: 16, overflow: 'hidden', boxShadow: '0 1px 4px rgba(0,0,0,0.06)' }}>
          {[
            { icon: '🔔', label: 'Notifications', sub: 'Manage deal alerts', bg: '#EDE9FF' },
            { icon: '📍', label: 'Location', sub: 'While using the app', bg: '#E8F5E9' },
            { icon: '🌍', label: 'City preference', sub: 'Manchester', bg: '#FFF8E7' },
            { icon: '📄', label: 'Terms & Privacy', bg: '#F2F2F7' },
            { icon: '🚪', label: 'Sign out', bg: '#FDE8E8', red: true },
          ].map((row, i) => (
            <div key={i} style={{
              display: 'flex', alignItems: 'center', justifyContent: 'space-between',
              padding: '13px 16px', cursor: 'pointer',
              borderTop: i > 0 ? '1px solid #f0f0f0' : 'none',
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <div style={{ width: 32, height: 32, borderRadius: 9, background: row.bg, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 16 }}>{row.icon}</div>
                <div>
                  <div style={{ fontSize: 13, fontWeight: 600, color: row.red ? '#C62828' : '#000' }}>{row.label}</div>
                  {row.sub && <div style={{ fontSize: 10, color: '#999', marginTop: 1 }}>{row.sub}</div>}
                </div>
              </div>
              <span style={{ color: '#ccc', fontSize: 16 }}>›</span>
            </div>
          ))}
        </div>

        <div style={{ textAlign: 'center', fontSize: 10, color: '#ccc', paddingTop: 4 }}>Perkle v1.0 · Real World. Real Perks.</div>
      </div>
    </div>
  );
}
