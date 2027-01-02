import * as React from 'react';
import { FormDesc, getFormData } from '../defs';

import { specialNamedTypes, specialContentTypes } from './types';
import { makeGameMasterForm } from './gm';
import { makeMerchantForm } from './merchant';
import { makeWitchForm } from './witch';
import { PlayerRef, usePlayers } from '../players/focus';
import { TargetPlayer } from './target-player';
import { Crosshair, DoorOpen, HeartPulse, Sword, Vote } from 'lucide-react';
import { FormContentProps } from './defs';
import { makeWerewolfForm } from './werewolf';
import { useI18n } from '../../../i18n/react';
import { makeDragonKnightForm } from './dragonKnight';
import { makePoet1Form, makePoet2Form } from './poet';
import {
  makeGachaAddictedNormalForm,
  makeGachaAddictedPremiumForm,
  makeGachaAddictedCommitForm,
} from './gachaAddicted';

export interface IPropJobForms {
  forms: FormDesc[];
  onSubmit: (query: Record<string, string>) => void;
}
export function isShot(form: FormDesc) {
  return form.type === 'Hunter' || form.type === 'MadHunter';
}

const actionIcons: Record<string, typeof Vote> = {
  _day: Vote,
  Hero: Sword,
  HeroRevive: HeartPulse,
};
function targetAction(form: FormDesc) {
  if (isShot(form)) return { short: '开枪', submit: '确认开枪' };
  if (form.type === 'Weasel') return { short: '讨封', submit: '前往讨封' };
  if (form.type === 'Hero') return { short: '击杀', submit: '确认击杀' };
  if (form.type === 'HeroRevive') return { short: '复活', submit: '确认复活' };
  if (form.type === 'SCPFoundation')
    return { short: '收容', submit: '确认收容' };
}

function actionMessage({ form, t }: Pick<FormContentProps, 'form' | 't'>) {
  const message = t('game_client_form:messages.' + form.type);
  if (form.type !== 'SCPFoundation') return message;
  const { remaining, success } = getFormData(
    form as FormDesc & { type: 'SCPFoundation' },
  );
  return (
    <>
      <strong>
        剩余 {remaining} 次{success && ' · 已成功收容'}
      </strong>{' '}
      {message}
    </>
  );
}

// A form can move as other actions are submitted. Never use its list index
// as the identity of a selection or draft. A new attack needs a new target.
function formKey(form: FormDesc) {
  const round =
    form.type === '_Werewolf'
      ? getFormData(form as FormDesc & { type: '_Werewolf' }).remains
      : '';
  return JSON.stringify([form.objid, form.type, round]);
}
function useFormLabel() {
  const t = useI18n('game_client_form');
  return (type: string) =>
    specialNamedTypes.includes(type)
      ? t('specialName.' + type)
      : t('normalName', { job: t('roles:jobname.' + type) });
}

export function JobForms({ forms, onSubmit }: IPropJobForms) {
  const revival = forms.find((form) => form.type === '_revival');
  const departure = forms.find(
    (form): form is FormDesc & { type: 'SCPLeave' } => form.type === 'SCPLeave',
  );
  const actions =
    revival || departure
      ? forms.filter((form) => form !== revival && form !== departure)
      : forms;
  return (
    <>
      {revival && <RevivalVote form={revival} onSubmit={onSubmit} />}
      {departure && (
        <SCPDeparture
          key={departure.objid + '/' + getFormData(departure).night}
          form={departure}
          onSubmit={onSubmit}
        />
      )}
      <ActionForms forms={actions} onSubmit={onSubmit} />
    </>
  );
}

