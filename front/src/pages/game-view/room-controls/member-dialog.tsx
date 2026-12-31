import { useId, useState } from 'react';
import { RoomControlHandlers } from '../../../defs';
import { getKickList } from '../../../api/kick-manage';
import { Dialog } from '../../../dialog/components/base';
import { NoButton, YesButton } from '../../../dialog/components/parts';
import { showChecklistDialog } from '../../../dialog';
import { useI18n } from '../../../i18n/react';
import { PlayerRef, usePlayers } from '../players/focus';

// Keep the dialog in the room tree so that changes to the roster and
// player focus are live. Selecting a radio never changes the current focus.
export function MemberDialog({
  kind,
  roomid,
  handlers,
  close,
}: {
  kind: 'helper' | 'kick';
  roomid: number;
  handlers: RoomControlHandlers;
  close(): void;
}) {
  const t = useI18n('game_client');
  const { directory } = usePlayers();
  const kick = kind === 'kick';
  const ns = kick ? 'kick.' : 'room.helperDialog.';
  const [target, setTarget] = useState<string | undefined>(
    kick ? undefined : '',
  );
  const [noentry, setNoentry] = useState(false);
  const name = useId();
  const selected =
    target !== undefined &&
    (directory.byId.has(target) || (!kick && target === ''));
  function confirm() {
    if (!selected || target === undefined) return;
    if (kick) handlers.kick({ id: target, noentry });
    else handlers.helper(target || null);
    close();
  }
  async function manage() {
    close();
    const users = await showChecklistDialog({
      modal: true,
      title: t('kick.manager.title'),
      message: t('kick.manager.message'),
      empty: t('kick.manager.empty'),
      ok: t('kick.ok'),
      cancel: t('kick.cancel'),
      options: getKickList(roomid).then((ids) =>
        ids.map((id) => ({ id, label: id })),
      ),
    });
    if (users != null) handlers.kickRemove(users);
  }
  return (
    <Dialog
      modal
      title={t(ns + 'title')}
      message={t(ns + 'message')}
      onCancel={close}
      contents={() => (
        <div className="room-pick">
          {!kick && (
            <label>
              <input
                type="radio"
                name={name}
                checked={target === ''}
                onChange={() => setTarget('')}
              />{' '}
              {t('room.helperDialog.nohelper')}
            </label>
          )}
          {directory.members.map((member) => {
            const id = member.player.id;
            return (
              <div key={id} data-selected={id === target}>
                <PlayerRef member={member} numbered size={24} />
                <label>
                  <input
                    type="radio"
                    name={name}
                    value={id}
                    aria-label={'选择 #' + member.number + ' ' + member.name}
                    checked={id === target}
                    onChange={() => setTarget(id)}
                  />
                </label>
              </div>
            );
          })}
        </div>
      )}
      buttons={() => (
        <>
          {kick && (
            <label>
              <input
                type="checkbox"
                checked={noentry}
                onChange={(e) => setNoentry(e.currentTarget.checked)}
              />{' '}
              {t('kick.noentry')}
            </label>
          )}
          <NoButton type="button" onClick={close}>
            {t(ns + 'cancel')}
          </NoButton>
          <YesButton type="button" disabled={!selected} onClick={confirm}>
            {t(ns + 'ok')}
          </YesButton>
        </>
      )}
      afterButtons={
        kick
          ? () => (
              <button type="button" onClick={manage}>
                {t('kick.manager.title')}…
              </button>
            )
          : undefined
      }
    />
  );
}
