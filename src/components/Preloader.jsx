import { useState, useEffect, useRef } from 'react';

function Preloader({ onComplete }) {
  const [progress, setProgress] = useState(0);
  const [fadeOut, setFadeOut] = useState(false);
  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        return Math.min(prev + Math.random() * 12 + 3, 100);
      });
    }, 80);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (progress >= 100 && !fadeOut) {
      setTimeout(() => setFadeOut(true), 300);
      setTimeout(() => onCompleteRef.current(), 1100);
    }
  }, [progress, fadeOut]);

  return (
    <div className={`preloader ${fadeOut ? 'preloader-fadeout' : ''}`}>
      <div className="preloader-content">
        <div className="preloader-logo">
          <span className="preloader-brace">{'{'}</span>
          <span className="preloader-initials">JJ</span>
          <span className="preloader-brace">{'}'}</span>
        </div>
        <div className="preloader-bar-bg">
          <div
            className="preloader-bar-fill"
            style={{ width: `${Math.min(progress, 100)}%` }}
          />
        </div>
        <p className="preloader-text">Loading...</p>
      </div>
    </div>
  );
}

export default Preloader;
