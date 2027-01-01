import type { Metadata } from 'next';
import Image from 'next/image';
import { Preview, ProjectHeader, Tech } from '@/components/projects/ProjectParts';
import styles from '@/components/projects/Projects.module.css';

export const metadata: Metadata = {
  title: 'Odys Group - Daniel Fischer',
  description: 'Mobile apps, websites and a game Daniel Fischer worked on with Odys Group.',
};

export default function OdysPage() {
  return (
    <>
      <ProjectHeader
        logo="/icons/odys/logo.png"
        logoColor="#1D1D1D"
        title="Odys"
        links={[
          { icon: 'Website', href: 'https://odys-group.com' },
          { icon: 'Instagram', href: 'https://www.instagram.com/odys.group' },
          { icon: 'GitHub', href: 'https://github.com/Odys-Group' },
          { icon: 'Email', href: 'mailto:info@odys-group.com' },
        ]}
      />

      <section className={styles.project}>
        <h3>Details</h3>
        <div className={styles.category}>
          <p>Built SaaS apps and client websites in a team of 5.</p>
        </div>

        <div className={styles.category}>
          <div className={styles.list}>
            <h4 id="mobileApps">Mobile Apps</h4>
            <div className={styles.item}>
              <h4>Quotio (2021) <Image className={styles.appIcon} src="/projects/group/odys/quotio.png" alt="quotio" width={512} height={512} /></h4>
              <p>Published</p>

              <h4>Development</h4>
              <h4 className={styles.previewTitle}>Technologies:</h4>
              <Tech names={['Dart', 'Flutter']} />

              <h4 className={styles.previewTitle}>Final product</h4>
              <div className={styles.previews}>
                <Image src="/projects/group/odys/quotioapp1.png" alt="Quotio screenshot 1" width={1440} height={2774} />
                <Image src="/projects/group/odys/quotioapp2.png" alt="Quotio screenshot 2" width={1440} height={2774} />
              </div>

              <h4 className={styles.previewTitle}>Mockup</h4>
              <div className={styles.previews}>
                <Image src="/projects/group/odys/quotio1.png" alt="Quotio mockup 1" width={375} height={812} />
                <Image src="/projects/group/odys/quotio2.png" alt="Quotio mockup 2" width={375} height={812} />
              </div>
            </div>

            <hr />

            <div className={styles.item}>
              <h4>Drinkio <Image className={styles.appIcon} src="/projects/group/odys/drinkio.png" alt="drinkio" width={512} height={512} /></h4>
              <p>Unpublished</p>

              <h4>Development</h4>
              <h4 className={styles.previewTitle}>Technologies:</h4>
              <Tech names={['Dart', 'Flutter']} />

              <h4 className={styles.previewTitle}>Final product</h4>
              <div className={styles.previews}>
                <Image src="/projects/group/odys/drinkioapp1.png" alt="Drinkio screenshot 1" width={1440} height={2772} />
                <Image src="/projects/group/odys/drinkioapp2.png" alt="Drinkio screenshot 2" width={1440} height={2772} />
                <Image src="/projects/group/odys/drinkioapp3.png" alt="Drinkio screenshot 3" width={1440} height={2772} />
                <Image src="/projects/group/odys/drinkioapp4.png" alt="Drinkio screenshot 4" width={1440} height={2772} />
              </div>

              <h4 className={styles.previewTitle}>Mockup</h4>
              <div className={styles.previews}>
                <Image src="/projects/group/odys/drinkio1.png" alt="Drinkio mockup 1" width={375} height={812} />
                <Image src="/projects/group/odys/drinkio2.png" alt="Drinkio mockup 2" width={375} height={812} />
                <Image src="/projects/group/odys/drinkio3.png" alt="Drinkio mockup 3" width={375} height={812} />
                <Image src="/projects/group/odys/drinkio4.png" alt="Drinkio mockup 4" width={375} height={812} />
              </div>
            </div>

            <hr />

            <div className={styles.item}>
              <h4 id="gameDev">CarDestroyer</h4>
              <p>Unpublished</p>

              <h4>Development</h4>
              <h4 className={styles.previewTitle}>Technologies:</h4>
              <Tech names={['Unity']} />

              <h4 className={styles.previewTitle}>Final product</h4>
              <div className={styles.previews}>
                <Image src="/projects/group/odys/cardestroyer1.png" alt="CarDestroyer screenshot 1" width={357} height={634} />
                <Image src="/projects/group/odys/cardestroyer2.png" alt="CarDestroyer screenshot 2" width={357} height={634} />
                <Image src="/projects/group/odys/cardestroyer3.png" alt="CarDestroyer screenshot 3" width={357} height={634} />
              </div>
            </div>
          </div>
        </div>

        <hr />

        <div className={styles.category}>
          <div className={styles.list}>
            <h4 id="webDev">Web/Desktop</h4>
            <div className={styles.item}>
              <h4>Oppy (2021)</h4>
              <Tech names={['HTML5', 'CSS3', 'JavaScript']}>
                <h4 className={styles.previewTitle}>Technologies:</h4>
              </Tech>
              <Preview src="/projects/solo/web/oppy.png" alt="Oppy website" width={1920} height={1080} />
            </div>

            <div className={styles.item}>
              <h4>BAM (2021)</h4>
              <Tech names={['Wordpress']}>
                <h4 className={styles.previewTitle}>Technologies:</h4>
              </Tech>
              <Preview src="/projects/group/odys/bam.png" alt="BAM website" width={1920} height={1080} />
            </div>

            <div className={styles.item}>
              <h4>FR Design Portfolio (2020)</h4>
              <Tech names={['React', 'Gatsby', 'Wordpress']}>
                <h4 className={styles.previewTitle}>Technologies:</h4>
              </Tech>
              <Preview src="/projects/group/odys/fr.png" alt="FR Design Portfolio website" width={1920} height={1080} />
            </div>

            <div className={styles.item}>
              <h4>Sonorum (2020)</h4>
              <Tech names={['Wix']}>
                <h4 className={styles.previewTitle}>Technologies:</h4>
              </Tech>
              <Preview src="/projects/group/odys/sonorum.png" alt="Sonorum website" width={1920} height={1080} />
            </div>

            <div className={styles.item}>
              <h4>Distorted (2020)</h4>
              <Tech names={['Wordpress']}>
                <h4 className={styles.previewTitle}>Technologies:</h4>
              </Tech>
              <Preview src="/projects/group/odys/distorted.png" alt="Distorted website" width={1920} height={1080} />
            </div>

            <div className={styles.item}>
              <h4>Odys Group (2019)</h4>
              <Tech names={['HTML5', 'CSS3', 'JavaScript']}>
                <h4 className={styles.previewTitle}>Technologies:</h4>
              </Tech>
              <Preview src="/projects/group/odys/odys.png" alt="Odys Group website" width={1920} height={1080} />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
