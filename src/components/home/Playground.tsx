import Image from 'next/image';
import Link from 'next/link';

const items = [
  {
    href: '/playground/vacuum',
    image: '/playground/assets/vacuum.png',
    alt: 'Top view of a room that is being cleaned by a robot vacuum',
    title: 'Robot Vacuum',
    description: 'Draw a room and let my trained AI clean it.',
  },
  {
    href: '/playground/wires',
    image: '/playground/assets/wires.png',
    alt: 'Cables connecting a battery, a wall socket and a solar panel to a light bulb, a fan, a radio and a phone',
    title: 'Wires',
    description: 'Plug devices into different power sources and see what happens.',
  },
  {
    href: '/playground/birdshooter',
    image: '/playground/assets/birdshooter.png',
    alt: 'Green birds flying over a city skyline at night',
    title: 'Bird Shooter',
    description: 'Hit the birds before they get away. They get faster with every hit.',
  },
];

export default function Playground() {
  return (
    <section id="playground">
      <h3>Playground</h3>
      <div id="playgroundList">
        {items.map((item) => (
          <Link className="skillListCategory" href={item.href} key={item.title}>
            <Image src={item.image} alt={item.alt} width={960} height={600} loading="eager" />
            <h4>{item.title}</h4>
            <p>{item.description}</p>
          </Link>
        ))}
      </div>
    </section>
  );
}
