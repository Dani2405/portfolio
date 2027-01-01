import Link from 'next/link';
import Image from 'next/image';
import { card } from '../common/card';

const categories = [
  { title: 'Game Development', href: '/portfolio/gamedev', icon: '/icons/gamedev/icon.png' },
  { title: 'Web Development', href: '/portfolio/dev', icon: '/icons/dev/icon.png' },
  { title: 'App Development', href: '/portfolio/mobiledev', icon: '/icons/mobiledev/icon.png' },
];

const Portfolio: React.FC = () => {
  return (
    <section id="portfolio" className="h-auto">
      <h3>Portfolio</h3>
      <div className={`${card} mb-[50px] flex flex-wrap items-center justify-center gap-[50px]`}>
        <Image className="h-auto w-[200px] rounded-[5px]" src="/projects/solo/mobile/weatherapp/final/weatherapp_3.png" alt="WeatherApp showing the weather in Paris: 22°C, clear sky and a forecast for the coming days" width={1290} height={2796} loading="eager" />
        <div className="flex-[1_1_250px] [&_a]:text-bright [&_a]:underline">
          <h4 className="m-0 text-[2em]">WeatherApp (2024)</h4>
          <p>A weather web app built with Next.js, React, TypeScript and Tailwind CSS.</p>
          <p>
            <Link href="https://dani2405.github.io/WeatherApp/" target="_blank" rel="noopener noreferrer">Live demo</Link>{' | '}
            <Link href="https://github.com/Dani2405/WeatherApp" target="_blank" rel="noopener noreferrer">GitHub</Link>
          </p>
        </div>
      </div>
      <div className="flex flex-wrap justify-evenly text-center tablet:flex-col">
        {categories.map(({ title, href, icon }) => (
          <Link href={href} key={title}>
            <div className="flex flex-col items-center justify-center rounded-[10px] p-[15px] hover:bg-accent">
              <div className="h-[250px] w-[250px] rounded-[250px] border-[5px] border-solid border-accent bg-primary bg-[length:175px_175px] bg-center bg-no-repeat" style={{ backgroundImage: `url(${icon})` }}></div>
              <h4 className="my-[.67em] text-[2em] text-bright underline">{title}</h4>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}

export default Portfolio;
