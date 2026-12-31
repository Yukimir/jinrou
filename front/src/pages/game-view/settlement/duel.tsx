import { ArrowRight, Crown, Crosshair, ShieldCheck, Skull } from 'lucide-react';
import { PlayerRef, usePlayers } from '../players/focus';
import { cleanText } from '../players/directory';
import { Emblem } from './scene';
import { deathEffect, Effect, Report } from './reports';
import './duel.css';

function Duelist({
  name,
  hit,
  size,
}: {
  name: string;
  hit?: boolean;
  size: number;
}) {
  const { directory } = usePlayers();
  return (
    <PlayerRef
      member={directory.named(name)}
      size={size}
      numbered
      markDead={hit}
      className="duel-player"
    >
      <bdi>{cleanText(name)}</bdi>
    </PlayerRef>
  );
}

function Strike({ hit, gun }: { hit: boolean; gun: boolean }) {
  return (
    <div className="duel-strike" aria-hidden>
      <div className="duel-trail" />
      {gun && (
        <div className="duel-sight">
          <Emblem effect="aim" />
        </div>
      )}
      <div className="duel-collision">
        <i className="duel-wave" />
        {Array.from({ length: 24 }, (_, i) => (
          <span
            key={i}
            style={{ transform: 'rotate(' + (15 * i + 4) + 'deg)' }}
          >
            <i style={{ animationDelay: 605 + 13 * (i % 4) + 'ms' }} />
          </span>
        ))}
        {!hit && <ShieldCheck className="duel-parry" size={104} />}
      </div>
    </div>
  );
}

export function duelFor(report: Report, effect: Effect) {
  if (report.kind === 'dictator' && report.actor && report.target)
    return {
      gun: false,
      actors: [report.actor],
      targets: [report.target],
      hit: effect === 'dictator',
    };
  if (effect === 'shot' && report.shooters?.length) {
    const targets = report.deaths
      .filter((d) => deathEffect(d) === 'shot')
      .map((d) => d.name);
    return { gun: true, actors: report.shooters, targets, hit: true };
  }
}

export function Duel({
  id,
  day,
  duel,
}: {
  id: string;
  day: number;
  duel: NonNullable<ReturnType<typeof duelFor>>;
}) {
  const { hit, gun, actors, targets } = duel;
  const volley = actors.length > 1;
  return (
    <header className="duel" data-hit={hit} data-gun={gun}>
      <div className="duel-date">
        第 {day} 天 · {gun ? '最后一枪' : '独裁者的决断'}
      </div>
      <h2 id={id}>
        {gun
          ? volley
            ? '猎枪齐射'
            : '猎枪射杀'
          : hit
            ? '独裁处刑'
            : '独裁处刑失败'}
      </h2>
      <div className="duel-field">
        <div className="duel-actor">
          <div className="duel-badge">
            {gun ? (
              <>
                <Crosshair size={15} />
                开枪者
              </>
            ) : (
              <>
                <Crown size={21} />
                独裁者
              </>
            )}
          </div>
          {actors.map((name, i) => (
            <Duelist key={i} name={name} size={gun && volley ? 50 : 76} />
          ))}
        </div>
        <div className="duel-command">
          <Emblem effect={gun ? 'shot' : 'dictator'} />
          {gun && !volley && (
            <span>
              开枪 <ArrowRight size={17} />
            </span>
          )}
        </div>
        <div className="duel-target">
          <div className="duel-badge">
            {hit ? (
              <>
                <Skull size={15} />
                {gun ? '中枪者' : '被处刑'}
              </>
            ) : (
              <>
                <ShieldCheck size={15} />
                免于处刑
              </>
            )}
          </div>
          {targets.map((name, i) => (
            <Duelist
              key={i}
              name={name}
              hit={hit}
              size={targets.length > 1 ? 50 : 60}
            />
          ))}
          <Strike hit={hit} gun={gun} />
        </div>
      </div>
      {volley && <p>多人同时开枪，个人目标未公开</p>}
    </header>
  );
}
