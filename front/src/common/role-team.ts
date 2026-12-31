// The role catalogue is public. These colours never come from a player's
// hidden assignment, and belong to role choices, not to player identities.
const roleTeams = new Map(Object.entries(EXTERNAL_ROLE_TEAMS));
export function roleTeam(id: string) {
  return roleTeams.get(id) || 'Others';
}
