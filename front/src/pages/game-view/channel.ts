import type { CSSProperties } from 'react';
import { ColorProfile, defaultColorProfile1 } from '../../defs/color-profile';
import { themeStore } from '../../theme';
import type { Log } from './defs';
const profileAliases: Partial<Record<Log['mode'], keyof ColorProfile>> = {
  gm: 'gm1',
  gmreply: 'gm1',
  gmaudience: 'gm2',
  gmheaven: 'gm2',
  gmmonologue: 'gm2',
  'half-day': 'half_day',
  prepare: 'heaven',
  voteresult: 'day',
  emmaskill: 'skill',
  wolfskill: 'skill',
  eyeswolfskill: 'skill',
  draculaskill: 'skill',
};

// Retain explicit colour preferences while using the new palette for defaults.
export function modeStyle(mode: string): CSSProperties | undefined {
  const key =
    profileAliases[mode as Log['mode']] || (mode as keyof ColorProfile);
  const pair = themeStore.savedTheme.colorProfile.profile[key];
  const defaults = defaultColorProfile1.profile[key];
  if (
    !pair ||
    !defaults ||
    (pair.bg === defaults.bg && pair.color === defaults.color)
  )
    return;
  return {
    backgroundColor: pair.bg,
    color: pair.color,
    '--secondary': pair.color,
    '--muted': pair.color,
    '--channel-ink': pair.color,
    '--accent': pair.color,
    '--tint': pair.bg,
    '--surface': pair.bg,
  } as CSSProperties;
}
