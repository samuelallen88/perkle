import React, { useState } from 'react';
import SplashScreen from './screens/SplashScreen';
import LocationScreen from './screens/LocationScreen';
import ExploreScreen from './screens/ExploreScreen';
import WalletScreen from './screens/WalletScreen';
import FeedScreen from './screens/FeedScreen';
import ProfileScreen from './screens/ProfileScreen';
import NavBar from './components/NavBar';

const SCREENS = { explore: ExploreScreen, wallet: WalletScreen, feed: FeedScreen, profile: ProfileScreen };

export default function App() {
  const [stage, setStage] = useState('splash'); // splash | location | app
  const [tab, setTab] = useState('explore');
  const [city, setCity] = useState('Manchester');

  const handleSplashDone = () => setStage('location');
  const handleLocationDone = () => setStage('app');

  if (stage === 'splash') return <SplashScreen onDone={handleSplashDone} />;
  if (stage === 'location') return <LocationScreen onAllow={handleLocationDone} onSkip={handleLocationDone} />;

  const ActiveScreen = SCREENS[tab];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', background: '#F2F2F7' }}>
      <div style={{ flex: 1, overflow: 'hidden', position: 'relative' }}>
        <ActiveScreen city={city} onCityTap={() => {}} />
      </div>
      <NavBar active={tab} onNav={setTab} />
    </div>
  );
}
