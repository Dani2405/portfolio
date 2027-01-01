import Image from 'next/image';

/**
 * Shows an emoji as a Twemoji image, so that flags also work on Windows,
 * the class name replaces the default height and alignment
 */
const Emoji = ({ children, className = 'h-auto -mb-[7.5px]' }: { children: string; className?: string }) => {
  const code = Array.from(children)
    .map((char) => char.codePointAt(0)!.toString(16))
    .filter((hex) => hex !== 'fe0f')
    .join('-');

  return <Image className={`w-[1.5em] ${className}`} src={`/src/twemoji/svg/${code}.svg`} alt={children} width={36} height={36} loading="eager" draggable={false} />;
};

export default Emoji;
