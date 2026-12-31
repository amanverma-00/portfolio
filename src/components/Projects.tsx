import Image from "next/image";
import { PiArrowUpRightBold, PiGithubLogo, PiCornersOut } from "react-icons/pi";
import ScrollStack, { ScrollStackItem } from "./ScrollStack";

const projects = [
  {
    title: "InterviewPrep",
    category: "Interview practice",
    description:
      "On Graphora, you can follow a study roadmap, solve problems by company and book a session with a mentor.",
    repo: "interviewprep",
    image: "interviewprep",
    alt: "Graphora homepage with problems, roadmaps and mock tests",
    live: "https://interviewprep-frontend-sigma.vercel.app/",
  },
  {
    title: "Quiver",
    category: "Workflow automation",
    description:
      "Connect apps in a visual editor and run workflows on a trigger. The live version is called triggr.",
    repo: "triggr",
    image: "triggr-live",
    alt: "triggr sign-in page with Google and GitHub options",
    live: "https://triggr-phi.vercel.app/",
  },
  {
    title: "ChatApp",
    category: "Real-time messaging",
    description:
      "Sign in with an email code and exchange messages in real time. Separate services handle user profiles, chat and email delivery.",
    repo: "chatapp",
    image: "loopchat",
    alt: "ChatApp email verification screen",
  },
  {
    title: "Wanderlust",
    category: "Travel booking",
    description:
      "Search for stays by destination, dates and guest count. Hosts can list properties and manage reservations in one place.",
    repo: "travel-booking",
    image: "wanderlust",
    alt: "Wanderlust search and Mumbai listings",
  },
  {
    title: "CodeOps",
    category: "Browser code editor",
    description:
      "Write and run solutions with Monaco Editor and Judge0. Ask for help without leaving the problem you're working on.",
    repo: "codeeditor",
    image: "codeops",
    alt: "CodeOps account registration form",
  },
  {
    title: "DSA Mitra",
    category: "Algorithms tutor",
    description:
      "Practice data structures and algorithms with a chat tutor that tracks your progress. A built-in set of answers also works offline.",
    repo: "DSA-Mitra",
    image: "mitra-home",
    alt: "DSA ChatBot learning platform homepage",
  },
];

export default function Projects() {
  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="mx-auto max-w-6xl scroll-mt-20 px-6 py-12 sm:px-10 md:py-16"
    >
      <h2
        id="projects-heading"
        className="mb-10 text-center font-serif text-5xl tracking-[-0.05em] md:mb-14 md:text-7xl"
      >
        Selected <span className="text-blue-200 italic">projects</span>
      </h2>
      <ScrollStack useWindowScroll itemScale={0.025} itemStackDistance={12}>
        {projects.map((project) => {
          const src = `/projects/${project.image}.jpg`;
          return (
            <ScrollStackItem
              key={project.repo}
              itemClassName="grid items-center gap-6 rounded-2xl border border-blue-100/15 bg-[#0c0f14] p-4 md:grid-cols-[1.25fr_1fr] md:gap-8 md:p-6 lg:gap-12 lg:p-8"
            >
              <a
                href={src}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative block overflow-hidden rounded-lg border border-white/10"
                aria-label={`Open full-size ${project.title} screenshot in a new tab`}
              >
                <Image
                  src={src}
                  alt={project.alt}
                  width={1440}
                  height={900}
                  unoptimized
                  className="h-auto w-full"
                />
                <PiCornersOut
                  aria-hidden="true"
                  className="absolute right-3 bottom-3 size-8 rounded bg-black/75 p-1.5 text-white opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100"
                />
              </a>
              <div className="px-1 pb-1 md:p-0">
                <p className="font-mono text-xs tracking-[0.12em] text-blue-200 uppercase">
                  {project.category}
                </p>
                <h3 className="mt-3 text-3xl font-medium tracking-tight lg:text-4xl">
                  {project.title}
                </h3>
                <p className="mt-4 max-w-[42ch] text-sm leading-relaxed text-white/70 lg:text-base">
                  {project.description}
                </p>
                <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm font-medium">
                  {project.live && (
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Visit ${project.title} live site`}
                      className="flex items-center gap-2 rounded-md bg-blue-100 px-4 py-3 text-black transition-colors hover:bg-white"
                    >
                      Live site <PiArrowUpRightBold aria-hidden="true" />
                    </a>
                  )}
                  <a
                    href={`https://github.com/amanverma-00/${project.repo}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${project.title} on GitHub`}
                    className="flex items-center gap-2 py-3 transition-colors hover:text-blue-200"
                  >
                    <PiGithubLogo aria-hidden="true" size={20} /> GitHub
                  </a>
                </div>
              </div>
            </ScrollStackItem>
          );
        })}
      </ScrollStack>
    </section>
  );
}