function SCPDeparture({
  form,
  onSubmit,
}: {
  form: FormDesc & { type: 'SCPLeave' };
  onSubmit: IPropJobForms['onSubmit'];
}) {
  const [confirming, setConfirming] = React.useState(false);
  const { night } = getFormData(form);
  return (
    <section className="panel scp-departure">
      <h2>
        <DoorOpen size={18} /> SCP基金会 <span>可选</span>
      </h2>
      <p>
        {night
          ? '已成功收容。选择离村后将在次晨失踪，无法复活。'
          : '已成功收容。离村会立刻公开收容名单，离村后无法复活。'}
      </p>
      <div className="job-buttons">
        {confirming ? (
          <>
            <button type="button" onClick={() => setConfirming(false)}>
              继续留村
            </button>
            <button
              type="button"
              className="primary-button"
              onClick={() => {
                setConfirming(false);
                onSubmit({
                  jobtype: form.type,
                  objid: form.objid,
                  commandname: night ? 'night' : 'day',
                });
              }}
            >
              确认离村
            </button>
          </>
        ) : (
          <button type="button" onClick={() => setConfirming(true)}>
            离开村子
          </button>
        )}
      </div>
    </section>
  );
}

function RevivalVote({
  form,
  onSubmit,
}: {
  form: FormDesc;
  onSubmit: IPropJobForms['onSubmit'];
}) {
  const { directory } = usePlayers();
  const { living, required } = getFormData(
    form as FormDesc & { type: '_revival' },
  );
  const vote = (commandname: 'yes' | 'no') =>
    onSubmit({ jobtype: form.type, objid: form.objid, commandname });
  return (
    <section className="panel revival-vote">
      <h2>
        <HeartPulse size={18} /> 复活投票 <span>可不投</span>
      </h2>
      <div className="revival-targets">
        {form.options.map(({ value, name }) => (
          <PlayerRef
            key={value}
            member={directory.byId.get(value)}
            numbered
            size={24}
          >
            {name}
          </PlayerRef>
        ))}
      </div>
      <p>
        {living} 人存活，至少 <strong>{required} 票</strong> 赞成才能通过。
      </p>
      <p>
        未投视为不赞成。通过后第 4 天黎明
        {form.options.length > 1 ? '一同复活' : '复活'}。
      </p>
      <div className="job-buttons">
        <button type="button" onClick={() => vote('no')}>
          反对复活
        </button>
        <button
          type="button"
          className="primary-button"
          onClick={() => vote('yes')}
        >
          赞成复活
        </button>
      </div>
    </section>
  );
}

function ActionForms({ forms, onSubmit }: IPropJobForms) {
  const { directory } = usePlayers();
  const [targets, setTargets] = React.useState(new Map<string, string>());
  React.useEffect(() => {
    setTargets((previous) => {
      if (!previous.size) return previous;
      const next = new Map<string, string>();
      for (const form of forms) {
        const key = formKey(form);
        const target = previous.get(key);
        if (
          target !== undefined &&
          form.options?.some((o) => o.value === target)
        )
          next.set(key, target);
      }
      return next.size === previous.size ? previous : next;
    });
  }, [forms]);
  const items = forms.map((form) => {
    const key = formKey(form);
    return {
      form,
      key,
      selection: targets.get(key),
      choose: (value: string) =>
        setTargets((previous) => new Map(previous).set(key, value)),
    };
  });
  const first = forms[0]?.options;
  const shared =
    forms.length >= 2 &&
    forms.length <= 3 &&
    first?.length > 0 &&
    first.every((option) => directory.byId.has(option.value)) &&
    forms.every(
      (form) =>
        !specialContentTypes.includes(form.type) &&
        form.options?.length === first.length &&
        form.options.every(
          (o, i) => o.value === first[i].value && o.name === first[i].name,
        ),
    );
  if (shared) return <SharedTargets items={items} onSubmit={onSubmit} />;
  return (
    <>
      {items.map(({ key, ...props }) => (
        <Form key={key} {...props} onSubmit={onSubmit} />
      ))}
    </>
  );
}

interface Action {
  form: FormDesc;
  selection?: string;
  choose(value: string): void;
}

