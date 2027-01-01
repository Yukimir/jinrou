// This module provides declaration of external compile-time resource.
// Resources are provided by DefinePlugin.
// Refer to webpack.config.js for details.

/**
 * Default language of system.
 */
declare const EXTERNAL_SYSTEM_LANGUAGE: string;
declare const EXTERNAL_ROLE_TEAMS: Readonly<Record<string, string | undefined>>;

declare module '*/view.yaml' {
  const labels: Record<string, string>;
  export default labels;
}

declare module '*/game.yaml' {
  const data: {
    found: Record<string, string>;
    foundDetail: { situation: string; poison: string; witch: string };
    system: {
      gamestart: { excluded: string };
      werewolf: { wolfcub: string; diseased: string };
    };
  };
  export default data;
}

declare module '*/roles.yaml' {
  const data: {
    Baker: { alive: string; dead: string };
    DrawGirl: { reveal: string };
    Emma: { result: Record<string, string> };
    Pyrotechnist: { affect: string };
    TroubleMaker: { announce: string };
    jobname: Record<string, string>;
  } & Record<string, Record<string, unknown>>;
  export default data;
}
