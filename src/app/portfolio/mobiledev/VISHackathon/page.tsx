import type { Metadata } from 'next';
import Image from 'next/image';
import {
  Category,
  Item,
  ItemTitle,
  List,
  ListTitle,
  PartTitle,
  Previews,
  ProjectHeader,
  ProjectSection,
  Tech,
} from '@/components/projects/ProjectParts';

export const metadata: Metadata = {
  title: 'Welp - Daniel Fischer',
  description: 'Welp, a group project built with Flutter at the ETH Zürich VIScon Hackathon 2023.',
};

export default function WelpPage() {
  return (
    <>
      <ProjectHeader
        logo="/icons/VISHackathon/logo.png"
        title={<>ETH Zürich - VIScon<br />Hackathon 2023.10: Welp</>}
      />

      <ProjectSection>
        <h3>Details</h3>
        <Category>
          <List>
            <ListTitle>Welp</ListTitle>
            <Item>
              <p>An app concept for ETH canteens where students can browse dishes, rate them and see how busy each place is. Made with a team at VIScon Hackathon 2023.</p>
              <ItemTitle>Development</ItemTitle>
              <PartTitle>Technologies:</PartTitle>
              <Tech names={['Dart', 'Flutter', 'Firebase']} />

              <ItemTitle>Mockup</ItemTitle>

              <PartTitle>Home</PartTitle>
              <Previews>
                <Image src="/projects/group/VISHackathon/Home_1.png" alt="Welp home mockup 1" width={411} height={823} />
                <Image src="/projects/group/VISHackathon/Home_2.png" alt="Welp home mockup 2" width={411} height={823} />
                <Image src="/projects/group/VISHackathon/Home_3.png" alt="Welp home mockup 3" width={411} height={823} />
              </Previews>

              <PartTitle>Mensa</PartTitle>
              <Previews>
                <Image src="/projects/group/VISHackathon/Mensa_1.png" alt="Welp mensa mockup 1" width={411} height={823} />
                <Image src="/projects/group/VISHackathon/Mensa_2.png" alt="Welp mensa mockup 2" width={411} height={823} />
                <Image src="/projects/group/VISHackathon/Mensa_3.png" alt="Welp mensa mockup 3" width={411} height={823} />
                <Image src="/projects/group/VISHackathon/Mensa_4.png" alt="Welp mensa mockup 4" width={411} height={823} />
                <Image src="/projects/group/VISHackathon/Mensa_5.png" alt="Welp mensa mockup 5" width={411} height={823} />
              </Previews>

              <PartTitle>Dish</PartTitle>
              <Previews>
                <Image src="/projects/group/VISHackathon/Dish_1.png" alt="Welp dish mockup 1" width={411} height={823} />
                <Image src="/projects/group/VISHackathon/Dish_2.png" alt="Welp dish mockup 2" width={411} height={823} />
              </Previews>
            </Item>
          </List>
        </Category>
      </ProjectSection>
    </>
  );
}
