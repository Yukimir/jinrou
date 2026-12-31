import { Fragment, ReactNode } from 'react';
import { RoleDesc } from '../defs';
import { TranslationFunction } from '../../../i18n';
import { BookOpen } from 'lucide-react';
import { groupLayers, roleName, roleParts } from '../logic/role-name';

type LabelRenderer = (name: string) => ReactNode;

export function RoleLayers({
  layers,
  limit,
  render = (value) => value,
}: {
  layers: string[];
  limit?: number;
  render?: LabelRenderer;
}) {
  const groups = groupLayers(layers);
  const visible = groups.slice(0, limit);
  return (
    <>
      {visible.map(({ name, count }, i) => (
        <span key={i} className="role-layer" data-layer={name}>
          {render(name)}
          {count > 1 && ' ×' + count}
        </span>
      ))}
      {visible.length < groups.length && (
        <span className="role-layer">+{groups.length - visible.length}</span>
      )}
    </>
  );
}

export function JobLabel({
  value,
  limit,
  render = (name) => name,
}: {
  value: string;
  limit?: number;
  render?: LabelRenderer;
}) {
  const { base, layers } = roleName(value);
  return (
    <span className="role-label" title={value}>
      <span className="role-base">
        {roleParts(base).map((part, i) => (
          <Fragment key={i}>
            {i > 0 && <span className="job-combination">×</span>}
            {part.layers.length ? (
              <span className="role-part">
                {render(part.base)}
                <RoleLayers layers={part.layers} render={render} />
              </span>
            ) : (
              render(part.base)
            )}
          </Fragment>
        ))}
      </span>
      <RoleLayers layers={layers} limit={limit} render={render} />
    </span>
  );
}

export function JobStatus({
  jobname,
  desc = [],
  t,
}: {
  jobname: string;
  desc?: RoleDesc[];
  t: TranslationFunction;
}) {
  // Link only names explicitly visible to this viewer. A masked role can
  // have a different display name from the one shown in the final replay.
  const { base, layers } = roleName(jobname);
  const visible = new Set([
    ...layers,
    ...roleParts(base).flatMap((part) => [part.base, ...part.layers]),
  ]);
  function link({ type, name }: RoleDesc, caption: string) {
    const detail = t('jobinfo.detail', { job: name });
    return (
      <a
        href={'/manual/job/' + type + '?jobname=' + encodeURIComponent(name)}
        data-jobname={name}
        title={detail}
        aria-label={detail}
      >
        {caption}
        <BookOpen size={13} aria-hidden="true" />
      </a>
    );
  }
  function nameLink(name: string) {
    const description = desc.find((d) => d.name === name);
    return description ? link(description, name) : name;
  }
  return (
    <div className="job-name">
      <JobLabel value={jobname} render={nameLink} />
      {desc.map(
        (d, i) =>
          !visible.has(d.name) && (
            <Fragment key={i}>
              {link(
                d,
                desc.length === 1
                  ? t('jobinfo.detail_one')
                  : t('jobinfo.detail', { job: d.name }),
              )}
            </Fragment>
          ),
      )}
    </div>
  );
}
