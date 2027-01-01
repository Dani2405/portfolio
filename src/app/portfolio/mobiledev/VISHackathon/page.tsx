import type { Metadata } from 'next';
import Image from 'next/image';
import { ProjectHeader, Tech } from '@/components/projects/ProjectParts';
import styles from '@/components/projects/Projects.module.css';

export const metadata: Metadata = {
  title: 'Welp - Daniel Fischer',
  description: 'Welp, a group project built with Flutter at the ETH Zürich VIScon Hackathon 2023.',
};

export default function WelpPage() {
  return (
    <>
      <ProjectHeader
        logo="/icons/VISHackathon/logo.png"
        title={<>ETH Zürich - VIScon<br />Hackathon 2023.10: Welp</>}
      />

      <section className={styles.project}>
        <h3>Details</h3>
        <div className={styles.category}>
          <div className={styles.list}>
            <h4>Welp</h4>
            <div className={styles.item}>
              <p>An app concept for ETH canteens where students can browse dishes, rate them and see how busy each place is. Made with a team at VIScon Hackathon 2023.</p>
              <h4>Development</h4>
              <h4 className={styles.previewTitle}>Technologies:</h4>
              <Tech names={['Dart', 'Flutter', 'Firebase']} />

              <h4>Mockup</h4>

              <h4 className={styles.previewTitle}>Home</h4>
              <div className={styles.previews}>
                <Image src="/projects/group/VISHackathon/Home_1.png" alt="Welp home mockup 1" width={411} height={823} />
                <Image src="/projects/group/VISHackathon/Home_2.png" alt="Welp home mockup 2" width={411} height={823} />
                <Image src="/projects/group/VISHackathon/Home_3.png" alt="Welp home mockup 3" width={411} height={823} />
              </div>

              <h4 className={styles.previewTitle}>Mensa</h4>
              <div className={styles.previews}>
                <Image src="/projects/group/VISHackathon/Mensa_1.png" alt="Welp mensa mockup 1" width={411} height={823} />
                <Image src="/projects/group/VISHackathon/Mensa_2.png" alt="Welp mensa mockup 2" width={411} height={823} />
                <Image src="/projects/group/VISHackathon/Mensa_3.png" alt="Welp mensa mockup 3" width={411} height={823} />
                <Image src="/projects/group/VISHackathon/Mensa_4.png" alt="Welp mensa mockup 4" width={411} height={823} />
                <Image src="/projects/group/VISHackathon/Mensa_5.png" alt="Welp mensa mockup 5" width={411} height={823} />
              </div>

              <h4 className={styles.previewTitle}>Dish</h4>
              <div className={styles.previews}>
                <Image src="/projects/group/VISHackathon/Dish_1.png" alt="Welp dish mockup 1" width={411} height={823} />
                <Image src="/projects/group/VISHackathon/Dish_2.png" alt="Welp dish mockup 2" width={411} height={823} />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
