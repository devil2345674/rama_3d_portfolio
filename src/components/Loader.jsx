import { useEffect, useState } from "react";

export default function Loader({ onComplete }) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((previous) => {
        if (previous >= 100) {
          clearInterval(interval);
          setTimeout(onComplete, 400);
          return 100;
        }

        return Math.min(previous + Math.floor(Math.random() * 12) + 5, 100);
      });
    }, 100);

    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <div className="cyber-loader">
      <div className="loader-content">

        <div className="loader-logo">RAMA<span>.exe</span></div>

        <p>INITIALIZING CYBER ENVIRONMENT...</p>

        <div className="loader-bar">
          <div
            className="loader-progress"
            style={{ width: `${progress}%` }}
          />
        </div>

        <div className="loader-details">
          <span>SYSTEM LOADING</span>
          <span>{progress}%</span>
        </div>

      </div>
    </div>
  );
}