import React, { useId, useRef, useState, useLayoutEffect } from 'react';
import { observer } from 'mobx-react-lite';
import {
  AtSign,
  Send,
  ScrollText,
  WholeWord,
  ChevronDown,
  Check,
  MessageSquareOff,
} from 'lucide-react';
import { useI18n } from '../../../i18n/react';
import { GameStore } from '../store';
import { SpeakQuery, SpeakState } from '../defs';
import { PlayerRef, TeammateTag, usePlayers } from '../players/focus';
import { Member } from '../players/directory';
import { SpeakKindSelect } from './speak-kind-select';
import { findMention, matchingMembers, SearchRange } from './mention';

interface Props {
  store: GameStore;
  onSpeak(query: SpeakQuery): void;
  onWillChange(value: string): void;
  onRefuseRevival(): void;
  fixed: boolean;
}

type Field = HTMLInputElement | HTMLTextAreaElement;
export const SpeakForm = observer(function SpeakForm({
  store,
  onSpeak,
  onWillChange,
  onRefuseRevival,
  fixed,
}: Props) {
  const t = useI18n('game_client');
  const { speakState, roleInfo, gameInfo, players } = store;
  const { size, kind, multiline, willOpen } = speakState;
  const { directory } = usePlayers();
  const field = useRef<Field | null>(null);
  const composing = useRef(false);
  const pendingCursor = useRef<number | null>(null);
  const list = useRef<HTMLDivElement>(null);
  const id = useId();
  const [value, setValue] = useState('');
  const [search, setSearch] = useState<SearchRange | null>(null);
  const [selected, setSelected] = useState(0);
  const [will, setWill] = useState('');
  const candidates = search
    ? matchingMembers(directory.members, search.query)
    : [];
  const current = Math.min(selected, candidates.length - 1);
  const allowed = roleInfo != null || gameInfo.watchspeak;
  const open = allowed && candidates.length > 0;
  const speaks = roleInfo ? roleInfo.speak : ['day'];
  const update = (patch: Partial<SpeakState>) =>
    store.update({ speakState: patch });

  // Keep the list in the visible viewport, including above a phone keyboard.
  useLayoutEffect(() => {
    const choices = list.current;
    const popup = choices?.parentElement;
    const anchor = popup?.parentElement;
    if (!open || !choices || !popup || !anchor) return;
    const viewport = window.visualViewport;
    const position = () => {
      const rect = anchor.getBoundingClientRect();
      const top = viewport?.offsetTop || 0;
      const bottom = top + (viewport?.height || window.innerHeight);
      const above = rect.top - top - 14;
      const below =
        bottom - rect.bottom - 14 - (window.innerWidth <= 650 ? 44 : 0);
      const flip =
        below < Math.min(315, choices.scrollHeight + 42) && above > below;
      popup.dataset.above = String(flip);
      choices.style.setProperty(
        '--list-space',
        Math.max(44, (flip ? above : below) - 42) + 'px',
      );
    };
    position();
    window.addEventListener('scroll', position, { passive: true });
    window.addEventListener('resize', position);
    viewport?.addEventListener('resize', position);
    viewport?.addEventListener('scroll', position);
    return () => {
      window.removeEventListener('scroll', position);
      window.removeEventListener('resize', position);
      viewport?.removeEventListener('resize', position);
      viewport?.removeEventListener('scroll', position);
    };
  }, [open, candidates.length, multiline]);

  useLayoutEffect(() => {
    if (pendingCursor.current != null && field.current) {
      const cursor = pendingCursor.current;
      pendingCursor.current = null;
      field.current.focus();
      field.current.setSelectionRange(cursor, cursor);
    }
    const choices = list.current;
    const item = choices?.children[current] as HTMLElement | undefined;
    if (open && choices && item) {
      if (item.offsetTop < choices.scrollTop)
        choices.scrollTop = item.offsetTop;
      else if (
        item.offsetTop + item.offsetHeight >
        choices.scrollTop + choices.clientHeight
      ) {
        choices.scrollTop =
          item.offsetTop + item.offsetHeight - choices.clientHeight;
      }
    }
  }, [value, open, current, multiline, search]);

  function refresh(input: Field) {
    const range = findMention(
      input.value,
      input.selectionStart ?? input.value.length,
    );
    setSearch(range);
    setSelected(0);
  }
  function insert(text: string, start: number, end: number) {
    setValue(value.slice(0, start) + text + value.slice(end));
    pendingCursor.current = start + text.length;
  }
  function begin() {
    const input = field.current;
    if (!input) return;
    const start = input.selectionStart ?? value.length;
    const prefix = /[\w.+-]/.test(value[start - 1] || '') ? ' @' : '@';
    insert(prefix, start, input.selectionEnd ?? start);
    setSelected(0);
    setSearch({
      start: start + prefix.length - 1,
      end: start + prefix.length,
      query: '',
    });
  }
  function choose(member: Member) {
    if (!search) return;
    insert(directory.mention(member) + ' ', search.start, search.end);
    setSearch(null);
  }
  function keydown(e: React.KeyboardEvent<Field>) {
    if (e.nativeEvent.isComposing || composing.current || e.keyCode === 229)
      return;
    const input = e.currentTarget;
    if (open) {
      if (e.key === 'Escape') {
        e.preventDefault();
        setSearch(null);
        return;
      }
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
        e.preventDefault();
        setSelected(
          (current + (e.key === 'ArrowDown' ? 1 : -1) + candidates.length) %
            candidates.length,
        );
        return;
      }
      if (e.key === 'Enter' || (e.key === 'Tab' && !e.shiftKey)) {
        e.preventDefault();
        choose(candidates[current]);
        return;
      }
    }
    if (
      e.key === 'Enter' &&
      !multiline &&
      (e.shiftKey || e.ctrlKey || e.metaKey)
    ) {
      e.preventDefault();
      insert(
        '\n',
        input.selectionStart ?? value.length,
        input.selectionEnd ?? value.length,
      );
      update({ multiline: true });
    }
  }
  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!allowed || composing.current || !value.trim()) return;
    onSpeak({
      comment: value,
      mode: kind,
      size: size === 'normal' ? '' : size,
    });
    setSearch(null);
    setValue('');
    update({ multiline: false });
  }
  const props = {
    ref: (el: Field | null) => {
      field.current = el;
    },
    value,
    required: true,
    autoComplete: 'off',
    className: 'chat-field',
    'aria-label': '发言内容',
    'aria-expanded': open,
    'aria-controls': open ? id : undefined,
    'aria-autocomplete': 'list' as const,
    'aria-activedescendant': open ? id + '-' + current : undefined,
    placeholder: allowed
      ? '输入发言，使用 @ 提及玩家'
      : t('speak.noWatchSpeak'),
    disabled: !allowed,
    onChange: (e: React.ChangeEvent<Field>) => {
      setValue(e.currentTarget.value);
      if (!composing.current) refresh(e.currentTarget);
    },
    onCompositionStart: () => {
      composing.current = true;
      setSearch(null);
    },
    onCompositionEnd: (e: React.CompositionEvent<Field>) => {
      composing.current = false;
      refresh(e.currentTarget);
    },
    onBlur: () => setSearch(null),
    onClick: (e: React.MouseEvent<Field>) => refresh(e.currentTarget),
    onKeyDown: keydown,
    onKeyUp: (e: React.KeyboardEvent<Field>) => {
      if (['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(e.key))
        refresh(e.currentTarget);
    },
  };
  return (
    <div className="composer panel" data-fixed={fixed}>
      <form onSubmit={submit}>
        <div className="compose-line">
          <div className="write-area">
            <button
              className="at-button"
              type="button"
              aria-label="提及玩家"
              title="提及玩家"
              disabled={!allowed || !players.length}
              onMouseDown={(e) => e.preventDefault()}
              onClick={begin}
            >
              <AtSign size={18} />
            </button>
            {multiline ? (
              <textarea {...props} rows={4} />
            ) : (
              <input {...props} type="text" role="combobox" />
            )}
            {open && (
              <div className="mention-popup">
                <header>
                  提及玩家 <small>↑ ↓ 选择　Enter 确认</small>
                </header>
                <div
                  role="listbox"
                  ref={list}
                  id={id}
                  aria-label="选择提及的玩家"
                >
                  {candidates.map((member, i) => (
                    <div
                      className="mention-row"
                      key={member.player.id}
                      onMouseDown={(e) => e.preventDefault()}
                    >
                      <PlayerRef
                        member={member}
                        size={26}
                        className="mention-face"
                        avatarOnly
                      />
                      <button
                        id={id + '-' + i}
                        type="button"
                        tabIndex={-1}
                        role="option"
                        aria-selected={i === current}
                        onClick={() => choose(member)}
                      >
                        <small>#{member.number}</small>
                        <bdi>{member.name}</bdi>
                        <TeammateTag member={member} />
                        {member.player.dead && <span>死亡</span>}
                        {i === current && <Check size={16} />}
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
          <button
            className="primary-button send"
            type="submit"
            disabled={!allowed}
          >
            <Send size={16} />
            {t('speak.say')}
          </button>
        </div>
        <div className="compose-options">
          <SpeakKindSelect
            kind={kind}
            speaks={speaks}
            change={(kind) => {
              update({ kind });
              field.current?.focus();
            }}
          />
          <label>
            <WholeWord size={16} />
            <select
              value={size}
              aria-label={t('speak.size.description')}
              onChange={(e) =>
                update({ size: e.target.value as SpeakState['size'] })
              }
            >
              {['small', 'normal', 'big'].map((s) => (
                <option key={s} value={s}>
                  {t('speak.size.' + s)}
                </option>
              ))}
            </select>
            <ChevronDown size={14} />
          </label>
          <label>
            <input
              type="checkbox"
              checked={multiline}
              onChange={(e) => {
                pendingCursor.current =
                  field.current?.selectionStart ?? value.length;
                update({ multiline: e.target.checked });
              }}
            />
            {t('speak.multiline')}
          </label>
          <button
            type="button"
            aria-expanded={willOpen}
            onClick={() => {
              if (!willOpen) setWill(roleInfo?.will || '');
              update({ willOpen: !willOpen });
            }}
          >
            <ScrollText size={15} />
            {t(willOpen ? 'speak.will.close' : 'speak.will.open')}
          </button>
          {gameInfo.status === 'playing' && roleInfo && (
            <button type="button" className="refuse" onClick={onRefuseRevival}>
              <MessageSquareOff size={14} />
              {t('speak.refuseRevival')}
            </button>
          )}
        </div>
      </form>
      {willOpen && (
        <form
          className="will-edit"
          onSubmit={(e) => {
            e.preventDefault();
            onWillChange(will);
            update({ willOpen: false });
          }}
        >
          <textarea
            rows={3}
            aria-label={t('speak.will.message')}
            value={will}
            placeholder={t('speak.will.message')}
            onChange={(e) => setWill(e.target.value)}
          />
          <button type="submit">{t('speak.will.save')}</button>
        </form>
      )}
    </div>
  );
});
