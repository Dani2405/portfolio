'use client'

import { useEffect, useState, type ReactNode } from 'react';
import styles from './Projects.module.css';

/**
 * Toggle between solo projects and group projects, #group in the address opens the group projects
 */
const ProjectTabs = ({ soloTitle = 'Solo Projects', solo, group }: { soloTitle?: string; solo: ReactNode; group: ReactNode }) => {
  const [showGroup, setShowGroup] = useState(false);

  useEffect(() => {
    const updateView = () => setShowGroup(window.location.hash === '#group');

    updateView();
    window.addEventListener('hashchange', updateView);
    return () => window.removeEventListener('hashchange', updateView);
  }, []);

  return (
    <>
      <div className={styles.tabs}>
        <a href="#solo" className={showGroup ? styles.inactiveTab : styles.activeTab}>Solo Projects</a>
        <a href="#group" className={showGroup ? styles.activeTab : styles.inactiveTab}>Group Projects</a>
      </div>
      <section className={styles.project} style={{ display: showGroup ? 'none' : 'block' }}>
        <h3>{soloTitle}</h3>
        {solo}
      </section>
      <section className={styles.project} style={{ display: showGroup ? 'block' : 'none' }}>
        <h3>Group Projects</h3>
        {group}
      </section>
    </>
  );
};

export default ProjectTabs;
