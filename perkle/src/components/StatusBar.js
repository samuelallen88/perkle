import React, { useState, useEffect } from 'react';

export default function StatusBar({ dark = false }) {
  const [time, setTime] = useState('');

  useEffect(() => {
    const update = () => {
      const now = new Date();
      setTime(now.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' }));
    };
    update();
    const t = setInterval(update, 10000);
    return () => clearInterval(t);
  }, []);

  const color = dark ? '#000' : '#FAC775';
  const bg = dark ? '#F2F2F7' : '#1a1040';

  return (
    <div style={{
      background: bg, padding: '12px 20px 6px',
      display: 'flex', justifyContent: 'space-between',
      alignItems: 'center', flexShrink: 0,
      paddingTop: 'calc(12px + var(--safe-top))',
    }}>
      <span style={{ fontSize: 13, fontWeight: 700, color }}>{time}</span>
      <div style={{ display: 'flex', gap: 5, alignItems: 'center' }}>
        <svg width="15" height="11" viewBox="0 0 20 14" fill="none">
          <rect x="0" y="4" width="3.5" height="10" rx="1" fill={color}/>
          <rect x="5.5" y="2.5" width="3.5" height="11.5" rx="1" fill={color}/>
          <rect x="11" y="0.5" width="3.5" height="13.5" rx="1" fill={color}/>
          <rect x="16.5" y="0" width="3.5" height="14" rx="1" fill={color} opacity="0.3"/>
        </svg>
        <svg width="14" height="11" viewBox="0 0 22 16" fill="none">
          <path d="M11 3C14.5 3 17.7 4.4 20 6.8L21.5 5.2C18.8 2.3 15.1 0.5 11 0.5C6.9 0.5 3.2 2.3 0.5 5.2L2 6.8C4.3 4.4 7.5 3 11 3Z" fill={color}/>
          <path d="M11 7C13.3 7 15.4 7.9 17 9.4L18.5 7.8C16.5 5.9 13.9 4.7 11 4.7C8.1 4.7 5.5 5.9 3.5 7.8L5 9.4C6.6 7.9 8.7 7 11 7Z" fill={color}/>
          <circle cx="11" cy="13" r="2.5" fill={color}/>
        </svg>
        <svg width="26" height="12" viewBox="0 0 30 14" fill="none">
          <rect x="0.5" y="0.5" width="25" height="13" rx="4" stroke={color} strokeOpacity="0.5"/>
          <rect x="2" y="2" width="19" height="10" rx="2.5" fill={color}/>
          <path d="M27 5V9C28.1 8.6 29 7.4 29 7C29 6.6 28.1 5.4 27 5Z" fill={color} opacity="0.5"/>
        </svg>
      </div>
    </div>
  );
}
