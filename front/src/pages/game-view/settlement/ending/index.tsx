import { Scale, ShieldX, Trophy } from 'lucide-react';
import { usePlayers } from '../../players/focus';
import type { Ending } from '../reports';
import { Panorama } from './panorama';
import { ResultFrame } from './result-frame';
import './ending.css';
import './motion.css';

const draws: Record<string, [string, string]> = {
  Extinction: ['全灭平局', '最后一盏灯熄灭了。村庄里无人幸存。'],
  NoVote: ['无人投票 · 平局', '票箱里空空如也。没有人投出有效的一票。'],
  Deadlock: ['同票平局', '重投次数已达上限，村庄依旧没能作出裁决。'],
  Collapse: ['量子崩溃 · 平局', '所有可能的世界都已消失。'],
};

const results = {
  won: { icon: Trophy, label: '你胜利了' },
  lost: { icon: ShieldX, label: '你失败了' },
  tie: { icon: Scale, label: '平局' },
};

function PersonalResult({ draw }: { draw: boolean }) {
  const { directory } = usePlayers();
  const self = directory.self;
  if (!self) return null;
  // Independent wins, reversed games and sudden deaths can all differ from
  // the public verdict. A missing personal result is only a tie in a draw.
  const { winner } = self.player;
  if (winner == null && !draw) return null;
  const verdict = winner == null ? 'tie' : winner ? 'won' : 'lost';
  const { icon: Icon, label } = results[verdict];
  return (
    <div className="ending-result" data-verdict={verdict}>
      <ResultFrame verdict={verdict} />
      <Icon size="1.25em" strokeWidth={2.2} aria-hidden />
      {label}
    </div>
  );
}

export function EndingScene({ id, report }: { id: string; report: Ending }) {
  const { day, outcome } = report;
  const draw = draws[outcome.scene];
  const [heading, story] = draw ?? [outcome.heading, outcome.story];
  return (
    <div className="ending">
      <Panorama scene={outcome.scene} />
      <div className="ending-frame" aria-hidden />
      <header className="ending-caption">
        <div className="ending-date">
          第 {day} 天 <i /> 终局
        </div>
        <h2 id={id} data-long={heading.length > 6}>
          {heading.slice(0, -2)}
          <em>{heading.slice(-2)}</em>
        </h2>
        <p>{story}</p>
        <PersonalResult draw={!!draw} />
      </header>
    </div>
  );
}
