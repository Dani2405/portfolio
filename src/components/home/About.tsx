'use client'
import { useEffect, useState } from 'react';
import styles from './About.module.css';
import Emoji from '../common/Emoji';

const initialHobbies = [
  { emoji: '👾', text: 'Game development', type: 'hobbyWork' },
  { emoji: '🎨', text: 'Design', type: 'hobbyWork' },
  { emoji: '🖥', text: 'Web development', type: 'hobbyWork' },
  { emoji: '🕹', text: 'Video games', type: 'hobbyFreetime' },
  { emoji: '🎹', text: 'Producing music', type: 'hobbyFreetime' },
  { emoji: '🖌️', text: 'Art', type: 'hobbyFreetime' },
  { emoji: '🧊', text: '3D modelling', type: 'hobbyFreetime' },
  { emoji: '🎸', text: 'Playing bass', type: 'hobbyFreetime' },
  { emoji: '🔌', text: 'Electronics', type: 'hobbyFreetime' },
  { emoji: '🎧', text: 'Music', type: 'hobbyLike' },
  { emoji: '🐶', text: 'Dogs', type: 'hobbyLike' },
  { emoji: '🐱', text: 'Cats', type: 'hobbyLike' },
  { emoji: '🍕', text: 'Pizza', type: 'hobbyLike' },
  { emoji: '🍣', text: 'Sushi', type: 'hobbyLike' },
  { emoji: '🎥', text: 'Watching movies', type: 'hobbyCulture' },
  { emoji: '🇨🇳', text: 'Learning Chinese', type: 'hobbyCulture' },
  { emoji: '🇰🇷', text: 'Learning Korean', type: 'hobbyCulture' },
  { emoji: '🪐', text: 'Space', type: 'hobbyOther' },
  { emoji: '🧬', text: 'Science', type: 'hobbyOther' }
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
    <section id="about" className={styles.about}>
      <h3>About me</h3>
      <div>
        <div className={styles.infoList}>
          <div className={styles.infoItem}>
            <h2><Emoji>🔎</Emoji> Who am I?</h2>
            <p>I&apos;m a full-stack developer and cloud engineer based in Zurich, Switzerland. Since 2024 I&apos;ve been the sole developer of a sponsoring platform, building its web frontend, backend and mobile app with Next.js, React and Expo on AWS. I completed a 4-year Swiss apprenticeship in computer science (EFZ), and I make games in my free time.</p>
          </div>
        </div>
        <div className={styles.infoList}>
          <div className={styles.infoItem}>
            <h2>Hobbies/Interests:</h2>
            <div className={styles.hobbies}>
              {hobbies.map((hobby) => (
                <div key={hobby.text} className={`${styles.hobby} ${styles[hobby.type]}`}>
                  <Emoji>{hobby.emoji}</Emoji> {hobby.text}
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
