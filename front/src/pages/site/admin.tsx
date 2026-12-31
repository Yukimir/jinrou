import { FormEvent, useState } from 'react';
import { showConfirmDialog } from '../../dialog';

interface Ban {
  id?: string;
  userid: string | string[];
  ip: string | string[];
  expires?: number;
  types?: string[];
  reason?: string;
  forgiveDate?: number;
}
interface News {
  _id: string;
  time: string;
  message: string;
}
type Fields = Record<string, string | number>;
type Reply = { error?: string; result?: string; file?: string };
interface Actions {
  register(input: Fields): Promise<string | null>;
  getBlacklist(
    input: Fields,
  ): Promise<Reply & { docs: Ban[]; page: number; total: number }>;
  getNews(input: Fields): Promise<Reply & { docs: News[] }>;
  addBlacklist(input: Fields): Promise<Reply | null>;
  removeBlacklist(input: Fields): Promise<string | null>;
  restoreBlacklist(input: Fields): Promise<string | null>;
  spreadGrandalert(input: Fields): Promise<Reply | null>;
  dataExport(input: Fields): Promise<Reply>;
  doCommand(input: Fields): Promise<Reply>;
  update(): Promise<Reply>;
  end(): void;
  addNews(input: Fields): Promise<Reply | null>;
}
const tabs = {
  blacklist: '黑名单管理',
  grandalert: '全体告知',
  dataexport: '数据库导出',
  update: '更新',
  news: '通知管理',
};
type Tab = keyof typeof tabs;
function fields(form: HTMLFormElement): Fields {
  return Object.fromEntries(new FormData(form)) as Record<string, string>;
}
function check(result?: Reply | null | string) {
  if (typeof result === 'string') throw new Error(result);
  if (result?.error) throw new Error(result.error);
}
const list = (value: string[] | string) =>
  Array.isArray(value) ? value.join('、') : value;

