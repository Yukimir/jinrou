import { useState } from 'react';
import { BarChart3, UserRound } from 'lucide-react';
import { useI18n } from '../../i18n/react';

interface Recent {
  days: number;
  open?: boolean;
  game_total: number;
  win: number;
  lose: number;
  gone: number;
  gm: number;
  helper: number;
}

interface Totals {
  game: number;
  win: number;
  lose: number;
}
function percent(n: number, total: number) {
  return (total ? (n * 100) / total : 0).toFixed(1) + '%';
}

function Result({ game, win, lose, recent }: { recent?: Recent } & Totals) {
  return (
    <dl className="stats-row">
      <div>
        <dt>对战</dt>
        <dd>{game}</dd>
      </div>
      <div>
        <dt>胜利</dt>
        <dd>
          {win}
          <small>{percent(win, game)}</small>
        </dd>
      </div>
      <div>
        <dt>败北</dt>
        <dd>
          {lose}
          <small>{percent(lose, game)}</small>
        </dd>
      </div>
      {recent && (
        <>
          <div>
            <dt>猝死</dt>
            <dd>
              {recent.gone}
              <small>{percent(recent.gone, game)}</small>
            </dd>
          </div>
          <div>
            <dt>GM</dt>
            <dd>{recent.gm}</dd>
          </div>
          <div>
            <dt>帮手</dt>
            <dd>{recent.helper}</dd>
          </div>
        </>
      )}
    </dl>
  );
}

function RecentResult({ recent }: { recent: Recent | null }) {
  if (!recent) return <p>暂无近期战绩。</p>;
  return (
    <>
      <p>
        最近 {recent.days} 天
        {recent.open === false
          ? '的战绩未公开。猝死率为 ' + percent(recent.gone, recent.game_total)
          : '，数据每天更新一次。'}
      </p>
      {recent.open !== false && (
        <Result
          game={recent.game_total}
          win={recent.win}
          lose={recent.lose}
          recent={recent}
        />
      )}
    </>
  );
}

interface PublicProfile {
  user: { name: string; comment?: string };
  usersummary: Recent | null;
  userlog: Totals | null;
}

export function PlayerPage({
  userid,
  result,
}: {
  userid: string;
  result: PublicProfile | null;
}) {
  if (!result) return <p role="alert">这个玩家不存在。</p>;
  const { user, usersummary, userlog } = result;
  return (
    <>
      <h1>
        <UserRound size={22} /> {user.name} <small>@{userid}</small>
      </h1>
      <section className="common-sheet">
        {user.comment && <p className="public-comment">{user.comment}</p>}
        <h2>近期战绩</h2>
        <RecentResult recent={usersummary} />
        <h2>全部战绩</h2>
        {userlog ? <Result {...userlog} /> : <p>全部战绩未公开。</p>}
      </section>
    </>
  );
}

interface History {
  counter?: { allgamecount?: number };
  wincount?: Record<string, number>;
  losecount?: Record<string, number>;
}

interface StatsProps {
  teams: Record<string, string[]>;
  result: null | {
    error?: string;
    usersummary: Recent | null;
    userlog: History | null;
    dataOpenBarrier: number;
    data_open_recent: boolean;
    data_open_all: boolean;
  };
  onChange(q: {
    value: boolean;
    mode: 'recent' | 'all';
  }): Promise<{ value: boolean; error?: string }>;
}

function Visibility({
  mode,
  disabled,
  initial,
  onChange,
}: {
  mode: 'recent' | 'all';
  disabled: boolean;
  initial: boolean;
  onChange: StatsProps['onChange'];
}) {
  const [enabled, setEnabled] = useState(initial);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  return (
    <label>
      <input
        type="checkbox"
        checked={enabled}
        disabled={disabled || busy}
        onChange={async (event) => {
          const value = event.currentTarget.checked;
          setBusy(true);
          try {
            const response = await onChange({ mode, value });
            setError(response.error || '');
            if (!response.error) setEnabled(response.value);
          } finally {
            setBusy(false);
          }
        }}
      />
      {busy
        ? '保存中…'
        : '公开' + (mode === 'recent' ? '近期' : '全部') + '战绩'}
      {error && (
        <span className="error" role="alert">
          {error}
        </span>
      )}
    </label>
  );
}

