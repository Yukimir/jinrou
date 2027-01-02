import React, {
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
} from 'react';
import { observer } from 'mobx-react-lite';
import {
  BookOpen,
  Drama,
  FlaskConical,
  LockKeyhole,
  Maximize2,
  Minimize2,
  Moon,
  Sun,
  Users,
  Skull,
  VenetianMask,
  X,
  Crosshair,
  MessageSquareText,
  Info,
} from 'lucide-react';
import { ThemeProvider } from '../../util/styled';
import { styleModeOf } from './logic/style-mode';
import { ActionStatus } from './job-info/action-status';
import { Timer } from './job-info/timer';
import { PlayerContext, PlayerRef } from './players/focus';
import { Member } from './players/directory';
import './room.css';
import { defaultColorProfile1 } from '../../defs/color-profile';
import { themeStore } from '../../theme';
import { I18nProvider, i18n } from '../../i18n';

import {
  RuleGroup,
  RoomControlHandlers,
  RoleCategoryDefinition,
} from '../../defs';
import {
  SpeakQuery,
  ReportFormConfig,
  ReportFormQuery,
  ShareButtonConfig,
} from './defs';
import { GameStore } from './store';
import { JobInfo } from './job-info';
import { SpeakForm } from './speak-form';
import { LogVisibilityControl } from './speak-form/log-visibility';
import { JobForms, isShot } from './job-forms';
import { Logs } from './logs';
import { ShowRule } from './rule';

import { Players } from './players';
import { RoomControls } from './room-controls';
import { GameFooter } from './footer';
import { SettlementDialog } from './settlement';

type TeamColors = Record<string, string | undefined>;

interface IPropGame {
  /**
   * i18n instance.
   */
  i18n: i18n;
  /**
   * ID of this room.
   */
  roomid: number;
  /**
   * store.
   */
  store: GameStore;
  /**
   * Definition of categories.
   */
  categories: RoleCategoryDefinition[];
  jobs?: string[];
  /**
   * Definition of rules.
   */
  ruleDefs: RuleGroup;
  /**
   * Definition of report forms.
   */
  reportForm: ReportFormConfig;
  /**
   * Config of share button.
   */
  shareButton: ShareButtonConfig;
  /**
   * Color of each team.
   */
  teamColors: TeamColors;
  /**
   * Handle a speak event.
   */
  onSpeak: (query: SpeakQuery) => void;
  /**
   * Handle a refuse revival event.
   */
  onRefuseRevival: () => void;
  /**
   * Handle a job query event.
   */
  onJobQuery: (query: Record<string, string>) => void | Promise<void>;
  /**
   * Handle a will update event.
   */
  onWillChange: (will: string) => void;
  /**
   * Handle a report form submit event.
   */
  onReportFormSubmit: (query: ReportFormQuery) => void;
  /**
   * Handlers of room prelude.
   */
  roomControlHandlers: RoomControlHandlers;
}

