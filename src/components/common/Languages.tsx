import Emoji from './Emoji';
import { cardTitle } from './card';

const languages = [
  { flag: '🇺🇸', name: 'English', level: 'C2' },
  { flag: '🇮🇹', name: 'Italian', level: 'Native' },
  { flag: '🇩🇪', name: 'German', level: 'Native' },
];

/**
 * Language levels as bars, side by side or one below the other
 */
const Languages = ({ stacked = false, headingLevel }: { stacked?: boolean; headingLevel?: number }) => (
  <div className={`flex tiny:mx-auto ${stacked ? 'w-full flex-col' : 'flex-wrap justify-between laptop:flex-col laptop:flex-nowrap tiny:w-4/5'}`}>
    {languages.map(({ flag, name, level }) => (
      <div className={`mb-[25px] ${stacked ? 'w-full' : 'w-1/4 laptop:w-full'}`} key={name}>
        <h4 className={cardTitle} aria-level={headingLevel}><Emoji className="h-auto -mb-[15px]">{flag}</Emoji> {name}</h4>
        <div className="h-[10px] w-full rounded-[10px] bg-accent">
          <div className="w-full rounded-[10px] bg-gradient-to-r from-[#3a47d5] to-[#00d2ff] py-[5px] text-right">
            <div className="-mb-[50px] text-[15px] text-[#93abb9]">{level}</div>
          </div>
        </div>
      </div>
    ))}
  </div>
);

export default Languages;
