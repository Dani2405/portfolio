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
  title: 'Odys Group - Daniel Fischer',
  description: 'Mobile apps, websites and a game Daniel Fischer worked on with Odys Group.',
};

export default function OdysPage() {
  return (
    <>
      <ProjectHeader
        logo="/icons/odys/logo.png"
        logoColor="#1D1D1D"
        title="Odys"
        links={[
          { icon: 'Website', href: 'https://odys-group.com' },
          { icon: 'Instagram', href: 'https://www.instagram.com/odys.group' },
          { icon: 'GitHub', href: 'https://github.com/Odys-Group' },
          { icon: 'Email', href: 'mailto:info@odys-group.com' },
        ]}
      />

      <ProjectSection>
        <h3>Details</h3>
        <Category>
          <p>Built SaaS apps and client websites in a team of 5.</p>
        </Category>

        <Category>
          <List>
            <ListTitle id="mobileApps">Mobile Apps</ListTitle>
            <Item>
              <ItemTitle>Quotio (2021) <AppIcon src="/projects/group/odys/quotio.png" alt="quotio" width={512} height={512} /></ItemTitle>
              <p>Published</p>

              <ItemTitle>Development</ItemTitle>
              <PartTitle>Technologies:</PartTitle>
              <Tech names={['Dart', 'Flutter']} />

              <PartTitle>Final product</PartTitle>
              <Previews>
                <Image src="/projects/group/odys/quotioapp1.png" alt="Quotio screenshot 1" width={1440} height={2774} />
                <Image src="/projects/group/odys/quotioapp2.png" alt="Quotio screenshot 2" width={1440} height={2774} />
              </Previews>

              <PartTitle>Mockup</PartTitle>
              <Previews>
                <Image src="/projects/group/odys/quotio1.png" alt="Quotio mockup 1" width={375} height={812} />
                <Image src="/projects/group/odys/quotio2.png" alt="Quotio mockup 2" width={375} height={812} />
              </Previews>
            </Item>

            <hr />

            <Item>
              <ItemTitle>Drinkio <AppIcon src="/projects/group/odys/drinkio.png" alt="drinkio" width={512} height={512} /></ItemTitle>
              <p>Unpublished</p>

              <ItemTitle>Development</ItemTitle>
              <PartTitle>Technologies:</PartTitle>
              <Tech names={['Dart', 'Flutter']} />

              <PartTitle>Final product</PartTitle>
              <Previews>
                <Image src="/projects/group/odys/drinkioapp1.png" alt="Drinkio screenshot 1" width={1440} height={2772} />
                <Image src="/projects/group/odys/drinkioapp2.png" alt="Drinkio screenshot 2" width={1440} height={2772} />
                <Image src="/projects/group/odys/drinkioapp3.png" alt="Drinkio screenshot 3" width={1440} height={2772} />
                <Image src="/projects/group/odys/drinkioapp4.png" alt="Drinkio screenshot 4" width={1440} height={2772} />
              </Previews>

              <PartTitle>Mockup</PartTitle>
              <Previews>
                <Image src="/projects/group/odys/drinkio1.png" alt="Drinkio mockup 1" width={375} height={812} />
                <Image src="/projects/group/odys/drinkio2.png" alt="Drinkio mockup 2" width={375} height={812} />
                <Image src="/projects/group/odys/drinkio3.png" alt="Drinkio mockup 3" width={375} height={812} />
                <Image src="/projects/group/odys/drinkio4.png" alt="Drinkio mockup 4" width={375} height={812} />
              </Previews>
            </Item>

            <hr />

            <Item>
              <ItemTitle id="gameDev">CarDestroyer</ItemTitle>
              <p>Unpublished</p>

              <ItemTitle>Development</ItemTitle>
              <PartTitle>Technologies:</PartTitle>
              <Tech names={['Unity']} />

              <PartTitle>Final product</PartTitle>
              <Previews>
                <Image src="/projects/group/odys/cardestroyer1.png" alt="CarDestroyer screenshot 1" width={357} height={634} />
                <Image src="/projects/group/odys/cardestroyer2.png" alt="CarDestroyer screenshot 2" width={357} height={634} />
                <Image src="/projects/group/odys/cardestroyer3.png" alt="CarDestroyer screenshot 3" width={357} height={634} />
              </Previews>
            </Item>
          </List>
        </Category>

        <hr />

        <Category>
          <List>
            <ListTitle id="webDev">Web/Desktop</ListTitle>
            <Item>
              <ItemTitle>Oppy (2021)</ItemTitle>
              <Tech names={['HTML5', 'CSS3', 'JavaScript']}>
                <PartTitle>Technologies:</PartTitle>
              </Tech>
              <Preview src="/projects/solo/web/oppy.png" alt="Oppy website" width={1920} height={1080} />
            </Item>

            <Item>
              <ItemTitle>BAM (2021)</ItemTitle>
              <Tech names={['Wordpress']}>
                <PartTitle>Technologies:</PartTitle>
              </Tech>
              <Preview src="/projects/group/odys/bam.png" alt="BAM website" width={1920} height={1080} />
            </Item>

            <Item>
              <ItemTitle>FR Design Portfolio (2020)</ItemTitle>
              <Tech names={['React', 'Gatsby', 'Wordpress']}>
                <PartTitle>Technologies:</PartTitle>
              </Tech>
              <Preview src="/projects/group/odys/fr.png" alt="FR Design Portfolio website" width={1920} height={1080} />
            </Item>

            <Item>
              <ItemTitle>Sonorum (2020)</ItemTitle>
              <Tech names={['Wix']}>
                <PartTitle>Technologies:</PartTitle>
              </Tech>
              <Preview src="/projects/group/odys/sonorum.png" alt="Sonorum website" width={1920} height={1080} />
            </Item>

            <Item>
              <ItemTitle>Distorted (2020)</ItemTitle>
              <Tech names={['Wordpress']}>
                <PartTitle>Technologies:</PartTitle>
              </Tech>
              <Preview src="/projects/group/odys/distorted.png" alt="Distorted website" width={1920} height={1080} />
            </Item>

            <Item>
              <ItemTitle>Odys Group (2019)</ItemTitle>
              <Tech names={['HTML5', 'CSS3', 'JavaScript']}>
                <PartTitle>Technologies:</PartTitle>
              </Tech>
              <Preview src="/projects/group/odys/odys.png" alt="Odys Group website" width={1920} height={1080} />
            </Item>
          </List>
        </Category>
      </ProjectSection>
    </>
  );
}
