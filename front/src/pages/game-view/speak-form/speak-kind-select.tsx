import { useState, useId } from 'react';
import { ChevronDown, Send } from 'lucide-react';
import { useI18n } from '../../../i18n/react';
import { modeStyle } from '../channel';
import { PlayerRef, usePlayers } from '../players/focus';

export function SpeakKindSelect({
  kind,
  speaks,
  change,
}: {
  kind: string;
  speaks: string[];
  change(kind: string): void;
}) {
  const t = useI18n('game_client');
  const { directory } = usePlayers();
  const [open, setOpen] = useState(false);
  const id = useId();
  const current = kind || speaks[0] || '';
  const channel = current.replace(/^(gmreply|helperwhisper)_.+$/, '$1');
  const options = speaks.filter((value) => !value.startsWith('gmreply_'));
  const privateOptions = speaks.filter((value) => value.startsWith('gmreply_'));
  const recipient =
    (channel === 'gmreply' || channel === 'helperwhisper') &&
    directory.byId.get(current.slice(channel.length + 1));
  // GM targets are member controls, not text-only options. Keep the actual
  // mode supplied by the server, including its opaque recipient suffix.
  return (
    <>
      <label
        className="channel-select"
        data-mode={channel}
        style={modeStyle(channel)}
      >
        <select
          aria-label={t('speak.kind.description')}
          value={current}
          onChange={(e) => change(e.target.value)}
        >
          {channel === 'gmreply' && <option value={current}>GM 私信</option>}
          {options.map((value) => (
            <option key={value} value={value}>
              {t(
                'speak.kind.' +
                  value.replace(/^helperwhisper_.+$/, 'helperwhisper'),
              )}
            </option>
          ))}
        </select>
        <ChevronDown size={14} />
      </label>
      {recipient && <PlayerRef member={recipient} numbered size={21} />}
      {privateOptions.length > 0 && (
        <div
          className="gm-choices"
          onBlur={(e) => {
            if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false);
          }}
          onKeyDown={(e) => {
            if (open && e.key === 'Escape') {
              e.preventDefault();
              setOpen(false);
              e.currentTarget.querySelector('button')?.focus();
            }
          }}
        >
          <button
            type="button"
            aria-controls={open ? id : undefined}
            aria-expanded={open}
            onClick={() => setOpen(!open)}
          >
            <Send size={13} />
            私信玩家
            <ChevronDown size={14} />
          </button>
          {open && (
            <div id={id} className="gm-targets panel">
              {privateOptions.map((value) => {
                const member = directory.byId.get(value.slice(8));
                if (!member) return null;
                return (
                  <div key={value}>
                    <PlayerRef member={member} numbered size={22} />
                    <button
                      type="button"
                      aria-label={'私信 #' + member.number + ' ' + member.name}
                      onClick={() => {
                        change(value);
                        setOpen(false);
                      }}
                    >
                      私信
                    </button>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}
    </>
  );
}
