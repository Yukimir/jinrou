import { useRef } from 'react';
import { History, X } from 'lucide-react';
import { JobLabel, RoleLayers } from '../job-info/job-status';
import {
  groupLayers,
  roleName,
  roleChange,
  roleHistory,
} from '../logic/role-name';
import { Member } from './directory';
import { PlayerRef } from './focus';
import { useRoomPanel } from './use-room-panel';

const rosterLimit = 3;

export function PlayerJob({
  member,
  open,
  expanded,
}: {
  member: Member;
  open: (anchor: HTMLElement) => void;
  expanded: boolean;
}) {
  const { jobname, jobHistory } = member.player;
  if (!jobname) return null;
  const stages = roleHistory(jobname, jobHistory);
  const current = stages[stages.length - 1] || jobname;
  const changed = stages.length > 1;
  if (!changed && groupLayers(roleName(current).layers).length <= rosterLimit)
    return (
      <span className="player-job">
        <JobLabel value={current} />
      </span>
    );
  return (
    <button
      type="button"
      className={'player-job' + (changed ? ' has-history' : '')}
      aria-label={
        (changed ? '查看身份变化 #' : '查看完整身份 #') +
        member.number +
        ' ' +
        member.name
      }
      aria-haspopup="dialog"
      aria-expanded={expanded}
      title={stages.join(' → ')}
      onClick={(e) => open(e.currentTarget)}
    >
      <JobLabel value={current} limit={rosterLimit} />
      {changed && <History aria-hidden="true" size={14} />}
    </button>
  );
}

export function RoleHistory({
  member,
  anchor,
  close,
}: {
  member: Member;
  anchor: HTMLElement;
  close: () => void;
}) {
  const panel = useRef<HTMLDivElement>(null);
  useRoomPanel(panel, anchor, close);
  const stages = roleHistory(
    member.player.jobname || '',
    member.player.jobHistory,
  );
  const heading = stages.length > 1 ? '身份变化' : '当前身份';
  return (
    <div
      role="dialog"
      aria-label={heading + ' · #' + member.number + ' ' + member.name}
      tabIndex={-1}
      ref={panel}
      className="role-history panel"
    >
      <header>
        <History size={16} />
        <h2>{heading}</h2>
        <PlayerRef member={member} numbered size={23} />
        <button
          type="button"
          aria-label={'关闭' + heading}
          onClick={() => {
            close();
            anchor.focus({ preventScroll: true });
          }}
        >
          <X size={16} />
        </button>
      </header>
      <ol>
        {stages.map((value, i) => {
          const change =
            i > 0
              ? roleChange(roleName(stages[i - 1]), roleName(value))
              : undefined;
          return (
            <li key={i} title={value}>
              {change ? (
                <>
                  {change.removed.length > 0 && (
                    <div>
                      <b>解除</b>
                      <RoleLayers layers={change.removed} />
                    </div>
                  )}
                  {change.added.length > 0 && (
                    <div>
                      <b>获得</b>
                      <RoleLayers layers={change.added} />
                    </div>
                  )}
                </>
              ) : (
                <div>
                  <b>{i ? '变为' : stages.length > 1 ? '初始' : '当前'}</b>
                  <JobLabel value={value} />
                </div>
              )}
            </li>
          );
        })}
      </ol>
      <details>
        <summary>原始记录</summary>
        {stages.join(' → ')}
      </details>
    </div>
  );
}
