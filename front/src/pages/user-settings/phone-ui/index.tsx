import { UserSettingsStore } from '../store';
import { themeStore } from '../../../theme';
import { observer } from 'mobx-react';
import { useI18n } from '../../../i18n/react';
import { Controls } from '../../../common/forms/controls-wrapper';
import { Wrapper } from './elements';
import { RadioButtons } from '../../../common/forms/radio';
import { PhoneUITab } from '../defs/tabs';

export interface IPropPhoneUIDisp {
  page: PhoneUITab;
  store: UserSettingsStore;
}

export const PhoneUIDisp = observer(({ store }: IPropPhoneUIDisp) => {
  const t = useI18n('user_settings_client');
  const handlers = {
    onUIUseChange: (value: string) => {
      const use = value === 'yes';
      themeStore.update({
        phoneUI: {
          ...themeStore.savedTheme.phoneUI,
          use,
        },
      });
      themeStore.saveToStorage();
      store.onChangePhoneUI(use);
    },
    onFontSizeChange: (value: string) => {
      themeStore.update({
        phoneUI: {
          ...themeStore.savedTheme.phoneUI,
          fontSize: value as any,
        },
      });
      themeStore.saveToStorage();
    },
    onSpeakFormPositionChange: (value: string) => {
      themeStore.update({
        phoneUI: {
          ...themeStore.savedTheme.phoneUI,
          speakFormPosition: value as any,
        },
      });
      themeStore.saveToStorage();
    },
  };
  return (
    <Wrapper>
      <Controls title={t('phone.ui.title')}>
        <RadioButtons
          current={themeStore.savedTheme.phoneUI.use ? 'yes' : 'no'}
          options={[
            {
              value: 'yes',
              label: t('phone.ui.yes'),
            },
            {
              value: 'no',
              label: t('phone.ui.no'),
            },
          ]}
          onChange={handlers.onUIUseChange}
        />
      </Controls>
      <Controls
        title={t('phone.fontSize.title')}
        description={t('phone.fontSize.description')}
      >
        <RadioButtons
          current={themeStore.savedTheme.phoneUI.fontSize}
          options={['large', 'normal', 'small', 'very-small'].map((value) => ({
            value,
            label: t(`phone.fontSize.${value}`),
          }))}
          onChange={handlers.onFontSizeChange}
        />
      </Controls>
      <Controls
        title={t('phone.speakFormPosition.title')}
        description={t('phone.speakFormPosition.description')}
      >
        <RadioButtons
          current={themeStore.savedTheme.phoneUI.speakFormPosition}
          options={['normal', 'fixed'].map((value) => ({
            value,
            label: t(`phone.speakFormPosition.${value}`),
          }))}
          onChange={handlers.onSpeakFormPositionChange}
        />
      </Controls>
    </Wrapper>
  );
});
