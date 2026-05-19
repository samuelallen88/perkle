import React, { useState } from 'react';
import StatusBar from '../components/StatusBar';
import TopBar from '../components/TopBar';
import { OFFERS, CATEGORIES } from '../data/offers';
import OfferDetail from './OfferDetail';

function MapArea({ offers, activeId, onPinTap }) {
  const pins = [
    { id: 1, top: '16%', left: '30%', label: '🍸 2-for-1' },
    { id: 2, top: '8%', left: '60%', label: '☕ £3 flat' },
    { id: 3, top: '38%', left: '6%', label: '🍔 Lunch' },
    { id: 4, top: '44%', left: '62%', label: '🎉 Happy hr' },
    { id: 5, top: '20%', left: '80%', label: '🍕 Midweek' },
  ];

  return (
    <div style={{ height: 200, background: '#e8e4d9', position: 'relative', overflow: 'hidden', flexShrink: 0 }}>
      {/* street grid */}
      {['30%','58%','80%'].map((t,i) => <div key={`h${i}`} style={{ position: 'absolute', background: '#fff', height: 2, left: 0, right: 0, top: t }}/>)}
      {['28%','58%','82%'].map((l,i) => <div key={`v${i}`} style={{ position: 'absolute', background: '#fff', width: 2, top: 0, bottom: 0, left: l }}/>)}
      {/* blocks */}
      {[
        { t:'5%',l:'31%',w:'24%',h:'22%', bg:'#d4cfc4' },
        { t:'5%',l:'61%',w:'17%',h:'22%', bg:'#d4cfc4' },
        { t:'34%',l:'4%',w:'21%',h:'20%', bg:'#d4cfc4' },
        { t:'34%',l:'31%',w:'24%',h:'20%', bg:'#d4cfc4' },
        { t:'5%',l:'4%',w:'21%',h:'22%', bg:'#c8ddb0' },
        { t:'62%',l:'62%',w:'34%',h:'34%', bg:'#b8d4e8' },
      ].map((b,i) => (
        <div key={i} style={{ position: 'absolute', top: b.t, left: b.l, width: b.w, height: b.h, background: b.bg, borderRadius: 2 }}/>
      ))}
      {/* user dot */}
      <div style={{
        position: 'absolute', top: '50%', left: '46%',
        width: 14, height: 14, borderRadius: '50%',
        background: '#534AB7', border: '2.5px solid #fff',
        boxShadow: '0 0 0 4px rgba(83,74,183,0.2)', zIndex: 3,
        transform: 'translate(-50%,-50%)',
      }}/>
      {/* pins */}
      {pins.map(p => {
        const active = p.id === activeId;
        return (
          <div key={p.id} onClick={() => onPinTap(p.id)} style={{
            position: 'absolute', top: p.top, left: p.left,
            display: 'flex', flexDirection: 'column', alignItems: 'center',
            cursor: 'pointer', zIndex: 2, transform: 'translate(-50%, -100%)',
            transition: 'transform 0.15s',
          }}>
            <div style={{
              background: active ? '#FAC775' : '#534AB7',
              color: active ? '#3C3489' : '#fff',
              fontSize: 9, fontWeight: 700,
              padding: '3px 7px', borderRadius: 50,
              whiteSpace: 'nowrap', fontFamily: "'Poppins',sans-serif",
              boxShadow: '0 2px 8px rgba(0,0,0,0.2)',
            }}>{p.label}</div>
            <div style={{
              width: 0, height: 0,
              borderLeft: '5px solid transparent',
              borderRight: '5px solid transparent',
              borderTop: `8px solid ${active ? '#FAC775' : '#534AB7'}`,
              marginTop: -1,
            }}/>
          </div>
        );
      })}
    </div>
  );
}

