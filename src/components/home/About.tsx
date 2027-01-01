'use client'
import { useEffect, useState } from 'react';
import Emoji from '../common/Emoji';

const hobbyStyles = {
  work: 'border-hobby-work bg-hobby-work/50 hover:bg-hobby-work/75',
  freetime: 'border-hobby-freetime bg-hobby-freetime/50 hover:bg-hobby-freetime/75',
  culture: 'border-hobby-culture bg-hobby-culture/50 hover:bg-hobby-culture/75',
  other: 'border-hobby-other bg-hobby-other/50 hover:bg-hobby-other/75',
  like: 'border-hobby-like bg-hobby-like/50 hover:bg-hobby-like/75',
};

const initialHobbies: { emoji: string; text: string; type: keyof typeof hobbyStyles }[] = [
  { emoji: '👾', text: 'Game development', type: 'work' },
  { emoji: '🎨', text: 'Design', type: 'work' },
  { emoji: '🖥', text: 'Web development', type: 'work' },
  { emoji: '🕹', text: 'Video games', type: 'freetime' },
  { emoji: '🎹', text: 'Producing music', type: 'freetime' },
  { emoji: '🖌️', text: 'Art', type: 'freetime' },
  { emoji: '🧊', text: '3D modelling', type: 'freetime' },
  { emoji: '🎸', text: 'Playing bass', type: 'freetime' },
  { emoji: '🔌', text: 'Electronics', type: 'freetime' },
  { emoji: '🎧', text: 'Music', type: 'like' },
  { emoji: '🐶', text: 'Dogs', type: 'like' },
  { emoji: '🐱', text: 'Cats', type: 'like' },
  { emoji: '🍕', text: 'Pizza', type: 'like' },
  { emoji: '🍣', text: 'Sushi', type: 'like' },
  { emoji: '🎥', text: 'Watching movies', type: 'culture' },
  { emoji: '🇨🇳', text: 'Learning Chinese', type: 'culture' },
  { emoji: '🇰🇷', text: 'Learning Korean', type: 'culture' },
  { emoji: '🪐', text: 'Space', type: 'other' },
  { emoji: '🧬', text: 'Science', type: 'other' }
];

const About: React.FC = () => {
  const [hobbies, setHobbies] = useState(initialHobbies);

  useEffect(() => {
    const randomizeHobbies = () => {
      const shuffled = [...initialHobbies].sort(() => Math.random() - 0.5);
      setHobbies(shuffled);
    };

    randomizeHobbies();
  }, []);

  return (
    <section id="about" className="h-auto">
      <h3>About me</h3>
      <div>
        <div>
          <div className="w-full">
            <h2 className="mb-[15px] mt-[25px]"><Emoji>🔎</Emoji> Who am I?</h2>
            <p className="mb-0 mt-[10px] text-[22px]">I&apos;m a full-stack developer and cloud engineer based in Zurich, Switzerland. Since 2024 I&apos;ve been the sole developer of a sponsoring platform, building its web frontend, backend and mobile app with Next.js, React and Expo on AWS. I completed a 4-year Swiss apprenticeship in computer science (EFZ), and I make games in my free time.</p>
          </div>
        </div>
        <div>
          <div className="w-full">
            <h2 className="mb-[15px] mt-[25px]">Hobbies/Interests:</h2>
            <div className="mx-auto mt-[25px] flex flex-wrap justify-evenly">
              {hobbies.map((hobby) => (
                <div key={hobby.text} className={`m-[5px] cursor-default rounded-[25px] border-2 border-solid px-[10px] py-[5px] text-center text-[16px] capitalize text-white ${hobbyStyles[hobby.type]}`}>
                  <Emoji className="h-[18px] -mb-[2.5px]">{hobby.emoji}</Emoji> {hobby.text}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
