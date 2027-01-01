import type { Metadata } from 'next';
import Languages from '@/components/common/Languages';
import PageHeader from '@/components/common/PageHeader';
import { card, cardTitle } from '@/components/common/card';

export const metadata: Metadata = {
  title: 'Skills - Daniel Fischer',
  description: 'Technical skills of Daniel Fischer: frontend, backend, mobile, AWS cloud, IT systems, game engines and design tools.',
};

const technologies = [
  { title: 'Frontend', items: ['Next.js', 'React', 'TypeScript', 'JavaScript', 'Tailwind CSS', 'HTML', 'CSS'] },
  { title: 'Backend', items: ['Node.js', 'Java', 'Java Spring Boot (Basic)', 'PL/SQL', 'Oracle DB', 'Oracle APEX', 'MySQL'] },
  { title: 'Mobile', items: ['Expo', 'React Native', 'Flutter', 'Dart'] },
  { title: 'Cloud (AWS)', items: ['Lambda', 'API Gateway', 'DynamoDB', 'Cognito', 'Amplify', 'S3', 'RDS', 'EC2', 'CloudWatch', 'Route 53', 'AWS CLI'] },
  { title: 'IT / Systems', items: ['Microsoft 365', 'Active Directory', 'Entra ID (Azure AD)', 'PowerShell'] },
  { title: 'Game engines', items: ['Godot', 'Unreal Engine 4/5', 'Unity'] },
  { title: 'Tools', items: ['Git', 'GitHub', 'GitLab', 'CI/CD', 'Figma', 'Notion', 'Trello', 'Slack'] },
  { title: 'Design', items: ['Photoshop', 'Adobe XD'] },
];

const sectionTitle = 'mt-[100px] text-left text-[2.5em] tracking-[normal] first:mt-0 laptop:text-center laptop:leading-[50px] tablet:text-[28px]';

export default function SkillsPage() {
  return (
    <>
      <PageHeader title="Skills" />

      <section id="skills" className="h-fit min-h-screen leading-[28px]">
        <div className="flex flex-col justify-evenly">
          <h3 className={sectionTitle} aria-level={2}>Languages</h3>
          <Languages stacked headingLevel={3} />

          <hr className="my-[100px]" />

          <h3 className={sectionTitle} aria-level={2}>Technologies</h3>
          {technologies.map(({ title, items }) => (
            <div className={`${card} mb-[25px]`} key={title}>
              <h4 className={`${cardTitle} tablet:text-[26px]`} aria-level={3}>{title}</h4>
              {items.map((item) => <div className="mb-[25px]" key={item}>{item}</div>)}
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
