import React, { useEffect, useState } from 'react';

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

const calculateTimeLeft = (targetTime: number): TimeLeft => {
  const difference = targetTime - Date.now();
  let timeLeft: TimeLeft = { days: 0, hours: 0, minutes: 0, seconds: 0 };

  if (difference > 0) {
    timeLeft = {
      days: Math.floor(difference / (1000 * 60 * 60 * 24)),
      hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
      minutes: Math.floor((difference / 1000 / 60) % 60),
      seconds: Math.floor((difference / 1000) % 60),
    };
  }

  return timeLeft;
};

export const CountdownTimer: React.FC = () => {
  const initialTime = Date.now() + 10 * 24 * 60 * 60 * 1000; // 10 days from now
  const [timeLeft, setTimeLeft] = useState<TimeLeft>(calculateTimeLeft(initialTime));

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft(initialTime));
    }, 1000);

    return () => clearInterval(timer);
  }, [initialTime]);

  return (
    <div className="coming-counter d-md-flex align-items-center justify-content-between p-5 text-md-start text-center">
      <div className="counter-box">
        <span className="days">{timeLeft.days}</span>
        <br /> Days
      </div>
      <div className="counter-box">
        <span className="hours">{timeLeft.hours}</span>
        <br /> Hours
      </div>
      <div className="counter-box">
        <span className="minutes">{timeLeft.minutes}</span>
        <br /> Minutes
      </div>
      <div className="counter-box">
        <span className="seconds">{timeLeft.seconds}</span>
        <br /> Seconds
      </div>
    </div>
  );
};
