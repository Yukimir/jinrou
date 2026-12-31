import React from 'react';
import { MoonStar, ArrowDown } from 'lucide-react';
import { useI18n } from '../../i18n/react';

export function Headline({
  onSeeFeature,
}: {
  onSeeFeature: React.MouseEventHandler<HTMLAnchorElement>;
}) {
  const t = useI18n('top_client');
  return (
    <header className="welcome">
      <MoonStar size={38} />
      <div>
        <h1>{document.title}</h1>
        <p>{t('app.description')}</p>
      </div>
      <a href="/" className="no-jump" onClick={onSeeFeature}>
        {t('app.featuresLink')} <ArrowDown size={15} />
      </a>
    </header>
  );
}
