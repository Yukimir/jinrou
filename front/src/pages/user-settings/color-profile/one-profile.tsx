import { ProfileWrapper, ProfileName } from './elements';
import { FontAwesomeIcon } from '../../../util/icon';
import { ColorProfileData } from '../../../defs/color-profile';
import { Button, ActiveButton } from '../../../common/forms/button';
import { TranslationFunction } from '../../../i18n';
import {
  ControlsHeader,
  ControlsMain,
} from '../../../common/forms/controls-wrapper';

export interface IPropOneProfile {
  t: TranslationFunction;
  profile: ColorProfileData;
  /**
   * Whether this profile is currently used.
   */
  used: boolean;
  /**
   * Whether this profile is currently edited.
   */
  edited: boolean;
  /**
   * Request an edit of this profile.
   */
  onEdit(profile: ColorProfileData): void;
  /**
   * Request a delete of this profile.
   */
  onDelete(profile: ColorProfileData): void;
  /**
   * Request a use of this profile.
   */
  onUse(profile: ColorProfileData): void;
}

export const OneProfile = ({
  t,
  profile,
  used,
  edited,
  onEdit,
  onDelete,
  onUse,
}: IPropOneProfile) => {
  const isDefaultProfile = profile.id == null;
  return (
    <ProfileWrapper defaultProfile={isDefaultProfile}>
      <ControlsHeader>
        <ProfileName>{profile.name}</ProfileName>
      </ControlsHeader>
      <ControlsMain>
        <ActiveButton
          active={used}
          disabled={used}
          onClick={() => onUse(profile)}
        >
          {used ? (
            <>
              <FontAwesomeIcon icon="check" />
              {t('color.usedButtonLabel')}
            </>
          ) : (
            t('color.useButton')
          )}
        </ActiveButton>
        <ActiveButton onClick={() => onEdit(profile)} active={edited}>
          <FontAwesomeIcon icon="pen" />
          {t('color.editButton')}
        </ActiveButton>
        <Button disabled={isDefaultProfile} onClick={() => onDelete(profile)}>
          <FontAwesomeIcon icon="trash-alt" />
          {t('color.deleteButton')}
        </Button>
      </ControlsMain>
    </ProfileWrapper>
  );
};