function SharedTargets({
  items,
  onSubmit,
}: {
  items: (Action & { key: string })[];
  onSubmit: IPropJobForms['onSubmit'];
}) {
  const { directory } = usePlayers();
  const t = useI18n('game_client_form');
  const label = useFormLabel();
  const groupId = React.useId();
  return (
    <section className="panel shared-actions">
      <h2>
        <Crosshair size={17} /> 能力与行动
      </h2>
      {items.map(({ form, key }) => (
        <p key={key}>
          <b>{label(form.type)}</b> {actionMessage({ form, t })}
        </p>
      ))}
      <table>
        <thead>
          <tr>
            <th scope="col">目标玩家</th>
            {items.map(({ form, key }) => (
              <th scope="col" key={key}>
                {label(form.type)}
                <small data-required={form.formType === 'required'}>
                  {t('formType.' + form.formType)}
                </small>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {items[0].form.options.map(({ value, name }) => {
            const member = directory.byId.get(value)!;
            return (
              <tr key={value}>
                <th scope="row">
                  <TargetPlayer value={value} name={name} />
                </th>
                {items.map(({ key, form, selection, choose }, i) => (
                  <td key={key} data-selected={selection === value}>
                    <label>
                      <input
                        type="radio"
                        aria-label={
                          label(form.type) +
                          ' · ' +
                          name +
                          (member.teammate ? '（队友）' : '')
                        }
                        name={groupId + '-' + i}
                        value={value}
                        checked={selection === value}
                        onChange={() => choose(value)}
                      />
                    </label>
                  </td>
                ))}
              </tr>
            );
          })}
        </tbody>
        <tfoot>
          <tr>
            <th>确认目标</th>
            {items.map(({ key, form, selection }) => {
              const member =
                selection != null &&
                form.options.some((o) => o.value === selection)
                  ? directory.byId.get(selection)
                  : undefined;
              return (
                <td key={key}>
                  <button
                    type="button"
                    className="primary-button"
                    disabled={!member}
                    title={
                      member
                        ? label(form.type) + ' · ' + member.name
                        : label(form.type)
                    }
                    onClick={() => {
                      if (member)
                        onSubmit({
                          target: member.player.id,
                          jobtype: form.type,
                          objid: form.objid,
                        });
                    }}
                  >
                    {form.type === '_day'
                      ? '投票'
                      : (targetAction(form)?.short ?? '发动')}
                    {member ? ' #' + member.number : ''}
                  </button>
                </td>
              );
            })}
          </tr>
        </tfoot>
      </table>
    </section>
  );
}

function Form({
  form,
  onSubmit,
  selection,
  choose,
}: Action & { onSubmit: IPropJobForms['onSubmit'] }) {
  const { type, options = [], formType, objid } = form;
  const action = targetAction(form);
  const selected = options.find((option) => option.value === selection);
  const t = useI18n('game_client_form');
  const { directory } = usePlayers();
  const headingId = React.useId();
  const name = useFormLabel()(type);
  const Icon = actionIcons[type] ?? Crosshair;
  const makeOptions = () =>
    options.length ? (
      <span
        className="target-list"
        role="radiogroup"
        aria-labelledby={headingId}
      >
        {options.map(({ name, value }) => {
          const member = directory.byId.get(value);
          return (
            <label key={value} className="target" title={'选择 ' + name}>
              <TargetPlayer value={value} name={name} />
              <input
                type="radio"
                aria-label={
                  '选择 ' + name + (member?.teammate ? '（队友）' : '')
                }
                name="target"
                value={value}
                checked={selected?.value === value}
                onChange={() => choose(value)}
              />
            </label>
          );
        })}
      </span>
    ) : null;
  const { content, buttons } = makeFormContent({ form, t, makeOptions });
  const lastCommand = React.useRef('');
  const submit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (action && !selected) return;
    const query: Record<string, string> = {};
    new FormData(event.currentTarget).forEach((value, key) => {
      if (typeof value === 'string') query[key] = value;
    });
    const submitter = (event.nativeEvent as SubmitEvent)
      .submitter as HTMLInputElement | null;
    const command = submitter?.name ?? lastCommand.current;
    lastCommand.current = '';
    if (command) query.commandname = command;
    onSubmit({ ...query, jobtype: type, objid });
  };
  return (
    <form
      className="panel job-form"
      aria-labelledby={headingId}
      onSubmit={submit}
      onClick={(event) => {
        const button = event.target;
        // Older browsers do not expose SubmitEvent.submitter.
        if (button instanceof HTMLInputElement && button.type === 'submit')
          lastCommand.current = button.name;
      }}
    >
      <h2 id={headingId}>
        <Icon size={18} /> {name}
        <span data-required={formType === 'required'}>
          {t('formType.' + formType)}
        </span>
      </h2>
      <div className="job-content">{content}</div>
      <div className="job-buttons">
        {!!options.length && (
          <output aria-live="polite">
            {selected ? (
              <TargetPlayer
                name={selected.name}
                value={selected.value}
                size={20}
              />
            ) : (
              <>可选 {options.length} 项</>
            )}
          </output>
        )}
        {action ? (
          <input type="submit" disabled={!selected} value={action.submit} />
        ) : (
          buttons
        )}
      </div>
    </form>
  );
}

interface FormContent {
  /**
   * main content of one form.
   */
  content: React.ReactNode;
  /**
   * submit buttons.
   */
  buttons: React.ReactNode;
}
/**
 * Make contents of one form.
 */
function makeFormContent(props: FormContentProps): FormContent {
  const {
    content = makeNormalContent(props),
    buttons = makeNormalButtons(props),
  } = specialContentTypes.includes(props.form.type)
    ? makeSpecialContent(props)
    : {};
  return {
    content,
    buttons,
  };
}

/**
 * Make a normal content for job form.
 */
function makeNormalContent({ form, t, makeOptions }: FormContentProps) {
  return (
    <>
      <p>{actionMessage({ form, t })}</p>
      {makeOptions()}
    </>
  );
}
function makeNormalButtons({ form, t }: FormContentProps) {
  if (form.type === 'KamiServant')
    return <input type="submit" value="发动痛恨并献身" />;
  return (
    <input
      type="submit"
      value={
        form.type === '_day'
          ? '确认投票'
          : form.options?.length
            ? '确认选择'
            : t('game_client_form:normalButton')
      }
    />
  );
}

/**
 * Make special content of job form.
 */
function makeSpecialContent(props: FormContentProps): Partial<FormContent> {
  const { form, makeOptions } = props;
  let otherContents;
  let buttons;
  switch (form.type) {
    case 'GameMaster': {
      otherContents = makeGameMasterForm(props);
      break;
    }
    case 'Merchant':
    case 'HomeComer': {
      otherContents = makeMerchantForm(props, form.type);
      break;
    }
    case 'Witch': {
      otherContents = makeWitchForm(props);
      break;
    }
    case '_Werewolf': {
      otherContents = makeWerewolfForm(props as FormContentProps<'_Werewolf'>);
      break;
    }
    case 'DragonKnight': {
      ({ content: otherContents, buttons } = makeDragonKnightForm(
        props as FormContentProps<'DragonKnight'>,
      ));
      break;
    }
    case 'Poet1': {
      otherContents = makePoet1Form(props as FormContentProps<'Poet1'>);
      break;
    }
    case 'Poet2': {
      otherContents = makePoet2Form(props as FormContentProps<'Poet2'>);
      break;
    }
    case 'GachaAddicted_Normal': {
      ({ content: otherContents, buttons } = makeGachaAddictedNormalForm(
        props as FormContentProps<'GachaAddicted_Normal'>,
      ));
      break;
    }
    case 'GachaAddicted_Premium': {
      ({ content: otherContents, buttons } = makeGachaAddictedPremiumForm(
        props as FormContentProps<'GachaAddicted_Premium'>,
      ));
      break;
    }
    case 'GachaAddicted_Commit': {
      ({ content: otherContents, buttons } = makeGachaAddictedCommitForm(
        props as FormContentProps<'GachaAddicted_Commit'>,
      ));
      break;
    }
    default: {
      console.error(`Special form for ${form.type} is undefined`);
      return {};
    }
  }
  return {
    content: (
      <>
        {otherContents}
        {makeOptions()}
      </>
    ),
    buttons,
  };
}
