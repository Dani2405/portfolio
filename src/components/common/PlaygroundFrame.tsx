/**
 * Full-page frame for the playground pages, they bring their own menu and footer
 */
export default function PlaygroundFrame({ title, src }: { title: string; src: string }) {
  return (
    <iframe
      className="playgroundFrame block h-screen w-full border-0"
      title={title}
      src={src}
    />
  );
}
