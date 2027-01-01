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
  PartTitle,
  Previews,
  Tech,
} from '@/components/projects/ProjectParts';
import ProjectTabs from '@/components/projects/ProjectTabs';

export const metadata: Metadata = {
  title: 'App Development - Daniel Fischer',
  description: 'App development projects by Daniel Fischer: solo, group and hackathon work.',
};

const SoloProjects = () => (
  <>
    <Category>
      <CategoryTitle>SplitterClicker (2021)</CategoryTitle>
      <p>Mobile game, unpublished</p>
      <List>
        <Item>

          <ItemTitle>Development</ItemTitle>
          <PartTitle>Technologies:</PartTitle>
          <Tech names={['Dart', 'Flutter']} />

          <ItemTitle>Final product</ItemTitle>
          <Previews>
            <Image src="/projects/solo/mobile/splitterclicker/splitterclicker1.png" alt="SplitterClicker final product 1" width={750} height={1334} />
            <Image src="/projects/solo/mobile/splitterclicker/splitterclicker2.png" alt="SplitterClicker final product 2" width={750} height={1334} />
          </Previews>
        </Item>
      </List>
    </Category>

    <hr />

    <Category>
      <CategoryTitle>Flutter Basics (2020)</CategoryTitle>
      <p>Unpublished</p>
      <List>
        <Item>

          <ItemTitle>Development</ItemTitle>
          <PartTitle>Technologies:</PartTitle>
          <Tech names={['Dart', 'Flutter', 'Firebase']} />

          <ItemTitle>Final product</ItemTitle>
          <Previews>
            <Image src="/projects/solo/mobile/flutterbasics/flutterbasicsfinal1.png" alt="Flutter Basics final product 1" width={1440} height={3040} />
            <Image src="/projects/solo/mobile/flutterbasics/flutterbasicsfinal2.png" alt="Flutter Basics final product 2" width={1440} height={3040} />
          </Previews>
        </Item>
        <Item>
          <ItemTitle>Mockup</ItemTitle>
          <Previews>
            <Image src="/projects/solo/mobile/flutterbasics/flutterbasicsmockup1.png" alt="Flutter Basics mockup 1" width={411} height={823} />
            <Image src="/projects/solo/mobile/flutterbasics/flutterbasicsmockup2.png" alt="Flutter Basics mockup 2" width={411} height={823} />
          </Previews>
        </Item>
      </List>
    </Category>
  </>
);

const GroupProjects = () => (
  <GroupItems>
    <Link href="/portfolio/mobiledev/VISHackathon">
      <GroupItem icon="/icons/VISHackathon/logo.png">
        <h4>ETH Zürich - VIScon<br />Hackathon 2023.10: Welp</h4>
        <p>An app concept for ETH canteens where students can browse dishes, rate them and see how busy each place is. Made with a team at VIScon Hackathon 2023.</p>
      </GroupItem>
    </Link>

    <Link href="/portfolio/mobiledev/oppy">
      <GroupItem icon="/icons/oppy/logo.png">
        <h4>Oppy</h4>
        <p>Concept and development of a social media app (rebuild ongoing).</p>
      </GroupItem>
    </Link>

    <Link href="/projects/group/odys#mobileApps">
      <GroupItem icon="/icons/odys/logo.png">
        <h4>Odys Group</h4>
        <p>Built SaaS apps and client websites in a team of 5.</p>
      </GroupItem>
    </Link>
  </GroupItems>
);

export default function AppDevelopmentPage() {
  return (
    <>
      <PageHeader title={<>App<br />Development</>} logo="/icons/mobiledev/icon.png" />
      <ProjectTabs soloTitle="Details" solo={<SoloProjects />} group={<GroupProjects />} />
    </>
  );
}