export function Admin({ actions }: { actions: Actions }) {
  const [loggedIn, setLoggedIn] = useState(false);
  const [tab, setTab] = useState<Tab>();
  const [page, setPage] = useState(0);
  const [total, setTotal] = useState(0);
  const [bans, setBans] = useState<Ban[]>([]);
  const [news, setNews] = useState<News[]>([]);
  const [error, setError] = useState('');
  const [feedback, setFeedback] = useState('');
  const [busy, setBusy] = useState(false);
  async function run(operation: () => Promise<void>) {
    if (busy) return;
    setBusy(true);
    setFeedback('');
    setError('');
    try {
      await operation();
    } catch (e) {
      setError(String(e));
    } finally {
      setBusy(false);
    }
  }
  async function refresh(key: Tab, current = page) {
    if (key === 'blacklist') {
      const result = await actions.getBlacklist({ page: current });
      check(result);
      setPage(result.page);
      setTotal(result.total);
      setBans(result.docs);
    }
    if (key === 'news') {
      const result = await actions.getNews({ num: 10 });
      check(result);
      setNews(result.docs);
    }
    setTab(key);
  }
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = fields(form);
    run(async () => {
      if (!loggedIn) {
        check(await actions.register(data));
        setLoggedIn(true);
        return;
      }
      switch (tab) {
        case 'blacklist':
          check(await actions.addBlacklist(data));
          break;
        case 'news':
          check(await actions.addNews(data));
          break;
        case 'grandalert':
          check(await actions.spreadGrandalert(data));
          break;
        case 'dataexport': {
          const result = await (data.command
            ? actions.doCommand(data)
            : actions.dataExport(data));
          check(result);
          setFeedback(result.result || '');
          if (result.file?.startsWith('/dump/'))
            window.open(result.file, '_blank', 'noopener');
          return;
        }
        case 'update': {
          const result = await actions.update();
          check(result);
          setFeedback(result.result || '');
          if (
            await showConfirmDialog({
              modal: true,
              title: '管理界面',
              message: '要停止人狼服务器吗？',
              yes: '停止',
              no: '取消',
            })
          )
            actions.end();
          return;
        }
        default:
          return;
      }
      form.reset();
      setFeedback('已提交。');
      await refresh(tab);
    });
  }
  if (!loggedIn)
    return (
      <section className="common-sheet reset-page">
        <h1>管理界面</h1>
        <form onSubmit={submit}>
          <label>
            管理密码
            <input
              name="password"
              type="password"
              autoComplete="current-password"
              required
            />
          </label>
          <button className="primary-button" disabled={busy}>
            进入管理界面
          </button>
          {error && (
            <p className="error" role="alert">
              {error}
            </p>
          )}
        </form>
      </section>
    );
  return (
    <section className="common-sheet admin-page">
      <h1>管理界面</h1>
      <nav>
        {(Object.keys(tabs) as Tab[]).map((key) => (
          <button
            key={key}
            disabled={busy}
            aria-pressed={tab === key}
            onClick={() => run(() => refresh(key))}
          >
            {tabs[key]}
          </button>
        ))}
      </nav>
      {error && (
        <p role="alert" className="error">
          {error}
        </p>
      )}
      {feedback && <pre role="status">{feedback}</pre>}
      {tab && (
        <form key={tab} onSubmit={submit}>
          {tab === 'blacklist' && (
            <>
              <table>
                <thead>
                  <tr>
                    {[
                      '账号',
                      'IP 地址',
                      '期限',
                      '禁止项目',
                      '理由',
                      '操作',
                    ].map((label) => (
                      <th key={label}>{label}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {bans.map((ban, i) => (
                    <tr key={ban.id || i}>
                      <td>{list(ban.userid)}</td>
                      <td>{list(ban.ip)}</td>
                      <td>
                        {ban.expires
                          ? new Date(ban.expires).toLocaleString()
                          : '无期限'}
                      </td>
                      <td>{ban.types?.join('、')}</td>
                      <td>{ban.reason}</td>
                      <td>
                        {!ban.id ? (
                          '不可解除'
                        ) : (
                          <button
                            type="button"
                            disabled={busy}
                            onClick={() =>
                              run(async () => {
                                const change = ban.forgiveDate
                                  ? actions.restoreBlacklist
                                  : actions.removeBlacklist;
                                check(await change({ id: ban.id! }));
                                await refresh('blacklist');
                              })
                            }
                          >
                            {ban.forgiveDate ? '重新设定' : '解除'}
                          </button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <nav>
                <button
                  type="button"
                  disabled={busy || !page}
                  onClick={() => run(() => refresh('blacklist', page - 1))}
                >
                  上一页
                </button>
                {page + 1} / {Math.max(total, 1)}
                <button
                  type="button"
                  disabled={busy || page + 1 >= total}
                  onClick={() => run(() => refresh('blacklist', page + 1))}
                >
                  下一页
                </button>
              </nav>
              <h2>新建黑名单</h2>
              <label>
                账号 <input type="text" name="userid" required />
              </label>
              <div>
                <label>
                  <input
                    type="radio"
                    name="expire"
                    value="forever"
                    defaultChecked
                  />
                  无期限
                </label>
                <label>
                  <input type="radio" name="expire" value="some" />
                  指定期限
                </label>
                <label>
                  <input type="number" name="month" min="0" defaultValue={0} />{' '}
                  月
                </label>
                <label>
                  <input type="number" name="day" min="0" defaultValue={0} /> 天
                </label>
              </div>
              <div>
                禁止项目
                {Object.entries({
                  create_account: '账号注册',
                  lobby_say: '聊天室发言',
                  watch_say: '观战发言',
                  play: '参加游戏',
                }).map(([name, label]) => (
                  <label key={name}>
                    <input type="checkbox" name={name} defaultChecked />
                    {label}
                  </label>
                ))}
              </div>
              <label>
                理由 <input type="text" name="reason" />
              </label>
            </>
          )}
          {tab === 'grandalert' && (
            <>
              <label>
                标题 <input type="text" name="title" defaultValue="通知" />
              </label>
              <label>
                内容 <input type="text" name="message" required />
              </label>
              <div>
                <label>
                  <input type="checkbox" name="system" defaultChecked />
                  站内
                </label>
                <label>
                  <input type="checkbox" name="twitter" />
                  Twitter
                </label>
              </div>
            </>
          )}
          {tab === 'news' && (
            <>
              <table>
                <thead>
                  <tr>
                    <th>编号</th>
                    <th>时间</th>
                    <th>内容</th>
                  </tr>
                </thead>
                <tbody>
                  {news.map((item) => (
                    <tr key={item._id}>
                      <td>{item._id}</td>
                      <td>{new Date(item.time).toLocaleString()}</td>
                      <td>{item.message}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <label>
                新建通知 <input type="text" name="message" required />
              </label>
            </>
          )}
          {tab === 'dataexport' && (
            <>
              <label>
                密码{' '}
                <input
                  name="pass"
                  type="password"
                  required
                  autoComplete="off"
                />
              </label>
              <label>
                命令 <input name="command" type="text" autoComplete="off" />
              </label>
            </>
          )}
          <button className="primary-button" disabled={busy}>
            {tab === 'update' ? '更新' : tab === 'grandalert' ? '发送' : '提交'}
          </button>
        </form>
      )}
    </section>
  );
}
