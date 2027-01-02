import { memo } from 'react';
import { Sky } from './landscape';
import { Dawn, Extinction, Riot } from './village';
import { Fox, Raven, WolfMoon } from './wild';
import { Lorelei, Lovers } from './tides';
import { Devil, LastHero, Vampire } from './legends';
import { Balance, Chapel, EmptyBox } from './hall';
import { Scarecrow, WindowSeat } from './special';
import { Collapse, Orbit } from './cosmos';

function Illustration({ scene }: { scene: string }) {
  switch (scene) {
    case 'Werewolf':
      return <WolfMoon />;
    case 'LoneWolf':
      return <WolfMoon lone />;
    case 'Fox':
      return <Fox />;
    case 'Raven':
      return <Raven />;
    case 'Extinction':
      return <Extinction />;
    case 'Hooligan':
      return <Riot />;
    case 'Friend':
      return <Lovers />;
    case 'Lorelei':
      return <Lorelei />;
    case 'DesperateHero':
      return <LastHero />;
    case 'Devil':
      return <Devil />;
    case 'Vampire':
      return <Vampire />;
    case 'Cult':
      return <Chapel />;
    case 'Neet':
      return <WindowSeat />;
    case 'Scapegoat':
      return <Scarecrow />;
    case 'Crew':
      return <Orbit />;
    case 'Imposter':
      return <Orbit breach />;
    case 'NoVote':
      return <EmptyBox />;
    case 'Deadlock':
      return <Balance />;
    case 'Collapse':
      return <Collapse />;
    default:
      return <Dawn />;
  }
}

export const Panorama = memo(function Panorama({ scene }: { scene: string }) {
  return (
    <svg
      viewBox="0 0 960 460"
      className="ending-art"
      aria-hidden="true"
      focusable="false"
    >
      <Sky />
      <Illustration scene={scene} />
    </svg>
  );
});
