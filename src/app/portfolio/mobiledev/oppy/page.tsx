import type { Metadata } from 'next';
import Image from 'next/image';
import {
  AppIcon,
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
  Tech,
} from '@/components/projects/ProjectParts';

export const metadata: Metadata = {
  title: 'Oppy - Daniel Fischer',
  description: 'Concept and development of a social media app (rebuild ongoing).',
};

export default function OppyPage() {
  return (
    <>
      <ProjectHeader
        logo="/icons/oppy/logo.png"
        title="Oppy"
        links={[
          { icon: 'Instagram', href: 'https://www.instagram.com/oppyapp' },
          { icon: 'Twitter', href: 'https://twitter.com/oppy_app' },
          { icon: 'GitHub', href: 'https://github.com/oppyapp' },
        ]}
      />

      <ProjectSection>
        <h3>Details</h3>
        <Category>
          <List>
            <ListTitle>App <AppIcon src="/projects/group/oppy/oppy.png" alt="oppy" width={512} height={512} /></ListTitle>
            <Item>
              <p>Concept and development of a social media app (rebuild ongoing).</p>

              <ItemTitle>Development</ItemTitle>
              <PartTitle>Technologies:</PartTitle>
              <Tech names={['Dart', 'Flutter', 'Firebase']} />

              <ItemTitle>Mockup</ItemTitle>
              <PartTitle>Login and password recovery</PartTitle>
              <Previews>
                <Image src="/projects/group/oppy/login1.png" alt="Oppy login mockup 1" width={375} height={812} />
                <Image src="/projects/group/oppy/login2.png" alt="Oppy login mockup 2" width={375} height={812} />
              </Previews>
              <PartTitle>Sign-up flow</PartTitle>
              <Previews>
                <Image src="/projects/solo/mobile/oppy/signup1.png" alt="Oppy sign-up mockup 1" width={375} height={812} />
                <Image src="/projects/solo/mobile/oppy/signup2.png" alt="Oppy sign-up mockup 2" width={375} height={812} />
                <Image src="/projects/solo/mobile/oppy/signup3.png" alt="Oppy sign-up mockup 3" width={375} height={812} />
                <Image src="/projects/solo/mobile/oppy/signup4.png" alt="Oppy sign-up mockup 4" width={375} height={812} />
              </Previews>
              <PartTitle>User profile and messaging</PartTitle>
              <Previews>
                <Image src="/projects/solo/mobile/oppy/profile1.png" alt="Oppy profile and messaging mockup 1" width={375} height={812} />
                <Image src="/projects/solo/mobile/oppy/profile2.png" alt="Oppy profile and messaging mockup 2" width={375} height={812} />
                <Image src="/projects/solo/mobile/oppy/profile3.png" alt="Oppy profile and messaging mockup 3" width={375} height={812} />
              </Previews>
              <PartTitle>Card prototypes</PartTitle>
              <Previews>
                <Image src="/projects/solo/mobile/oppy/cardprototype1.png" alt="Oppy card prototype 1" width={375} height={812} />
                <Image src="/projects/solo/mobile/oppy/cardprototype2.png" alt="Oppy card prototype 2" width={375} height={813} />
                <Image src="/projects/solo/mobile/oppy/cardprototype3.png" alt="Oppy card prototype 3" width={375} height={812} />
                <Image src="/projects/solo/mobile/oppy/cardprototype4.png" alt="Oppy card prototype 4" width={375} height={812} />
              </Previews>
            </Item>

            <hr />

            <List>
              <ListTitle>Website</ListTitle>
              <Item>
                <p>You can check out the <a href="https://github.com/Dani2405/oppy-website" target="_blank" rel="noopener noreferrer">public GitHub repo</a> if interested</p>
                <ItemTitle>Development</ItemTitle>
                <PartTitle>Technologies:</PartTitle>
                <Tech names={['HTML5', 'CSS3', 'JavaScript']} />
              </Item>

              <Item>
                <ItemTitle>Final product</ItemTitle>
                <Preview src="/projects/solo/web/oppy.png" alt="Oppy website home page" width={1920} height={1080} />
                <Preview src="/projects/group/oppy/product.png" alt="Oppy website product page" width={1919} height={829} />
                <Preview src="/projects/group/oppy/about.png" alt="Oppy website about page" width={1920} height={1080} />
                <Preview src="/projects/group/oppy/funding.png" alt="Oppy website funding page" width={1920} height={1080} />
                <Preview src="/projects/group/oppy/contact.png" alt="Oppy website contact page" width={1920} height={1080} />
              </Item>
            </List>
          </List>
        </Category>
      </ProjectSection>
    </>
  );
}
