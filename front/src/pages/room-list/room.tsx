import {
  Clock3,
  LockKeyhole,
  LockKeyholeOpen,
  MicOff,
  UserRound,
  Users,
  VenetianMask,
  Drama,
} from 'lucide-react';
import { observer } from 'mobx-react-lite';
import { RoomListMode } from './defs';
import { useI18n } from '../../i18n/react';
import { GetJobColorConsumer } from './get-job-color';
import { RoomInStore } from './store';

export const Room = observer(
  ({ room, listMode }: { room: RoomInStore; listMode: RoomListMode }) => {
    const t = useI18n('rooms_client');
    const {
      id,
      name,
      mode,
      gm,
      blind,
      theme,
      themeFullName,
      needpassword,
      watchspeak,
      players,
      number,
      made,
      owner,
      gameinfo,
      comment,
    } = room;
    const date = new Date(made);
    const Lock = listMode ? LockKeyholeOpen : LockKeyhole;
    return (
      <article className="directory-row">
        <span className="room-id">#{id}</span>
        <div>
          <a className="room-link" href={'/room/' + id}>
            {name}
          </a>
          <div className="room-tags">
            {needpassword && (
              <span title={t('game_client:roominfo.password')}>
                <Lock size={14} /> {t('game_client:roominfo.password')}
              </span>
            )}
            {gm && <span>{t('gm')}</span>}
            {blind && (
              <span
                title={t(
                  'game_client:roominfo.' +
                    (blind === 'complete' ? 'blindComplete' : 'blind'),
                )}
              >
                <VenetianMask size={15} />{' '}
                {blind === 'complete' ? '强匿名' : '匿名'}
              </span>
            )}
            {theme && (
              <span>
                <Drama size={15} />{' '}
                {themeFullName || t('game_client:roominfo.themeRemoved')}
              </span>
            )}
            {!watchspeak && (
              <span>
                <MicOff size={14} /> {t('game_client:roominfo.noWatchSpeak')}
              </span>
            )}
          </div>
          {comment && <p>{comment}</p>}
          {gameinfo && (
            <GetJobColorConsumer>
              {(color) => (
                <div>
                  {gameinfo.subtype &&
                    ['win', 'lose', 'draw'].includes(gameinfo.subtype) && (
                      <strong>{t('result.' + gameinfo.subtype)}　</strong>
                    )}
                  <span style={{ color: color(gameinfo.job) }}>■</span>{' '}
                  {t('roles:jobname.' + gameinfo.job)}
                </div>
              )}
            </GetJobColorConsumer>
          )}
        </div>
        <div className="directory-status">
          <strong data-status={mode}>{t('status.' + mode)}</strong>
          <span>
            <Users size={14} /> {players.length} / {number}
          </span>
        </div>
        <div className="directory-meta">
          <span title={t('ownerTitle')}>
            <UserRound size={14} />{' '}
            {owner ? (
              <a href={'/user/' + encodeURIComponent(owner.userid)}>
                {owner.name}
              </a>
            ) : (
              t('ownerHidden')
            )}
          </span>
          <time dateTime={date.toISOString()}>
            <Clock3 size={14} />{' '}
            {date.toLocaleString('zh-CN', { hour12: false })}
          </time>
        </div>
      </article>
    );
  },
);
