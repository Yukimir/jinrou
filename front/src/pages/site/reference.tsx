import { useEffect, useMemo, useState } from 'react';
import { createPortal } from 'react-dom';
import { Search } from 'lucide-react';
import { roleTeam } from '../../common/role-team';
import { loadRoleManual } from '../../manual';
import { useI18n } from '../../i18n/react';

// Only trusted, server-rendered manual pages and the bundled role templates
// can supply HTML here. Chat, player names and form values use React text.
export function Manual({ html, jobs }: { html: string; jobs: string[] }) {
  const [holder, setHolder] = useState<HTMLDivElement | null>(null);
  const [list, setList] = useState<HTMLElement | null>(null);
  const markup = useMemo(() => ({ __html: html }), [html]);
  useEffect(() => {
    if (!holder) return;
    const count = holder.querySelector('#number_of_jobs');
    if (count) count.textContent = String(jobs.length);
    setList(holder.querySelector<HTMLElement>('#joblist_main'));
  }, [holder, html, jobs]);
  return (
    <>
      <div ref={setHolder} dangerouslySetInnerHTML={markup} />
      {list && createPortal(<JobIndex jobs={jobs} />, list)}
    </>
  );
}

function JobIndex({ jobs }: { jobs: string[] }) {
  const t = useI18n('roles');
  const [query, setQuery] = useState('');
  const [entries, setEntries] = useState<Array<{ job: string; body: string }>>(
    [],
  );
  useEffect(() => {
    let disposed = false;
    Promise.all(
      jobs.map(async (job) => {
        try {
          return { job, body: (await loadRoleManual(job))() };
        } catch {
          return { job, body: '' };
        }
      }),
    ).then((result) => {
      if (!disposed) setEntries(result);
    });
    return () => {
      disposed = true;
    };
  }, [jobs]);
  const filtered = entries.filter(({ job }) =>
    (t('jobname.' + job) + ' ' + job + ' ' + t('teamName.' + roleTeam(job)))
      .toLowerCase()
      .includes(query.trim().toLowerCase()),
  );
  return (
    <>
      <label className="job-filter">
        <Search size={17} />
        <input
          type="search"
          placeholder="搜索职业"
          aria-label="搜索职业"
          value={query}
          onChange={(e) => setQuery(e.currentTarget.value)}
        />
        <span>
          {filtered.length} / {jobs.length}
        </span>
      </label>
      {!entries.length ? (
        <p role="status">正在读取职业…</p>
      ) : !filtered.length ? (
        <p>没有符合条件的职业。</p>
      ) : null}
      {filtered.map(({ job, body }) => (
        <section className="jobmanual" key={job} data-faction={roleTeam(job)}>
          <h2>
            <a href={'/manual/job/' + job}>{t('jobname.' + job)}</a>
            <small>{t('teamName.' + roleTeam(job))}</small>
          </h2>
          {body ? (
            <div dangerouslySetInnerHTML={{ __html: body }} />
          ) : (
            <p>暂无说明。</p>
          )}
        </section>
      ))}
    </>
  );
}

interface CastingGroup {
  name: string;
  rule: CastingGroup[] | Preset;
}
type Preset = (n: number) => Record<string, number>;

export function CastList({
  groups,
  prefix = '',
}: {
  groups: CastingGroup[];
  prefix?: string;
}) {
  const t = useI18n('casting');
  return (
    <>
      {!prefix && (
        <header>
          <h1>配置一览</h1>
          <a href="/manual">参考手册</a>
        </header>
      )}
      {groups.map(({ name, rule }) => {
        const id = prefix + name;
        return Array.isArray(rule) ? (
          <section className="common-sheet cast-group" key={id}>
            <h2>{t('castingGroupName.' + id + '._name')}</h2>
            <CastList groups={rule} prefix={id + '.'} />
          </section>
        ) : (
          <article key={id}>
            <a href={'/manual/casting/' + id.replace(/\./g, '-')}>
              {t('castingName.' + id)}
            </a>
            <p>{t('castingTitle.' + id)}</p>
          </article>
        );
      })}
    </>
  );
}

export function Casting({ id, preset }: { id: string; preset?: Preset }) {
  const t = useI18n('casting');
  if (typeof preset !== 'function')
    return (
      <p>
        此配置表暂不可用。<a href="/manual/casting/index">查看全部配置</a>
      </p>
    );
  const rows = [];
  const jobs = new Set(['Human']);
  for (let count = 6; count <= 100 && rows.length < 30; count++) {
    const amounts = { ...preset(count) };
    amounts.Human = count - Object.values(amounts).reduce((a, b) => a + b, 0);
    if (amounts.Human < 0) continue;
    for (const role of Object.keys(amounts)) jobs.add(role);
    rows.push({ count, amounts });
  }
  const roles = Array.from(jobs);
  return (
    <>
      <header>
        <h1>{t('castingName.' + id)}</h1>
        <a href="/manual/casting/index">配置一览</a>
      </header>
      <section className="common-sheet">
        <p>{t('castingTitle.' + id)}</p>
        <table>
          <thead>
            <tr>
              <th>人数</th>
              {roles.map((role) => (
                <th key={role}>
                  <a href={'/manual/job/' + role}>
                    {t('roles:jobname.' + role)}
                  </a>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map(({ count, amounts }) => (
              <tr key={count}>
                <th>{count}</th>
                {roles.map((role) => (
                  <td key={role}>{amounts[role] || ''}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </>
  );
}
