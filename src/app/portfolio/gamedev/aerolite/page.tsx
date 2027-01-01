import type { Metadata } from 'next';
import { Preview, ProjectHeader, Tech } from '@/components/projects/ProjectParts';
import styles from '@/components/projects/Projects.module.css';

export const metadata: Metadata = {
  title: 'Aerolite Entertainment - Daniel Fischer',
  description: 'Origin Unknown, a team game project in Unreal Engine with Aerolite Entertainment.',
};

export default function AerolitePage() {
  return (
    <>
      <ProjectHeader
        logo="/icons/aerolite/logo.png"
        title={<>Aerolite<br />Entertainment</>}
        links={[
          { icon: 'Steam', href: 'https://store.steampowered.com/app/2323570/Origin_Unknown/' },
          { icon: 'Instagram', href: 'https://www.instagram.com/aerolite_games' },
          { icon: 'Twitter', href: 'https://twitter.com/Aerolite_games' },
          { icon: 'Reddit', href: 'https://www.reddit.com/user/Aerolite_games' },
        ]}
      />

      <section className={styles.project}>
        <h3>Details</h3>
        <div className={styles.category}>
          <h4>United by dedication</h4>
          <p>
            &quot;Aerolite Entertainment is an international indie game development team that focuses on creating 3D games in Unreal Engine.
          </p>
          <p>
            We have been working on games since 2021, utilizing softwares such as Perforce, Unreal Engine, Maya, zBrush, Adobe programs like Substance, and more.
            We have been able to construct games with the purpose of honing our skills.&quot;
          </p>
          <p>Team size: 15+</p>
          <p>Members from around the world: USA, Europe, Africa, India, UK, Switzerland, Italy</p>

          <h4>Project - Origin Unknown (2021-2022)</h4>
          <p>Horror game in Unreal Engine 4, developed with a team of 15+.</p>

          <div className={styles.list}>
            <div className={styles.item}>
              <h4>Development</h4>
              <h4 className={styles.previewTitle}>Technologies:</h4>
              <Tech names={['Unreal Engine 4']} />

              <h4>Blueprints</h4>
              <h4 className={styles.previewTitle}>Player:</h4>
              <li>Movement system</li>
              <ul>
                <li>Sprinting</li>
                <li>Stamina</li>
              </ul>
              <li>Shooting system</li>
              <ul>
                <li>Raycasting</li>
                <li>Fake Projectiles shooting to center of screen</li>
              </ul>
              <li>Gun system</li>
              <ul>
                <li>Shooting</li>
                <li>Ammunition</li>
                <li>Reloading</li>
                <li>Overheating</li>
                <li>Aiming</li>
              </ul>
              <li>Triggering and handling animations/sounds</li>
              <ul>
                <li>Shooting</li>
                <li>Overheating</li>
                <li>Aiming</li>
                <li>Gun-through-wall avoidance</li>
              </ul>
              <Preview src="/projects/solo/game/wallavoidance.png" alt="Gun animation next to a wall" width={1329} height={637} desc="Collision triggers animation" />

              <h4 className={styles.previewTitle}>AI:</h4>
              <li>Patrolling</li>
              <li>Chasing</li>
              <li>Damage system</li>
              <ul>
                <li>Taking damage</li>
                <li>Inflicting damage</li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
