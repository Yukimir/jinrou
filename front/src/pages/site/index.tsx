import { createRoot } from 'react-dom/client';
import { ComponentProps, FormEvent, useState } from 'react';
import { I18nProvider, i18n } from '../../i18n';
import { PlayerPage, Stats } from './statistics';
import { Manual, CastList, Casting } from './reference';
import { Admin } from './admin';
import './site-pages.css';

interface ResetProps {
  onReset(
    query: Record<string, string>,
  ): Promise<{ info?: string; error?: string }>;
}

function Reset({ onReset }: ResetProps) {
  const [notice, setNotice] = useState<{ info?: string; error?: string }>({});
  const [busy, setBusy] = useState(false);
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    if (busy) return;
    const details = Object.fromEntries(new FormData(form)) as Record<
      string,
      string
    >;
    if (details.newpass !== details.newpass2) {
      setNotice({ error: '两次输入的密码不一致。' });
      return;
    }
    setBusy(true);
    try {
      const result = await onReset(details);
      setNotice(result);
      if (result.info) form.reset();
    } finally {
      setBusy(false);
    }
  }
  return (
    <section className="common-sheet reset-page">
      <h1>重置密码</h1>
      <p>请填写账号和绑定的邮箱，提交后按邮件中的提示操作。</p>
      <form onSubmit={submit}>
        <label>
          账号
          <input
            type="text"
            name="userid"
            autoComplete="username"
            required
            pattern="[a-zA-Z0-9_]+"
          />
        </label>
        <label>
          邮箱
          <input type="email" name="mail" autoComplete="email" required />
        </label>
        <label>
          新密码
          <input
            type="password"
            name="newpass"
            autoComplete="new-password"
            required
          />
        </label>
        <label>
          确认新密码
          <input
            type="password"
            name="newpass2"
            autoComplete="new-password"
            required
          />
        </label>
        <button className="primary-button" disabled={busy}>
          下一步
        </button>
        <p role="status" className={notice.error ? 'error' : ''}>
          {notice.error || notice.info}
        </p>
        <a href="/">返回登录</a>
      </form>
    </section>
  );
}

type Page =
  | ({ kind: 'player' } & ComponentProps<typeof PlayerPage>)
  | ({ kind: 'stats' } & ComponentProps<typeof Stats>)
  | ({ kind: 'reset' } & ResetProps)
  | ({ kind: 'manual' } & ComponentProps<typeof Manual>)
  | ({ kind: 'castlist' } & ComponentProps<typeof CastList>)
  | ({ kind: 'casting' } & ComponentProps<typeof Casting>)
  | ({ kind: 'admin' } & ComponentProps<typeof Admin>)
  | { kind: 'logs' };

function Content(page: Page) {
  switch (page.kind) {
    case 'player':
      return <PlayerPage {...page} />;
    case 'stats':
      return <Stats {...page} />;
    case 'reset':
      return <Reset {...page} />;
    case 'castlist':
      return <CastList {...page} />;
    case 'casting':
      return <Casting {...page} />;
    case 'manual':
      return <Manual {...page} />;
    case 'admin':
      return <Admin {...page} />;
    // The original search endpoint is disabled. Keep the live archive accessible.
    case 'logs':
      return (
        <section className="common-sheet">
          <h1>历史检索</h1>
          <p>历史检索暂未开放，可在已结束的房间中查看对局记录。</p>
          <a className="primary-link" href="/rooms/log">
            浏览已结束的房间
          </a>
        </section>
      );
  }
}

export function place(node: HTMLElement, i18n: i18n, page: Page) {
  const root = createRoot(node);
  root.render(
    <I18nProvider i18n={i18n}>
      <Content {...page} />
    </I18nProvider>,
  );
  return { unmount: () => root.unmount() };
}
