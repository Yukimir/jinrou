import { WithSeparator } from '../../../util/with-separator';

import { RoleInfo, RolePeersInfo, RoleOtherPlayerInfo } from '../defs';

import { I18nInterp, TranslationFunction } from '../../../i18n';
import { JobStatus, JobLabel } from './job-status';
import { Eye, HeartPulse, Hourglass, Sword } from 'lucide-react';
import { useI18n } from '../../../i18n/react';
import { teamFields } from '../players/directory';
import { PlayerRef, usePlayers } from '../players/focus';
import { allElements } from '../../../util/all-elements';

/**
 * Keys of RolePeersInfo for use in JobInfo.
 */
const peers: Array<keyof RolePeersInfo> = allElements<keyof RolePeersInfo>()([
  'wolves',
  'peers',
  'madpeers',
  'foxes',
  'nobles',
  'queens',
  'spy2s',
  'friends',
  'cultmembers',
  'vampires',
  'twins',
  'myfans',
  'ravens',
  'hooligans',
  'draculas',
  'draculaBitten',
  'absolutewolves',
  'santaclauses',
  'loreleis',
  'bonds',
  'targets',
  'enemies',
  'spaceWerewolfImposters',
]);
/**
 * Keys of RoleOtherPlayerInfo for use in JobInfo.
 */
const otherPlayerKeys: Array<keyof RoleOtherPlayerInfo> = [
  'stalking',
  'dogOwner',
  'fanof',
];

export function JobInfo({ roleInfo }: { roleInfo: RoleInfo | null }) {
  const t = useI18n('game_client');
  const {
    directory: { self },
  } = usePlayers();
  if (!roleInfo)
    return (
      <section className="job-info panel">
        <h2>
          <Eye size={17} /> 观战中
        </h2>
      </section>
    );
  return (
    <section
      className="job-info panel"
      aria-label="我的身份"
      data-faction={roleInfo.myteam || undefined}
    >
      <h2 className="identity-row">
        <b className="identity-label">我是</b>
        <span className="identity-values">
          {self ? (
            <PlayerRef member={self} numbered size={24} className="job-owner" />
          ) : (
            <JobLabel value={roleInfo.jobname} />
          )}
          {!!roleInfo.forms?.length && (
            <small>{roleInfo.forms.length} 项可操作</small>
          )}
          {roleInfo.myteam && (
            <span className="identity-team">
              {t('roles:teamName.' + roleInfo.myteam)}
            </span>
          )}
        </span>
      </h2>
      <RoleInfoInner t={t} roleInfo={roleInfo} />
    </section>
  );
}

