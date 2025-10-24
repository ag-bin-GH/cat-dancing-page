import { useState, useEffect } from 'react';
import catImage from '../assets/images/cat.svg';
import './DancingCat.css';

function DancingCat() {
  const [isAnimating, setIsAnimating] = useState(true);
  const [animationMode, setAnimationMode] = useState('jumping');
  const [jumpingSpeed, setJumpingSpeed] = useState(0.8);
  const [dancingSpeed, setDancingSpeed] = useState(1.2);

  const toggleAnimation = () => {
    setIsAnimating(!isAnimating);
  };

  const setJumpingMode = () => {
    setAnimationMode('jumping');
    setIsAnimating(true);
  };

  const setDancingMode = () => {
    setAnimationMode('dancing');
    setIsAnimating(true);
  };

  const handleJumpingSpeedChange = (e) => {
    setJumpingSpeed(parseFloat(e.target.value));
  };

  const handleDancingSpeedChange = (e) => {
    setDancingSpeed(parseFloat(e.target.value));
  };

  // Keyboard navigation: Space or Enter to toggle
  useEffect(() => {
    const handleKeyPress = (event) => {
      if (event.code === 'Space' || event.code === 'Enter') {
        event.preventDefault();
        toggleAnimation();
      }
    };

    window.addEventListener('keydown', handleKeyPress);

    return () => {
      window.removeEventListener('keydown', handleKeyPress);
    };
  }, [isAnimating]);

  const currentSpeed = animationMode === 'jumping' ? jumpingSpeed : dancingSpeed;

  return (
    <div className="dancing-cat-container" role="main" aria-label="Cat animation">
      <div className="cat-ear-left-inner"></div>
      <div className="cat-ear-right-inner"></div>
      <h1 className="title">{animationMode === 'jumping' ? 'Jumping Cat' : 'Dancing Cat'}</h1>
      <div
        className={`cat-wrapper ${isAnimating ? animationMode : ''}`}
        role="img"
        aria-label={isAnimating ? `Cat is ${animationMode}` : 'Cat is paused'}
        style={{
          '--animation-speed': `${currentSpeed}s`
        }}
      >
        <img src={catImage} alt="Cute sky blue cat" className="cat-image" />
      </div>
      <div className="mode-buttons">
        <div className="mode-control">
          <button
            className={`mode-button ${animationMode === 'jumping' ? 'active' : ''}`}
            onClick={setJumpingMode}
          >
            Jumping
          </button>
          <div className="speed-control">
            <label htmlFor="jumping-speed">Speed</label>
            <input
              id="jumping-speed"
              type="range"
              min="0.3"
              max="2"
              step="0.1"
              value={jumpingSpeed}
              onChange={handleJumpingSpeedChange}
              className="speed-slider"
            />
          </div>
        </div>
        <div className="mode-control">
          <button
            className={`mode-button ${animationMode === 'dancing' ? 'active' : ''}`}
            onClick={setDancingMode}
          >
            Dancing
          </button>
          <div className="speed-control">
            <label htmlFor="dancing-speed">Speed</label>
            <input
              id="dancing-speed"
              type="range"
              min="0.3"
              max="2"
              step="0.1"
              value={dancingSpeed}
              onChange={handleDancingSpeedChange}
              className="speed-slider"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default DancingCat;
