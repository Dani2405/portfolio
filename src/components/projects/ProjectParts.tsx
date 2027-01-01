import type { ReactNode } from 'react';
import Image from 'next/image';
import { icons, viewBoxes, type IconName } from './icons';
import styles from './Projects.module.css';

interface HeaderLink {
  icon: IconName;
  href: string;
}

interface ProjectHeaderProps {
  logo: string;
  logoColor?: string;
  title: ReactNode;
  links?: HeaderLink[];
}

/**
 * Header of a group project, with its logo and links
 */
export const ProjectHeader = ({ logo, logoColor, title, links }: ProjectHeaderProps) => (
  <header id="home" className={styles.header}>
    <div>
      <div id="headerContainer">
        <div className={styles.headerLogo} style={{ backgroundImage: `url(${logo})`, backgroundSize: 'cover', backgroundColor: logoColor ?? 'transparent' }}></div>
      </div>
      <h1>{title}</h1>
      <h2>Group Project</h2>
      {links && (
        <div id="headerLinks" className="links">
          {links.map(({ icon, href }) => (
            <a key={icon} href={href} aria-label={icon} target="_blank" rel="noopener noreferrer">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path fill="currentColor" d={icons[icon]} />
              </svg>
            </a>
          ))}
        </div>
      )}
    </div>
  </header>
);

/**
 * Row of technology icons, the children are shown in front of them
 */
export const Tech = ({ names, children }: { names: IconName[]; children?: ReactNode }) => (
  <div className={styles.tech}>
    {children}
    {names.map((name) => (
      <svg key={name} viewBox={viewBoxes[name] ?? '0 0 24 24'}>
        <title>{name}</title>
        <path fill="currentColor" d={icons[name]} />
      </svg>
    ))}
  </div>
);

interface PreviewProps {
  src: string;
  alt: string;
  width: number;
  height: number;
  desc?: string;
}

/**
 * Large picture with an optional description
 */
export const Preview = ({ desc, alt, ...image }: PreviewProps) => (
  <div className={styles.preview}>
    <Image alt={alt} {...image} />
    {desc && <p className={styles.previewDesc}>{desc}</p>}
  </div>
);

/**
 * Embedded YouTube video
 */
export const Video = ({ id, title }: { id: string; title: string }) => (
  <div className={`${styles.preview} ${styles.video}`}>
    <iframe
      title={title}
      src={`https://www.youtube.com/embed/${id}`}
      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
      allowFullScreen
    />
  </div>
);
