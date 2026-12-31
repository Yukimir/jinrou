import { useState, useCallback } from 'react';
import { PlayerJob, RoleHistory } from './role-history';
import { PencilLine, Search, X, ExternalLink } from 'lucide-react';
import { useI18n } from '../../../i18n/react';
import { Avatar, TeammateTag, usePlayers } from './focus';
import { observer } from 'mobx-react-lite';
import { GuessEditor, GuessOptions, useGuesses } from './guesses';

export const Players = observer(function Players(options: GuessOptions) {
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
          const title =
            (picked ? '取消聚焦 ' : '聚焦 ') + '#' + number + ' ' + name;
          const roles = guesses
            .selected(id)
            .map((role) => guesses.labels.get(role))
            .join('、');
          const expanded = editor?.id === id;
          const guessTitle =
            '猜测职业 · #' + number + ' ' + name + (roles ? ' · ' + roles : '');
          const guess = guesses.choices.length > 0 && (
            <button
              type="button"
              className="guess-toggle"
              data-filled={!!roles}
              title={guessTitle}
              aria-label={guessTitle}
              aria-expanded={expanded}
              aria-haspopup="dialog"
              onClick={(e) =>
                expanded ? guesses.close() : guesses.open(id, e.currentTarget)
              }
            >
              <PencilLine size={13} />
              {roles ? (
                <span>{roles}</span>
              ) : (
                !jobname && <span className="guess-label">猜测职业</span>
              )}
            </button>
          );
          return (
            <li
              key={id}
              className="player-box"
              data-active={picked}
              data-dead={dead}
              data-teammate={member.teammate}
            >
              <button
                className="roster-face"
                type="button"
                aria-label={title}
                aria-pressed={picked}
                onClick={() => toggle(member)}
              >
                <Avatar member={member} size={36} markDead={dead} />
              </button>
              <div className="player-copy">
                <strong title={name}>
                  <PlayerName name={name} onClick={() => toggle(member)} />
                </strong>
                <div className="player-details">
                  {id === selfId && <span className="me-tag">我</span>}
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
                    <span key={flag}>{t('playerbox.flags.' + flag)}</span>
                  ))}
                  {winner != null && (
                    <span className={winner ? 'won' : 'lost'}>
                      {t(winner ? 'playerbox.win' : 'playerbox.lose')}
                    </span>
                  )}
                  {!jobname && !flags.length && winner == null && (
                    <span className="life">
                      <i />
                      {dead ? '死亡' : '存活'}
                    </span>
                  )}
                  {guess}
                </div>
              </div>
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
function PlayerName({ name, onClick }: { name: string; onClick: () => void }) {
  return (
    <button type="button" onClick={onClick}>
      <bdi>{name}</bdi>
    </button>
  );
}
