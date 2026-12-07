
import { useEffect, useRef, useState } from "react";
import { OrbitingCircles } from "./ui/orbiting-circles";

const SkillIcon = ({
  slug,
  name,
  src,
}: {
  slug: string;
  name: string;
  src?: string;
}) => (
  <div
    className="flex h-12 w-12 items-center justify-center rounded-full border border-white/10 bg-white/10 p-2 shadow-lg backdrop-blur-sm"
    title={name}
  >
    <img
      src={src ?? `https://cdn.simpleicons.org/${slug}`}
      alt={name}
      className="h-full w-full object-contain"
      onError={(e) => {
        console.error(`Logo ${name} gagal dimuat`);
        e.currentTarget.style.display = "none";
      }}
    />
  </div>
);

export function SkillsOrbit() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const [radii, setRadii] = useState({ outer: 190, inner: 110 });

  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;

    const update = () => {
      const width = el.clientWidth;
      const outer = Math.round(Math.min(190, Math.max(88, (width - 56) / 2)));
      const inner = Math.round(Math.min(110, Math.max(50, outer * 0.58)));
      setRadii(prev => (prev.outer === outer && prev.inner === inner ? prev : { outer, inner }));
    };

    update();
    const observer = new ResizeObserver(update);
    observer.observe(el);

    return () => observer.disconnect();
  }, []);

  return (
    <div ref={wrapRef} className="relative flex h-[550px] w-full items-center justify-center overflow-hidden">
      {/* Orbit luar */}
      <OrbitingCircles radius={radii.outer} iconSize={50} duration={25}>
        <SkillIcon slug="html5" name="HTML5" />

        <SkillIcon
          slug="css3"
          name="CSS"
          src="https://cdn.jsdelivr.net/npm/devicon@2.18.0/icons/css3/css3-original.svg"
        />

        <SkillIcon slug="javascript" name="JavaScript" />
        {/* <SkillIcon slug="typescript" name="TypeScript" /> */}
        <SkillIcon slug="react" name="React" />
        <SkillIcon slug="tailwindcss" name="Tailwind CSS" />
        <SkillIcon slug="vite" name="Vite" />
      </OrbitingCircles>

      {/* Orbit dalam */}
      <OrbitingCircles
        radius={radii.inner}
        iconSize={45}
        duration={20}
        reverse
      >
        <SkillIcon slug="python" name="Python" />
        <SkillIcon slug="flask" name="Flask" />
        <SkillIcon slug="mysql" name="MySQL" />
        {/* <SkillIcon slug="postgresql" name="PostgreSQL" /> */}
        <SkillIcon slug="git" name="Git" />
        <SkillIcon slug="github" name="GitHub" />
        <SkillIcon slug="figma" name="Figma" />
        <SkillIcon slug="nodedotjs" name="Node.js" />
      </OrbitingCircles>

      {/* Lingkaran tengah */}
      <div className="z-10 flex h-28 w-28 items-center justify-center rounded-full border border-purple-400/30 bg-purple-500/10 shadow-[0_0_50px_rgba(168,85,247,0.2)] backdrop-blur-md">
        <span className="text-2xl font-bold text-purple-400">
          Skills
        </span>
      </div>
    </div>
  );
}
