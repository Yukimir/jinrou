export function Time({ time }: { time: number }) {
  const date = new Date(time);
  if (!Number.isFinite(date.getTime())) return null;
  return (
    <time
      dateTime={date.toISOString()}
      title={date.toLocaleString('zh-CN', { hour12: false })}
    >
      {date.toTimeString().slice(0, 8)}
    </time>
  );
}
