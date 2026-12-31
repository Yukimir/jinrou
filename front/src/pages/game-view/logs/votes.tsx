import { ArrowLeft, Vote } from 'lucide-react';
import { useI18n } from '../../../i18n/react';
import { VoteResultLog } from '../defs';
import { PlayerRef, usePlayers } from '../players/focus';
import { cleanText } from '../players/directory';
export function Votes({ log }: { log: VoteResultLog }) {
  const t = useI18n('game_client');
  const { directory } = usePlayers();
  const names = new Map(log.voteresult.map((v) => [v.id, v.name]));
  const groups = new Map<string, string[]>();
  const skipped: string[] = [];
  // An ability can also add votes to someone with no direct voters.
  for (const id of Object.keys(log.tos)) groups.set(id, []);
  for (const { id, voteto } of log.voteresult) {
    if (!voteto) {
      skipped.push(id);
      continue;
    }
    if (!groups.has(voteto)) groups.set(voteto, []);
    groups.get(voteto)!.push(id);
  }
  // Vote power varies by ability. The server's totals are authoritative.
  const rows = [...groups]
    .map(([id, voters]) => ({ id, voters, count: log.tos[id] ?? 0 }))
    .sort((a, b) => b.count - a.count);
  const highest = rows[0]?.count ?? 0;
  const total = rows.reduce((sum, row) => sum + row.count, 0);
  const zero = log.voteresult.filter((row) => !groups.has(row.id));
  function player(id: string) {
    const name = names.get(id);
    const member = directory.resolve(id, name);
    return (
      <PlayerRef
        key={id}
        member={member}
        className="ballot-player"
        numbered
        size={22}
      >
        <bdi>{member?.name ?? cleanText(name || '未知玩家')}</bdi>
      </PlayerRef>
    );
  }
  return (
    <table>
      <caption>
        <Vote size={16} /> {t('log.voteResult.caption')}
        <span>
          {log.voteresult.length - skipped.length} 人投票 · 合计 {total} 票
        </span>
      </caption>
      <colgroup>
        <col className="recipient-column" />
        <col className="count-column" />
        <col />
      </colgroup>
      <thead>
        <tr>
          <th scope="col">得票人</th>
          <th scope="col">得票</th>
          <th scope="col">
            <ArrowLeft size={14} /> 投票人
          </th>
        </tr>
      </thead>
      <tbody>
        {rows.map(({ id, voters, count }) => (
          <tr key={id} data-leading={count > 0 && count === highest}>
            <th scope="row">{player(id)}</th>
            <td className="vote-count">
              <b>{t('log.voteResult.count', { count })}</b>
              <span>
                <i
                  style={{
                    width:
                      highest > 0
                        ? Math.max(0, count / highest) * 100 + '%'
                        : '0%',
                  }}
                />
              </span>
            </td>
            <td>
              <div className="voters">
                {voters.length ? voters.map(player) : '无直接投票'}
              </div>
            </td>
          </tr>
        ))}
        {zero.length > 0 && (
          <tr className="vote-extra">
            <td colSpan={3}>
              <div className="voters">
                <b>得 0 票</b>
                {zero.map((v) => player(v.id))}
              </div>
            </td>
          </tr>
        )}
        {skipped.length > 0 && (
          <tr className="vote-extra">
            <td colSpan={3}>
              <div className="voters">
                <b>未投票</b>
                {skipped.map(player)}
              </div>
            </td>
          </tr>
        )}
      </tbody>
    </table>
  );
}
