import { useEffect, useId, useLayoutEffect, useRef, useState } from 'react';
import { observer } from 'mobx-react-lite';
import { Check, Clock3, PauseCircle } from 'lucide-react';
import type { FormDesc, GameInfo, TimerInfo } from '../defs';
import { JobForms } from '../job-forms';
import { Timer } from '../job-info/timer';
import { Reports, reportEffect } from './reports';
import { ReportBody, headline } from './summary';
import { Scene } from './scene';
import { Duel, duelFor } from './duel';
import { DepartureScene } from './departure';
import { BloodWolfScene } from './blood-wolf';
import { EndingScene } from './ending';
import { WeaselReply, WeaselRequest } from './weasel';
import './settlement.css';
import './animation.css';

interface Props {
  reports: Reports;
  game: GameInfo;
  timer: TimerInfo;
  actions: FormDesc[];
  onSubmit(query: Record<string, string>): void | Promise<void>;
}

const timeout = 5000;

export const SettlementDialog = observer(function SettlementDialog({
  reports,
  game,
  actions,
  timer,
  onSubmit,
}: Props) {
  const request = actions.find(
    (form): form is WeaselRequest => form.type === '_weasel',
  );
  const acting = actions.length > 0;
  const report = reports.queue[0];
  const showing = acting || !!report;
  const id = request?.data.requestId ?? (acting ? 'aim' : report?.id);
  const [pinned, pin] = useState<string>();
  const [sending, setSending] = useState(false);
  const layer = useRef<HTMLDivElement>(null);
  const title = useId();

  // Keep server errors (in #dialogs-overlay) usable above this dialog.
  useLayoutEffect(() => {
    if (!showing) return;
    const root = layer.current!;
    const previous = document.activeElement;
    const background = [
      ...root.parentElement!.children,
      document.getElementById('site-header'),
    ].filter(
      (el): el is HTMLElement =>
        el instanceof HTMLElement && el !== root && !el.inert,
    );
    for (const el of background) el.inert = true;
    const overflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = 'hidden';
    return () => {
      document.documentElement.style.overflow = overflow;
      for (const el of background) el.inert = false;
      if (previous instanceof HTMLElement && previous.isConnected)
        previous.focus({ preventScroll: true });
    };
  }, [showing]);

  useLayoutEffect(() => {
    layer.current
      ?.querySelector<HTMLElement>('[role="dialog"]')
      ?.focus({ preventScroll: true });
  }, [id]);

  const automatic = !acting && !!report && pinned !== id;
  useEffect(() => {
    if (!automatic) return;
    const handle = window.setTimeout(() => reports.dismiss(id), timeout);
    return () => window.clearTimeout(handle);
  }, [reports, automatic, id, report]);

  if (!showing) return null;
  const engage = () => {
    if (automatic) pin(id);
  };
  const submit = async (query: Record<string, string>) => {
    if (sending) return;
    setSending(true);
    try {
      await onSubmit(query);
    } finally {
      setSending(false);
    }
  };

  if (request) {
    return (
      <div ref={layer} className="settlement-layer">
        <WeaselReply
          key={id}
          request={request}
          pending={actions.length}
          timer={timer}
          sending={sending}
          onSubmit={submit}
        />
      </div>
    );
  }
  const effect = acting ? 'aim' : reportEffect(report);
  const duel = !acting ? duelFor(report, effect) : undefined;
  const departure = !acting && report.kind === 'departure' ? report : null;
  const bloodWolf = !acting && report.kind === 'bloodWolf' ? report : null;
  const ending = !acting && report.kind === 'ending' ? report : null;
  const caption =
    effect === 'aim'
      ? {
          heading: '最后一枪',
          label: '第 ' + game.day + ' 天 · 限时行动',
          subtitle: '请选择射击目标，超时将由系统随机选择',
        }
      : effect === 'ending'
        ? null
        : headline(report, effect);
  return (
    <div
      ref={layer}
      className="settlement-layer"
      data-blood-mist={bloodWolf ? true : undefined}
      data-ending={ending?.outcome.scene}
      onPointerDownCapture={engage}
      onWheelCapture={engage}
      onKeyDownCapture={engage}
    >
      <section
        key={id}
        className="settlement"
        role="dialog"
        aria-modal="true"
        aria-labelledby={title}
        tabIndex={-1}
        data-effect={effect}
        data-duel={!!duel}
        data-wide={acting || !!report?.vote}
        onPointerMove={(event) => {
          if (event.movementX || event.movementY) engage();
        }}
      >
        {caption && !duel && !departure && !bloodWolf && (
          <header className="settlement-banner">
            <Scene effect={effect} />
            <div>
              <div className="settlement-label">{caption.label}</div>
              <h2 id={title}>{caption.heading}</h2>
              <div className="settlement-subtitle">{caption.subtitle}</div>
            </div>
          </header>
        )}
        {acting ? (
          <>
            <div className="shot-time">
              <strong>待开枪 · {actions.length} 项</strong>
              <Timer timer={timer} />
            </div>
            <div className="settlement-content">
              <fieldset disabled={sending} aria-busy={sending}>
                <JobForms forms={actions} onSubmit={submit} />
              </fieldset>
            </div>
          </>
        ) : (
          <>
            <div className="settlement-content" onScroll={engage} tabIndex={0}>
              {duel && <Duel id={title} day={report.day} duel={duel} />}
              {departure && caption && (
                <DepartureScene
                  id={title}
                  report={departure}
                  heading={caption.heading}
                />
              )}
              {bloodWolf && caption && (
                <BloodWolfScene
                  id={title}
                  wolf={bloodWolf.wolf}
                  day={bloodWolf.day}
                  heading={caption.heading}
                  subtitle={caption.subtitle}
                />
              )}
              {ending ? (
                <EndingScene id={title} report={ending} />
              ) : (
                <ReportBody
                  report={report}
                  effect={effect}
                  duel={!!duel}
                  finished={game.finished}
                />
              )}
            </div>
            <footer className="settlement-footer">
              {automatic ? (
                <span>
                  <Clock3 size={15} />5 秒后自动关闭
                </span>
              ) : (
                <span>
                  <PauseCircle size={15} />
                  已暂停自动关闭
                </span>
              )}
              {reports.queue.length > 1 && (
                <small>还有 {reports.queue.length - 1} 份</small>
              )}
              <button
                type="button"
                className="primary-button"
                onClick={() => reports.dismiss(id)}
              >
                <Check size={16} /> 确认
              </button>
              {automatic && (
                <i aria-hidden style={{ animationDuration: timeout + 'ms' }} />
              )}
            </footer>
          </>
        )}
      </section>
    </div>
  );
});
