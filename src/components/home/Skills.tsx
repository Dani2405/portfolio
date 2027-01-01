import Link from 'next/link';
import Languages from '../common/Languages';
import { card, cardTitle } from '../common/card';

const technologies = [
  { title: 'Frontend', items: ['Next.js', 'React', 'TypeScript', 'JavaScript', 'Tailwind CSS', 'HTML', 'CSS'] },
  { title: 'Backend', items: ['Node.js', 'Java', 'Java Spring Boot (Basic)', 'PL/SQL', 'Oracle DB', 'Oracle APEX', 'MySQL'] },
  { title: 'Mobile', items: ['Expo', 'React Native', 'Flutter', 'Dart'] },
  { title: 'Cloud (AWS)', items: ['Lambda', 'API Gateway', 'DynamoDB', 'Cognito', 'Amplify', 'S3', 'RDS', 'EC2', 'CloudWatch', 'Route 53', 'AWS CLI'] },
];

const sectionTitle = 'mt-[100px] text-left text-[2.5em] tracking-[normal] first:mt-0 laptop:text-center laptop:leading-[50px] tablet:text-[24px]';

const Skills: React.FC = () => {
  return (
    <section id="skills" className="h-fit leading-[28px]">
      <h3>Skills</h3>
      <div className="flex flex-col justify-evenly">
        <h3 id="languages" className={sectionTitle}>Languages</h3>
        <Languages />
        <h3 id="programming" className={sectionTitle}>Technologies</h3>
        <div className="flex flex-wrap justify-between tiny:mx-auto tiny:w-4/5">
          {technologies.map(({ title, items }) => (
            <div className={`${card} mb-[25px] w-[45%] laptop:w-full tiny:w-4/5`} key={title}>
              <h4 className={`${cardTitle} tiny:text-[1.5em]`}>{title}</h4>
              {items.map((item) => <div className="mb-[25px]" key={item}>{item}</div>)}
            </div>
          ))}
        </div>
      </div>
      <div className="mt-[50px] flex justify-center">
        <hr className="w-[35%] tablet:w-1/5" />
        <Link href="/skills" className="bg-accent px-[25px] py-[15px] text-center text-[24px] text-white hover:bg-primary">VIEW MORE</Link>
        <hr className="w-[35%] tablet:w-1/5" />
      </div>
    </section>
  );
}

export default Skills;
