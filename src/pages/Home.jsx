import React from 'react';
import StarBackground from '../components/StarBackground/StarBackground';
import NimiCore from '../components/NimiCore/NimiCore';
import './Home.css';

export const Home = () => {
  return (
    <main className="home-container">
      <StarBackground count={70} />
      <div className="home-content">
        <NimiCore coreSize={100} numLegs={8} segmentsPerLeg={5} />
      </div>
    </main>
  );
};

export default Home;
