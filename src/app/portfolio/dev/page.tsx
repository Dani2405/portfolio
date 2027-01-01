import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { Preview, Tech } from '@/components/projects/ProjectParts';
import ProjectTabs from '@/components/projects/ProjectTabs';
import styles from '@/components/projects/Projects.module.css';

export const metadata: Metadata = {
  title: 'Web Development - Daniel Fischer',
  description: 'Web development projects by Daniel Fischer, from early websites to group work with Odys Group.',
};

const SoloProjects = () => (
  <>
    <div className={styles.category}>
      <h4>WeatherApp (2024)</h4>
      <p>A weather app that shows current conditions, local time and a four-day forecast for cities around the world.</p>
      <p>You can check out the <a href="https://github.com/Dani2405/WeatherApp" target="_blank" rel="noopener noreferrer">public GitHub repo here</a> or the <a href="https://dani2405.github.io/WeatherApp/" target="_blank" rel="noopener noreferrer">live demo here</a>
      </p>
      <div className={styles.list}>
        <div className={styles.item}>

          <h4>Development</h4>
          <h4 className={styles.previewTitle}>Technologies:</h4>
          <Tech names={['Next.js', 'React', 'TypeScript', 'TailwindCSS']} />

          <h4>Final product</h4>
          <h4 className={styles.previewTitle}>Main page</h4>
          <div className={styles.previews}>
            <Image src="/projects/solo/mobile/weatherapp/final/weatherapp_1.png" alt="WeatherApp final product main page 1" width={1290} height={2796} />
            <Image src="/projects/solo/mobile/weatherapp/final/weatherapp_2.png" alt="WeatherApp final product main page 2" width={1290} height={2796} />
            <Image src="/projects/solo/mobile/weatherapp/final/weatherapp_3.png" alt="WeatherApp final product main page 3" width={1290} height={2796} />
          </div>
          <h4 className={styles.previewTitle}>Sidebar</h4>
          <div className={styles.previews}>
            <Image src="/projects/solo/mobile/weatherapp/final/weatherappmenu_1.png" alt="WeatherApp final product sidebar 1" width={1290} height={2796} />
            <Image src="/projects/solo/mobile/weatherapp/final/weatherappmenu_2.png" alt="WeatherApp final product sidebar 2" width={1290} height={2796} />
          </div>

          <h4>Mockup</h4>
          <h4 className={styles.previewTitle}>Main page</h4>
          <div className={styles.previews}>
            <Image src="/projects/solo/mobile/weatherapp/mockup/weatherapp_1.png" alt="WeatherApp mockup main page 1" width={430} height={932} />
            <Image src="/projects/solo/mobile/weatherapp/mockup/weatherapp_2.png" alt="WeatherApp mockup main page 2" width={430} height={932} />
            <Image src="/projects/solo/mobile/weatherapp/mockup/weatherapp_3.png" alt="WeatherApp mockup main page 3" width={430} height={932} />
          </div>
          <h4 className={styles.previewTitle}>Sidebar</h4>
          <div className={styles.previews}>
            <Image src="/projects/solo/mobile/weatherapp/mockup/weatherappmenu_1.png" alt="WeatherApp mockup sidebar 1" width={430} height={932} />
            <Image src="/projects/solo/mobile/weatherapp/mockup/weatherappmenu_2.png" alt="WeatherApp mockup sidebar 2" width={430} height={932} />
          </div>
        </div>
      </div>
    </div>

    <div className={styles.category}>
      <h4>2024-Present</h4>

      <div className={styles.list}>

        <div className={styles.item}>
          <h4>Technologies:</h4>
          <Tech names={['Next.js', 'React', 'TypeScript']} />
        </div>

        <div className={styles.item}>
          <h4>Portfolio (Current site)</h4>
          <p>My personal website, rebuilt with Next.js, React and TypeScript.</p>
          <p>You can check out the <a href="https://github.com/Dani2405/portfolio" target="_blank" rel="noopener noreferrer">public GitHub repo here</a></p>
          <Preview src="/projects/solo/web/portfolio3.png" alt="Current portfolio" width={1920} height={1080} />
        </div>
      </div>
    </div>

    <div className={styles.category}>
      <h4>2019-2023</h4>

      <div className={styles.list}>

        <div className={styles.item}>
          <h4>Technologies:</h4>
          <Tech names={['HTML5', 'CSS3', 'JavaScript']} />
        </div>

        <div className={styles.item}>
          <h4>Portfolio (Previous version)</h4>
          <p>The previous version of this website, built with plain HTML, CSS and JavaScript.</p>
          <Preview src="/projects/solo/web/portfolio2.png" alt="Previous portfolio" width={1920} height={1080} />
        </div>

        <div className={styles.item}>
          <h4>Bird Shooter mini-game (<Link href="/playground/birdshooter/" target="_blank">Live Preview</Link>)</h4>
          <Preview src="/projects/solo/web/comingsoon.png" alt="Bird Shooter mini-game" width={1920} height={1080} />
        </div>

        <div className={styles.item}>
          <h4>Oppy Website</h4>
          <Preview src="/projects/solo/web/oppy.png" alt="Oppy Website" width={1920} height={1080} />
        </div>
      </div>
    </div>

    <div className={styles.category}>
      <h4>Experiments</h4>

      <div className={styles.list}>

        <div className={styles.item}>
          <h4>Robot vacuum learning experiment (2026 - 2027)</h4>
          <p>Personal project</p>
          <p>A simulated robot vacuum that learns to clean rooms through reinforcement learning. I built the simulation with 11 room maps and trained a neural network (DQN) in PyTorch. The network makes most of the decisions, while hand-written pathfinding handles missed spots and the way home. In a test across all 11 rooms, it cleaned about 95% of the floor on average and always made it back to its starting point.</p>
          <p>Technologies: Python, PyTorch, Gymnasium, Pygame</p>
          <p>You can <Link href="/playground/vacuum/">try it in your browser here</Link></p>
        </div>
      </div>
    </div>

    <div className={styles.category}>
      <div className={styles.list}>
        <h4>Early projects</h4>
        <p>2013-2018</p>

        <div className={styles.item}>
          <h4>Technologies:</h4>
          <Tech names={['HTML5', 'CSS3', 'JavaScript']} />
        </div>

        <div className={styles.item}>
          <h4>Blog 2 (Version 2)</h4>
          <Preview src="/projects/solo/web/blog3.png" alt="Blog 2 (Version 2)" width={1920} height={1080} />
        </div>
        <div className={styles.item}>
          <h4>OS-like website</h4>
          <Preview src="/projects/solo/web/DaniOS.png" alt="OS-like website" width={1920} height={1080} />
        </div>
        <div className={styles.item}>
          <h4>Password generator</h4>
          <Preview src="/projects/solo/web/pgen.png" alt="Password generator" width={1920} height={995} />
        </div>
        <div className={styles.item}>
          <h4>Blog 2 (Version 1)</h4>
          <Preview src="/projects/solo/web/blog2.gif" alt="Blog 2 (Version 1)" width={1366} height={680} />
        </div>
        <div className={styles.item}>
          <h4>Blog 1</h4>
          <Preview src="/projects/solo/web/blog1.png" alt="Blog 1" width={1366} height={682} />
        </div>
        <div className={styles.item}>
          <h4>First portfolio</h4>
          <Preview src="/projects/solo/web/portfolio1.png" alt="First portfolio" width={1920} height={1080} />
        </div>
      </div>
    </div>
  </>
);

const GroupProjects = () => (
  <div className={styles.groupItems}>
    <Link href="/projects/group/odys#webDev">
      <div className={styles.groupItem}>
        <div className={styles.groupIcon} style={{ backgroundImage: 'url(/icons/odys/logo.png)' }}></div>
        <h4>Odys Group</h4>
        <p>Built SaaS apps and client websites in a team of 5.</p>
      </div>
    </Link>
  </div>
);

export default function WebDevelopmentPage() {
  return (
    <>
      <header id="home" className={styles.header}>
        <div>
          <div id="headerContainer">
            <div className={styles.headerLogo} style={{ backgroundImage: 'url(/icons/dev/icon.png)' }}></div>
          </div>
          <h1>Web<br />Development</h1>
        </div>
      </header>
      <ProjectTabs soloTitle="Details" solo={<SoloProjects />} group={<GroupProjects />} />
    </>
  );
}
