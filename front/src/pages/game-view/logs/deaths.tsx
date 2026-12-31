import { memo } from 'react';
import { Skull, FileText, Zap } from 'lucide-react';
import { modeStyle } from '../channel';
import { PlayerRef, usePlayers } from '../players/focus';
import { cleanText } from '../players/directory';
import { CommentContent, Names } from './comment';
import type { Death } from './events';
import { Time } from './time';
export const DeathGroup = memo(function DeathGroup({
  deaths,
}: {
  deaths: Death[];
}) {
  const { directory } = usePlayers();
  const shared =
    deaths.length > 1 && deaths.every((d) => d.summary === deaths[0].summary);
  return (
    <section className="death-group" aria-label="死亡记录">
      <header>
        <Skull size={16} /> 死亡记录 <strong>{deaths.length} 人</strong>
        {shared && <span>{deaths[0].summary}</span>}
      </header>
      {[...deaths]
        .reverse()
        .map(({ name, announcement, summary, cause, skill, will }) => {
          const member = directory.named(name);
          return (
            <article className="death-row" key={announcement.logid}>
              <div className="byline">
                <PlayerRef
                  member={member}
                  className="speaker"
                  numbered
                  size={26}
                >
                  <bdi>{name}</bdi>
                </PlayerRef>
                {cause && (
                  <span
                    className="cause"
                    style={modeStyle('hidden')}
                    title={new Date(cause.time).toLocaleString()}
                  >
                    死因 · <Names text={cause.text} />
                  </span>
                )}
              </div>
              <div className="death-details">
                {!shared && <div className="death-summary">{summary}</div>}
                {skill && 'comment' in skill && (
                  <div
                    className="death-skill"
                    style={modeStyle(skill.mode)}
                    title={new Date(skill.time).toLocaleString()}
                  >
                    <Zap size={13} /> <Names text={cleanText(skill.comment)} />
                  </div>
                )}
                {will?.mode === 'will' && (
                  <div
                    className="last-words"
                    style={modeStyle('will')}
                    title={new Date(will.time).toLocaleString()}
                  >
                    <span>
                      <FileText size={13} /> 遗言
                    </span>
                    <blockquote>
                      <CommentContent
                        comment={will.comment}
                        supplement={will.supplement}
                      />
                    </blockquote>
                  </div>
                )}
              </div>
              <Time time={announcement.time} />
            </article>
          );
        })}
    </section>
  );
});
