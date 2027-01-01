import type { Metadata } from 'next';
import Link from 'next/link';
import { Preview, Tech, Video } from '@/components/projects/ProjectParts';
import ProjectTabs from '@/components/projects/ProjectTabs';
import styles from '@/components/projects/Projects.module.css';

export const metadata: Metadata = {
  title: 'Game Development - Daniel Fischer',
  description: "Game development projects by Daniel Fischer, including Spot'em, game jam entries and team projects.",
};

const SoloProjects = () => (
  <>
    <div className={styles.category}>
      <h4>Spot&apos;em - 2D Edition (2024)</h4>
      <p>A 2D version of my earlier Spot&apos;em game, made in Godot. Find the intruder in the crowd as fast as you can.</p>
      <p>
        Status: <a href="https://dani2405.itch.io/spotem-2d" target="_blank" rel="noopener noreferrer">Published, playable in the browser</a><br />
        Game Engine: Godot
      </p>
      <div className={styles.list}>
        <div className={styles.item}>
            <Preview src="/projects/solo/game/spotem2d/gameplay.png" alt="A blurred crowd with a few clear figures, and the face to look for in the corner" width={1920} height={1080} />
            <Preview src="/projects/solo/game/spotem2d/menu.png" alt="Main menu with a play button" width={1920} height={1080} />
            <Preview src="/projects/solo/game/spotem2d/gameover.png" alt="Game over screen with score and level" width={1920} height={1080} />
        </div>
      </div>
    </div>

    <div className={styles.category}>
      <h4>Spot&apos;em (2022)</h4>
      <p>
        Homework for ZHdK University application<br />
        Period: 27th of January 2022 - 15th of February 2022<br />
        Status: <a href="https://dani2405.itch.io/spotem" target="_blank" rel="noopener noreferrer">Published</a><br />
        Game Engine: Unreal Engine 5
      </p>
      <div className={styles.list}>
        <div className={styles.item}>
          <h4>Demo</h4>
          <Video id="Ex1d4Donio4" title="Spot'em demo" />

          <h4 className={styles.previewTitle}>Technologies:</h4>
          <Tech names={['Unreal Engine 5']} />

          <h4>Mockup</h4>
            <Preview src="/projects/solo/game/spotem/mockup1.png" alt="Spot'em mockup 1" width={1920} height={1080} />
            <Preview src="/projects/solo/game/spotem/mockup2.png" alt="Spot'em mockup 2" width={1920} height={1080} />
            <Preview src="/projects/solo/game/spotem/mockup3.png" alt="Spot'em mockup 3" width={1920} height={1080} />

          <h4>Concept art</h4>
            <Preview src="/projects/solo/game/spotem/conceptart1.png" alt="Spot'em concept art" width={1122} height={509} />
            <Preview src="/projects/solo/game/spotem/conceptart2.png" alt="Spot'em final concept" width={577} height={342} desc="Final concept" />

          <h4>Final art/look</h4>
            <Preview src="/projects/solo/game/spotem/finalart1.png" alt="Spot'em final art 1" width={1188} height={707} />
            <Preview src="/projects/solo/game/spotem/finalart2.png" alt="Spot'em final art 2" width={1240} height={659} desc="Randomly generated variations" />
            <Preview src="/projects/solo/game/spotem/finalart3.png" alt="Spot'em final art 3" width={1213} height={674} />
            <Preview src="/projects/solo/game/spotem/finalart4.png" alt="Spot'em final art 4" width={1122} height={580} />
            <Preview src="/projects/solo/game/spotem/finalart5.png" alt="Spot'em final art 5" width={1244} height={648} />
        </div>
      </div>
    </div>
  </>
);

const GroupProjects = () => (
  <div className={styles.groupItems}>
    <a href="https://www.patreon.com/greenhavenwildlife">
      <div className={styles.groupItem}>
        <div className={styles.groupIcon} style={{ backgroundImage: 'url(/icons/GreenHavenWildlife/icon.png)' }}></div>
        <h4>Green Haven:<br />Wildlife</h4>
        <p>A game made in Godot that mixes city building, zoo keeping and RPG elements with collecting animals. I did the programming and coordinated the development.</p>
      </div>
    </a>

    <div className={styles.groupItem}>
      <div className={styles.groupIcon} style={{ backgroundImage: 'url(/icons/LeonTheChameleon/logo.png)', backgroundSize: 'inherit' }}></div>
      <h4>Leon - The Chameleon:<br />Game Jam 2023.02</h4>
      <p>A family-friendly stealth game inspired by Hitman, made for a game jam in February 2023. I did the programming and coordinated the development.</p>
    </div>

    <Link href="/portfolio/gamedev/bgj20221">
      <div className={styles.groupItem}>
        <div className={styles.groupIcon} style={{ backgroundImage: 'url(/icons/bgj20221/logo.png)' }}></div>
        <h4>Brackeys<br />Game Jam 2022.01</h4>
      </div>
    </Link>

    <Link href="/portfolio/gamedev/aerolite">
      <div className={styles.groupItem}>
        <div className={styles.groupIcon} style={{ backgroundImage: 'url(/icons/aerolite/logo.png)' }}></div>
        <h4>Aerolite<br />Entertainment</h4>
        <p>Horror game in Unreal Engine 4, developed with a team of 15+.</p>
      </div>
    </Link>

    <Link href="/projects/group/odys#gameDev">
      <div className={styles.groupItem}>
        <div className={styles.groupIcon} style={{ backgroundImage: 'url(/icons/odys/logo.png)' }}></div>
        <h4>Odys Group</h4>
        <p>Built SaaS apps and client websites in a team of 5.</p>
      </div>
    </Link>
  </div>
);

export default function GameDevelopmentPage() {
  return (
    <>
      <header id="home" className={styles.header}>
        <div>
          <div id="headerContainer">
            <div className={styles.headerLogo} style={{ backgroundImage: 'url(/icons/gamedev/icon.png)' }}></div>
          </div>
          <h1>Game<br />Development</h1>
        </div>
      </header>
      <ProjectTabs solo={<SoloProjects />} group={<GroupProjects />} />
    </>
  );
}
