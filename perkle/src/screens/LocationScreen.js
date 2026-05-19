import React from 'react';
import StatusBar from '../components/StatusBar';

export default function LocationScreen({ onAllow, onSkip }) {
  return (
    <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', background: '#FFF8E8' }}>
      <StatusBar dark />

      {/* top illustrated half */}
      <div style={{
        flex: '0 0 52%',
        background: 'linear-gradient(160deg, #534AB7 0%, #3C3489 100%)',
        position: 'relative', overflow: 'hidden',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
      }}>
        {/* dot pattern */}
        <div style={{
          position: 'absolute', inset: 0,
          backgroundImage: 'radial-gradient(circle, rgba(255,243,196,0.12) 1px, transparent 1px)',
          backgroundSize: '20px 20px',
        }}/>
        {/* street grid */}
        {['25%','50%','75%'].map((t,i) => (
          <div key={i} style={{ position: 'absolute', background: 'rgba(255,255,255,0.06)', height: 1.5, left: 0, right: 0, top: t }}/>
        ))}
        {['30%','60%'].map((l,i) => (
          <div key={i} style={{ position: 'absolute', background: 'rgba(255,255,255,0.06)', width: 1.5, top: 0, bottom: 0, left: l }}/>
        ))}

        {/* floating mini pins */}
        {[
          { top: '18%', left: '14%', emoji: '☕', delay: 0 },
          { top: '55%', left: '70%', emoji: '🍸', delay: 0.8 },
          { top: '20%', left: '68%', emoji: '🍔', delay: 1.6 },
        ].map((p, i) => (
          <div key={i} style={{
            position: 'absolute', top: p.top, left: p.left,
            display: 'flex', flexDirection: 'column', alignItems: 'center',
            animation: `floatPin 3s ease-in-out ${p.delay}s infinite`,
          }}>
            <div style={{ width: 26, height: 26, borderRadius: '50%', background: '#FAC775', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 13 }}>{p.emoji}</div>
            <div style={{ width: 0, height: 0, borderLeft: '4px solid transparent', borderRight: '4px solid transparent', borderTop: '7px solid #FAC775', marginTop: -1 }}/>
          </div>
        ))}

        {/* main pulsing pin */}
        <div style={{ position: 'relative', zIndex: 2, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <div style={{ width: 88, height: 88, borderRadius: '50%', background: 'rgba(250,199,117,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', animation: 'pulse 2.5s ease-in-out infinite' }}>
            <div style={{ width: 64, height: 64, borderRadius: '50%', background: 'rgba(250,199,117,0.25)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <div style={{ width: 44, height: 44, borderRadius: '50%', background: '#FAC775', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 4px 20px rgba(250,199,117,0.5)' }}>
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                  <circle cx="12" cy="10" r="5" fill="#534AB7"/>
                  <circle cx="12" cy="10" r="2.5" fill="#FAC775"/>
                  <path d="M12 15C12 15 6 19.5 6 22H18C18 19.5 12 15 12 15Z" fill="#534AB7"/>
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* bottom content */}
      <div style={{ flex: 1, background: '#FFF8E8', padding: '0 28px 28px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <div style={{
          background: '#EDE9FF', borderRadius: 50, padding: '6px 16px',
          fontSize: 10, fontWeight: 700, color: '#534AB7',
          letterSpacing: 1, textTransform: 'uppercase',
          marginBottom: 16, marginTop: -14, position: 'relative', zIndex: 3,
          boxShadow: '0 2px 12px rgba(83,74,183,0.15)',
        }}>📍 Location</div>

        <div style={{ fontSize: 20, fontWeight: 800, color: '#1a1040', textAlign: 'center', lineHeight: 1.2, marginBottom: 12 }}>
          Find what's on<br/>around you right now
        </div>

        <div style={{
          display: 'flex', alignItems: 'flex-start', gap: 8,
          background: '#F0EEF9', borderRadius: 12, padding: '10px 14px',
          marginBottom: 14,
        }}>
          <span>🔒</span>
          <span style={{ fontSize: 11, color: '#7F77DD', lineHeight: 1.5, fontWeight: 500 }}>
            Only used while you're in the app — we never track you in the background without asking first.
          </span>
        </div>

        <div style={{ fontSize: 12, color: '#666', textAlign: 'center', lineHeight: 1.6, marginBottom: 24, flex: 1 }}>
          Perkle shows you the best local deals, happy hours and hidden gems nearby. Location makes it instant.
        </div>

        <button onClick={onAllow} style={{
          width: '100%', padding: 14, borderRadius: 50,
          background: '#534AB7', border: 'none',
          fontSize: 14, fontWeight: 800, color: '#FAC775',
          cursor: 'pointer', marginBottom: 10,
          boxShadow: '0 4px 20px rgba(83,74,183,0.3)',
        }}>Allow location access</button>

        <button onClick={onSkip} style={{
          width: '100%', padding: 10, borderRadius: 50,
          background: 'transparent', border: 'none',
          fontSize: 12, fontWeight: 600, color: '#AAA',
          cursor: 'pointer',
        }}>Maybe later — show me everything</button>
      </div>

      <style>{`
        @keyframes floatPin { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-6px); } }
        @keyframes pulse { 0%,100% { transform: scale(1); } 50% { transform: scale(1.08); } }
      `}</style>
    </div>
  );
}