const RoleInfoInner = ({
  t,
  roleInfo,
}: {
  t: TranslationFunction;
  roleInfo: RoleInfo;
}) => {
  const { directory } = usePlayers();
  const desperate = roleInfo.myteam === 'DesperateHero';
  const allies = directory.members.filter((member) => member.teammate);
  const groups = (teamFields.get(roleInfo.myteam || '') ?? []).filter(
    (key) => roleInfo[key]?.length,
  );
  const {
    jobname,
    desc,
    win,
    quantumwerewolf_number,
    supporting,
    listenerNumber,
    gamblerStock,
    kamiCount,
    heroStatus,
  } = roleInfo;
  return (
    <>
      <div className="identity-row">
        <b className="identity-label">身份</b>
        <JobStatus t={t} jobname={jobname} desc={desc} />
      </div>
      {desperate && (
        <p className="identity-row">
          <b className="identity-label">目标</b>
          <span className="identity-values">独活或进入一对一即获胜</span>
        </p>
      )}
      {directory.self && !desperate && (
        <p className="identity-row">
          <b className="identity-label">同伴</b>
          <span className="identity-values">
            {allies.length === 0 && (
              <span className="no-allies">暂无已知同伴</span>
            )}
            {allies.map((member) => {
              const origins = groups.filter((key) =>
                roleInfo[key]?.some((peer) => peer.id === member.player.id),
              );
              return (
                <span
                  key={member.player.id}
                  className="ally"
                  title={origins
                    .map((key) =>
                      t('jobinfo.peers.' + key, { names: member.name }),
                    )
                    .join('，')}
                >
                  <PlayerRef member={member} numbered size={22} />
                  {origins.map(
                    (key) =>
                      (groups.length > 1 ||
                        [
                          'queens',
                          'absolutewolves',
                          'spy2s',
                          'madpeers',
                          'spaceWerewolfImposters',
                        ].includes(key)) && (
                        <small key={key}>
                          {t('jobinfo.peers.' + key, { names: '' })
                            .replace(/^同伴的/, '')
                            .trim()
                            .replace(/是$/, '')}
                        </small>
                      ),
                  )}
                </span>
              );
            })}
          </span>
        </p>
      )}
      {!!heroStatus?.relations.length && (
        <p className="identity-row">
          <b className="identity-label">关系</b>
          <span className="identity-values">
            {heroStatus.relations.join('、')}
            <small>仅计入对方判胜</small>
          </span>
        </p>
      )}
      {heroStatus && (
        <div className="identity-row hero-status" role="status">
          <b className="identity-label">能力</b>
          <div className="identity-values">
            <span data-required={desperate}>
              <Sword size={14} aria-hidden="true" />
              {desperate ? '每夜必须击杀 1 人' : '每夜可击杀 1 人'}
            </span>
            {heroStatus.life != null ? (
              <strong
                className="hero-life"
                data-low={heroStatus.life <= 1}
                title="每个黎明减 1 天，每次受致命伤减 1 天，其他人死亡加 1 天，亲手击杀除外。黄昏和黎明结算。"
              >
                <Hourglass size={14} aria-hidden="true" />
                寿命 {heroStatus.life} 天
              </strong>
            ) : heroStatus.woundDay != null ? (
              <strong className="hero-wound">
                <Hourglass size={14} aria-hidden="true" />
                致命伤 · 第 {heroStatus.woundDay} 天黎明死亡
              </strong>
            ) : (
              !desperate && (
                <span title="首次受致命伤后，延至后天黎明死亡。再次受击不改变期限。">
                  <HeartPulse size={14} aria-hidden="true" />
                  硬汉
                </span>
              )
            )}
          </div>
        </div>
      )}
      {supporting == null ? null : (
        <p>
          <I18nInterp ns="game_client" k="jobinfo.peers.supporting">
            {{
              name: (
                <b>
                  <PlayerRef
                    member={directory.resolve(supporting.id, supporting.name)}
                  >
                    {supporting.name}
                  </PlayerRef>
                </b>
              ),
              job: (
                <b>
                  <JobLabel value={supporting.supportingJob} />
                </b>
              ),
            }}
          </I18nInterp>
        </p>
      )}
      {/* Info of peers. */}
      {peers.map((key) => {
        // Leave additional relationships (e.g. targets, a dog owner or
        // a rival) visible even if the same player is also an ally.
        const group = roleInfo[key];
        const pls = groups.includes(key)
          ? group?.filter(
              (peer) =>
                peer.id !== directory.self?.player.id &&
                !directory.byId.get(peer.id)?.teammate,
            )
          : group;
        if (pls == null || pls.length === 0) {
          return null;
        }
        // If this field exists, list up name of players.
        const names = pls.map(({ id, name }, i) => (
          <b key={i}>
            <PlayerRef member={directory.resolve(id, name)} size={20} numbered>
              {name}
            </PlayerRef>
          </b>
        ));
        return (
          <p key={`peers-${key}`}>
            <I18nInterp ns="game_client" k={`jobinfo.peers.${key}`}>
              {{
                names: <WithSeparator separator="，">{names}</WithSeparator>,
              }}
            </I18nInterp>
          </p>
        );
      })}
      {otherPlayerKeys.map((key) => {
        const pl = roleInfo[key];
        if (pl == null) {
          return;
        }
        return (
          <p key={`otherPlayer-${key}`}>
            <I18nInterp ns="game_client" k={`jobinfo.peers.${key}`}>
              {{
                name: (
                  <PlayerRef member={directory.resolve(pl.id, pl.name)}>
                    {pl.name}
                  </PlayerRef>
                ),
              }}
            </I18nInterp>
          </p>
        );
      })}
      {/* Handling of special peer info. */}
      {quantumwerewolf_number == null ? null : (
        <p>
          <I18nInterp ns="game_client" k="jobinfo.peers.quantumwerewolfNumber">
            {{
              number: quantumwerewolf_number,
            }}
          </I18nInterp>
        </p>
      )}
      {listenerNumber == null ? null : (
        <p>
          <I18nInterp ns="game_client" k="jobinfo.peers.listenerNumber">
            {{
              number: listenerNumber,
            }}
          </I18nInterp>
        </p>
      )}
      {kamiCount != null && (
        <p>
          <I18nInterp ns="game_client" k="jobinfo.peers.kamiCount">
            {{ number: <strong>{kamiCount}</strong> }}
          </I18nInterp>
        </p>
      )}
      {gamblerStock == null ? null : (
        <p>
          <I18nInterp ns="game_client" k="jobinfo.peers.gamblerStock">
            {{
              number: gamblerStock,
            }}
          </I18nInterp>
        </p>
      )}
      {/* Victory or defeat. */}
      {win === true ? (
        <p>
          <I18nInterp ns="game_client" k="jobinfo.win" />
        </p>
      ) : win === false ? (
        <p>
          <I18nInterp ns="game_client" k="jobinfo.lose" />
        </p>
      ) : null}
    </>
  );
};
