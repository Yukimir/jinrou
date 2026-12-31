import { useMemo } from 'react';
import { observer } from 'mobx-react-lite';
import { Info, Moon, Sun, Vote, Zap } from 'lucide-react';
import { I18nInterp } from '../../../i18n';
import { useI18n } from '../../../i18n/react';
import { Rule } from '../../../defs';
import { modeStyle } from '../channel';
import { autolinkLogType, Log, ProbabilityTableLog } from '../defs';
import { cleanText } from '../players/directory';
import { PlayerRef, usePlayers } from '../players/focus';
import { CommentContent, Names } from './comment';
import { identifyEffect } from './effects';
import { Time } from './time';
import { Votes } from './votes';

const modeNames: Partial<Record<Log['mode'], string>> = {
  audience: '观战',
  couple: '共有',
  fox: '妖狐',
  gm: 'GM',
  gmreply: 'GM 私信',
  gmaudience: '观战',
  gmheaven: '灵界',
  gmmonologue: '独白',
  heaven: '灵界',
  heavenmonologue: '灵界独白',
  'half-day': '白天',
  helperwhisper: '建议',
  hidden: '隐藏',
  inlog: '提示',
  madcouple: '共鸣',
  monologue: '独白',
  poem: '诗歌',
  streaming: '直播',
  system: '系统',
  userinfo: '提示',
  voteto: '投票',
  werewolf: '人狼',
  will: '遗言',
  skill: '能力',
  emmaskill: '阎魔',
  wolfskill: '人狼',
  eyeswolfskill: '瞳狼',
  draculaskill: '吸血鬼',
};
export const OneLog = observer(function OneLog({
  log,
  rule,
  icons,
}: {
  log: Log;
  rule?: Rule;
  icons: Record<string, string | undefined>;
}) {
  const { directory } = usePlayers();
  const { mode, time } = log;
  const style = modeStyle(mode);
  const effect = useMemo(
    () =>
      'comment' in log && !('name' in log && log.name)
        ? identifyEffect(mode, log.comment, directory)
        : undefined,
    [log, mode, directory],
  );
  if (log.mode === 'nextturn')
    return (
      <div className="phase-line" style={style}>
        {log.night ? <Moon size={15} /> : <Sun size={16} />}{' '}
        <Names text={cleanText(log.comment)} /> <Time time={time} />
      </div>
    );
  if (log.mode === 'voteresult' || log.mode === 'probability_table') {
    return (
      <div
        className={
          'table-log ' + (mode === 'voteresult' ? 'votes' : 'probabilities')
        }
        style={style}
      >
        {log.mode === 'voteresult' ? (
          <Votes log={log} />
        ) : (
          <Probability log={log} rule={rule} />
        )}
        <Time time={time} />
      </div>
    );
  }
  const actor = effect?.actor;
  const name = actor?.name ?? cleanText(log.name || '');
  const recipient =
    log.mode === 'gmreply' && name.startsWith('GM→')
      ? directory.resolve(log.to ?? undefined, name.slice(3))
      : undefined;
  const member =
    actor ??
    (name && mode !== 'audience' && !mode.startsWith('gm')
      ? directory.resolve(log.userid, name)
      : undefined);
  const icon =
    log.userid && Object.prototype.hasOwnProperty.call(icons, log.userid)
      ? icons[log.userid]
      : undefined;
  const channel = modeNames[mode];
  const skill = mode.endsWith('skill') || mode === 'userinfo';
  return (
    <article
      className="log-row"
      data-mode={mode}
      data-actor={actor?.number}
      style={style}
    >
      <div className="byline">
        {recipient ? (
          <>
            <span className="gm-to">GM→</span>
            <PlayerRef member={recipient} className="speaker" size={23} />
          </>
        ) : name ? (
          <PlayerRef member={member} className="speaker" numbered size={25}>
            {!member && icon && (
              <img width="25" height="25" alt="" src={icon} />
            )}
            <bdi>{name}</bdi>
          </PlayerRef>
        ) : (
          <span className="source">
            {skill ? (
              <Zap size={15} />
            ) : mode === 'voteto' ? (
              <Vote size={15} />
            ) : (
              <Info size={15} />
            )}
            {effect?.label || channel || '系统'}
          </span>
        )}
      </div>
      <div
        className="log-text"
        data-size={'size' in log ? log.size : undefined}
      >
        {actor ? (
          <>
            <span className="ability-prefix" title={effect?.label}>
              使用了能力：
            </span>
            【
          </>
        ) : (
          name && channel && <span className="channel">{channel}</span>
        )}
        {log.mode === 'poem' ? (
          <>
            <I18nInterp ns="game_client" k="log.poem.description">
              {{
                name: <PlayerRef member={member}>{name}</PlayerRef>,
                target: <Names text={cleanText(log.target)} />,
              }}
            </I18nInterp>
            <blockquote>
              <Names text={cleanText(log.comment)} />
            </blockquote>
          </>
        ) : (
          <CommentContent
            comment={log.comment}
            supplement={log.supplement}
            links={autolinkLogType.includes(mode)}
          />
        )}
        {actor && '】'}
      </div>
      <Time time={time} />
    </article>
  );
});

function Probability({ log, rule }: { log: ProbabilityTableLog; rule?: Rule }) {
  const t = useI18n('game_client');
  const { directory } = usePlayers();
  const diviner = rule?.rules.get('quantumwerewolf_diviner') === 'on';
  const dead = rule && rule.rules.get('quantumwerewolf_dead') !== 'no';
  const percent = (n: number) =>
    n === 1 ? <b>100%</b> : (n * 100).toFixed(2) + '%';
  return (
    <table>
      <caption>{t('log.probabilityTable.caption')}</caption>
      <thead>
        <tr>
          {[
            'name',
            diviner ? 'Villager' : 'Human',
            ...(diviner ? ['Diviner'] : []),
            'Werewolf',
            ...(dead ? ['dead'] : []),
          ].map((key) => (
            <th key={key}>{t('log.probabilityTable.' + key)}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {Object.entries(log.probability_table).map(([id, row]) => (
          <tr key={id} data-dead={row.dead === 1}>
            <td>
              <PlayerRef member={directory.resolve(id, row.name)}>
                {cleanText(row.name)}
              </PlayerRef>
            </td>
            <td>{percent(row.Human)}</td>
            {diviner && <td>{percent(row.Diviner)}</td>}
            <td>{percent(row.Werewolf)}</td>
            {dead && <td>{percent(row.dead)}</td>}
          </tr>
        ))}
      </tbody>
    </table>
  );
}
