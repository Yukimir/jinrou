import * as React from 'react';
import { ActiveButton, IPropButton } from './button';
import { FontAwesomeIcon } from '../../util/icon';

/**
 * Button which is a checkbox.
 */
export const CheckButton: React.FC<
  {
    checked: boolean;
    children?: React.ReactNode;
    onChange(value: boolean): void;
  } & IPropButton
> = ({ checked, onChange, children, slim }) => (
  <ActiveButton
    onClick={() => onChange(!checked)}
    role="checkbox"
    aria-checked={checked}
    active={checked}
    slim={slim}
  >
    {checked ? <FontAwesomeIcon icon="check" /> : null}
    {children}
  </ActiveButton>
);
