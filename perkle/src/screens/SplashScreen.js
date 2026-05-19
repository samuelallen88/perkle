import React, { useEffect } from 'react';
import PerkleIcon from '../components/PerkleIcon';
import { CITIES } from '../data/offers';

export default function SplashScreen({ onDone }) {
  useEffect(() => {
    const t = setTimeout(onDone, 2800);
    return () => clearTimeout(t);
  }, [onDone]);

  const cities = [...CITIES, ...CITIES];

  return (
    <div style={{
      position: 'absolute', inset: 0,
      background: '#1a1040',
      display: 'flex', flexDirection: 'column',
      alignItems: 'center', justifyContent: 'center',
      overflow: 'hidden',
    }}>
      {/* glow */}
      <div style={{
        position: 'absolute', width: '110%', height: '60%',
        borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(83,74,183,0.45) 0%, transparent 70%)',
        top: '20%', left: '50%', transform: 'translateX(-50%)',
        animation: 'glowPulse 3s ease-in-out infinite',
      }}/>

      {/* dot grid */}
      <div style={{
        position: 'absolute', inset: 0,
        backgroundImage: 'radial-gradient(circle, rgba(255,243,196,0.07) 1px, transparent 1px)',
        backgroundSize: '24px 24px',
      }}/>

      {/* icon + wordmark */}
      <div style={{ position: 'relative', zIndex: 2, textAlign: 'center', animation: 'dropIn 0.7s cubic-bezier(0.34,1.56,0.64,1) 0.2s both' }}>
        {/* ripple rings */}
        {[0,1,2].map(i => (
          <div key={i} style={{
            position: 'absolute', top: '50%', left: '50%',
            transform: 'translate(-50%, -50%)',
            borderRadius: '50%', border: '1.5px solid rgba(250,199,117,0.3)',
            animation: `ripple 2.4s ease-out ${1.2 + i * 0.5}s infinite`,
            width: 90, height: 90, pointerEvents: 'none',
          }}/>
        ))}
        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 22 }}>
          <PerkleIcon size={90} />
        </div>
      </div>

      <div style={{ position: 'relative', zIndex: 2, animation: 'fadeUp 0.6s ease 0.8s both', textAlign: 'center' }}>
        <div style={{ fontSize: 44, fontWeight: 800, color: '#FAC775', letterSpacing: -2, lineHeight: 1 }}>perkle</div>
        <div style={{ fontSize: 10, fontWeight: 600, letterSpacing: 4, textTransform: 'uppercase', color: '#7F77DD', marginTop: 7 }}>
          real world. real perks.
        </div>
      </div>

      {/* loading dots */}
      <div style={{ position: 'relative', zIndex: 2, display: 'flex', gap: 8, marginTop: 44, animation: 'fadeUp 0.5s ease 1.2s both' }}>
        {[0,1,2].map(i => (
          <div key={i} style={{
            width: 8, height: 8, borderRadius: '50%',
            background: '#534AB7',
            animation: `ldot 1.2s ease-in-out ${i * 0.2}s infinite`,
          }}/>
        ))}
      </div>

      {/* ticker */}
      <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, paddingBottom: 28, animation: 'fadeUp 0.6s ease 1.4s both' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 7, marginBottom: 10 }}>
          <svg style={{ animation: 'globeSpin 8s linear infinite', flexShrink: 0 }} width="13" height="13" viewBox="0 0 16 16" fill="none">
            <circle cx="8" cy="8" r="7" stroke="rgba(175,169,236,0.5)" strokeWidth="1"/>
            <ellipse cx="8" cy="8" rx="3.5" ry="7" stroke="rgba(175,169,236,0.5)" strokeWidth="1"/>
            <line x1="1" y1="8" x2="15" y2="8" stroke="rgba(175,169,236,0.5)" strokeWidth="1"/>
            <line x1="1.5" y1="5" x2="14.5" y2="5" stroke="rgba(175,169,236,0.3)" strokeWidth="0.75"/>
            <line x1="1.5" y1="11" x2="14.5" y2="11" stroke="rgba(175,169,236,0.3)" strokeWidth="0.75"/>
          </svg>
          <span style={{ fontSize: 10, fontWeight: 600, letterSpacing: '2.5px', textTransform: 'uppercase', color: 'rgba(175,169,236,0.5)' }}>
            offers wherever you are
          </span>
        </div>
        <div style={{ position: 'relative', overflow: 'hidden' }}>
          <div style={{
            position: 'absolute', top: 0, bottom: 0, left: 0, width: 40, zIndex: 2,
            background: 'linear-gradient(to right, #1a1040, transparent)',
          }}/>
          <div style={{
            position: 'absolute', top: 0, bottom: 0, right: 0, width: 40, zIndex: 2,
            background: 'linear-gradient(to left, #1a1040, transparent)',
          }}/>
          <div style={{ display: 'flex', width: 'max-content', animation: 'scroll 28s linear infinite' }}>
            {cities.map((c, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '0 18px', whiteSpace: 'nowrap' }}>
                <div style={{ width: 3, height: 3, borderRadius: '50%', background: '#534AB7', flexShrink: 0 }}/>
                <span style={{ fontSize: 11, fontWeight: 600, letterSpacing: '2px', textTransform: 'uppercase', color: 'rgba(175,169,236,0.55)' }}>{c}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @keyframes dropIn { from { opacity: 0; transform: translateY(-40px) scale(0.7); } to { opacity: 1; transform: translateY(0) scale(1); } }
        @keyframes fadeUp { from { opacity: 0; transform: translateY(16px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes glowPulse { 0%,100% { opacity: 0.7; } 50% { opacity: 1; } }
        @keyframes ripple { 0% { transform: translate(-50%,-50%) scale(0.8); opacity: 0.7; } 100% { transform: translate(-50%,-50%) scale(3.5); opacity: 0; } }
        @keyframes ldot { 0%,80%,100% { transform: translateY(0); background: #534AB7; } 40% { transform: translateY(-9px); background: #FAC775; } }
        @keyframes scroll { 0% { transform: translateX(0); } 100% { transform: translateX(-50%); } }
        @keyframes globeSpin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
      `}</style>
    </div>
  );
}
