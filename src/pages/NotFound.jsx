import React from 'react';
import StarBackground from '../components/StarBackground/StarBackground';
import NimiCore from '../components/NimiCore/NimiCore';
import Button from '../components/Button/Button';
import './NotFound.css';

export const NotFound = () => {
  return (
    <main className="not-found-container">
      <StarBackground count={80} />

      <div className="not-found-wrapper">
        {/* 404 Composition with NIMI Core as '0' */}
        <div className="composition-404">
          <div className="digit-4 left-digit">4</div>

          <div className="core-zero-wrapper">
            <NimiCore coreSize={100} numLegs={8} segmentsPerLeg={5} scale={1} />
          </div>

          <div className="digit-4 right-digit">4</div>
        </div>

        {/* Text Section */}
        <div className="text-section">
          {/* Framed Heading with Glowing Dots & Line */}
          <div className="framed-heading">
            <div className="heading-line line-left" />
            <span className="dot-node" />
            <h1 className="not-found-title">PAGE NOT FOUND</h1>
            <span className="dot-node" />
            <div className="heading-line line-right" />
          </div>

          <p className="not-found-subtitle">
            The page you’re looking for seems to have drifted off into space.
          </p>
        </div>

        {/* Action Button */}
        <div className="button-container">
          <Button to="/">GO TO MAIN SITE</Button>
        </div>
      </div>
    </main>
  );
};

export default NotFound;
