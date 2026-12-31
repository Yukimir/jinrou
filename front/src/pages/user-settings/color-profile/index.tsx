import { observer } from 'mobx-react-lite';
import { colorNames, sampleIsBold } from '../defs/color-profile';
import { OneColorDisp } from './one-color';
import {
  ColorsTable,
  WholeWrapper,
  MainTableWrapper,
  ProfileListWrapper,
} from './elements';
import { UserSettingsStore } from '../store';
import {
  requestFocusLogic,
  colorChangeLogic,
  startEditLogic,
  colorChangeCompleteLogic,
  deleteProfileLogic,
  useProfileLogic,
  newProfileLogic,
} from '../logic';
import { OneProfile } from './one-profile';
import { useI18n } from '../../../i18n/react';
import { ColorProfileData, defaultProfiles } from '../../../defs/color-profile';
import { themeStore } from '../../../theme';
import { Button } from '../../../common/forms/button';
import { ColorSettingTab } from '../defs/tabs';

export interface IPropColorProfileDisp {
  page: ColorSettingTab;
  store: UserSettingsStore;
}
export const ColorProfileDisp = observer(
  ({ store, page }: IPropColorProfileDisp) => {
    const t = useI18n('user_settings_client');
    const defaults = defaultProfiles.map((df, idx) => ({
      ...df,
      name: t('color.defaultProfile') + ' ' + (idx + 1),
    }));
    const profile = store.currentProfile;
    return (
      <WholeWrapper>
        <MainTableWrapper>
          <p>
            {page.editing ? t('color.editing') + '：' : null}
            {profile.name}
          </p>
          <ColorsTable>
            <tbody>
              {colorNames.map((name) => (
                <tr key={name}>
                  <OneColorDisp
                    t={t}
                    name={name}
                    data={profile.profile[name]}
                    bold={sampleIsBold[name]}
                    onFocus={(type) => requestFocusLogic(t, store, name, type)}
                    onColorChange={(type, value) =>
                      colorChangeLogic(store, name, type, value)
                    }
                    onColorChangeComplete={(type, value) =>
                      colorChangeCompleteLogic(store, name, type, value)
                    }
                    currentFocus={
                      page.colorFocus && page.colorFocus.key === name
                        ? page.colorFocus.type
                        : null
                    }
                  />
                </tr>
              ))}
            </tbody>
          </ColorsTable>
        </MainTableWrapper>
        <ProfileListWrapper>
          <p>
            {t('color.savedProfiles')}
            <Button onClick={() => newProfileLogic(t, store)}>
              {t('color.addButton')}
            </Button>
          </p>
          {store.savedColorProfiles == null
            ? t('loading')
            : store.savedColorProfiles
                .concat(defaults)
                .map((profile) => (
                  <OneProfile
                    t={t}
                    key={profile.id + profile.name}
                    profile={profile}
                    used={isProfileUsed(
                      themeStore.savedTheme.colorProfile,
                      profile,
                    )}
                    edited={
                      page.editing && store.currentProfile.id === profile.id
                    }
                    onEdit={(p) => startEditLogic(t, store, p)}
                    onDelete={(p) => deleteProfileLogic(t, store, p)}
                    onUse={(p) => useProfileLogic(store, p)}
                  />
                ))}
        </ProfileListWrapper>
      </WholeWrapper>
    );
  },
);
/**
 * Return whether given profile is used.
 */
function isProfileUsed(
  currentProfile: ColorProfileData,
  checkedProfile: ColorProfileData,
): boolean {
  if (checkedProfile.id != null) {
    return currentProfile.id === checkedProfile.id;
  }
  // if id is null (default profile), check all values.
  return (
    currentProfile.id == null &&
    colorNames.every(
      (key) =>
        currentProfile.profile[key].bg === checkedProfile.profile[key].bg &&
        currentProfile.profile[key].color === checkedProfile.profile[key].color,
    )
  );
}
