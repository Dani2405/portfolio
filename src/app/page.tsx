import About from '../components/home/About';
import Portfolio from '../components/home/Portfolio';
import Skills from '../components/home/Skills';
import Experience from '../components/home/Experience';
import Playground from '../components/home/Playground';
import Emoji from '../components/common/Emoji';
import SocialLinks from '../components/common/SocialLinks';

export default function Home() {
  return (
    <>
      <header id="home">
        <div>
          <div id="headerContainer">
            <div id="headerAvatar"></div>
          </div>
          <h1>Daniel Fischer</h1>
          <h2>Full-Stack Engineer</h2>
          <h3><Emoji>🇨🇭</Emoji> Switzerland</h3>
          <div id="headerLinks" className="links">
            <SocialLinks />
          </div>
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
