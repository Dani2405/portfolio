'use client'

import { useEffect, useState, type ReactNode } from 'react';
import { ProjectSection } from './ProjectParts';

const tab = 'block w-full rounded-b-[5px] p-[25px] text-[32px]';
const activeTab = 'border-0 border-t-2 border-solid border-body';
const inactiveTab = 'bg-[#060606] even:animate-glow hover:bg-steel';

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
      <div className="flex justify-evenly text-center">
        <a href="#solo" className={`${tab} ${showGroup ? inactiveTab : activeTab}`}>Solo Projects</a>
        <a href="#group" className={`${tab} ${showGroup ? activeTab : inactiveTab}`}>Group Projects</a>
      </div>
      <ProjectSection hidden={showGroup}>
        <h3>{soloTitle}</h3>
        {solo}
      </ProjectSection>
      <ProjectSection hidden={!showGroup}>
        <h3>Group Projects</h3>
        {group}
      </ProjectSection>
    </>
  );
};

export default ProjectTabs;
