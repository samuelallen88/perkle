import React, { useState } from 'react';
import StatusBar from '../components/StatusBar';

function PassDetail({ pass, onBack }) {
  return (
    <div style={{ position: 'absolute', inset: 0, background: '#F2F2F7', display: 'flex', flexDirection: 'column', zIndex: 10 }}>
      <StatusBar dark />
      <div style={{ padding: '10px 16px 0', display: 'flex', alignItems: 'center', gap: 12, flexShrink: 0 }}>
        <button onClick={onBack} style={{ width: 34, height: 34, borderRadius: '50%', background: '#fff', border: 'none', fontSize: 18, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 1px 4px rgba(0,0,0,0.1)' }}>←</button>
        <span style={{ fontSize: 16, fontWeight: 700, color: '#000' }}>{pass.type}</span>
      </div>

      {/* pass card */}
      <div style={{ margin: '14px 16px 0', borderRadius: 20, padding: 20, background: pass.gradient, position: 'relative', overflow: 'hidden', flexShrink: 0 }}>
        <div style={{ position: 'absolute', inset: 0, backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.06) 1px, transparent 1px)', backgroundSize: '18px 18px' }}/>
        <div style={{ position: 'relative', zIndex: 1 }}>
          <div style={{ fontSize: 10, fontWeight: 600, color: 'rgba(255,255,255,0.5)', letterSpacing: 1, textTransform: 'uppercase', marginBottom: 12 }}>{pass.type}</div>
          <div style={{ fontSize: 20, fontWeight: 800, color: '#fff', marginBottom: 4 }}>{pass.name}</div>
          <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.45)' }}>{pass.sub}</div>
          {pass.progress !== undefined && (
            <div style={{ marginTop: 14 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 5 }}>
                <span style={{ fontSize: 10, color: 'rgba(255,255,255,0.5)' }}>{pass.progressLabel}</span>
                <span style={{ fontSize: 10, fontWeight: 700, color: '#FAC775' }}>Level 1</span>
              </div>
              <div style={{ height: 5, background: 'rgba(255,255,255,0.1)', borderRadius: 3, overflow: 'hidden' }}>
                <div style={{ width: `${pass.progress}%`, height: '100%', background: 'linear-gradient(to right, #FAC775, #EF9F27)', borderRadius: 3 }}/>
              </div>
            </div>
          )}
          {pass.stamps !== undefined && (
            <div style={{ marginTop: 14, display: 'flex', gap: 10, flexWrap: 'wrap' }}>
              {Array.from({ length: pass.totalStamps }).map((_, i) => (
                <div key={i} style={{
                  width: 36, height: 36, borderRadius: '50%',
                  background: i < pass.stamps ? 'rgba(250,199,117,0.3)' : 'rgba(255,255,255,0.08)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: 18,
                }}>{i < pass.stamps ? pass.emoji : ''}</div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* detail rows */}
      <div style={{ flex: 1, overflowY: 'auto', padding: '14px 16px', display: 'flex', flexDirection: 'column', gap: 10 }}>
        {pass.timer && (
          <div style={{ background: 'linear-gradient(135deg,#534AB7,#3C3489)', borderRadius: 16, padding: '16px 18px', textAlign: 'center' }}>
            <div style={{ fontSize: 10, fontWeight: 600, color: 'rgba(255,255,255,0.5)', letterSpacing: 2, textTransform: 'uppercase', marginBottom: 8 }}>Duration remaining</div>
            <div style={{ fontSize: 38, fontWeight: 800, color: '#FAC775', letterSpacing: 2 }}>23:58:44</div>
            <div style={{ fontSize: 10, color: 'rgba(255,255,255,0.4)', marginTop: 4 }}>resets daily at midnight</div>
            <button style={{ marginTop: 12, width: '100%', padding: 11, borderRadius: 50, background: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.2)', fontSize: 12, fontWeight: 700, color: '#fff', cursor: 'pointer', fontFamily: "'Poppins',sans-serif" }}>⏱ Request more time</button>
          </div>
        )}
        <div style={{ background: '#fff', borderRadius: 16, overflow: 'hidden', boxShadow: '0 1px 4px rgba(0,0,0,0.06)' }}>
          {pass.actions.map((row, i) => (
            <div key={i} style={{
              display: 'flex', alignItems: 'center', justifyContent: 'space-between',
              padding: '13px 16px', cursor: 'pointer',
              borderTop: i > 0 ? '1px solid #f0f0f0' : 'none',
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <div style={{ width: 32, height: 32, borderRadius: 9, background: row.bg || '#EDE9FF', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 16 }}>{row.icon}</div>
                <div>
                  <div style={{ fontSize: 13, fontWeight: 600, color: row.red ? '#C62828' : '#000' }}>{row.label}</div>
                  {row.sub && <div style={{ fontSize: 10, color: '#999', marginTop: 1 }}>{row.sub}</div>}
                </div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                {row.value && <span style={{ fontSize: 12, fontWeight: 600, color: '#534AB7' }}>{row.value}</span>}
                <span style={{ color: '#ccc', fontSize: 16 }}>›</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

const PASSES = [
  {
    id: 'wifi', type: 'WiFi Pass', name: 'Newcastle Gov WiFi', sub: 'Newcastle City Council',
    gradient: 'linear-gradient(135deg,#534AB7,#3C3489)',
    meta: 'Active', timer: true,
    timerLabel: '23:59:11',
    actions: [
      { icon: '👤', label: 'Invite a guest', sub: 'Share access with someone', bg: '#EDE9FF' },
      { icon: '📶', label: 'Data used', sub: 'This session', bg: '#E8F5E9', value: '3.4 GB' },
      { icon: '📄', label: 'Terms & Conditions', sub: 'Newcastle City Council', bg: '#FFF8E7' },
      { icon: '🗑', label: 'Remove pass', bg: '#FDE8E8', red: true },
    ],
  },
  {
    id: 'staff', type: 'Staff Pass', name: 'NHS Staff WiFi', sub: 'Manchester Royal Infirmary',
    gradient: 'linear-gradient(135deg,#2C2C2E,#1C1C1E)',
    meta: 'Active · Unlimited',
    actions: [
      { icon: '🏥', label: 'Network access', sub: 'All NHS sites on Purple network', bg: '#EDE9FF', value: 'Unlimited' },
      { icon: '✅', label: 'Verified by', sub: 'NHS Digital · expires Dec 2026', bg: '#E8F5E9' },
      { icon: '📄', label: 'Terms & Conditions', sub: 'NHS Acceptable Use Policy', bg: '#FFF8E7' },
      { icon: '🗑', label: 'Remove pass', bg: '#FDE8E8', red: true },
    ],
  },
  {
    id: 'explorer', type: 'City Explorer', name: 'Manchester Explorer', sub: 'Discover 20 venues across the city',
    gradient: 'linear-gradient(135deg,#1a1040,#2d1f6e)',
    meta: '8 of 20 venues', progress: 40, progressLabel: '8 of 20 venues visited',
    actions: [
      { icon: '📍', label: 'Venues visited', sub: 'Bundobust, Takk, Almost Famous…', bg: '#EDE9FF', value: '8' },
      { icon: '🎁', label: 'Next reward', sub: 'Reach 10 venues to unlock', bg: '#FFF8E7', value: '2 away' },
      { icon: '🔗', label: 'Share progress', sub: 'Show a friend your explorer rank', bg: '#E8F5E9' },
      { icon: '📄', label: 'Terms & Conditions', bg: '#FFF8E7' },
    ],
  },
  {
    id: 'bundobust', type: 'Venue Card', name: 'Bundobust', sub: 'Northern Quarter, Manchester',
    gradient: 'linear-gradient(135deg,#2d1357,#4a1f8c)',
    meta: '4 of 5 stamps', stamps: 4, totalStamps: 5, emoji: '🍸',
    actions: [
      { icon: '📍', label: 'Get directions', sub: '180m · Northern Quarter', bg: '#EDE9FF' },
      { icon: '🔗', label: 'Share this card', sub: 'Let a friend collect stamps too', bg: '#FFF8E7' },
      { icon: '📄', label: 'Terms & Conditions', sub: 'Bundobust loyalty scheme', bg: '#E8F5E9' },
      { icon: '🗑', label: 'Remove card', bg: '#FDE8E8', red: true },
    ],
  },
];

function WifiIcon({ color = 'rgba(255,255,255,0.7)' }) {
  return (
    <svg width="18" height="14" viewBox="0 0 22 16" fill="none">
      <path d="M11 3C14.5 3 17.7 4.4 20 6.8L21.5 5.2C18.8 2.3 15.1 0.5 11 0.5C6.9 0.5 3.2 2.3 0.5 5.2L2 6.8C4.3 4.4 7.5 3 11 3Z" fill={color}/>
      <path d="M11 7C13.3 7 15.4 7.9 17 9.4L18.5 7.8C16.5 5.9 13.9 4.7 11 4.7C8.1 4.7 5.5 5.9 3.5 7.8L5 9.4C6.6 7.9 8.7 7 11 7Z" fill={color}/>
      <circle cx="11" cy="13" r="2.5" fill={color}/>
    </svg>
  );
}

export default function WalletScreen() {
  const [selectedPass, setSelectedPass] = useState(null);

  if (selectedPass) {
    return <PassDetail pass={selectedPass} onBack={() => setSelectedPass(null)} />;
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      <StatusBar dark />
      <div style={{ padding: '4px 20px 14px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: '#F2F2F7' }}>
        <span style={{ fontSize: 26, fontWeight: 800, color: '#000' }}>Wallet</span>
        <button style={{ background: '#fff', border: 'none', borderRadius: 50, padding: '7px 14px', fontSize: 12, fontWeight: 600, cursor: 'pointer', boxShadow: '0 1px 4px rgba(0,0,0,0.1)' }}>+ Add</button>
      </div>

      <div style={{ flex: 1, overflowY: 'auto', padding: '0 16px 12px', display: 'flex', flexDirection: 'column', gap: 12 }}>

        <div style={{ fontSize: 11, fontWeight: 600, color: '#999', letterSpacing: '1.5px', textTransform: 'uppercase' }}>WiFi passes</div>

        {/* wifi pass */}
        <div onClick={() => setSelectedPass(PASSES[0])} style={{
          background: 'linear-gradient(135deg,#534AB7,#3C3489)',
          borderRadius: 20, padding: '18px 20px',
          cursor: 'pointer', position: 'relative', overflow: 'hidden',
          transition: 'transform 0.15s',
          display: 'flex', flexDirection: 'column', gap: 14,
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <WifiIcon />
              <span style={{ fontSize: 10, fontWeight: 600, color: 'rgba(255,255,255,0.55)', letterSpacing: 1, textTransform: 'uppercase' }}>WiFi Pass</span>
            </div>
            <span style={{ color: 'rgba(255,255,255,0.3)', fontSize: 18 }}>›</span>
          </div>
          <div>
            <div style={{ fontSize: 17, fontWeight: 800, color: '#fff', marginBottom: 3 }}>Newcastle Gov WiFi</div>
            <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.45)' }}>Newcastle City Council</div>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <div style={{ width: 6, height: 6, borderRadius: '50%', background: '#4ADE80' }}/>
              <span style={{ fontSize: 11, fontWeight: 600, color: 'rgba(255,255,255,0.6)' }}>Active</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 5, background: 'rgba(0,0,0,0.2)', borderRadius: 50, padding: '4px 10px' }}>
              <svg width="10" height="10" viewBox="0 0 12 12" fill="none"><circle cx="6" cy="6" r="5" stroke="#FAC775" strokeWidth="1.2"/><path d="M6 3.5V6L7.5 7.5" stroke="#FAC775" strokeWidth="1.2" strokeLinecap="round"/></svg>
              <span style={{ fontSize: 11, fontWeight: 700, color: '#FAC775' }}>23:59:11</span>
            </div>
          </div>
        </div>

        {/* staff pass */}
        <div onClick={() => setSelectedPass(PASSES[1])} style={{
          background: 'linear-gradient(135deg,#2C2C2E,#1C1C1E)',
          borderRadius: 20, padding: '18px 20px',
          cursor: 'pointer', display: 'flex', flexDirection: 'column', gap: 14,
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <svg width="16" height="16" viewBox="0 0 20 20" fill="none"><rect x="3" y="7" width="14" height="11" rx="2" stroke="rgba(255,255,255,0.5)" strokeWidth="1.3"/><path d="M7 7V6a3 3 0 016 0v1" stroke="rgba(255,255,255,0.5)" strokeWidth="1.3" strokeLinecap="round"/><circle cx="10" cy="12.5" r="1.5" fill="rgba(255,255,255,0.5)"/></svg>
              <span style={{ fontSize: 10, fontWeight: 600, color: 'rgba(255,255,255,0.55)', letterSpacing: 1, textTransform: 'uppercase' }}>Staff Pass</span>
            </div>
            <span style={{ color: 'rgba(255,255,255,0.3)', fontSize: 18 }}>›</span>
          </div>
          <div>
            <div style={{ fontSize: 17, fontWeight: 800, color: '#fff', marginBottom: 3 }}>NHS Staff WiFi</div>
            <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.45)' }}>Manchester Royal Infirmary</div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <div style={{ width: 6, height: 6, borderRadius: '50%', background: '#4ADE80' }}/>
            <span style={{ fontSize: 11, fontWeight: 600, color: 'rgba(255,255,255,0.6)' }}>Active · Unlimited</span>
          </div>
        </div>

        <div style={{ fontSize: 11, fontWeight: 600, color: '#999', letterSpacing: '1.5px', textTransform: 'uppercase' }}>Perkle passes</div>

        {/* explorer pass */}
        <div onClick={() => setSelectedPass(PASSES[2])} style={{
          background: 'linear-gradient(135deg,#1a1040,#2d1f6e)',
          borderRadius: 20, padding: '18px 20px',
          cursor: 'pointer', display: 'flex', flexDirection: 'column', gap: 14,
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                <div style={{ width: 16, height: 16, borderRadius: '50%', background: '#FAC775', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <span style={{ fontSize: 9, fontWeight: 800, color: '#534AB7', fontFamily: "'Poppins',sans-serif" }}>P</span>
                </div>
                <div style={{ width: 0, height: 0, borderLeft: '3px solid transparent', borderRight: '3px solid transparent', borderTop: '5px solid #FAC775', marginTop: -1 }}/>
              </div>
              <span style={{ fontSize: 10, fontWeight: 600, color: 'rgba(255,255,255,0.55)', letterSpacing: 1, textTransform: 'uppercase' }}>City Explorer</span>
            </div>
            <span style={{ color: 'rgba(255,255,255,0.3)', fontSize: 18 }}>›</span>
          </div>
          <div>
            <div style={{ fontSize: 17, fontWeight: 800, color: '#fff', marginBottom: 3 }}>Manchester Explorer</div>
            <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.45)' }}>8 of 20 venues visited</div>
          </div>
          <div style={{ height: 4, background: 'rgba(255,255,255,0.1)', borderRadius: 2, overflow: 'hidden' }}>
            <div style={{ width: '40%', height: '100%', background: 'linear-gradient(to right, #FAC775, #EF9F27)', borderRadius: 2 }}/>
          </div>
        </div>

        {/* bundobust venue card */}
        <div onClick={() => setSelectedPass(PASSES[3])} style={{
          background: 'linear-gradient(135deg,#2d1357,#4a1f8c)',
          borderRadius: 20, padding: '18px 20px',
          cursor: 'pointer', display: 'flex', flexDirection: 'column', gap: 14,
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <span style={{ fontSize: 16 }}>🍸</span>
              <span style={{ fontSize: 10, fontWeight: 600, color: 'rgba(255,255,255,0.55)', letterSpacing: 1, textTransform: 'uppercase' }}>Venue Card</span>
            </div>
            <span style={{ color: 'rgba(255,255,255,0.3)', fontSize: 18 }}>›</span>
          </div>
          <div>
            <div style={{ fontSize: 17, fontWeight: 800, color: '#fff', marginBottom: 3 }}>Bundobust</div>
            <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.45)' }}>4 of 5 stamps · free small plate next visit</div>
          </div>
          <div style={{ height: 4, background: 'rgba(255,255,255,0.1)', borderRadius: 2, overflow: 'hidden' }}>
            <div style={{ width: '80%', height: '100%', background: '#9F7AEA', borderRadius: 2 }}/>
          </div>
        </div>

        {/* add pass */}
        <div style={{
          background: '#fff', borderRadius: 16, padding: '13px 15px',
          display: 'flex', alignItems: 'center', gap: 10,
          border: '1.5px dashed #ddd', cursor: 'pointer',
        }}>
          <div style={{ width: 38, height: 38, borderRadius: 10, background: '#F2F2F7', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 20 }}>＋</div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 12, fontWeight: 700, color: '#000', marginBottom: 2 }}>Add a pass</div>
            <div style={{ fontSize: 10, color: '#999', lineHeight: 1.4 }}>Connect a Purple WiFi pass or find a venue loyalty card</div>
          </div>
          <span style={{ color: '#ccc', fontSize: 18 }}>›</span>
        </div>

      </div>
    </div>
  );
}