function BadgePill({ badge }) {
  const map = {
    hot: { bg: '#FFF0E0', color: '#E07000', text: '🔥 Hot' },
    ending: { bg: '#FDE8E8', color: '#C62828', text: '⏳ Ends soon' },
    new: { bg: '#E8F5E9', color: '#2E7D32', text: '✨ New' },
  };
  if (!badge || !map[badge]) return null;
  const s = map[badge];
  return (
    <span style={{
      position: 'absolute', top: 10, right: 10,
      fontSize: 8, fontWeight: 700, padding: '3px 8px',
      borderRadius: 50, background: s.bg, color: s.color,
      textTransform: 'uppercase', letterSpacing: 0.5,
    }}>{s.text}</span>
  );
}

export default function ExploreScreen({ city, onCityTap }) {
  const [activeFilter, setActiveFilter] = useState('all');
  const [activePin, setActivePin] = useState(1);
  const [selectedOffer, setSelectedOffer] = useState(null);

  const filtered = activeFilter === 'all' ? OFFERS : OFFERS.filter(o => o.category === activeFilter);

  const handlePinTap = (id) => {
    setActivePin(id);
    const el = document.getElementById(`offer-${id}`);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  };

  if (selectedOffer) {
    return <OfferDetail offer={selectedOffer} onBack={() => setSelectedOffer(null)} />;
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      <StatusBar />
      <TopBar city={city} onCityTap={onCityTap} />
      <MapArea offers={filtered} activeId={activePin} onPinTap={handlePinTap} />

      {/* filter strip */}
      <div style={{
        background: '#fff', padding: '9px 12px',
        display: 'flex', gap: 7, overflowX: 'auto',
        flexShrink: 0, borderBottom: '1px solid #eee',
      }}>
        {CATEGORIES.map(c => (
          <button key={c.id} onClick={() => setActiveFilter(c.id)} style={{
            padding: '6px 13px', borderRadius: 50,
            fontSize: 11, fontWeight: 600, whiteSpace: 'nowrap',
            cursor: 'pointer', border: 'none', flexShrink: 0,
            background: activeFilter === c.id ? '#534AB7' : '#fff',
            color: activeFilter === c.id ? '#FAC775' : '#888',
            outline: activeFilter === c.id ? 'none' : '1.5px solid #e5e3f5',
            transition: 'all 0.15s',
          }}>{c.label}</button>
        ))}
      </div>

      {/* cards */}
      <div style={{ flex: 1, overflowY: 'auto', padding: 12, display: 'flex', flexDirection: 'column', gap: 9 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 2 }}>
          <span style={{ fontSize: 13, fontWeight: 700, color: '#1a1040' }}>Near you in {city}</span>
          <span style={{ fontSize: 11, color: '#aaa' }}>{filtered.length} offers</span>
        </div>
        {filtered.map(o => (
          <div key={o.id} id={`offer-${o.id}`} onClick={() => setSelectedOffer(o)} style={{
            background: '#fff', borderRadius: 16, padding: 13,
            display: 'flex', gap: 11, alignItems: 'flex-start',
            boxShadow: '0 1px 6px rgba(0,0,0,0.06)',
            cursor: 'pointer', position: 'relative',
            transition: 'transform 0.12s, box-shadow 0.12s',
            border: activePin === o.id ? '1.5px solid #534AB7' : '1.5px solid transparent',
          }}>
            <div style={{
              width: 44, height: 44, borderRadius: 12,
              background: o.color, display: 'flex',
              alignItems: 'center', justifyContent: 'center',
              fontSize: 22, flexShrink: 0,
            }}>{o.emoji}</div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontSize: 13, fontWeight: 700, color: '#1a1040', marginBottom: 1, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{o.venue}</div>
              <div style={{ fontSize: 12, fontWeight: 500, color: '#534AB7', marginBottom: 5, lineHeight: 1.3 }}>{o.offer}</div>
              <div style={{ display: 'flex', gap: 10 }}>
                <span style={{ fontSize: 10, fontWeight: 600, color: '#888' }}>📍 {o.distance}</span>
                <span style={{ fontSize: 10, fontWeight: 600, color: '#888' }}>🕐 {o.time}</span>
              </div>
            </div>
            <BadgePill badge={o.badge} />
          </div>
        ))}
      </div>
    </div>
  );
}
