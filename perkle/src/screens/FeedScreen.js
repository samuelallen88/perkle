import React from 'react';
import StatusBar from '../components/StatusBar';
import TopBar from '../components/TopBar';

const FEED_ITEMS = [
  { id:1, type:'hot', emoji:'🔥', title:'Trending right now', desc:'Bundobust 2-for-1 cocktails is the most viewed deal in Manchester today', time:'Now', color:'#FFF0E0' },
  { id:2, type:'new', emoji:'✨', title:'Just added', desc:"Elnecot's 3-course lunch menu landed this morning — £20 for some of the best cooking in Ancoats", time:'2h ago', color:'#E8F5E9' },
  { id:3, type:'ending', emoji:'⏳', title:'Ending today', desc:"Takk's £3 flat white deal expires at midnight — grab one before it's gone", time:'Ends tonight', color:'#FDE8E8' },
  { id:4, type:'hot', emoji:'📍', title:'Popular this week', desc:"Rudy's midweek pizza deal has been claimed hundreds of times this week across Manchester", time:'This week', color:'#EDE9FF' },
  { id:5, type:'new', emoji:'🌟', title:'New in Manchester', desc:'Tib Street Tavern just launched their 2-for-1 draught beer offer — 4 to 6pm every day', time:'Today', color:'#FFF8E7' },
];

export default function FeedScreen({ city, onCityTap }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      <StatusBar />
      <TopBar city={city} onCityTap={onCityTap} />
      <div style={{ flex: 1, overflowY: 'auto', padding: 14, display: 'flex', flexDirection: 'column', gap: 10 }}>
        <div style={{ fontSize: 13, fontWeight: 700, color: '#1a1040', marginBottom: 2 }}>City pulse</div>
        <div style={{ fontSize: 11, color: '#888', marginBottom: 8 }}>What's happening in {city} right now</div>
        {FEED_ITEMS.map(item => (
          <div key={item.id} style={{
            background: '#fff', borderRadius: 16, padding: 14,
            display: 'flex', gap: 12, alignItems: 'flex-start',
            boxShadow: '0 1px 6px rgba(0,0,0,0.06)', cursor: 'pointer',
          }}>
            <div style={{ width: 44, height: 44, borderRadius: 12, background: item.color, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 22, flexShrink: 0 }}>{item.emoji}</div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 11, fontWeight: 700, color: '#534AB7', marginBottom: 3, textTransform: 'uppercase', letterSpacing: 0.5 }}>{item.title}</div>
              <div style={{ fontSize: 12, color: '#333', lineHeight: 1.5, marginBottom: 6 }}>{item.desc}</div>
              <div style={{ fontSize: 10, color: '#bbb', fontWeight: 600 }}>{item.time}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
