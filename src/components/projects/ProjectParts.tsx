import type { ComponentProps, ReactNode } from 'react';
import Image from 'next/image';
import PageHeader, { HeaderLinks } from '../common/PageHeader';
import { icons, viewBoxes, type IconName } from './icons';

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
export const ProjectHeader = ({ logo, logoColor = 'transparent', title, links }: ProjectHeaderProps) => (
  <PageHeader title={title} logo={logo} logoColor={logoColor}>
    <h2 className="tiny:text-[.75em]">Group Project</h2>
    {links && (
      <HeaderLinks>
        {links.map(({ icon, href }) => (
          <a key={icon} href={href} aria-label={icon} target="_blank" rel="noopener noreferrer">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path fill="currentColor" d={icons[icon]} />
            </svg>
          </a>
        ))}
      </HeaderLinks>
    )}
  </PageHeader>
);

/**
 * Section of a project page, it styles the links and lines of its content
 */
export const ProjectSection = ({ children, hidden = false }: { children: ReactNode; hidden?: boolean }) => (
  <section className={`h-auto min-h-screen [&_a:hover]:text-bright [&_a:hover]:underline [&_a]:text-white [&_hr]:my-[100px] ${hidden ? 'hidden' : 'block'}`}>
    {children}
  </section>
);

export const Category = ({ children }: { children: ReactNode }) => (
  <div className="mx-auto w-4/5">{children}</div>
);

export const List = ({ children }: { children: ReactNode }) => (
  <div className="flex flex-col">{children}</div>
);

export const Item = ({ children }: { children: ReactNode }) => (
  <div className="mb-[25px] [&_li]:p-[5px] [&_ul]:m-[5px] [&_ul]:list-[circle]">{children}</div>
);

/**
 * Titles, from the largest to the smallest: of a category, a list, an item and a part of an item
 */
export const CategoryTitle = (props: ComponentProps<'h4'>) => (
  <h4 className="mb-[15px] mt-[150px] text-[56px] tablet:text-[28px]" {...props} />
);

export const ListTitle = (props: ComponentProps<'h4'>) => (
  <h4 className="mb-[15px] mt-[150px] text-[56px] tablet:text-[32px]" {...props} />
);

export const ItemTitle = (props: ComponentProps<'h4'>) => (
  <h4 className="mb-[15px] mt-[25px] text-[28px] tablet:first:text-[24px]" {...props} />
);

export const PartTitle = (props: ComponentProps<'h4'>) => (
  <h4 className="mb-[15px] mt-[25px] text-[20px] tablet:first:text-[24px]" {...props} />
);

/**
 * Small app icon next to a title
 */
export const AppIcon = ({ alt, ...image }: ComponentProps<typeof Image>) => (
  <Image className="-mb-[10px] h-[40px] w-auto rounded-[10px]" alt={alt} {...image} />
);

/**
 * Row of technology icons, the children are shown in front of them
 */
export const Tech = ({ names, children }: { names: IconName[]; children?: ReactNode }) => (
  <div className="flex [&_svg:hover]:text-bright [&_svg]:w-[50px] [&_svg]:p-[10px]">
    {children}
    {names.map((name) => (
      <svg key={name} viewBox={viewBoxes[name] ?? '0 0 24 24'}>
        <title>{name}</title>
        <path fill="currentColor" d={icons[name]} />
      </svg>
    ))}
  </div>
);

/**
 * Row of pictures, one below the other on small screens
 */
export const Previews = ({ children }: { children: ReactNode }) => (
  <div className="flex w-full flex-wrap justify-evenly tablet:flex-col tablet:flex-nowrap tablet:justify-between [&_img]:mb-[50px] [&_img]:h-auto [&_img]:w-[25.5%] [&_img]:rounded-[5px] tablet:[&_img]:mb-[25px] tablet:[&_img]:!w-full">
    {children}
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
  <div className="mt-[15px] flex flex-col items-center">
    <Image className="h-auto w-auto max-w-full rounded-[5px] tablet:w-full" alt={alt} {...image} />
    {desc && <p className="mt-[5px] text-center text-[14px]">{desc}</p>}
  </div>
);

/**
 * Embedded YouTube video
 */
export const Video = ({ id, title }: { id: string; title: string }) => (
  <div className="relative mt-[15px] flex flex-col items-center pb-[56.25%]">
    <iframe
      className="absolute left-0 top-0 h-full w-full border-0"
      title={title}
      src={`https://www.youtube.com/embed/${id}`}
      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
      allowFullScreen
    />
  </div>
);

interface TeamMemberProps {
  name: string;
  role: string;
  image: Pick<ComponentProps<typeof Image>, 'src' | 'width' | 'height'>;
  href?: string;
}

/**
 * Team member with a round picture, with an optional link
 */
export const TeamMember = ({ name, role, image, href }: TeamMemberProps) => {
  const style = 'mb-[25px] rounded-[25px] p-[15px] hover:bg-[#0e0f10]';
  const content = (
    <>
      <Image className="h-[200px] w-[200px] rounded-[200px] border-[5px] border-solid border-accent bg-steel" alt={name} {...image} />
      <p className="text-center">{name}<br /><span className="text-[14px] font-bold">{role}</span></p>
    </>
  );

  return href
    ? <a className={style} href={href} target="_blank" rel="noopener noreferrer">{content}</a>
    : <div className={style}>{content}</div>;
};

export const GroupItems = ({ children }: { children: ReactNode }) => (
  <div className="flex flex-wrap content-around justify-evenly">{children}</div>
);

interface GroupItemProps {
  icon: string;
  // Shows the icon in its own size instead of fitting it into the circle
  originalSize?: boolean;
  children: ReactNode;
}

/**
 * Group project with a round icon, its title is underlined inside a link
 */
export const GroupItem = ({ icon, originalSize = false, children }: GroupItemProps) => (
  <div className="mb-[25px] flex flex-col items-center justify-center rounded-[10px] p-[15px] text-bright hover:bg-accent [&_h4]:my-[.67em] [&_h4]:text-center [&_h4]:text-[2em] [&_p]:mt-0 [&_p]:max-w-[350px] [&_p]:text-center [a_&_h4]:underline">
    <div className={`h-[250px] w-[250px] rounded-[250px] border-[5px] border-solid border-accent bg-primary bg-center bg-no-repeat ${originalSize ? 'bg-auto' : 'bg-contain'}`} style={{ backgroundImage: `url(${icon})` }}></div>
    {children}
  </div>
);
