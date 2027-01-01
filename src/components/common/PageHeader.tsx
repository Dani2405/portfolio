import type { ReactNode } from 'react';

/**
 * Row of icon links below the title
 */
export const HeaderLinks = ({ children }: { children: ReactNode }) => (
  <div className="mt-[50px] flex justify-center tiny:m-auto tiny:w-3/4 tiny:flex-wrap tiny:justify-evenly [&_svg]:w-[50px] tiny:[&_svg]:w-[30px]">
    {children}
  </div>
);

interface PageHeaderProps {
  title: ReactNode;
  logo?: string;
  // The logo fills the whole circle, in front of this color
  logoColor?: string;
  children?: ReactNode;
}

/**
 * Full-height header of a page, with an optional round logo above the title
 */
const PageHeader = ({ title, logo, logoColor, children }: PageHeaderProps) => (
  <header id="home">
    <div>
      {logo && (
        <div className="flex flex-col items-center justify-center text-center">
          <div
            className={`h-[300px] w-[300px] rounded-[300px] border-[7.5px] border-solid border-accent bg-center bg-no-repeat ${logoColor ? 'bg-cover' : 'bg-secondary bg-[length:200px_200px]'}`}
            style={{ backgroundImage: `url(${logo})`, backgroundColor: logoColor }}
          ></div>
        </div>
      )}
      <h1 className="mb-0 text-[4em] tracking-[10px] tablet:px-[5px] tablet:text-[1.5em]">{title}</h1>
      {children}
    </div>
  </header>
);

export default PageHeader;
