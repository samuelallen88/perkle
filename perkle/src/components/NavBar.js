import React from 'react';

const NAV = [
  {
    id: 'explore', label: 'Explore',
    icon: (active) => (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
        <circle cx="11" cy="10" r="5" stroke={active ? '#534AB7' : '#bbb'} strokeWidth="1.8"/>
        <path d="M16 15.5l3.5 3.5" stroke={active ? '#534AB7' : '#bbb'} strokeWidth="1.8" strokeLinecap="round"/>
        <circle cx="11" cy="10" r="2" fill={active ? '#534AB7' : '#bbb'}/>
      </svg>
    ),
  },
  {
    id: 'wallet', label: 'Wallet',
    icon: (active) => (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
        <rect x="2" y="7" width="20" height="14" rx="3" fill={active ? '#534AB7' : 'none'} stroke={active ? '#534AB7' : '#bbb'} strokeWidth="1.8"/>
        <path d="M7 7V5a5 5 0 0110 0v2" stroke={active ? '#534AB7' : '#bbb'} strokeWidth="1.8" strokeLinecap="round"/>
        {active && <><circle cx="12" cy="14" r="2" fill="#FAC775"/><line x1="12" y1="16" x2="12" y2="18" stroke="#FAC775" strokeWidth="1.8" strokeLinecap="round"/></>}
      </svg>
    ),
  },
  {
    id: 'feed', label: 'Feed',
    icon: (active) => (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
        <rect x="3" y="4" width="18" height="3" rx="1.5" fill={active ? '#534AB7' : '#bbb'}/>
        <rect x="3" y="10.5" width="18" height="3" rx="1.5" fill={active ? '#534AB7' : '#bbb'}/>
        <rect x="3" y="17" width="11" height="3" rx="1.5" fill={active ? '#534AB7' : '#bbb'}/>
      </svg>
    ),
  },
  {
    id: 'profile', label: 'Profile',
    icon: (active) => (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
        <circle cx="12" cy="8" r="4" stroke={active ? '#534AB7' : '#bbb'} strokeWidth="1.8" fill={active ? '#534AB7' : 'none'}/>
        <path d="M4 20C4 16.7 7.6 14 12 14C16.4 14 20 16.7 20 20" stroke={active ? '#534AB7' : '#bbb'} strokeWidth="1.8" strokeLinecap="round"/>
      </svg>
    ),
  },
];

export default function NavBar({ active, onNav }) {
  return (
    <div style={{
      background: '#fff', borderTop: '1px solid #E5E5EA',
      padding: '8px 0 calc(10px + var(--safe-bottom))',
      display: 'flex', flexShrink: 0,
    }}>
      {NAV.map(n => (
        <button key={n.id} onClick={() => onNav(n.id)} style={{
          flex: 1, display: 'flex', flexDirection: 'column',
          alignItems: 'center', gap: 3, background: 'none',
          border: 'none', cursor: 'pointer', padding: '4px 0',
        }}>
          {n.icon(active === n.id)}
          <span style={{
            fontSize: 9, fontWeight: 600,
            color: active === n.id ? '#534AB7' : '#bbb',
            letterSpacing: '0.3px',
          }}>{n.label}</span>
        </button>
      ))}
    </div>
  );
}
