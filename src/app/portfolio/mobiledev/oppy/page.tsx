import type { Metadata } from 'next';
import Image from 'next/image';
import { Preview, ProjectHeader, Tech } from '@/components/projects/ProjectParts';
import styles from '@/components/projects/Projects.module.css';

export const metadata: Metadata = {
  title: 'Oppy - Daniel Fischer',
  description: 'Concept and development of a social media app (rebuild ongoing).',
};

export default function OppyPage() {
  return (
    <>
      <ProjectHeader
        logo="/icons/oppy/logo.png"
        title="Oppy"
        links={[
          { icon: 'Instagram', href: 'https://www.instagram.com/oppyapp' },
          { icon: 'Twitter', href: 'https://twitter.com/oppy_app' },
          { icon: 'GitHub', href: 'https://github.com/oppyapp' },
        ]}
      />

      <section className={styles.project}>
        <h3>Details</h3>
        <div className={styles.category}>
          <div className={styles.list}>
            <h4>App <Image className={styles.appIcon} src="/projects/group/oppy/oppy.png" alt="oppy" width={512} height={512} /></h4>
            <div className={styles.item}>
              <p>Concept and development of a social media app (rebuild ongoing).</p>

              <h4>Development</h4>
              <h4 className={styles.previewTitle}>Technologies:</h4>
              <Tech names={['Dart', 'Flutter', 'Firebase']} />

              <h4>Mockup</h4>
              <h4 className={styles.previewTitle}>Login and password recovery</h4>
              <div className={styles.previews}>
                <Image src="/projects/group/oppy/login1.png" alt="Oppy login mockup 1" width={375} height={812} />
                <Image src="/projects/group/oppy/login2.png" alt="Oppy login mockup 2" width={375} height={812} />
              </div>
              <h4 className={styles.previewTitle}>Sign-up flow</h4>
              <div className={styles.previews}>
                <Image src="/projects/solo/mobile/oppy/signup1.png" alt="Oppy sign-up mockup 1" width={375} height={812} />
                <Image src="/projects/solo/mobile/oppy/signup2.png" alt="Oppy sign-up mockup 2" width={375} height={812} />
                <Image src="/projects/solo/mobile/oppy/signup3.png" alt="Oppy sign-up mockup 3" width={375} height={812} />
                <Image src="/projects/solo/mobile/oppy/signup4.png" alt="Oppy sign-up mockup 4" width={375} height={812} />
              </div>
              <h4 className={styles.previewTitle}>User profile and messaging</h4>
              <div className={styles.previews}>
                <Image src="/projects/solo/mobile/oppy/profile1.png" alt="Oppy profile and messaging mockup 1" width={375} height={812} />
                <Image src="/projects/solo/mobile/oppy/profile2.png" alt="Oppy profile and messaging mockup 2" width={375} height={812} />
                <Image src="/projects/solo/mobile/oppy/profile3.png" alt="Oppy profile and messaging mockup 3" width={375} height={812} />
              </div>
              <h4 className={styles.previewTitle}>Card prototypes</h4>
              <div className={styles.previews}>
                <Image src="/projects/solo/mobile/oppy/cardprototype1.png" alt="Oppy card prototype 1" width={375} height={812} />
                <Image src="/projects/solo/mobile/oppy/cardprototype2.png" alt="Oppy card prototype 2" width={375} height={813} />
                <Image src="/projects/solo/mobile/oppy/cardprototype3.png" alt="Oppy card prototype 3" width={375} height={812} />
                <Image src="/projects/solo/mobile/oppy/cardprototype4.png" alt="Oppy card prototype 4" width={375} height={812} />
              </div>
            </div>

            <hr />

            <div className={styles.list}>
              <h4>Website</h4>
              <div className={styles.item}>
                <p>You can check out the <a href="https://github.com/Dani2405/oppy-website" target="_blank" rel="noopener noreferrer">public GitHub repo</a> if interested</p>
                <h4>Development</h4>
                <h4 className={styles.previewTitle}>Technologies:</h4>
                <Tech names={['HTML5', 'CSS3', 'JavaScript']} />
              </div>

              <div className={styles.item}>
                <h4>Final product</h4>
                <Preview src="/projects/solo/web/oppy.png" alt="Oppy website home page" width={1920} height={1080} />
                <Preview src="/projects/group/oppy/product.png" alt="Oppy website product page" width={1919} height={829} />
                <Preview src="/projects/group/oppy/about.png" alt="Oppy website about page" width={1920} height={1080} />
                <Preview src="/projects/group/oppy/funding.png" alt="Oppy website funding page" width={1920} height={1080} />
                <Preview src="/projects/group/oppy/contact.png" alt="Oppy website contact page" width={1920} height={1080} />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
