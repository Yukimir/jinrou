/**
 * Base of log.
 */
export interface LogBase {
  time: number;
  /** Live only. Never added to historical logs or masked replacements. */
  settlementId?: string;
  spared?: {
    name: string;
    kind: 'prince' | 'absent' | 'holy' | 'resist' | 'sacrifice';
  };
}

/**
 * Normal Log.
 */
export interface NormalLog extends LogBase {
  /**
   * Type of this log.
   */
  mode:
    | 'day'
    | 'system'
    | 'werewolf'
    | 'heaven'
    | 'prepare'
    | 'skill'
    | 'audience'
    | 'monologue'
    | 'couple'
    | 'fox'
    | 'will'
    | 'userinfo'
    | 'madcouple'
    | 'wolfskill'
    | 'emmaskill'
    | 'eyeswolfskill'
    | 'draculaskill'
    | 'half-day'
    | 'heavenmonologue'
    | 'voteto'
    | 'gm'
    | 'gmreply'
    | 'gmheaven'
    | 'gmaudience'
    | 'gmmonologue'
    | 'helperwhisper'
    | 'inlog'
    | 'hidden'
    | 'streaming';
  /**
   * Content of this log.
   */
  comment: string;
  /**
   * Userid.
   */
  userid: string;
  /**
   * Displayed name of speaker.
   */
  name?: string;
  /**
   * Target of this log.
   */
  to: string | null;
  /**
   * Size of comment.
   */
  size?: 'big' | 'small';
  /**
   * Supplement to log.
   */
  supplement?: LogSupplement[];
}

export type LogSupplement = {
  type: 'dice';
  result: number[] | null;
};

/**
 * Phase change log.
 */
export interface NextTurnLog extends LogBase {
  mode: 'nextturn';
  comment: string;
  /**
   * Day number of this log.
   */
  day: number;
  /**
   * Whether this is night.
   */
  night: boolean;
  /**
   * Whether this is a finished log.
   */
  finished?: boolean;
}

/**
 * Vote result log.
 */
export interface VoteResultLog extends LogBase {
  mode: 'voteresult';
  /** Living targets selected for a simultaneous execution. */
  executionTargetCount?: number;
  /**
   * Result of all votes.
   */
  voteresult: Array<{
    id: string;
    name: string;
    voteto?: string;
  }>;
  /**
   * Dictionary of all voting.
   */
  tos: Record<string, number | undefined>;
}

/**
 * Probability table log.
 */
export interface ProbabilityTableLog extends LogBase {
  mode: 'probability_table';
  /**
   * Probability table attached to this log.
   */
  probability_table: Record<
    string,
    {
      name: string;
      Human: number;
      Diviner: number;
      Werewolf: number;
      dead: number;
    }
  >;
}

/**
 * Log of poem.
 */
export interface PoemLog extends LogBase {
  mode: 'poem';
  /**
   * Content of this log.
   */
  comment: string;
  /**
   * Userid.
   */
  userid: string;
  /**
   * Displayed name of speaker.
   */
  name?: string;
  /**
   * Displayed name of target of this poem.
   */
  target: string;
  /**
   * Target of this log.
   */
  to: string | null;
}

/**
 * Type of log.
 */
export type Log =
  | NormalLog
  | NextTurnLog
  | ProbabilityTableLog
  | VoteResultLog
  | PoemLog;

/**
 * type of logs in which autolink is enabled.
 */
export const autolinkLogType: Log['mode'][] = [
  'day',
  'werewolf',
  'heaven',
  'prepare',
  'audience',
  'monologue',
  'couple',
  'fox',
  'will',
  'madcouple',
  'half-day',
  'heavenmonologue',
  'gm',
  'gmreply',
  'gmheaven',
  'gmaudience',
  'gmmonologue',
  'helperwhisper',
];
