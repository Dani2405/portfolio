import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import PageHeader from '@/components/common/PageHeader';
import {
  Category,
  CategoryTitle,
  GroupItem,
  GroupItems,
  Item,
  ItemTitle,
  List,
  ListTitle,
  PartTitle,
  Preview,
  Previews,
  Tech,
} from '@/components/projects/ProjectParts';
import ProjectTabs from '@/components/projects/ProjectTabs';

export const metadata: Metadata = {
  title: 'Web Development - Daniel Fischer',
  description: 'Web development projects by Daniel Fischer, from early websites to group work with Odys Group.',
};

const SoloProjects = () => (
  <>
    <Category>
      <CategoryTitle>WeatherApp (2024)</CategoryTitle>
      <p>A weather app that shows current conditions, local time and a four-day forecast for cities around the world.</p>
      <p>You can check out the <a href="https://github.com/Dani2405/WeatherApp" target="_blank" rel="noopener noreferrer">public GitHub repo here</a> or the <a href="https://dani2405.github.io/WeatherApp/" target="_blank" rel="noopener noreferrer">live demo here</a>
      </p>
      <List>
        <Item>

          <ItemTitle>Development</ItemTitle>
          <PartTitle>Technologies:</PartTitle>
          <Tech names={['Next.js', 'React', 'TypeScript', 'TailwindCSS']} />

          <ItemTitle>Final product</ItemTitle>
          <PartTitle>Main page</PartTitle>
          <Previews>
            <Image src="/projects/solo/mobile/weatherapp/final/weatherapp_1.png" alt="WeatherApp final product main page 1" width={1290} height={2796} />
            <Image src="/projects/solo/mobile/weatherapp/final/weatherapp_2.png" alt="WeatherApp final product main page 2" width={1290} height={2796} />
            <Image src="/projects/solo/mobile/weatherapp/final/weatherapp_3.png" alt="WeatherApp final product main page 3" width={1290} height={2796} />
          </Previews>
          <PartTitle>Sidebar</PartTitle>
          <Previews>
            <Image src="/projects/solo/mobile/weatherapp/final/weatherappmenu_1.png" alt="WeatherApp final product sidebar 1" width={1290} height={2796} />
            <Image src="/projects/solo/mobile/weatherapp/final/weatherappmenu_2.png" alt="WeatherApp final product sidebar 2" width={1290} height={2796} />
          </Previews>

          <ItemTitle>Mockup</ItemTitle>
          <PartTitle>Main page</PartTitle>
          <Previews>
            <Image src="/projects/solo/mobile/weatherapp/mockup/weatherapp_1.png" alt="WeatherApp mockup main page 1" width={430} height={932} />
            <Image src="/projects/solo/mobile/weatherapp/mockup/weatherapp_2.png" alt="WeatherApp mockup main page 2" width={430} height={932} />
            <Image src="/projects/solo/mobile/weatherapp/mockup/weatherapp_3.png" alt="WeatherApp mockup main page 3" width={430} height={932} />
          </Previews>
          <PartTitle>Sidebar</PartTitle>
          <Previews>
            <Image src="/projects/solo/mobile/weatherapp/mockup/weatherappmenu_1.png" alt="WeatherApp mockup sidebar 1" width={430} height={932} />
            <Image src="/projects/solo/mobile/weatherapp/mockup/weatherappmenu_2.png" alt="WeatherApp mockup sidebar 2" width={430} height={932} />
          </Previews>
        </Item>
      </List>
    </Category>

    <Category>
      <CategoryTitle>2024-Present</CategoryTitle>

      <List>

        <Item>
          <ItemTitle>Technologies:</ItemTitle>
          <Tech names={['Next.js', 'React', 'TypeScript']} />
        </Item>

        <Item>
          <ItemTitle>Portfolio (Current site)</ItemTitle>
          <p>My personal website, rebuilt with Next.js, React and TypeScript.</p>
          <p>You can check out the <a href="https://github.com/Dani2405/portfolio" target="_blank" rel="noopener noreferrer">public GitHub repo here</a></p>
          <Preview src="/projects/solo/web/portfolio3.png" alt="Current portfolio" width={1920} height={1080} />
        </Item>
      </List>
    </Category>

    <Category>
      <CategoryTitle>2019-2023</CategoryTitle>

      <List>

        <Item>
          <ItemTitle>Technologies:</ItemTitle>
          <Tech names={['HTML5', 'CSS3', 'JavaScript']} />
        </Item>

        <Item>
          <ItemTitle>Portfolio (Previous version)</ItemTitle>
          <p>The previous version of this website, built with plain HTML, CSS and JavaScript.</p>
          <Preview src="/projects/solo/web/portfolio2.png" alt="Previous portfolio" width={1920} height={1080} />
        </Item>

        <Item>
          <ItemTitle>Bird Shooter mini-game (<Link href="/playground/birdshooter/" target="_blank">Live Preview</Link>)</ItemTitle>
          <Preview src="/projects/solo/web/comingsoon.png" alt="Bird Shooter mini-game" width={1920} height={1080} />
        </Item>

        <Item>
          <ItemTitle>Oppy Website</ItemTitle>
          <Preview src="/projects/solo/web/oppy.png" alt="Oppy Website" width={1920} height={1080} />
        </Item>
      </List>
    </Category>

    <Category>
      <CategoryTitle>Experiments</CategoryTitle>

      <List>

        <Item>
          <ItemTitle>Robot vacuum learning experiment (2026 - 2027)</ItemTitle>
          <p>Personal project</p>
          <p>A simulated robot vacuum that learns to clean rooms through reinforcement learning. I built the simulation with 11 room maps and trained a neural network (DQN) in PyTorch. The network makes most of the decisions, while hand-written pathfinding handles missed spots and the way home. In a test across all 11 rooms, it cleaned about 95% of the floor on average and always made it back to its starting point.</p>
          <p>Technologies: Python, PyTorch, Gymnasium, Pygame</p>
          <p>You can <Link href="/playground/vacuum/">try it in your browser here</Link></p>
        </Item>
      </List>
    </Category>

    <Category>
      <List>
        <ListTitle>Early projects</ListTitle>
        <p>2013-2018</p>

        <Item>
          <ItemTitle>Technologies:</ItemTitle>
          <Tech names={['HTML5', 'CSS3', 'JavaScript']} />
        </Item>

        <Item>
          <ItemTitle>Blog 2 (Version 2)</ItemTitle>
          <Preview src="/projects/solo/web/blog3.png" alt="Blog 2 (Version 2)" width={1920} height={1080} />
        </Item>
        <Item>
          <ItemTitle>OS-like website</ItemTitle>
          <Preview src="/projects/solo/web/DaniOS.png" alt="OS-like website" width={1920} height={1080} />
        </Item>
        <Item>
          <ItemTitle>Password generator</ItemTitle>
          <Preview src="/projects/solo/web/pgen.png" alt="Password generator" width={1920} height={995} />
        </Item>
        <Item>
          <ItemTitle>Blog 2 (Version 1)</ItemTitle>
          <Preview src="/projects/solo/web/blog2.gif" alt="Blog 2 (Version 1)" width={1366} height={680} />
        </Item>
        <Item>
          <ItemTitle>Blog 1</ItemTitle>
          <Preview src="/projects/solo/web/blog1.png" alt="Blog 1" width={1366} height={682} />
        </Item>
        <Item>
          <ItemTitle>First portfolio</ItemTitle>
          <Preview src="/projects/solo/web/portfolio1.png" alt="First portfolio" width={1920} height={1080} />
        </Item>
      </List>
    </Category>
  </>
);

const GroupProjects = () => (
  <GroupItems>
    <Link href="/projects/group/odys#webDev">
      <GroupItem icon="/icons/odys/logo.png">
        <h4>Odys Group</h4>
        <p>Built SaaS apps and client websites in a team of 5.</p>
      </GroupItem>
    </Link>
  </GroupItems>
);

export default function WebDevelopmentPage() {
  return (
    <>
      <PageHeader title={<>Web<br />Development</>} logo="/icons/dev/icon.png" />
      <ProjectTabs soloTitle="Details" solo={<SoloProjects />} group={<GroupProjects />} />
    </>
  );
}
