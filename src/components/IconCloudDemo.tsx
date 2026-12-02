
import { IconCloud } from "./ui/icon-cloud";

const slugs = [
  "html5",
  "css3",
  "javascript",
  "typescript",
  "react",
  "tailwindcss",
  "python",
  "flask",
  "mysql",
  "postgresql",
  "git",
  "github",
  "figma",
  "vite",
  "nodedotjs",
];

export function IconCloudDemo() {
  const images = slugs.map(
    (slug) => `https://cdn.simpleicons.org/${slug}`
  );

  return (
    <div className="relative flex w-full items-center justify-center overflow-hidden">
      <IconCloud images={images} />
    </div>
  );
}
