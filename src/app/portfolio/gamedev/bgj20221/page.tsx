import type { Metadata } from 'next';
import Image from 'next/image';
import {
  Category,
  Item,
  ItemTitle,
  List,
  ListTitle,
  PartTitle,
  Preview,
  Previews,
  ProjectHeader,
  ProjectSection,
  TeamMember,
  Tech,
  Video,
} from '@/components/projects/ProjectParts';

export const metadata: Metadata = {
  title: 'Brackeys Game Jam 2022.1 - Daniel Fischer',
  description: 'Monsters Scare Me, a game made by a team of four for Brackeys Game Jam 2022.1.',
};

export default function BrackeysGameJamPage() {
  return (
    <>
      <ProjectHeader
        logo="/icons/bgj20221/logo.png"
        title={<>Brackeys<br />Game Jam 2022.1</>}
        links={[{ icon: 'Website', href: 'https://dani2405.itch.io/monsters-scare-me' }]}
      />

      <ProjectSection>
        <h3>Details</h3>
        <Category>
          <List>
            <ListTitle>Team</ListTitle>
            <div className="flex flex-wrap justify-around">
              <TeamMember name="Daniel Fischer" role="Developer" image={{ src: '/favicon.png', width: 1024, height: 1001 }} />
              <TeamMember name="Elio Sasso" role="Developer" image={{ src: '/projects/group/BGJ20221/team/ES.jpg', width: 699, height: 676 }} href="https://www.linkedin.com/in/eliosassohst/" />
              <TeamMember name="Yasmin Wilson" role="2D Artist" image={{ src: '/projects/group/BGJ20221/team/YW.jpg', width: 1440, height: 1440 }} />
              <TeamMember name="Michal Patton" role="3D Artist" image={{ src: '/projects/group/BGJ20221/team/MP.png', width: 1024, height: 1024 }} href="https://michalpatton.artstation.com" />
            </div>
          </List>
        </Category>

        <Category>
          <List>
            <ListTitle>Monsters Scare Me</ListTitle>
            <Item>
              <p>
                Period: 20th of March 2022 - 27th of March 2022
                <br />
                Status: <a href="https://dani2405.itch.io/monsters-scare-me" target="_blank" rel="noopener noreferrer">Published</a>
              </p>
              <ItemTitle>Demo</ItemTitle>
              <Video id="kUMp4xK3sNc" title="Monsters Scare Me demo" />

              <ItemTitle>Development</ItemTitle>
              <PartTitle>Technologies:</PartTitle>
              <Tech names={['Unreal Engine 5']} />

              <ItemTitle>Mockup</ItemTitle>
              <span className="text-[20px]">Initial idea for the game&apos;s main design</span>
              <Preview src="/projects/group/BGJ20221/mockup/mockup.png" alt="Mockup of the game" width={842} height={595} desc="by Michal Patton" />

              <ItemTitle>Concept art</ItemTitle>
              <PartTitle>Child (Player)</PartTitle>
              <Preview src="/projects/group/BGJ20221/concept-art/child1.png" alt="Child concept 1" width={842} height={595} desc="by Michal Patton" />
              <Preview src="/projects/group/BGJ20221/concept-art/child2.jpg" alt="Child concept 2" width={989} height={676} desc="by Michal Patton" />
              <Preview src="/projects/group/BGJ20221/concept-art/child3.jpg" alt="Child concept 3" width={507} height={676} desc="by Yasmin Wilson" />

              <PartTitle>Monsters</PartTitle>
              <Preview src="/projects/group/BGJ20221/concept-art/monster1.png" alt="Monster concept 1" width={842} height={595} desc="by Michal Patton" />
              <Preview src="/projects/group/BGJ20221/concept-art/monster2.jpg" alt="Monster concept 2" width={447} height={676} desc="by Yasmin Wilson" />
              <Preview src="/projects/group/BGJ20221/concept-art/monster3.jpg" alt="Monster concept 3" width={721} height={676} desc="by Yasmin Wilson" />
              <Preview src="/projects/group/BGJ20221/concept-art/monster4.jpg" alt="Monster concept 4" width={969} height={676} desc="by Yasmin Wilson" />
            </Item>

            <Previews>
              <Image src="/projects/group/BGJ20221/concept-art/monster5_1.jpg" alt="Monster concept 5, first picture" width={569} height={676} style={{ width: '40%' }} />
              <Image src="/projects/group/BGJ20221/concept-art/monster5_2.jpg" alt="Monster concept 5, second picture" width={569} height={676} style={{ width: '40%' }} />
            </Previews>
            <p className="mt-[5px] text-center text-[14px]">by Yasmin Wilson</p>

            <ListTitle>Final art</ListTitle>
            <Preview src="/projects/group/BGJ20221/final-art/final1.png" alt="Final art 1" width={664} height={635} desc="by Michal Patton" />
            <Preview src="/projects/group/BGJ20221/final-art/final2.png" alt="Final art 2" width={464} height={669} desc="by Michal Patton" />
            <Preview src="/projects/group/BGJ20221/final-art/final3.png" alt="Final art 3" width={563} height={523} desc="by Michal Patton" />
            <Preview src="/projects/group/BGJ20221/final-art/final4.png" alt="Final art 4" width={728} height={557} desc="by Michal Patton" />
            <Preview src="/projects/group/BGJ20221/final-art/final5.png" alt="Final art 5" width={1242} height={650} desc="by Yasmin Wilson" />
          </List>
        </Category>
      </ProjectSection>
    </>
  );
}