export const Game = observer(function Game({
  i18n,
  store,
  roomid,
  teamColors,
  ruleDefs,
  categories,
  jobs,
  roomControlHandlers,
  onJobQuery,
  onSpeak,
  onRefuseRevival,
  onWillChange,
  reportForm,
  shareButton,
  onReportFormSubmit,
}: IPropGame) {
  const {
    roomName,
    roomDetails,
    gameInfo,
    roleInfo,
    players,
    roomControls,
    rule,
    ruleOpen,
    speakState,
    logVisibility,
    directory,
    logPickup,
    timer,
  } = store;
  const { day, night, status } = gameInfo;
  const playing = status === 'playing';
  const mode = styleModeOf(roleInfo, gameInfo);
  const active = logPickup ? directory.byId.get(logPickup) : undefined;
  const toggle = useCallback(
    (member?: Member) => {
      const id = member?.player.id;
      store.update({ logPickup: id && store.logPickup !== id ? id : null });
    },
    [store],
  );
  const focus = useMemo(
    () => ({ directory, active, toggle }),
    [directory, active, toggle],
  );
  const user = themeStore.themeObject;
  const theme = useMemo(() => ({ user, teamColors }), [user, teamColors]);
  const roster = useRef<HTMLElement>(null);
  const sidebar = useRef<HTMLElement>(null);
  const chat = useRef<HTMLElement>(null);
  const rules = useRef<HTMLElement>(null);
  const { widePage } = speakState;
  const dead = players.filter((p) => p.dead).length;
  const sideOpen = playing || !!roleInfo || (rule && ruleOpen);
  const forms = playing ? (roleInfo?.forms ?? []) : [];
  const hunting = gameInfo.phase === 'hunter';
  const actions = forms.filter((form) =>
    hunting ? isShot(form) : form.type === '_weasel',
  );
  const sidebarForms = actions.length
    ? forms.filter((form) => !actions.includes(form))
    : forms;
  const chemical = rule?.rules.get('chemical') === 'on';
  const fixed = user.speakFormPosition === 'fixed';
  const phoneSize = {
    large: '16px',
    normal: '14px',
    small: '12px',
    'very-small': '11px',
  }[user.phoneFontSize];

  useLayoutEffect(() => {
    const content = document.getElementById('content');
    content?.classList.toggle('wide', widePage);
    document.body.dataset.phase = mode ?? 'finished';
    if (mode && user[mode].bg !== defaultColorProfile1.profile[mode].bg) {
      document.body.dataset.customBackground = '';
      document.body.style.setProperty('--paper', user[mode].bg);
    }
    return () => {
      content?.classList.remove('wide');
      delete document.body.dataset.phase;
      delete document.body.dataset.customBackground;
      document.body.style.removeProperty('--paper');
    };
  }, [widePage, mode, user]);
  useEffect(() => {
    if (!active && !ruleOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (
        e.key !== 'Escape' ||
        e.defaultPrevented ||
        e.isComposing ||
        document.querySelector('[role=dialog]')
      )
        return;
      if (active) toggle();
      else store.update({ ruleOpen: false });
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [active, ruleOpen, store, toggle]);
  // Clicking outside a control also clears focus in the gutters around
  // the room. Keep keyboard use, copying text and editing targets independent.
  useEffect(() => {
    if (!active) return;
    function onBackground(event: MouseEvent) {
      const target = event.target;
      if (
        event.defaultPrevented ||
        !(target instanceof Element) ||
        target.closest(
          'button,a,input,label,select,option,textarea,summary,.target-face,.guess-tag,[role=dialog],[role=option],[role=button],[contenteditable]',
        ) ||
        window.getSelection()?.toString()
      )
        return;
      toggle();
    }
    document.addEventListener('click', onBackground, true);
    return () => document.removeEventListener('click', onBackground, true);
  }, [active, toggle]);
  useEffect(() => {
    if (ruleOpen) rules.current?.scrollIntoView({ block: 'nearest' });
  }, [ruleOpen]);
  const toggleWide = () => {
    localStorage.setItem('widepage', String(!widePage));
    store.update({ speakState: { widePage: !widePage } });
  };

  return (
    <ThemeProvider theme={theme} mode={mode}>
      <I18nProvider i18n={i18n}>
        <PlayerContext.Provider value={focus}>
          <main
            className="game-room"
            style={{ '--phone-text': phoneSize } as React.CSSProperties}
            data-fixed={fixed}
            data-compact={!widePage}
          >
            <section ref={roster}>
              <header className="room-heading">
                <div className="room-title">
                  <h1 id="roomname">
                    {roomName}
                    {roomid > 0 && <small>#{roomid}</small>}
                  </h1>
                  {roomDetails.locked && (
                    <LockKeyhole size={15} aria-label="有密码" />
                  )}
                  {roomDetails.blind && (
                    <span
                      title={i18n.t(
                        roomDetails.blind === 'complete'
                          ? 'game_client:roominfo.blindComplete'
                          : 'game_client:roominfo.blind',
                      )}
                    >
                      <VenetianMask size={16} />
                      {roomDetails.blind === 'complete' ? '强匿名' : '匿名'}
                    </span>
                  )}
                  {roomDetails.theme && (
                    <span>
                      <Drama size={16} />
                      {roomDetails.theme}
                    </span>
                  )}
                  {chemical && (
                    <span className="chemical">
                      <FlaskConical size={15} />
                      炼成人狼
                    </span>
                  )}
                  {roomDetails.comment && (
                    <span title={roomDetails.comment}>
                      <Info size={15} />
                      {roomDetails.comment}
                    </span>
                  )}
                </div>
                {status === 'waiting' && (
                  <div className="room-stats">
                    <span>
                      <Users size={16} />
                      已加入 {players.length}
                      {roomDetails.capacity ? ' / ' + roomDetails.capacity : ''}
                    </span>
                    <span className="phase">募集中</span>
                  </div>
                )}
              </header>
              <Players
                key={JSON.stringify([roomid, store.selfId])}
                status={status}
                roomid={roomid}
                selfId={store.selfId || undefined}
                categories={categories}
                jobs={jobs}
                rule={status === 'waiting' ? undefined : rule}
                excludedNames={store.logs.excludedRoleNames}
              />
              {roomControls && (
                <div className="room-actions">
                  <RoomControls
                    t={i18n.t.bind(i18n)}
                    roomid={roomid}
                    handlers={roomControlHandlers}
                    roomControls={roomControls}
                  />
                </div>
              )}
            </section>
            <div
              className="room-workspace"
              data-side={!!sideOpen}
              data-multiple={sidebarForms.length > 1}
            >
              <section className="conversation" ref={chat}>
                <div className="composer panel" data-fixed={fixed}>
                  {status !== 'waiting' && (
                    <div className="room-stats">
                      <span className="alive">
                        <Users size={16} />
                        存活 <b>{players.length - dead}</b>
                      </span>
                      <span>
                        <Skull size={15} />
                        死亡 <b>{dead}</b>
                      </span>
                      <span className="phase" data-night={playing && night}>
                        {playing &&
                          (hunting ? (
                            <Crosshair size={16} />
                          ) : night ? (
                            <Moon size={16} />
                          ) : (
                            <Sun size={16} />
                          ))}
                        {playing
                          ? '第 ' +
                            day +
                            ' 天 · ' +
                            (hunting ? '猎枪行动' : night ? '夜晚' : '白天')
                          : '已结束'}
                      </span>
                      {playing && (
                        <div className="phase-deadline">
                          <ActionStatus night={night} roleInfo={roleInfo} />
                          <Timer timer={timer} />
                        </div>
                      )}
                    </div>
                  )}
                  <SpeakForm
                    store={store}
                    onSpeak={onSpeak}
                    onWillChange={onWillChange}
                    onRefuseRevival={onRefuseRevival}
                  />
                </div>
                <section className="panel timeline">
                  <header className="timeline-bar">
                    <h2>
                      <MessageSquareText size={17} /> 对局记录
                    </h2>
                    <LogVisibilityControl
                      visibility={logVisibility}
                      day={day}
                      onUpdate={(logVisibility) =>
                        store.update({ logVisibility })
                      }
                    />
                    <div className="tools">
                      {rule && (
                        <button
                          type="button"
                          aria-expanded={ruleOpen}
                          onClick={() => store.update({ ruleOpen: !ruleOpen })}
                        >
                          <BookOpen size={15} /> 规则
                        </button>
                      )}
                      <button
                        className="wide-toggle"
                        aria-pressed={widePage}
                        title={widePage ? '退出宽屏' : '宽屏'}
                        onClick={toggleWide}
                      >
                        {widePage ? (
                          <Minimize2 size={15} />
                        ) : (
                          <Maximize2 size={15} />
                        )}{' '}
                        {widePage ? '收窄' : '宽屏'}
                      </button>
                    </div>
                  </header>
                  {active && (
                    <div className="focus-strip" role="status">
                      <Crosshair size={16} /> 正在聚焦{' '}
                      <PlayerRef member={active} size={21} numbered />
                      <button type="button" onClick={() => toggle()}>
                        <X size={14} /> 取消聚焦
                      </button>
                    </div>
                  )}
                  <Logs
                    logs={store.logs}
                    visibility={logVisibility}
                    icons={store.icons}
                    rule={rule}
                  />
                </section>
                <GameFooter
                  reportForm={reportForm}
                  shareButton={shareButton}
                  roomName={roomName}
                  onSubmit={onReportFormSubmit}
                />
              </section>
              {sideOpen && (
                <aside ref={sidebar} className="room-sidebar">
                  {ruleOpen && rule && (
                    <section className="panel room-rules" ref={rules}>
                      <h2>
                        <BookOpen size={17} /> 房间规则
                        <button
                          type="button"
                          aria-label="关闭规则"
                          onClick={() => store.update({ ruleOpen: false })}
                        >
                          <X size={16} />
                        </button>
                      </h2>
                      <ShowRule
                        rule={rule}
                        categories={categories}
                        ruleDefs={ruleDefs}
                      />
                    </section>
                  )}
                  {(roleInfo || playing) && <JobInfo roleInfo={roleInfo} />}
                  {sidebarForms.length > 0 && (
                    <JobForms
                      key={day + String(night)}
                      forms={sidebarForms}
                      onSubmit={onJobQuery}
                    />
                  )}
                </aside>
              )}
            </div>
            <nav className="room-jumps" aria-label="房间定位">
              <button onClick={() => roster.current?.scrollIntoView()}>
                <Users size={16} /> 玩家
              </button>
              {sideOpen && (
                <button onClick={() => sidebar.current?.scrollIntoView()}>
                  <Crosshair size={16} /> 能力
                </button>
              )}
              <button
                onClick={() => {
                  chat.current?.scrollIntoView();
                  chat.current
                    ?.querySelector<HTMLElement>('.chat-field')
                    ?.focus();
                }}
              >
                <MessageSquareText size={16} /> 发言
              </button>
              {active && (
                <button
                  className="clear-focus"
                  type="button"
                  onClick={() => toggle()}
                  aria-label="取消聚焦"
                >
                  <X size={16} /> 取消聚焦
                </button>
              )}
            </nav>
            <SettlementDialog
              reports={store.reports}
              game={gameInfo}
              timer={timer}
              actions={actions}
              onSubmit={onJobQuery}
            />
          </main>
        </PlayerContext.Provider>
      </I18nProvider>
    </ThemeProvider>
  );
});
