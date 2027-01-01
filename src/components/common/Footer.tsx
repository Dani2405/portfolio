'use client'
import SocialLinks from './SocialLinks';
import { useEffect, useState } from 'react';
import { MdCopyright } from 'react-icons/md';

const footerRow = 'flex w-full max-w-content items-center justify-between tablet:flex-col tablet:justify-evenly';

const Footer: React.FC = () => {
  const [currentYear, setCurrentYear] = useState<number>(new Date().getFullYear());

  useEffect(() => {
    setCurrentYear(new Date().getFullYear());
  }, []);

  return (
    <footer className="flex flex-col content-center items-center justify-center self-center bg-accent px-[5%] py-[50px] text-white tablet:h-auto tablet:justify-evenly">
      <div className={footerRow}>
        <span className="ml-[25px] font-signature text-[36px] text-white phone:mb-[40px]">Daniel Fischer</span>
        <div className="flex items-center justify-center tablet:w-4/5 tablet:flex-wrap tablet:justify-evenly [&_svg]:w-[50px] [&_svg]:px-[15px] [&_svg]:text-white [&_svg:hover]:text-bright">
          <SocialLinks />
        </div>
      </div>
      <div className={`${footerRow} text-[14px] text-body`}>
        <span className="tablet:my-[10px]">
          <MdCopyright size={12} /> 2021 - {currentYear}
        </span>
      </div>
    </footer>
  );
};

export default Footer;
