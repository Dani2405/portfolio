import About from '../components/home/About';
import Portfolio from '../components/home/Portfolio';
import Skills from '../components/home/Skills';
import Experience from '../components/home/Experience';
import Playground from '../components/home/Playground';
import Emoji from '../components/common/Emoji';
import { HeaderLinks } from '../components/common/PageHeader';
import SocialLinks from '../components/common/SocialLinks';

export default function Home() {
  return (
    <>
      <header id="home">
        <div>
          <div className="flex flex-col items-center justify-center text-center">
            <div className="h-[300px] w-[300px] rounded-[300px] border-[7.5px] border-solid border-accent bg-steel bg-[url(/favicon.png)] bg-[length:300px_300px] bg-center bg-no-repeat tiny:h-[150px] tiny:w-[150px] tiny:bg-[length:165px_165px]"></div>
          </div>
          <h1 className="tiny:text-[1.25em]">Daniel Fischer</h1>
          <h2 className="tiny:text-[.75em]">Full-Stack Engineer</h2>
          <h3 className="tiny:text-[.75em]"><Emoji>🇨🇭</Emoji> Switzerland</h3>
          <HeaderLinks>
            <SocialLinks />
          </HeaderLinks>
        </div>
      </header>
      <About/>
      <hr/>
      <Experience/>
      <hr/>
      <Portfolio/>
      <hr/>
      <Playground/>
      <hr/>
      <Skills/>
    </>
  );
}
