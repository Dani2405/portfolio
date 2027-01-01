import styles from './Experience.module.css';

const Experience: React.FC = () => {
  const experience = [
    {
      role: 'Full-Stack Developer & Cloud Engineer',
      company: 'Sponsoring platform',
      dates: 'May 2024 - Present',
      text: 'Sole developer: built the entire platform (web frontend, backend and mobile app) with Next.js, React and Expo. Set up and run the AWS infrastructure.',
    },
    {
      role: 'Frontend Developer',
      company: 'ETH Juniors',
      dates: 'May 2024 - May 2025',
      text: 'Built real-time donation displays, shown on large screens at live events, for two clients.',
    },
    {
      role: 'Full-Stack Developer',
      company: 'MedTech startup',
      dates: 'May 2024 - Dec 2024',
      text: 'Developed a progress-tracking mobile app and handled the web development.',
    },
    {
      role: 'IT Apprentice, Developer',
      company: 'Imerys Graphite & Carbon',
      dates: '2015 - 2019',
      text: '4-year apprenticeship in computer science (EFZ): development and helpdesk.',
    },
  ];

  return (
    <section id="experience" className={styles.experience}>
      <h3>Experience</h3>
      <div className="skillList">
        {experience.map((item) => (
          <div key={`${item.role}-${item.company}`} className={`skillListCategory ${styles.item}`}>
            <h4>{item.role}</h4>
            <p className={styles.meta}>{item.company} | {item.dates}</p>
            <p>{item.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Experience;
