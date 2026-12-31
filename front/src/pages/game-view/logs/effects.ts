import roles from '../../../../../language/ja/roles.yaml';
import game from '../../../../../language/ja/game.yaml';
import {
  cleanText,
  Directory,
  Member,
  escapePattern,
} from '../players/directory';

interface Effect {
  actor?: Member;
  label: string;
}
type Pattern = {
  match: RegExp;
  fields: string[];
  label: string;
  actor?: string;
};
const patterns: Pattern[] = [];

// These actions share text between several jobs. Label the action itself.
// The log recipient ("to") and people named in passive notices can be
// entirely different from the actor. Don't use them to infer identity.
const commonLabels: Record<string, string> = {
  Diviner: '占卜',
  Guard: '守护',
  SpaceWerewolfGuard: '守护',
  Magician: '死者复活术',
  Cat: '死者复活术',
  Vampire: '袭击',
  MadDog: '袭击',
  Werewolf: '人狼袭击',
  Lover: '求爱',
  SnowLover: '求爱',
  CultLeader: '传教',
  BloodyMary: '诅咒',
  Ushinotokimairi: '诅咒',
  FascinatingWolf: '魅惑',
  AttractiveWoman: '魅惑',
  Patissiere: '本命选择',
};
const playerSlots = new Set(['name', 'target', 'guard', 'sender', 'idol']);
const textSlots = new Set([
  'result',
  'jobname',
  'job',
  'kit',
  'gachaType',
  'rarity',
]);
function register(template: unknown, label: string, actor?: string) {
  if (typeof template !== 'string' || !label) return;
  const slots: string[] = [];
  const pattern = template.split(/{{(\w+)}}/g).map((piece, i) => {
    if (i % 2 === 0) return escapePattern(piece);
    slots.push(piece);
    if (piece === 'count') return '(\\d+)';
    if (playerSlots.has(piece)) return '([^\\n]{1,128}?)';
    if (textSlots.has(piece)) return '([^\\n]{1,512}?)';
    return '';
  });
  if (
    slots.some(
      (key) => !playerSlots.has(key) && !textSlots.has(key) && key !== 'count',
    ) ||
    (actor && !slots.includes(actor))
  )
    return;
  patterns.push({
    match: new RegExp('^' + pattern.join('') + '$'),
    fields: slots,
    actor,
    label,
  });
}

// Only opt in templates where the server puts the acting player into the
// named slot. For example Lorelei.select names the victim instead.
for (const role of Object.keys(roles.jobname)) {
  const record = roles[role];
  if (!record || ['Lorelei', 'Helper', 'Waiting'].includes(role)) continue;
  register(record.select, commonLabels[role] || roles.jobname[role], 'name');
}
for (const [role, keys] of Object.entries({
  Ninja: ['resultYes', 'resultNo'],
  Dog: ['attack'],
  Dictator: ['sunset'],
  CautiousWolf: ['selectNoAttack'],
  VariationFox: ['variation'],
  Tarzan: ['result'],
  Diviner: ['resultlog', 'auto'],
  Psychic: ['resultlog'],
  WolfDiviner: ['resultlog'],
  Gambler: ['bet', 'keep'],
  Phantom: ['selectNoSteal'],
  Trickster: ['select1', 'select2'],
  BadLady: ['selectKeep'],
  Cupid: ['select1'],
  Witch: ['selectPoison', 'selectRevival'],
  PI: ['found', 'notfound'],
  Sorcerer: ['found', 'notfound'],
  TinyFox: ['resultlog_success', 'resultlog_fail'],
  Cat: ['reviveWrongPlayer'],
  Forensic: ['resultYes', 'resultNo'],
  TongueWolf: ['result', 'resultLost'],
  Idol: ['result'],
  Satori: ['auto', 'resultlog'],
  Synesthete: ['result'],
  QueenOfNight: ['FascinatePlayer'],
  CynthiaWolf: ['affected'],
  BloodWolf: ['using'],
  FrankensteinsMonster: ['drain'],
  GachaAddicted: ['gacha', 'commit'],
  MementoDisposer: ['resultYes', 'resultNo'],
  Interpreter: ['select1', 'select2'],
  Itako: ['result'],
  SpaceWerewolfObserver: ['resultImposter', 'resultNotImposter'],
})) {
  for (const key of keys) {
    register(
      roles[role]?.[key],
      role === 'Dog' ? '袭击' : commonLabels[role] || roles.jobname[role],
      'name',
    );
  }
}
register(roles.Guard.gj, '守护', 'guard');
register(roles.Trapper.gj, roles.jobname.Trapper, 'guard');
register(roles.Idol.become, roles.jobname.Idol, 'idol');
register(roles.Poet.become, roles.jobname.Poet, 'sender');
register(roles.CultLeader.become, '教会入信');
register(roles.Lover.become, '成为恋人');
register(roles.Lorelei.select, '罗蕾莱');
register(game.system.werewolf.wolfcub, roles.jobname.WolfCub);
register(game.system.werewolf.diseased, roles.jobname.Diseased);

export function identifyEffect(
  mode: string,
  comment: string,
  directory: Directory,
): Effect | undefined {
  if (mode !== 'system' && !mode.endsWith('skill')) return;
  const text = cleanText(comment);
  for (const { match, fields, actor, label } of patterns) {
    const found = match.exec(text);
    if (!found) continue;
    const players = new Map<string, Member>();
    let valid = true;
    for (const [i, key] of fields.entries()) {
      if (!playerSlots.has(key)) continue;
      const member = directory.named(found[i + 1]);
      if (!member || (players.has(key) && players.get(key) !== member)) {
        valid = false;
        break;
      }
      players.set(key, member);
    }
    if (valid) return { label, actor: actor ? players.get(actor) : undefined };
  }
}
