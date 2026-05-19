import React from 'react';
import PerkleIcon from './PerkleIcon';

export default function TopBar({ city, onCityTap }) {
  return (
    <div style={{
      background: '#1a1040',
      padding: '0 16px 14px',
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      flexShrink: 0,
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        <PerkleIcon size={28} />
        <span style={{ fontSize: 18, fontWeight: 800, color: '#FAC775', letterSpacing: '-0.5px' }}>perkle</span>
      </div>

      <button onClick={onCityTap} style={{
        display: 'flex', alignItems: 'center', gap: 5,
        background: 'rgba(255,255,255,0.1)', border: 'none',
        borderRadius: 50, padding: '5px 11px', cursor: 'pointer',
      }}>
        <span style={{ fontSize: 11, fontWeight: 600, color: '#AFA9EC' }}>📍 {city}</span>
        <svg width="10" height="6" viewBox="0 0 10 6" fill="none">
          <path d="M1 1L5 5L9 1" stroke="#AFA9EC" strokeWidth="1.5" strokeLinecap="round"/>
        </svg>
      </button>

      <div style={{
        width: 30, height: 30, borderRadius: '50%',
        background: '#534AB7', display: 'flex',
        alignItems: 'center', justifyContent: 'center',
      }}>
        <span style={{ fontSize: 11, fontWeight: 700, color: '#FAC775' }}>JD</span>
      </div>
    </div>
  );
}
