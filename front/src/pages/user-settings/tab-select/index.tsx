import { observer } from 'mobx-react-lite';
import { UserSettingsStore } from '../store';
import { useI18n } from '../../../i18n/react';
import { Wrapper } from './elements';
import { ActiveButton } from '../../../common/forms/button';
import { initTab } from '../logic/tab-init';
import { TabName } from '../defs/tabs';

export interface IPropTabSelect {
  store: UserSettingsStore;
}

const tabNames: Array<TabName> = ['phone', 'color'];

/**
 * Tab selection component.
 */
export const TabSelect = observer(({ store }: IPropTabSelect) => {
  const t = useI18n('user_settings_client');
  return (
    <Wrapper>
      {tabNames.map((tab) => {
        const pageName = t(`user_settings_client:${tab}.title`);
        return (
          <ActiveButton
            key={tab}
            onClick={() => store.setTab(initTab(tab))}
            active={store.tab.page === tab}
          >
            {pageName}
          </ActiveButton>
        );
      })}
    </Wrapper>
  );
});
