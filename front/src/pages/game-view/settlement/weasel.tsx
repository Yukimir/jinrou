import { useId, useMemo, useState } from 'react';
import { CircleAlert } from 'lucide-react';
import type { FormDataType, FormDesc, TimerInfo } from '../defs';
import { Timer } from '../job-info/timer';
import { PlayerRef, usePlayers } from '../players/focus';
import { RolePicker } from '../players/guesses';

export type WeaselRequest = FormDesc & {
  type: '_weasel';
  data: FormDataType<'_weasel'>;
};

export function WeaselReply({
  request,
  pending,
  timer,
  sending,
  onSubmit,
}: {
  request: WeaselRequest;
  pending: number;
  timer: TimerInfo;
  sending: boolean;
  onSubmit(query: Record<string, string>): void;
}) {
  const title = useId();
  const { directory } = usePlayers();
  const { requestId, from } = request.data;
  const [role, setRole] = useState<string>();
  // 讨封只使用本人收到的选项，不按本局已知职业或私人笔记二次筛选。
  const choices = useMemo(
    () =>
      request.options.map(({ value, name }) => ({
        id: value,
        name,
        faction: 'Human',
        group: 'Human',
      })),
    [request.options],
  );
  const selected = choices.filter(({ id }) => id === role);
  return (
    <section
      className="guess-editor panel weasel-reply"
      data-compact={choices.length <= 15}
      role="dialog"
      aria-modal="true"
      aria-labelledby={title}
      aria-busy={sending}
      tabIndex={-1}
    >
      <header>
        <h2 id={title}>黄皮子讨封</h2>
        <PlayerRef
          member={directory.resolve(from.id, from.name)}
          size={25}
          numbered
        >
          {from.name}
        </PlayerRef>
        <Timer timer={timer} />
      </header>
      <RolePicker
        single
        choices={choices}
        selected={selected}
        onChange={([id]) => setRole(id)}
      />
      <footer>
        <small>
          <CircleAlert size={15} />
          逾期未选将猝死
        </small>
        {pending > 1 && <span role="status">待答复 {pending} 份</span>}
        <button
          type="button"
          className="primary-button"
          disabled={!selected.length || sending}
          onClick={() => {
            if (selected.length)
              onSubmit({
                jobtype: request.type,
                objid: request.objid,
                requestId,
                target: selected[0].id,
              });
          }}
        >
          确认赐封
        </button>
      </footer>
    </section>
  );
}