function RoleChart({
  history,
  teams,
}: {
  history: History;
  teams: StatsProps['teams'];
}) {
  const t = useI18n('roles');
  const [team, setTeam] = useState('');
  const rows = Object.entries(teams)
    .flatMap(([group, roles]) =>
      roles.map((role) => ({
        group,
        role,
        win: history.wincount?.[role] || 0,
        lose: history.losecount?.[role] || 0,
      })),
    )
    .filter((row) => row.win + row.lose > 0)
    .sort((a, b) => b.win + b.lose - (a.win + a.lose));
  if (!rows.length) return null;
  const max = rows[0].win + rows[0].lose;
  return (
    <section className="common-sheet">
      <header>
        <h2>职业胜负</h2>
        <select
          aria-label="筛选阵营"
          value={team}
          onChange={(e) => setTeam(e.target.value)}
        >
          <option value="">全部阵营</option>
          {Array.from(new Set(rows.map((row) => row.group)), (group) => (
            <option value={group} key={group}>
              {t('teamName.' + group)}
            </option>
          ))}
        </select>
      </header>
      <table className="stats-table">
        <thead>
          <tr>
            <th>职业</th>
            <th>阵营</th>
            <th>胜负分布</th>
            <th>胜</th>
            <th>负</th>
            <th>胜率</th>
          </tr>
        </thead>
        <tbody>
          {rows
            .filter((row) => !team || team === row.group)
            .map(({ group, role, win, lose }) => (
              <tr key={group + '/' + role}>
                <td>
                  <a href={'/manual/job/' + role}>{t('jobname.' + role)}</a>
                </td>
                <td>{t('teamName.' + group)}</td>
                <td>
                  <div className="stat-bar" aria-hidden="true">
                    <i style={{ width: (win / max) * 100 + '%' }} />
                    <i style={{ width: (lose / max) * 100 + '%' }} />
                  </div>
                </td>
                <td>{win}</td>
                <td>{lose}</td>
                <td>{percent(win, win + lose)}</td>
              </tr>
            ))}
        </tbody>
      </table>
    </section>
  );
}

export function Stats({ result, teams, onChange }: StatsProps) {
  if (!result)
    return (
      <p>
        请先<a href="/">登录</a>查看战绩。
      </p>
    );
  if (result.error) return <p role="alert">{result.error}</p>;
  const { userlog, usersummary, dataOpenBarrier } = result;
  const game = userlog?.counter?.allgamecount ?? 0;
  const disabled = !userlog || game < dataOpenBarrier;
  return (
    <>
      <header>
        <h1>
          <BarChart3 size={23} /> 我的战绩
        </h1>
        <a href="/rooms/my">参加过的房间</a>
      </header>
      <section className="common-sheet">
        <header>
          <h2>近期战绩</h2>
          <Visibility
            mode="recent"
            initial={result.data_open_recent}
            disabled={disabled}
            onChange={onChange}
          />
        </header>
        <RecentResult recent={usersummary} />
        <header>
          <h2>全部战绩</h2>
          <Visibility
            mode="all"
            initial={result.data_open_all}
            disabled={disabled}
            onChange={onChange}
          />
        </header>
        {userlog ? (
          <Result
            game={game}
            win={userlog.wincount?.all ?? 0}
            lose={userlog.losecount?.all ?? 0}
          />
        ) : (
          <p>尚无战绩。</p>
        )}
        <p>
          近期战绩设为不公开时，其他玩家仍能看到猝死率。
          {disabled &&
            '累计对战达到 ' + dataOpenBarrier + ' 局后可以调整公开设置。'}
        </p>
      </section>
      {userlog && <RoleChart history={userlog} teams={teams} />}
    </>
  );
}
