/**
 * Full-page frame for the playground pages, they bring their own menu and footer
 */
export default function PlaygroundFrame({ title, src }: { title: string; src: string }) {
  return (
    <iframe
      className="playgroundFrame"
      title={title}
      src={src}
      style={{ width: '100%', height: '100vh', border: 0, display: 'block' }}
    />
  );
}
