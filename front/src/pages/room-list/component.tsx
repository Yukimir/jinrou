import { useRef, useEffect } from 'react';
import { Plus, ChevronLeft, ChevronRight } from 'lucide-react';
import { observer } from 'mobx-react-lite';
import { I18nProvider, i18n } from '../../i18n';
import { RoomListStore } from './store';
import { Room } from './room';

export interface IPropRoomList {
  i18n: i18n;
  store: RoomListStore;
  noLinks: boolean;
  onPageMove(dist: number): void;
}

export const RoomList = observer(
  ({ i18n, store, noLinks, onPageMove }: IPropRoomList) => {
    const heading = useRef<HTMLHeadingElement>(null);
    const t = i18n.getFixedT(i18n.language, 'rooms_client');
    const { rooms, page, mode, state } = store;
    useEffect(() => {
      const node = heading.current;
      if (node && node.getBoundingClientRect().top < 0) node.scrollIntoView();
    }, [page]);
    return (
      <I18nProvider i18n={i18n}>
        <section className="room-directory">
          <header>
            <h1 ref={heading}>{t('title')}</h1>
            {!noLinks && (
              <a className="primary-link" href="/newroom">
                <Plus size={17} />
                {t('link.newRoom')}
              </a>
            )}
          </header>
          <div className="directory-sheet">
            <nav aria-label="房间分类">
              {!noLinks &&
                (['', 'old', 'log'] as const).map((key) => (
                  <a
                    key={key}
                    aria-current={mode === key ? 'page' : undefined}
                    href={key ? '/rooms/' + key : '/rooms'}
                  >
                    {t('link.' + (key || 'new'))}
                  </a>
                ))}
              {state === 'loaded' && (rooms.length > 0 || page !== 0) && (
                <div>
                  <button
                    disabled={!store.prevAvailable}
                    aria-label={t('prevPageButton')}
                    onClick={() => onPageMove(-1)}
                  >
                    <ChevronLeft size={16} />
                  </button>
                  <span>{page + 1}</span>
                  <button
                    disabled={!store.nextAvailable}
                    aria-label={t('nextPageButton')}
                    onClick={() => onPageMove(1)}
                  >
                    <ChevronRight size={16} />
                  </button>
                </div>
              )}
            </nav>
            {state !== 'loaded' || !rooms.length ? (
              <p className="directory-message" role="status">
                {t(
                  state === 'loading'
                    ? 'loading'
                    : state === 'error'
                      ? 'loadFailed'
                      : 'noRoom',
                )}
              </p>
            ) : (
              rooms.map((room) => (
                <Room key={room.id} room={room} listMode={mode} />
              ))
            )}
          </div>
        </section>
      </I18nProvider>
    );
  },
);
