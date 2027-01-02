import { FileText, HeartPulse, LockKeyhole, Vote } from 'lucide-react';
import { PlayerRef, usePlayers } from '../players/focus';
import { cleanText } from '../players/directory';
import { CommentContent, Names } from '../logs/comment';
import { Death, isMissing } from '../logs/events';
import { Votes } from '../logs/votes';
import { deathEffect, Effect, Report, Spared } from './reports';
import { Emblem } from './scene';

const sparedText: Record<Spared['kind'], string> = {
  prince: '王子公开身份，本次处刑取消',
  absent: '一直宅在家里，免受处刑',
  holy: '受到神圣力量的守护',
  resist: '凭借自身的力量抵抗了处刑',
  sacrifice: '献上活祭品，抵抗了处刑',
};
const headings: Record<Exclude<Effect, 'aim' | 'ending'>, [string, string]> = {
  bread: ['面包出炉了', '今天也有热腾腾的面包吃。'],
  bakerDeath: ['面包店歇业', '从今天起，没有面包吃了。'],
  drawGirl: ['看板娘之死', '今日处刑增至'],
  trouble: ['闹事者引发混乱', '今日处刑增至'],
  fireworks: ['烟花之夜', '享受美好的夜晚吧'],
  revival: ['重返人间', '村庄里再次响起了心跳'],
  departure: ['成功撤离', '先走一步。'],
  bloodWolf: ['血雾遮天', '以身为祭，白昼终结。'],
  dawn: ['死亡报告', '天亮了'],
  death: ['死亡报告', '村庄里传来了噩耗'],
  punish: ['投票处刑', '投票结束，处刑已执行'],
  dictator: ['独裁处刑', '独裁者下达了处刑令'],
  shot: ['猎枪响起', '最后一枪命中了目标'],
  poison: ['毒发身亡', '毒素已经扩散'],
  prince: ['王子免刑', '王子公开了身份，处刑取消'],
  absent: ['免受处刑', '目标一直宅在家里'],
  holy: ['神圣守护', '神圣的力量挡下了处刑'],
  resist: ['抵抗处刑', '目标抵抗了本次处刑'],
  sacrifice: ['献祭替身', '处刑被活祭品抵挡'],
  blocked: ['处刑失败', '本次处刑没有生效'],
  none: ['同票免刑', '票数相同，本轮无人被处刑'],
  runoff: ['决胜投票', '本轮未处刑，请从决胜候选人中投票'],
  revote: ['同票重投', '票数相同，本轮未处刑，请重新投票'],
  limit: ['同票未决', '已达重投上限，本轮无人被处刑'],
  novote: ['无人投票', '本轮没有有效投票，未执行处刑'],
};

export function headline(
  report: Report,
  effect: Exclude<Effect, 'aim' | 'ending'>,
) {
  const { day, kind, round, deaths } = report;
  const where =
    kind === 'revival'
      ? '复活报告'
      : kind === 'fireworks'
        ? '夜晚'
        : kind === 'dictator'
          ? '独裁者的决断'
          : round
            ? '第 ' + round + ' 轮投票'
            : kind === 'death'
              ? '死亡报告'
              : '黎明';
  let [heading, subtitle] = headings[effect];
  if (report.kind === 'revival' && report.revived.length > 1)
    subtitle = report.revived.length + ' 位玩家重新回到了村庄';
  if (effect === 'dawn') {
    const missing = deaths.filter(isMissing).length;
    const dead = deaths.length - missing;
    if (missing && !dead) heading = '失踪报告';
    const totals = [dead && dead + ' 人死亡', missing && missing + ' 人失踪'];
    subtitle = '天亮了，昨夜有 ' + totals.filter(Boolean).join('、');
  }
  if (kind === 'punish') {
    const count = deaths.filter((d) => deathEffect(d) === 'punish').length;
    const targets = report.vote?.executionTargetCount ?? count;
    if (targets > 1 && targets > count) {
      if (count) heading = '同票处刑';
      subtitle = count
        ? `${count} 人被处刑，${targets - count} 人处刑失败`
        : `同票的 ${targets} 人均处刑失败`;
    } else if (count > 1) {
      heading = '同票处刑';
      subtitle = '票数相同，' + count + ' 人同时被处刑';
    }
  }
  if (effect === 'shot' && deaths.length > 1)
    subtitle = '枪声过后，' + deaths.length + ' 人死亡';
  return {
    heading,
    label: '第 ' + day + ' 天 · ' + where,
    subtitle:
      'count' in report ? (
        <>
          {subtitle} <strong className="execution-count">{report.count}</strong>{' '}
          轮
        </>
      ) : (
        subtitle
      ),
  };
}

function Person({
  id,
  name,
  dead = false,
}: {
  id?: string;
  name: string;
  dead?: boolean;
}) {
  const { directory } = usePlayers();
  const member = id ? directory.resolve(id, name) : directory.named(name);
  return (
    <PlayerRef
      member={member}
      numbered
      size={36}
      markDead={dead}
      className="result-player"
    >
      <bdi>{cleanText(name)}</bdi>
    </PlayerRef>
  );
}

