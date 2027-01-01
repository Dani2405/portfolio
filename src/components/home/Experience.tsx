import { card, cardTitle } from '../common/card';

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
    <section id="experience" className="h-auto">
      <h3>Experience</h3>
      <div className="flex flex-wrap justify-between tiny:mx-auto tiny:w-4/5">
        {experience.map((item) => (
          <div key={`${item.role}-${item.company}`} className={`${card} mb-[25px] w-[45%] laptop:w-full`}>
            <h4 className={`${cardTitle} tiny:text-[1.5em]`}>{item.role}</h4>
            <p className="mb-0 mt-[10px] font-bold leading-[28px] text-muted">{item.company} | {item.dates}</p>
            <p className="mb-0 mt-[10px] leading-[28px]">{item.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Experience;
