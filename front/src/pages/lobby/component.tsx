import { useState } from 'react';
import { observer } from 'mobx-react-lite';
import { Send, Users } from 'lucide-react';
import { i18n, I18nProvider } from '../../i18n';
import { ReportFormConfig, ReportFormQuery } from '../game-view/defs';
import { ReportForm } from '../game-view/footer/report-form';
import type { LobbyStore } from './place';
import { LinkedText } from '../../common/linked-text';

export interface LobbyProps {
  i18n: i18n;
  store: LobbyStore;
  reportForm: ReportFormConfig;
  onSay(comment: string): void;
  onReportFormSubmit(query: ReportFormQuery): void;
}
export const Lobby = observer(
  ({ i18n, store, onSay, reportForm, onReportFormSubmit }: LobbyProps) => {
    const [open, setOpen] = useState(false);
    const [value, setValue] = useState('');
    return (
      <I18nProvider i18n={i18n}>
        <h1>休息室</h1>
        <div className="common-sheet lobby-chat">
          <div>
            <Users size={17} /> 在线 {store.players.size}
            {Array.from(store.players.values(), (p) => (
              <a key={p.userid} href={'/user/' + encodeURIComponent(p.userid)}>
                {p.name}
              </a>
            ))}
          </div>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (value.trim()) {
                onSay(value);
                setValue('');
              }
            }}
          >
            <input
              type="text"
              aria-label="发言内容"
              placeholder="和大家聊聊…"
              required
              value={value}
              onChange={(e) => setValue(e.target.value)}
            />
            <button className="primary-button">
              <Send size={16} /> 发言
            </button>
          </form>
          {store.messages.map((m, i) => (
            <article key={store.messages.length - i}>
              <b>{m.name}</b>
              <span>
                <LinkedText text={m.comment} />
              </span>
              {m.time && (
                <time title={new Date(m.time).toLocaleString()}>
                  {new Date(m.time).toTimeString().slice(0, 8)}
                </time>
              )}
            </article>
          ))}
        </div>
        {reportForm.enable && (
          <>
            <button type="button" onClick={() => setOpen(!open)}>
              {i18n.t('game_client:reportForm.title')}
            </button>
            <ReportForm
              open={open}
              reportForm={reportForm}
              onSubmit={(q) => {
                setOpen(false);
                onReportFormSubmit(q);
              }}
            />
          </>
        )}
      </I18nProvider>
    );
  },
);