function LastWords({ will }: Pick<Death, 'will'>) {
  if (will?.mode !== 'will') return null;
  return (
    <div className="last-words">
      <span>
        <FileText size={14} />
        遗言
      </span>
      <blockquote>
        <CommentContent comment={will.comment} supplement={will.supplement} />
      </blockquote>
    </div>
  );
}

function Casualty({
  death,
  inExecution,
}: {
  death: Death;
  inExecution: boolean;
}) {
  const { name, summary, cause, skill, will } = death;
  const effect = deathEffect(death);
  const missing = isMissing(death);
  const label =
    effect === 'punish'
      ? '已处刑'
      : effect === 'shot'
        ? '猎枪射杀'
        : effect === 'poison'
          ? '毒发身亡'
          : inExecution
            ? '连锁死亡'
            : missing
              ? '失踪'
              : '死亡';
  return (
    <article className="settlement-person" data-outcome={effect}>
      <div className="result-line">
        <Person name={name} dead />
        <span className="outcome-tag">{label}</span>
        {cause && <span className="result-cause">死因 · {cause.text}</span>}
        {effect === 'death' && !missing && !cause && !skill && (
          <span className="result-cause">{summary}</span>
        )}
      </div>
      {skill?.mode === 'emmaskill' && !cause && (
        <div className="death-skill">
          <Names text={cleanText(skill.comment)} />
        </div>
      )}
      <LastWords will={will} />
    </article>
  );
}

export function ReportBody({
  report,
  effect,
  finished,
  duel,
}: {
  report: Report;
  effect: Effect;
  finished: boolean;
  duel: boolean;
}) {
  const { deaths, vote, spared, round, more } = report;
  if (report.kind === 'revival') {
    return (
      <>
        {report.revived.map(({ id, name }) => (
          <article className="settlement-person result-line" key={id}>
            <Person id={id} name={name} />
            <span className="outcome-tag">
              <HeartPulse size={15} /> 已复活
            </span>
          </article>
        ))}
      </>
    );
  }
  if (report.kind === 'drawGirl') {
    return (
      <>
        {report.names.map((name) => (
          <article className="settlement-person result-line" key={name}>
            <Person name={name} dead />
            <span className="outcome-tag">看板娘</span>
          </article>
        ))}
      </>
    );
  }
  const execution = !!round || report.kind === 'dictator';
  // An execution can also trigger other deaths, even when a target is spared.
  const primary = deaths.filter(
    (d) => deathEffect(d) === 'punish' || deathEffect(d) === 'shot',
  );
  const poisoned = deaths.filter((d) => deathEffect(d) === 'poison');
  // The scene already shows the actor. Keep their will and every other
  // casualty from the same batch, including deaths triggered by the rite.
  const featuredName =
    report.kind === 'departure'
      ? report.agent.name
      : report.kind === 'bloodWolf'
        ? report.wolf.name
        : undefined;
  const others = deaths.filter((d) => deathEffect(d) === 'death');
  const matches = featuredName
    ? others.filter((d) => d.name === cleanText(featuredName))
    : [];
  const featured = matches.length === 1 ? matches[0] : undefined;
  const row = (death: Death) => (
    <Casualty
      key={death.announcement.logid}
      death={death}
      inExecution={execution || effect === 'shot' || effect === 'bloodWolf'}
    />
  );
  return (
    <>
      {duel && primary.length === 1 ? (
        <LastWords will={primary[0].will} />
      ) : (
        primary.filter((d) => !duel || d.will).map(row)
      )}
      {spared.map(({ name, kind }) => (
        <article
          className="settlement-person result-line"
          data-outcome="spared"
          key={name + kind}
        >
          {!duel && <Person name={name} />}
          <span className="outcome-tag">免刑</span>
          <span className="result-cause">{sparedText[kind]}</span>
          {(duel || effect !== kind) && <Emblem effect={kind} />}
        </article>
      ))}
      {featured && <LastWords will={featured.will} />}
      {others.filter((d) => d !== featured).map(row)}
      {poisoned.length > 0 && effect !== 'poison' ? (
        <section className="poison-result">
          <h3>
            <Emblem effect="poison" />
            毒发身亡
          </h3>
          {poisoned.map(row)}
        </section>
      ) : (
        poisoned.map(row)
      )}
      {!!more && !finished && (
        <div className="more-votes">
          <Vote size={16} />
          今天还有 {more} 轮处刑，请继续投票
        </div>
      )}
      {vote ? (
        <div className="table-log votes">
          <Votes log={vote} />
        </div>
      ) : round && report.kind !== 'novote' ? (
        <div className="sealed-votes">
          <LockKeyhole size={15} />
          本轮投票记录不可见
        </div>
      ) : null}
    </>
  );
}
