import { CircleAlert, CircleCheck } from 'lucide-react';
import type { FormDesc, RoleInfo } from '../defs';

function requiredAbilities(forms: FormDesc[]) {
  let count = 0;
  let wolfAttack = false;
  for (const { type, formType } of forms) {
    if (formType !== 'required' || type === '_day' || type === 'Waiting')
      continue;
    // Both wolf roles share the same attack, even with several targets left.
    if (type === '_Werewolf') wolfAttack = true;
    else count++;
  }
  return count + (wolfAttack ? 1 : 0);
}

export function ActionStatus({
  night,
  roleInfo,
}: {
  night: boolean;
  roleInfo: RoleInfo | null;
}) {
  if (!roleInfo || roleInfo.dead) return null;
  const { forms = [], hasVoted } = roleInfo;
  const count = requiredAbilities(forms);
  const vote = forms.find((form) => form.type === '_day');
  // A missing ballot can also mean that voting hasn't opened yet.
  const showVote = !night && (hasVoted != null || !!vote);
  if (!count && !showVote) return null;
  return (
    <div className="action-status" role="status">
      {count > 0 && (
        <span className="required-abilities">
          {night ? '今晚' : '今天'}还有<b>{count}</b>个能力必须要使用
        </span>
      )}
      {showVote && (
        <span className="vote-status" data-voted={!!hasVoted}>
          {hasVoted ? (
            <>
              <CircleCheck size={15} /> 已经投票
            </>
          ) : (
            <>
              <CircleAlert size={15} /> 尚未投票
              {vote?.formType === 'optional' && <small>可不投</small>}
            </>
          )}
        </span>
      )}
    </div>
  );
}
