import { createRoot } from 'react-dom/client';
import {
  BookOpen,
  CircleHelp,
  CircleUserRound,
  DoorOpen,
  Home,
  LogIn,
  MessagesSquare,
  Settings,
} from 'lucide-react';
import labels from '../../../language/ja/view.yaml';

interface State {
  user: string | null;
  path: string;
  modes: Array<{ name: string; url: string }>;
}
const pages = [
  ['/rooms', labels.rooms, DoorOpen],
  ['/lobby', labels.lobby, MessagesSquare],
  ['/manual', labels.manual, BookOpen],
  ['/backdoor/home', labels.home, Home],
  ['/manual/about', labels.about, CircleHelp],
] as const;

function Navigation({ name, path, modes, user }: State & { name: string }) {
  const active =
    path.startsWith('/room/') ||
    path === '/newroom' ||
    path.startsWith('/rooms/')
      ? '/rooms'
      : path.startsWith('/manual/') && path !== '/manual/about'
        ? '/manual'
        : path;
  return (
    <div className="site-bar">
      <a className="site-logo" href={user ? '/my' : '/'}>
        <svg viewBox="0 0 40 40" width="34" height="34" aria-hidden="true">
          <path fill="#f8cc77" d="M30 3a17 17 0 1 0 6.5 26A16 16 0 0 1 30 3Z" />
          <path
            fill="currentColor"
            d="m13 16 7 4 4-2 4 1 5-6-1 10 5 4-8 3-5 7-7-8-4-5Zm6 8 2 3 3 .5-1-2Zm11 0-3 1.5-.5 2 3-1Z"
            fillRule="evenodd"
          />
          <path
            fill="#f8cc77"
            d="m34 0 1.4 4.6L40 6l-4.6 1.4L34 12l-1.4-4.6L28 6l4.6-1.4Z"
          />
        </svg>
        {name}
      </a>
      <nav aria-label="主导航">
        {pages.map(([url, label, Icon]) => (
          <a
            key={url}
            href={url}
            aria-current={active === url ? 'page' : undefined}
          >
            <Icon size={16} />
            {label}
          </a>
        ))}
        {modes
          .filter((mode) => !location.href.startsWith(mode.url))
          .map((mode) => (
            <a key={mode.url} href={mode.url} className="mode-change-link">
              前往 {mode.name}
            </a>
          ))}
      </nav>
      <div className="site-actions">
        <a
          href={user ? '/my' : '/'}
          title={user ? labels.mypage : '登录'}
          aria-current={active === '/my' ? 'page' : undefined}
        >
          {user ? <CircleUserRound size={18} /> : <LogIn size={16} />}
          <span>{user || '登录'}</span>
        </a>
        <a
          href="/my/settings"
          title={labels.settings}
          aria-label={labels.settings}
          aria-current={active === '/my/settings' ? 'page' : undefined}
        >
          <Settings size={17} />
        </a>
      </div>
    </div>
  );
}

// The SocketStream router remains responsible for login and page transitions.
export function mountNavigation(node: HTMLElement) {
  const root = createRoot(node);
  let state: State = { user: null, path: location.pathname, modes: [] };
  const name = node.dataset.name || document.title;
  function update(patch: Partial<State>) {
    state = { ...state, ...patch };
    root.render(<Navigation name={name} {...state} />);
  }
  update({});
  return update;
}
