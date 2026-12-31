import { LogVisibility } from '../defs';
import { useI18n } from '../../../i18n/react';

export function LogVisibilityControl({
  visibility,
  day,
  onUpdate,
}: {
  visibility: LogVisibility;
  day: number;
  onUpdate: (v: LogVisibility) => void;
}) {
  const t = useI18n('game_client');
  const dates = Array.from({ length: day }, (_, i) => i + 1);
  return (
    <div
      className="day-filter"
      role="group"
      aria-label={t('speak.logVisibility.description')}
    >
      {(['all', 'today'] as const).map((type) => (
        <button
          key={type}
          aria-pressed={visibility.type === type}
          onClick={() => onUpdate({ type })}
        >
          {t('speak.logVisibility.' + type)}
        </button>
      ))}
      {day > 0 && (
        <select
          value={visibility.type === 'one' ? visibility.day : ''}
          data-current={visibility.type === 'one'}
          aria-label={t('speak.logVisibility.onedayLabel')}
          onChange={(e) =>
            onUpdate({ type: 'one', day: Number(e.target.value) })
          }
        >
          <option value="" disabled>
            按天
          </option>
          {dates.map((d) => (
            <option key={d} value={d}>
              {t('speak.logVisibility.oneday', { day: d })}
            </option>
          ))}
        </select>
      )}
    </div>
  );
}
