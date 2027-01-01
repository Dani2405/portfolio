import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { Tech } from '@/components/projects/ProjectParts';
import ProjectTabs from '@/components/projects/ProjectTabs';
import styles from '@/components/projects/Projects.module.css';

export const metadata: Metadata = {
  title: 'App Development - Daniel Fischer',
  description: 'App development projects by Daniel Fischer: solo, group and hackathon work.',
};

const SoloProjects = () => (
  <>
    <div className={styles.category}>
      <h4>SplitterClicker (2021)</h4>
      <p>Mobile game, unpublished</p>
      <div className={styles.list}>
        <div className={styles.item}>

          <h4>Development</h4>
          <h4 className={styles.previewTitle}>Technologies:</h4>
          <Tech names={['Dart', 'Flutter']} />

          <h4>Final product</h4>
          <div className={styles.previews}>
            <Image src="/projects/solo/mobile/splitterclicker/splitterclicker1.png" alt="SplitterClicker final product 1" width={750} height={1334} />
            <Image src="/projects/solo/mobile/splitterclicker/splitterclicker2.png" alt="SplitterClicker final product 2" width={750} height={1334} />
          </div>
        </div>
      </div>
    </div>

    <hr />

    <div className={styles.category}>
      <h4>Flutter Basics (2020)</h4>
      <p>Unpublished</p>
      <div className={styles.list}>
        <div className={styles.item}>

          <h4>Development</h4>
          <h4 className={styles.previewTitle}>Technologies:</h4>
          <Tech names={['Dart', 'Flutter', 'Firebase']} />

          <h4>Final product</h4>
          <div className={styles.previews}>
            <Image src="/projects/solo/mobile/flutterbasics/flutterbasicsfinal1.png" alt="Flutter Basics final product 1" width={1440} height={3040} />
            <Image src="/projects/solo/mobile/flutterbasics/flutterbasicsfinal2.png" alt="Flutter Basics final product 2" width={1440} height={3040} />
          </div>
        </div>
        <div className={styles.item}>
          <h4>Mockup</h4>
          <div className={styles.previews}>
            <Image src="/projects/solo/mobile/flutterbasics/flutterbasicsmockup1.png" alt="Flutter Basics mockup 1" width={411} height={823} />
            <Image src="/projects/solo/mobile/flutterbasics/flutterbasicsmockup2.png" alt="Flutter Basics mockup 2" width={411} height={823} />
          </div>
        </div>
      </div>
    </div>
  </>
);

const GroupProjects = () => (
  <div className={styles.groupItems}>
    <Link href="/portfolio/mobiledev/VISHackathon">
      <div className={styles.groupItem}>
        <div className={styles.groupIcon} style={{ backgroundImage: 'url(/icons/VISHackathon/logo.png)' }}></div>
        <h4>ETH Zürich - VIScon<br />Hackathon 2023.10: Welp</h4>
        <p>An app concept for ETH canteens where students can browse dishes, rate them and see how busy each place is. Made with a team at VIScon Hackathon 2023.</p>
      </div>
    </Link>

    <Link href="/portfolio/mobiledev/oppy">
      <div className={styles.groupItem}>
        <div className={styles.groupIcon} style={{ backgroundImage: 'url(/icons/oppy/logo.png)' }}></div>
        <h4>Oppy</h4>
        <p>Concept and development of a social media app (rebuild ongoing).</p>
      </div>
    </Link>

    <Link href="/projects/group/odys#mobileApps">
      <div className={styles.groupItem}>
        <div className={styles.groupIcon} style={{ backgroundImage: 'url(/icons/odys/logo.png)' }}></div>
        <h4>Odys Group</h4>
        <p>Built SaaS apps and client websites in a team of 5.</p>
      </div>
    </Link>
  </div>
);

export default function AppDevelopmentPage() {
  return (
    <>
      <header id="home" className={styles.header}>
        <div>
          <div id="headerContainer">
            <div className={styles.headerLogo} style={{ backgroundImage: 'url(/icons/mobiledev/icon.png)' }}></div>
          </div>
          <h1>App<br />Development</h1>
        </div>
      </header>
      <ProjectTabs soloTitle="Details" solo={<SoloProjects />} group={<GroupProjects />} />
    </>
  );
}
