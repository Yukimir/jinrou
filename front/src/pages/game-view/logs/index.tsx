import { useEffect, useMemo, useState } from 'react';
import { observer } from 'mobx-react-lite';
import { LogVisibility } from '../defs';
import { Rule } from '../../../defs';
import { LogChunk, LogStore } from './log-store';
import { groupLogs } from './events';
import { DeathGroup } from './deaths';
import { OneLog } from './log';
import { usePlayers } from '../players/focus';

interface Display {
  rule?: Rule;
  icons: Record<string, string | undefined>;
}

export const Logs = observer(function Logs({
  logs,
  visibility,
  rule,
  icons,
}: Display & {
  logs: LogStore;
  visibility: LogVisibility;
}) {
  const { active } = usePlayers();
  const [limit, setLimit] = useState(80);
  const visible = logs.chunks
    .filter(
      (chunk, i) =>
        visibility.type === 'all' ||
        (visibility.type === 'today'
          ? i === logs.chunks.length - 1
          : chunk.day === visibility.day),
    )
    .reverse();
  const total = visible.reduce((n, chunk) => n + chunk.logs.length, 0);
  useEffect(() => {
    if (limit >= total) return;
    const more = () => setLimit((n) => n + 160);
    if (typeof window.requestIdleCallback === 'function') {
      const id = window.requestIdleCallback(more, { timeout: 200 });
      return () => window.cancelIdleCallback(id);
    }
    const id = window.setTimeout(more, 32);
    return () => window.clearTimeout(id);
  }, [limit, total]);
  if (!logs.loaded)
    return (
      <p className="empty-log" role="status">
        正在读取记录…
      </p>
    );
  if (!total) return <p className="empty-log">暂无记录</p>;
  let remaining = limit;
  return (
    <div className="log-stream" data-filtered={!!active}>
      {visible.map((chunk) => {
        const count = Math.min(remaining, chunk.logs.length);
        remaining -= count;
        return (
          count > 0 && (
            <Day
              key={chunk.logs[0].logid}
              chunk={chunk}
              count={count}
              rule={rule}
              icons={icons}
            />
          )
        );
      })}
      {total > limit && <p className="empty-log">正在读取更早的记录…</p>}
    </div>
  );
});

const Day = observer(function Day({
  chunk,
  count,
  rule,
  icons,
}: Display & { chunk: LogChunk; count: number }) {
  const rows = chunk.logs;
  const length = rows.length;
  const entries = useMemo(
    () => groupLogs(rows.slice(length - count)),
    [rows, length, count],
  );
  return (
    <>
      {entries.map((entry) =>
        entry.type === 'deaths' ? (
          <DeathGroup
            key={entry.deaths[0].announcement.logid}
            deaths={entry.deaths}
          />
        ) : (
          <OneLog
            key={entry.log.logid}
            log={entry.log}
            rule={rule}
            icons={icons}
          />
        ),
      )}
    </>
  );
});
