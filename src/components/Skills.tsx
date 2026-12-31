import Image from "next/image";
import {
  SiPython,
  SiStripe,
  SiJavascript,
  SiTypescript,
  SiCplusplus,
  SiC,
  SiReact,
  SiNextdotjs,
  SiRedux,
  SiHtml5,
  SiCss3,
  SiBootstrap,
  SiTailwindcss,
  SiNodedotjs,
  SiBun,
  SiExpress,
  SiSocketdotio,
  SiMongodb,
  SiPostgresql,
  SiRedis,
  SiGit,
  SiGithubactions,
  SiVercel,
  SiCloudinary,
  SiJsonwebtokens,
  SiRender,
  SiWebrtc,
} from "react-icons/si";
import { Network } from "lucide-react";

function PolarIcon({ className }: { className?: string }) {
  return (
    <Image
      src="/polar.png"
      width={24}
      height={24}
      alt=""
      className={
        className +
        " rounded-full ring-1 ring-blue-100/40 group-hover:ring-white"
      }
    />
  );
}

const groups = [
  {
    title: "Languages",
    tools: [
      {
        icon: SiTypescript,
        name: "TypeScript",
        hover: "group-hover:text-blue-500",
      },
      {
        icon: SiJavascript,
        name: "JavaScript",
        hover: "group-hover:text-yellow-400",
      },
      { icon: SiPython, name: "Python", hover: "group-hover:text-yellow-300" },
      { icon: SiCplusplus, name: "C++", hover: "group-hover:text-blue-500" },
      { icon: SiC, name: "C", hover: "group-hover:text-blue-600" },
    ],
  },
  {
    title: "Frontend",
    tools: [
      { icon: SiReact, name: "React", hover: "group-hover:text-cyan-400" },
      { icon: SiNextdotjs, name: "Next.js", hover: "group-hover:text-white" },
      {
        icon: SiTailwindcss,
        name: "Tailwind CSS",
        hover: "group-hover:text-cyan-400",
      },
      { icon: SiRedux, name: "Redux", hover: "group-hover:text-purple-500" },
      { icon: SiHtml5, name: "HTML5", hover: "group-hover:text-orange-500" },
      { icon: SiCss3, name: "CSS3", hover: "group-hover:text-blue-500" },
      {
        icon: SiBootstrap,
        name: "Bootstrap",
        hover: "group-hover:text-purple-600",
      },
    ],
  },
  {
    title: "Backend",
    tools: [
      {
        icon: SiNodedotjs,
        name: "Node.js",
        hover: "group-hover:text-green-500",
      },
      {
        icon: SiExpress,
        name: "Express.js",
        hover: "group-hover:text-gray-400",
      },
      { icon: SiBun, name: "Bun.js", hover: "group-hover:text-pink-400" },
      {
        icon: SiJsonwebtokens,
        name: "JWT",
        hover: "group-hover:text-pink-500",
      },
    ],
  },
  {
    title: "Real-time",
    tools: [
      {
        icon: SiSocketdotio,
        name: "Socket.io",
        hover: "group-hover:text-gray-300",
      },
      { icon: SiWebrtc, name: "WebRTC", hover: "group-hover:text-blue-400" },
      {
        icon: Network,
        name: "WebSockets",
        hover: "group-hover:text-purple-400",
      },
    ],
  },
  {
    title: "Databases",
    tools: [
      { icon: SiMongodb, name: "MongoDB", hover: "group-hover:text-green-500" },
      {
        icon: SiPostgresql,
        name: "PostgreSQL",
        hover: "group-hover:text-blue-400",
      },
      { icon: SiRedis, name: "Redis", hover: "group-hover:text-red-500" },
    ],
  },
  {
    title: "Payments",
    tools: [
      { icon: SiStripe, name: "Stripe", hover: "group-hover:text-indigo-400" },
      { icon: PolarIcon, name: "Polar", hover: "" },
    ],
  },
  {
    title: "Tools & hosting",
    tools: [
      { icon: SiGit, name: "Git", hover: "group-hover:text-orange-600" },
      {
        icon: SiGithubactions,
        name: "GitHub Actions",
        hover: "group-hover:text-blue-500",
      },
      { icon: SiVercel, name: "Vercel", hover: "group-hover:text-white" },
      { icon: SiRender, name: "Render", hover: "group-hover:text-cyan-400" },
      {
        icon: SiCloudinary,
        name: "Cloudinary",
        hover: "group-hover:text-blue-500",
      },
    ],
  },
];

export default function Skills() {
  return (
    <section
      id="skills"
      aria-labelledby="skills-title"
      className="mx-auto max-w-6xl scroll-mt-20 px-6 py-12 sm:px-10 md:py-16"
    >
      <h2
        id="skills-title"
        className="mb-10 text-center font-serif text-5xl tracking-[-0.05em] md:mb-14 md:text-7xl"
      >
        Tech <span className="text-blue-200 italic">stack</span>
      </h2>
      <div className="divide-y divide-blue-100/15 border-y border-blue-100/15">
        {groups.map(({ title, tools }) => (
          <div
            key={title}
            className="grid gap-5 py-6 md:grid-cols-[22%_1fr] md:py-7"
          >
            <h3 className="font-mono text-xs leading-6 tracking-[0.13em] text-blue-200 uppercase">
              {title}
            </h3>
            <ul className="grid grid-cols-2 gap-x-3 gap-y-5 sm:grid-cols-3 lg:grid-cols-4">
              {tools.map(({ icon: Icon, name, hover }) => (
                <li
                  key={name}
                  className="group flex items-center gap-2.5 text-sm text-white/80 sm:gap-3 lg:text-base"
                >
                  <Icon
                    aria-hidden="true"
                    className={`size-5 shrink-0 text-blue-100/80 transition-colors duration-200 sm:size-6 ${hover}`}
                  />
                  {name}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
