import { observer } from 'mobx-react-lite';
import * as React from 'react';
import { OneColor } from '../../../defs';
import { ColorBox, ColorState } from './color-box';
import { SampleTextWrapper } from './elements';
import { TranslationFunction } from '../../../i18n';

export interface IPropOneColorDisp {
  t: TranslationFunction;
  /**
   * name of this color setting.
   */
  name: string;
  /**
   * data of one color.
   */
  data: OneColor;
  /**
   * Whether text is shown in bold along with this color setting.
   */
  bold: boolean;
  /**
   * current focus in this disp.
   */
  currentFocus: 'color' | 'bg' | null;
  /**
   * Callback for focusing on one color box.
   */
  onFocus(type: 'color' | 'bg'): void;
  /**
   * Callback for changing color.
   */
  onColorChange(type: 'color' | 'bg', color: ColorState): void;
  /**
   * Callback for color is fixed.
   */
  onColorChangeComplete(type: 'color' | 'bg', color: ColorState): void;
}

export const OneColorDisp = observer(
  ({
    t,
    name,
    bold,
    currentFocus,
    onFocus,
    onColorChange,
    onColorChangeComplete,
    data: { color, bg },
  }: IPropOneColorDisp) => {
    return (
      <>
        <th>{t(`color.colorSetting.${name}`)}</th>
        <td>
          <ColorBox
            color={bg}
            label={t('color.backgroundColor')}
            showPicker={currentFocus === 'bg'}
            onFocus={() => onFocus('bg')}
            onColorChange={(value) => onColorChange('bg', value)}
            onColorChangeComplete={(value) =>
              onColorChangeComplete('bg', value)
            }
          />
          <ColorBox
            color={color}
            label={t('color.textColor')}
            showPicker={currentFocus === 'color'}
            onFocus={() => onFocus('color')}
            onColorChange={(value) => onColorChange('color', value)}
            onColorChangeComplete={(value) =>
              onColorChangeComplete('color', value)
            }
          />
          <SampleText color={color} bg={bg} bold={bold}>
            {t('color.sampleText')}
          </SampleText>
        </td>
      </>
    );
  },
);

const SampleText: React.FC<{
  children: React.ReactNode;
  color: string;
  bg: string;
  bold: boolean;
}> = ({ color, bg, bold, children }) => {
  const styleObject: React.CSSProperties = {
    color,
    backgroundColor: bg,
    fontWeight: bold ? 'bold' : 'normal',
  };
  return <SampleTextWrapper style={styleObject}>{children}</SampleTextWrapper>;
};
