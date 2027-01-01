import type { Metadata } from 'next';
import Image from 'next/image';
import { Preview, ProjectHeader, Tech, Video } from '@/components/projects/ProjectParts';
import styles from '@/components/projects/Projects.module.css';

export const metadata: Metadata = {
  title: 'Brackeys Game Jam 2022.1 - Daniel Fischer',
  description: 'Monsters Scare Me, a game made by a team of four for Brackeys Game Jam 2022.1.',
};

export default function BrackeysGameJamPage() {
  return (
    <>
      <ProjectHeader
        logo="/icons/bgj20221/logo.png"
        title={<>Brackeys<br />Game Jam 2022.1</>}
        links={[{ icon: 'Website', href: 'https://dani2405.itch.io/monsters-scare-me' }]}
      />

      <section className={styles.project}>
        <h3>Details</h3>
        <div className={styles.category}>
          <div className={styles.list}>
            <h4>Team</h4>
            <div className={styles.teamList}>
              <div className={styles.teamListItem}>
                <Image className={styles.teamListItemIcon} src="/favicon.png" alt="Daniel Fischer" width={1024} height={1001} />
                <p>Daniel Fischer<br /><span className={styles.teamRole}>Developer</span></p>
              </div>
              <a className={styles.teamListItem} href="https://www.linkedin.com/in/eliosassohst/" target="_blank" rel="noopener noreferrer">
                <Image className={styles.teamListItemIcon} src="/projects/group/BGJ20221/team/ES.jpg" alt="Elio Sasso" width={699} height={676} />
                <p>Elio Sasso<br /><span className={styles.teamRole}>Developer</span></p>
              </a>
              <div className={styles.teamListItem}>
                <Image className={styles.teamListItemIcon} src="/projects/group/BGJ20221/team/YW.jpg" alt="Yasmin Wilson" width={1440} height={1440} />
                <p>Yasmin Wilson<br /><span className={styles.teamRole}>2D Artist</span></p>
              </div>
              <a className={styles.teamListItem} href="https://michalpatton.artstation.com" target="_blank" rel="noopener noreferrer">
                <Image className={styles.teamListItemIcon} src="/projects/group/BGJ20221/team/MP.png" alt="Michal Patton" width={1024} height={1024} />
                <p>Michal Patton<br /><span className={styles.teamRole}>3D Artist</span></p>
              </a>
            </div>
          </div>
        </div>

        <div className={styles.category}>
          <div className={styles.list}>
            <h4>Monsters Scare Me</h4>
            <div className={styles.item}>
              <p>
                Period: 20th of March 2022 - 27th of March 2022
                <br />
                Status: <a href="https://dani2405.itch.io/monsters-scare-me" target="_blank" rel="noopener noreferrer">Published</a>
              </p>
              <h4>Demo</h4>
              <Video id="kUMp4xK3sNc" title="Monsters Scare Me demo" />

              <h4>Development</h4>
              <h4 className={styles.previewTitle}>Technologies:</h4>
              <Tech names={['Unreal Engine 5']} />

              <h4>Mockup</h4>
              <span className={styles.previewTitle}>Initial idea for the game&apos;s main design</span>
              <Preview src="/projects/group/BGJ20221/mockup/mockup.png" alt="Mockup of the game" width={842} height={595} desc="by Michal Patton" />

              <h4>Concept art</h4>
              <h4 className={styles.previewTitle}>Child (Player)</h4>
              <Preview src="/projects/group/BGJ20221/concept-art/child1.png" alt="Child concept 1" width={842} height={595} desc="by Michal Patton" />
              <Preview src="/projects/group/BGJ20221/concept-art/child2.jpg" alt="Child concept 2" width={989} height={676} desc="by Michal Patton" />
              <Preview src="/projects/group/BGJ20221/concept-art/child3.jpg" alt="Child concept 3" width={507} height={676} desc="by Yasmin Wilson" />

              <h4 className={styles.previewTitle}>Monsters</h4>
              <Preview src="/projects/group/BGJ20221/concept-art/monster1.png" alt="Monster concept 1" width={842} height={595} desc="by Michal Patton" />
              <Preview src="/projects/group/BGJ20221/concept-art/monster2.jpg" alt="Monster concept 2" width={447} height={676} desc="by Yasmin Wilson" />
              <Preview src="/projects/group/BGJ20221/concept-art/monster3.jpg" alt="Monster concept 3" width={721} height={676} desc="by Yasmin Wilson" />
              <Preview src="/projects/group/BGJ20221/concept-art/monster4.jpg" alt="Monster concept 4" width={969} height={676} desc="by Yasmin Wilson" />
            </div>

            <div className={styles.previews}>
              <Image src="/projects/group/BGJ20221/concept-art/monster5_1.jpg" alt="Monster concept 5, first picture" width={569} height={676} style={{ width: '40%' }} />
              <Image src="/projects/group/BGJ20221/concept-art/monster5_2.jpg" alt="Monster concept 5, second picture" width={569} height={676} style={{ width: '40%' }} />
            </div>
            <p className={styles.previewDesc}>by Yasmin Wilson</p>

            <h4>Final art</h4>
            <Preview src="/projects/group/BGJ20221/final-art/final1.png" alt="Final art 1" width={664} height={635} desc="by Michal Patton" />
            <Preview src="/projects/group/BGJ20221/final-art/final2.png" alt="Final art 2" width={464} height={669} desc="by Michal Patton" />
            <Preview src="/projects/group/BGJ20221/final-art/final3.png" alt="Final art 3" width={563} height={523} desc="by Michal Patton" />
            <Preview src="/projects/group/BGJ20221/final-art/final4.png" alt="Final art 4" width={728} height={557} desc="by Michal Patton" />
            <Preview src="/projects/group/BGJ20221/final-art/final5.png" alt="Final art 5" width={1242} height={650} desc="by Yasmin Wilson" />
          </div>
        </div>
      </section>
    </>
  );
}
