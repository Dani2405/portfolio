import Image from 'next/image';
import Link from 'next/link';
import { card } from '../common/card';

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
    <section id="playground" className="h-auto">
      <h3>Playground</h3>
      <div className="grid grid-cols-[repeat(auto-fit,minmax(300px,1fr))] gap-[25px] tablet:grid-cols-[1fr]">
        {items.map((item) => (
          <Link className={`${card} hover:bg-accent`} href={item.href} key={item.title}>
            <Image className="block aspect-[16/10] h-auto w-full rounded-[5px] object-cover" src={item.image} alt={item.alt} width={960} height={600} loading="eager" />
            <h4 className="mb-[10px] mt-[20px] text-[2em] text-bright underline">{item.title}</h4>
            <p className="m-0">{item.description}</p>
          </Link>
        ))}
      </div>
    </section>
  );
}
