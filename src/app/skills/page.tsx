import type { Metadata } from 'next';
import Emoji from '@/components/common/Emoji';
import projectStyles from '@/components/projects/Projects.module.css';
import styles from './Skills.module.css';

export const metadata: Metadata = {
  title: 'Skills - Daniel Fischer',
  description: 'Technical skills of Daniel Fischer: frontend, backend, mobile, AWS cloud, IT systems, game engines and design tools.',
};

const languages = [
  { flag: '🇺🇸', name: 'English', level: 'C2' },
  { flag: '🇮🇹', name: 'Italian', level: 'Native' },
  { flag: '🇩🇪', name: 'German', level: 'Native' },
];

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

export default function SkillsPage() {
  return (
    <>
      <header id="home" className={projectStyles.header}>
        <div>
          <h1>Skills</h1>
        </div>
      </header>

      <section id="skills" className={styles.skills}>
        <div id="skillLists">
          <h3 className="skillSectionTitle" aria-level={2}>Languages</h3>
          <div id="skillListLanguages" className="skillList">
            {languages.map(({ flag, name, level }) => (
              <div className="skillListItem" key={name}>
                <h4 aria-level={3}><Emoji>{flag}</Emoji> {name}</h4>
                <div className="percBg">
                  <div className="percBar" style={{ width: '100%' }}>
                    <div>{level}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <hr />

          <h3 className="skillSectionTitle" aria-level={2}>Technologies</h3>
          {technologies.map(({ title, items }) => (
            <div className="skillList" key={title}>
              <div className="skillListCategory">
                <h4 aria-level={3}>{title}</h4>
                {items.map((item) => <div className="skillListItem" key={item}>{item}</div>)}
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
