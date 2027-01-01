import Link from 'next/link';
import Image from 'next/image';

const Portfolio: React.FC = () => {
  return (
    <section id="portfolio">
      <h3>Portfolio</h3>
      <div id="featuredProject" className="skillListCategory">
        <Image src="/projects/solo/mobile/weatherapp/final/weatherapp_3.png" alt="WeatherApp showing the weather in Paris: 22°C, clear sky and a forecast for the coming days" width={1290} height={2796} loading="eager" />
        <div>
          <h4>WeatherApp (2024)</h4>
          <p>A weather web app built with Next.js, React, TypeScript and Tailwind CSS.</p>
          <p>
            <Link href="https://dani2405.github.io/WeatherApp/" target="_blank" rel="noopener noreferrer">Live demo</Link>{' | '}
            <Link href="https://github.com/Dani2405/WeatherApp" target="_blank" rel="noopener noreferrer">GitHub</Link>
          </p>
        </div>
      </div>
      <div id="soloProjectList" className="projectList">
        <Link href="/portfolio/gamedev">
          <div className="projectItem">
            <div className="projectIcon" style={{backgroundImage: "url(/icons/gamedev/icon.png)"}}></div>
            <h4>Game Development</h4>
          </div>
        </Link>
        <Link href="/portfolio/dev">
          <div className="projectItem">
            <div className="projectIcon" style={{backgroundImage: "url(/icons/dev/icon.png)"}}></div>
            <h4>Web Development</h4>
          </div>
        </Link>
        <Link href="/portfolio/mobiledev">
          <div className="projectItem">
            <div className="projectIcon" style={{backgroundImage: "url(/icons/mobiledev/icon.png)"}}></div>
            <h4>App Development</h4>
          </div>
        </Link>
      </div>
    </section>
  );
}

export default Portfolio;
