import { useState, useEffect } from 'react';
import { TimerInfo } from '../defs';
import { timerString } from '../../../util/time-string';
import { Timer as Clock } from 'lucide-react';

export function Timer({
  timer: { enabled, name, target },
}: {
  timer: TimerInfo;
}) {
  const [now, setNow] = useState(Date.now);
  useEffect(() => {
    if (!enabled) return;
    setNow(Date.now());
    const id = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(id);
  }, [enabled, target]);
  if (!enabled || !Number.isFinite(target)) return null;
  const time = Math.max(0, target - now);
  return (
    <div className="phase-timer" data-urgent={time < 30000} role="timer">
      <Clock size={17} />
      <span>{name}</span>
      <b>{timerString(time).padStart(5, '0')}</b>
    </div>
  );
}
