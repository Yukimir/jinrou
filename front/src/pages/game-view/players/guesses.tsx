import {
  RefObject,
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import { Check, LockKeyhole, Search, X } from 'lucide-react';
import { RoleCategoryDefinition, Rule } from '../../../defs';
import { useI18n } from '../../../i18n/react';
import { loadRoleManual } from '../../../manual';
import { Member } from './directory';
import { useRoomPanel } from './use-room-panel';
import { PlayerRef } from './focus';
import { roleTeam } from '../../../common/role-team';

export interface GuessOptions {
  roomid: number;
  selfId?: string;
  rule?: Rule;
  jobs?: string[];
  categories: RoleCategoryDefinition[];
  excludedNames: string[];
}

type Notes = Map<string, string[]>;
interface Choice {
  id: string;
  name: string;
  faction: string;
}
interface RoleChoice extends Choice {
  group: string;
}

// The bundled manual is loaded once when the first editor opens.
const roleDescriptions = new Map<string, string>();

async function describeRole(id: string) {
  const cached = roleDescriptions.get(id);
  if (cached) return cached;
  try {
    const render = await loadRoleManual(id);
    const template = document.createElement('template');
    template.innerHTML = render();
    const blocks = Array.from(template.content.children);
    // Skip introductory trivia, but keep the introduction for passive roles
    // without an ability section (e.g. Human and Disguised).
    const ability = blocks.findIndex(
      (el) => el.tagName === 'H2' && el.textContent === '特殊能力',
    );
    const text = blocks
      .slice(Math.max(0, ability))
      .map((el) => {
        const line = el.textContent?.trim();
        return el.tagName === 'P' ? line : '【' + line + '】';
      })
      .filter(Boolean)
      .join('\n');
    roleDescriptions.set(id, text);
    return text;
  } catch {
    // A failed download should not prevent taking notes or retrying later.
    return '职业说明暂时无法加载';
  }
}

function readNotes(key: string): Notes {
  try {
    const saved: unknown = JSON.parse(localStorage.getItem(key) || '[]');
    if (Array.isArray(saved)) {
      return new Map(
        saved.filter(
          (pair) =>
            Array.isArray(pair) &&
            typeof pair[0] === 'string' &&
            Array.isArray(pair[1]) &&
            pair[1].every((v: unknown) => typeof v === 'string'),
        ),
      );
    }
  } catch {
    // Storage can be unavailable in private windows.
  }
  return new Map();
}

export function useGuesses({
  roomid,
  selfId,
  rule,
  jobs,
  categories,
  excludedNames,
}: GuessOptions) {
  const t = useI18n('roles');
  const storageKey =
    'jinrou:guesses:' + JSON.stringify([roomid, selfId ?? null]);
  const [notes, setNotes] = useState(() => readNotes(storageKey));
  const [saved, setSaved] = useState(true);
  const [editor, setEditor] = useState<{ id: string; anchor: HTMLElement }>();
  const close = useCallback(() => setEditor(undefined), []);
  const choices = useMemo(() => {
    if (!rule || roomid <= 0) return [];
    const publicJobs = Object.keys(rule.jobNumbers).filter(
      (id) => rule.jobNumbers[id] > 0,
    );
    const selectable = new Set(
      publicJobs.length
        ? publicJobs
        : (jobs ?? categories.flatMap((group) => group.roles)),
    );
    const excluded = new Set(rule.excludedJobs);
    const result: RoleChoice[] = [];
    for (const group of categories) {
      if (
        rule.rules.get('ushi') === 'on' &&
        ['Fox', 'Immoral', 'Others', 'None'].includes(group.id)
      )
        continue;
      for (const id of group.roles) {
        if (!selectable.delete(id) || excluded.has(id)) continue;
        const name = t('jobname.' + id);
        if (!excludedNames.includes(name))
          result.push({ id, name, faction: roleTeam(id), group: group.id });
      }
    }
    return result;
  }, [categories, excludedNames, jobs, roomid, rule, t]);
  // Factions follow the public role list. Keep existing role IDs in saved
  // notes and distinguish e.g. the Werewolf role from its whole faction.
  const factions = useMemo(() => {
    const teams = new Set(choices.map((c) => c.faction));
    if (teams.delete('Others')) teams.add('Others');
    return Array.from(teams, (faction) => {
      const name = t('teamName.' + faction);
      return {
        id: 'team:' + faction,
        name: name.endsWith('阵营') ? name : name + '阵营',
        faction,
      };
    });
  }, [choices, t]);
  const byId = useMemo(
    () =>
      new Map([...factions, ...choices].map((choice) => [choice.id, choice])),
    [choices, factions],
  );
  function change(id: string, next: string[]) {
    const copy = new Map(notes);
    if (next.length) copy.set(id, next);
    else copy.delete(id);
    setNotes(copy);
    try {
      if (copy.size)
        localStorage.setItem(storageKey, JSON.stringify([...copy]));
      else localStorage.removeItem(storageKey);
      setSaved(true);
    } catch {
      setSaved(false);
    }
  }
  // Keep tabs on the same room in sync without sending any RPC.
  useEffect(() => {
    const sync = (event: StorageEvent) => {
      if (event.key === storageKey || event.key === null)
        setNotes(readNotes(storageKey));
    };
    window.addEventListener('storage', sync);
    return () => window.removeEventListener('storage', sync);
  }, [storageKey]);
  return {
    editor,
    close,
    choices,
    factions,
    saved,
    change,
    selected: (id: string) =>
      (notes.get(id) ?? []).flatMap((key) => byId.get(key) ?? []),
    open: (id: string, anchor: HTMLElement) => setEditor({ id, anchor }),
  };
}

export function GuessTags({
  selected,
  onChange,
  describe,
  purpose = '猜测',
}: {
  selected: Choice[];
  onChange: (next: string[]) => void;
  describe?: (choice: Choice) => string;
  purpose?: string;
}) {
  return (
    <>
      {selected.map((choice) => (
        <span
          key={choice.id}
          className="guess-tag"
          data-faction={choice.faction}
        >
          <span title={describe?.(choice) ?? choice.name}>{choice.name}</span>
          <button
            className="guess-remove"
            type="button"
            title={'移除' + choice.name}
            aria-label={'移除' + choice.name + purpose}
            onClick={() =>
              onChange(
                selected.filter((c) => c.id !== choice.id).map((c) => c.id),
              )
            }
          >
            <X size={12} aria-hidden />
          </button>
        </span>
      ))}
    </>
  );
}

export function GuessEditor({
  member,
  guesses,
  anchor,
}: {
  member: Member;
  guesses: ReturnType<typeof useGuesses>;
  anchor: HTMLElement;
}) {
  const { choices, factions, change, close, saved } = guesses;
  const selected = guesses.selected(member.player.id);
  const input = useRef<HTMLInputElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  useRoomPanel(panel, anchor, close, input);
  function done() {
    close();
    anchor.focus({ preventScroll: true });
  }
  const title = '猜测职业 · #' + member.number + ' ' + member.name;
  return (
    <div
      className="guess-editor panel"
      ref={panel}
      role="dialog"
      aria-label={title}
    >
      <header>
        <h2>猜测职业</h2>
        <PlayerRef member={member} size={25} numbered />
        <button type="button" onClick={done} aria-label="关闭猜测职业">
          <X size={17} />
        </button>
      </header>
      <RolePicker
        input={input}
        choices={choices}
        factions={factions}
        selected={selected}
        onChange={(next) => change(member.player.id, next)}
      />
      <footer>
        <small>
          <LockKeyhole size={13} />{' '}
          {saved ? '仅保存在此浏览器' : '无法保存到本机，当前页面有效'}
        </small>
        <button
          type="button"
          disabled={!selected.length}
          onClick={() => change(member.player.id, [])}
        >
          清空
        </button>
        <button type="button" className="primary-button" onClick={done}>
          完成
        </button>
      </footer>
    </div>
  );
}

// 只负责呈现和选择。笔记由浏览器保存，讨封的可选职业和答复由服务器管理。
export function RolePicker({
  choices,
  factions,
  selected,
  onChange,
  input,
  single = false,
}: {
  choices: RoleChoice[];
  factions?: Choice[];
  selected: Choice[];
  onChange: (next: string[]) => void;
  input?: RefObject<HTMLInputElement>;
  single?: boolean;
}) {
  const t = useI18n('roles');
  const selectedIds = selected.map((c) => c.id);
  const [query, setQuery] = useState('');
  const [group, setGroup] = useState('');
  const list = useRef<HTMLDivElement>(null);
  const [descriptions, setDescriptions] = useState<Map<string, string>>();
  useEffect(() => {
    let closed = false;
    Promise.all(
      choices.map(async ({ id }) => [id, await describeRole(id)] as const),
    ).then((entries) => {
      if (!closed) setDescriptions(new Map(entries));
    });
    return () => {
      closed = true;
    };
  }, [choices]);
  function choiceTitle(choice: Choice) {
    if (!('group' in choice)) return '仅标记' + choice.name;
    const team = t('teamName.' + choice.faction);
    return [choice.name + ' · ' + team, descriptions?.get(choice.id)]
      .filter(Boolean)
      .join('\n');
  }
  const term = query.trim().toLowerCase();
  const visible = choices.filter(
    (c) =>
      (!group || c.group === group) &&
      (!term ||
        (c.name + ' ' + c.id + ' ' + t('teamName.' + c.faction))
          .toLowerCase()
          .includes(term)),
  );
  const groups = Array.from(new Set(choices.map((c) => c.group)));
  const toggle = (id: string) =>
    onChange(
      selectedIds.includes(id)
        ? selectedIds.filter((v) => v !== id)
        : single
          ? [id]
          : selectedIds.concat(id),
    );
  function choiceButton(choice: Choice) {
    const picked = selectedIds.includes(choice.id);
    return (
      <button
        key={choice.id}
        type="button"
        data-faction={choice.faction}
        title={choiceTitle(choice)}
        aria-pressed={picked}
        onClick={() => toggle(choice.id)}
      >
        {picked && <Check size={13} />} {choice.name}
      </button>
    );
  }
  useLayoutEffect(() => {
    if (list.current) list.current.scrollTop = 0;
  }, [term, group]);
  return (
    <>
      {factions && (
        <div className="guess-factions" role="group" aria-label="可选阵营">
          {factions.map(choiceButton)}
        </div>
      )}
      <label className="guess-search">
        <Search size={16} />
        <input
          ref={input}
          type="search"
          placeholder="搜索职业名称"
          aria-label="搜索职业名称"
          value={query}
          onChange={(e) => setQuery(e.currentTarget.value)}
          onKeyDown={(e) => {
            if (
              e.key === 'Enter' &&
              !e.nativeEvent.isComposing &&
              visible.length === 1
            ) {
              e.preventDefault();
              toggle(visible[0].id);
              setQuery('');
            }
          }}
        />
        <small>
          {visible.length} / {choices.length}
        </small>
      </label>
      {!single && (
        <div className="guess-filters" role="group" aria-label="职业分类">
          {['', ...groups].map((id) => (
            <button
              key={id}
              type="button"
              aria-pressed={group === id}
              onClick={() => {
                setGroup(id);
                input?.current?.focus({ preventScroll: true });
              }}
            >
              {id ? (id === 'None' ? '其他' : t('categoryName.' + id)) : '全部'}
            </button>
          ))}
        </div>
      )}
      <div className="guess-list" ref={list} role="group" aria-label="可选职业">
        {visible.map(choiceButton)}
        {!visible.length && <p>没有匹配的职业</p>}
      </div>
      <div className="guess-selected">
        {(!single || !!selected.length) && (
          <span>{single ? '封为' : '已选 ' + selected.length}</span>
        )}
        <GuessTags
          selected={selected}
          onChange={onChange}
          describe={choiceTitle}
          purpose={single ? '选择' : '猜测'}
        />
        {!selected.length && (
          <span>{single ? '请选择一个村人职业' : '可多选阵营和职业'}</span>
        )}
      </div>
    </>
  );
}
