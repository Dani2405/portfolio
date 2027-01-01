import Link from 'next/link';
import Emoji from '../common/Emoji';

const Skills: React.FC = () => {
  return (
    <section id="skills">
      <h3>Skills</h3>
      <div id="skillLists">
        <h3 id="languages" className="skillSectionTitle">Languages</h3>
        <div id="skillListLanguages" className="skillList">
          <div className="skillListItem">
            <h4><Emoji>🇺🇸</Emoji> English</h4>
            <div className="percBg">
              <div className="percBar" style={{width: '100%'}}>
                <div>C2</div>
              </div>
            </div>
          </div>
          <div className="skillListItem">
            <h4><Emoji>🇮🇹</Emoji> Italian</h4>
            <div className="percBg">
              <div className="percBar" style={{width: '100%'}}>
                <div>Native</div>
              </div>
            </div>
          </div>
          <div className="skillListItem">
            <h4><Emoji>🇩🇪</Emoji> German</h4>
            <div className="percBg">
              <div className="percBar" style={{width: '100%'}}>
                <div>Native</div>
              </div>
            </div>
          </div>
        </div>
        <h3 id="programming" className="skillSectionTitle">Technologies</h3>
        <div id="skillListProgramming" className="skillList">
          <div className="skillListCategory">
            <h4>Frontend</h4>
            {['Next.js','React','TypeScript','JavaScript','Tailwind CSS','HTML','CSS'].map((item) => <div className="skillListItem" key={item}>{item}</div>)}
          </div>
          <div className="skillListCategory">
            <h4>Backend</h4>
            {['Node.js','Java','Java Spring Boot (Basic)','PL/SQL','Oracle DB','Oracle APEX','MySQL'].map((item) => <div className="skillListItem" key={item}>{item}</div>)}
          </div>
          <div className="skillListCategory">
            <h4>Mobile</h4>
            {['Expo','React Native','Flutter','Dart'].map((item) => <div className="skillListItem" key={item}>{item}</div>)}
          </div>
          <div className="skillListCategory">
            <h4>Cloud (AWS)</h4>
            {['Lambda','API Gateway','DynamoDB','Cognito','Amplify','S3','RDS','EC2','CloudWatch','Route 53','AWS CLI'].map((item) => <div className="skillListItem" key={item}>{item}</div>)}
          </div>
        </div>
      </div>
      <div id="readMore">
        <hr />
        <Link href="/skills">VIEW MORE</Link>
        <hr />
      </div>
    </section>
  );
}

export default Skills;
