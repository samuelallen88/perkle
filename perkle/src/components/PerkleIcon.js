import React from 'react';

export default function PerkleIcon({ size = 28, bgColor = '#FAC775', pinColor = '#534AB7', pColor = '#FAC775' }) {
  const r = size * 0.23;
  return (
    <div style={{
      width: size, height: size,
      borderRadius: size * 0.23,
      background: bgColor,
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      flexShrink: 0,
    }}>
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <div style={{
          width: size * 0.62, height: size * 0.62,
          borderRadius: '50%', background: pinColor,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>
          <span style={{
            fontSize: size * 0.36, fontWeight: 800,
            color: pColor, fontFamily: "'Poppins', sans-serif",
            lineHeight: 1, paddingTop: size * 0.03,
          }}>P</span>
        </div>
        <div style={{
          width: 0, height: 0,
          borderLeft: `${size * 0.1}px solid transparent`,
          borderRight: `${size * 0.1}px solid transparent`,
          borderTop: `${size * 0.18}px solid ${pinColor}`,
          marginTop: -1,
        }} />
      </div>
    </div>
  );
}
