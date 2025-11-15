import { useState, useEffect, useRef } from 'react';

// Yeh hook timer ki value, progress aur time-out logic ko handle karega.
const useTimer = (initialTime, onTimeUp) => {
  const [timeLeft, setTimeLeft] = useState(initialTime);
  const timerRef = useRef();

  useEffect(() => {
    // Agar time khatam ho jaye
    if (timeLeft <= 0) {
      clearInterval(timerRef.current);
      onTimeUp(); // Auto-submit ke liye function call
      return;
    }

    // Har second timer ko update karna
    timerRef.current = setInterval(() => {
      setTimeLeft(prevTime => prevTime - 1);
    }, 1000);

    // Component unmount hone par timer saaf karna (cleanup)
    return () => clearInterval(timerRef.current);
  }, [timeLeft, onTimeUp]); // Dependencies

  // Seconds ko 'MM:SS' format mein badalna
  const formatTime = (seconds) => {
    const minutes = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  // Progress bar ke liye percentage
  const progressPercent = (timeLeft / initialTime) * 100;

  return {
    formattedTimeLeft: formatTime(timeLeft),
    rawTimeLeft: timeLeft,
    progressPercent,
  };
};

export default useTimer;