import { Fragment } from 'react';
import { RoleDesc } from '../defs';
import { TranslationFunction } from '../../../i18n';
import { BookOpen } from 'lucide-react';

export function JobStatus({
  jobname,
  desc,
  t,
}: {
  jobname: string;
  desc: RoleDesc[];
  t: TranslationFunction;
}) {
  // Transformed roles can include history and hidden roles can have a
  // different display name. Keep that server text intact.
  const direct =
    desc.length > 0 && desc.map(({ name }) => name).join('×') === jobname;
  const links = desc.map(({ type, name }, i) => {
    const detail = t('jobinfo.detail', { job: name });
    return (
      <Fragment key={i}>
        {direct && i > 0 && <span className="job-combination">×</span>}
        <a
          href={'/manual/job/' + type + '?jobname=' + encodeURIComponent(name)}
          data-jobname={name}
          title={detail}
          aria-label={detail}
        >
          {direct ? name : desc.length === 1 ? t('jobinfo.detail_one') : detail}
          <BookOpen size={13} aria-hidden="true" />
        </a>
      </Fragment>
    );
  });
  return (
    <div className="job-name">
      <strong>{direct ? links : jobname}</strong>
      {!direct && links}
    </div>
  );
}
