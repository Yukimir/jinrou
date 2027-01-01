import { useState, useCallback } from 'react';
import { PlayerJob, RoleHistory } from './role-history';
import { PencilLine, Search, X, ExternalLink } from 'lucide-react';
import { useI18n } from '../../../i18n/react';
import { Avatar, TeammateTag, usePlayers } from './focus';
import { observer } from 'mobx-react-lite';
import { GuessEditor, GuessOptions, GuessTags, useGuesses } from './guesses';
import type { GameInfo } from '../defs';

export const Players = observer(function Players({
  status,
  ...options
}: GuessOptions & { status: GameInfo['status'] }) {
  const { selfId } = options;
  const { directory, active, toggle } = usePlayers();
  const t = useI18n('game_client');
  const guesses = useGuesses(options);
  const { editor } = guesses;
  const editing = editor && directory.byId.get(editor.id);
  const [history, setHistory] = useState<{ id: string; anchor: HTMLElement }>();
  const closeHistory = useCallback(() => setHistory(undefined), []);
  const viewing = history && directory.byId.get(history.id);
  if (!directory.members.length) return null;
  return (
    <>
      <ul
        className="roster"
        data-revealed={directory.members.some((m) => !!m.player.jobname)}
        aria-label="房间成员"
      >
        {directory.members.map((member) => {
          const { player, name, number } = member;
          const picked = active === member;
          const { dead, winner, jobname, flags, anonymous, id, realid } =
            player;
          const result = status === 'finished' ? winner : null;
          const faction = result ? player.winnerTeam || 'Others' : undefined;
          const title =
            (picked ? '取消聚焦 ' : '聚焦 ') + '#' + number + ' ' + name;
          const notes = guesses.selected(id);
          const expanded = editor?.id === id;
          const guessTitle = '猜测职业 · #' + number + ' ' + name;
          const guess = guesses.choices.length > 0 && (
            <button
              type="button"
              className="guess-toggle"
              data-filled={notes.length > 0}
              title={guessTitle}
              aria-label={guessTitle}
              aria-expanded={expanded}
              aria-haspopup="dialog"
              onClick={(e) =>
                expanded ? guesses.close() : guesses.open(id, e.currentTarget)
              }
            >
              <PencilLine size={13} />
              {!jobname && <span className="guess-label">猜测职业</span>}
            </button>
          );
          return (
            <li
              key={id}
              className="player-box"
              data-notes={notes.length > 0 || undefined}
              data-active={picked}
              data-dead={dead}
              data-teammate={member.teammate}
              data-ready={status === 'waiting' && flags.includes('ready')}
              data-result={result == null ? undefined : result ? 'won' : 'lost'}
              data-faction={faction}
            >
              <button
                className="roster-face"
                type="button"
                aria-label={title}
                aria-pressed={picked}
                onClick={() => toggle(member)}
              >
                <Avatar member={member} size={48} markDead={dead} />
              </button>
              <div className="player-copy">
                <strong title={name}>
                  <button type="button" onClick={() => toggle(member)}>
                    {id === selfId && <span className="me-tag">我</span>}
                    <bdi>{name}</bdi>
                  </button>
                </strong>
                <div className="player-details">
                  <TeammateTag member={member} />
                  {!anonymous && (
                    <a
                      className="profile-link"
                      title={name + ' 的个人资料'}
                      aria-label={name + ' 的个人资料'}
                      href={'/user/' + encodeURIComponent(realid || id)}
                    >
                      <ExternalLink size={12} />
                    </a>
                  )}
                  {jobname && (
                    <PlayerJob
                      member={member}
                      expanded={history?.id === id}
                      open={(anchor) =>
                        history?.id === id
                          ? closeHistory()
                          : setHistory({ id, anchor })
                      }
                    />
                  )}

                  {flags.map((flag) => (
                    <span
                      key={flag}
                      className={flag === 'ready' ? 'ready-tag' : undefined}
                    >
                      {t('playerbox.flags.' + flag)}
                    </span>
                  ))}
                  {result != null && (
                    <span
                      className={result ? 'won' : 'lost'}
                      title={faction && t('roles:teamName.' + faction)}
                    >
                      {t(result ? 'playerbox.win' : 'playerbox.lose')}
                    </span>
                  )}
                  {status !== 'waiting' &&
                    !jobname &&
                    !flags.length &&
                    winner == null && (
                      <span className="life">
                        <i />
                        {dead ? '死亡' : '存活'}
                      </span>
                    )}
                  {guess}
                </div>
              </div>
              {notes.length > 0 && (
                <div
                  className="player-guesses"
                  role="group"
                  aria-label={'#' + number + ' 的猜测'}
                >
                  <GuessTags
                    selected={notes}
                    onChange={(next) => guesses.change(id, next)}
                  />
                </div>
              )}
              <button
                type="button"
                className="player-lookup"
                aria-label={title}
                title={title}
                aria-pressed={picked}
                onClick={() => toggle(member)}
              >
                {picked ? <X size={15} /> : <Search size={14} />}
              </button>
              <span className="seat">#{number}</span>
            </li>
          );
        })}
      </ul>
      {history && viewing?.player.jobname && (
        <RoleHistory
          member={viewing}
          anchor={history.anchor}
          close={closeHistory}
        />
      )}
      {editor && editing && guesses.choices.length > 0 && (
        <GuessEditor
          key={editor.id}
          member={editing}
          guesses={guesses}
          anchor={editor.anchor}
        />
      )}
    </>
  );
});
