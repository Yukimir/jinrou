import { createRoot } from 'react-dom/client';
import { makeAutoObservable } from 'mobx';
import { Lobby, LobbyProps } from './component';

interface Visitor {
  userid: string;
  name: string;
}
interface Message {
  name?: string;
  comment: string;
  time?: number;
}
export class LobbyStore {
  players = new Map<string, Visitor>();
  messages: Message[] = [];
  constructor() {
    makeAutoObservable(this, {}, { autoBind: true });
  }
  enter(player: Visitor) {
    this.players.set(player.userid, player);
  }
  leave(player: Visitor) {
    this.players.delete(player.userid);
  }
  append(message: Message) {
    this.messages.unshift(message);
  }
  initialize({ players, logs }: { players: Visitor[]; logs: Message[] }) {
    this.players.clear();
    players.forEach(this.enter);
    this.messages = logs;
  }
}

export function place({
  node,
  ...props
}: Omit<LobbyProps, 'store'> & { node: HTMLElement }) {
  const store = new LobbyStore();
  const root = createRoot(node);
  root.render(<Lobby store={store} {...props} />);
  return { store, unmount: () => root.unmount() };
}
