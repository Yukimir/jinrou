import roles from '../../../../../language/ja/roles.yaml';

// Learn both "恋人（…）" and "…（羁绊）" from the same translations used
// by the game. Parentheses in any other display name are left alone.
const prefixes = new Set<string>();
const suffixes = new Set<string>();
for (const key of Object.keys(roles)) {
  const record = roles[key];
  if (!record) continue;
  for (const value of [
    record.jobname,
    record.sleepJobname,
    record.fakeJobname,
  ]) {
    if (typeof value !== 'string') continue;
    const prefix = /^([^（）]+)（\{\{jobname\}\}）$/.exec(value);
    const suffix = /^\{\{jobname\}\}（([^（）]+)）$/.exec(value);
    if (prefix) prefixes.add(prefix[1]);
    if (suffix) suffixes.add(suffix[1]);
  }
}

export interface RoleName {
  base: string;
  layers: string[];
}

// Preserve ordering and counts when a modifier has been applied repeatedly.
export function groupLayers(layers: string[]) {
  const groups: { name: string; count: number }[] = [];
  for (const name of layers) {
    const last = groups[groups.length - 1];
    if (last?.name === name) last.count++;
    else groups.push({ name, count: 1 });
  }
  return groups;
}

// Find the opener paired with the last closing parenthesis. This keeps
// 恋人（A）×B distinct from 恋人（A×B）.
function lastOpen(text: string) {
  let depth = 0;
  for (let i = text.length - 1; i >= 0; i--) {
    if (text[i] === '）') depth++;
    if (text[i] === '（' && --depth === 0) return i;
  }
  return -1;
}
export function roleName(raw: string): RoleName {
  let base = raw;
  const layers: string[] = [];
  while (base.endsWith('）')) {
    const i = lastOpen(base);
    if (i <= 0) break;
    const before = base.slice(0, i);
    const inside = base.slice(i + 1, -1);
    if (!inside) break;
    if (prefixes.has(before)) {
      layers.push(before);
      base = inside;
    } else if (suffixes.has(inside)) {
      layers.push(inside);
      base = before;
    } else break;
  }
  return { base, layers: layers.reverse() };
}

// Split only at a top-level chemical separator. Sub-roles carried by
// one half of a combined job stay attached to that half.
export function roleParts(base: string) {
  const parts: RoleName[] = [];
  let start = 0,
    depth = 0;
  for (let i = 0; i < base.length; i++) {
    if (base[i] === '（') depth++;
    if (base[i] === '）') depth--;
    if (base[i] === '×' && depth === 0) {
      parts.push(roleName(base.slice(start, i)));
      start = i + 1;
    }
  }
  parts.push(roleName(base.slice(start)));
  return parts;
}

export function roleHistory(current: string, history?: string | null) {
  const steps = (history || current).split('→').filter(Boolean);
  if (
    history &&
    current &&
    current !== history &&
    steps[steps.length - 1] !== current
  )
    steps.push(current);
  return steps.filter((step, i) => step !== steps[i - 1]);
}

export function roleChange(before: RoleName, after: RoleName) {
  if (before.base !== after.base) return;
  // Preserve counts when the same modifier has been added twice.
  const left = before.layers.slice();
  const added = after.layers.filter((layer) => {
    const pos = left.indexOf(layer);
    if (pos < 0) return true;
    left.splice(pos, 1);
    return false;
  });
  if (added.length || left.length) return { added, removed: left };
}
