import ParticleView from "./UI/ParticleText";
import { FaBrain } from "react-icons/fa";
import { DiJava } from "react-icons/di";
import { TbBrandCSharp } from "react-icons/tb";
import { motion } from "framer-motion";
import {
    SiDocker,
    SiDotnet,
    SiExpress,
    SiGithubcopilot,
    SiJavascript,
    SiMongodb,
    SiMysql,
    SiPostgresql,
    SiPrisma,
    SiReact,
    SiSpringboot,
    SiSpringsecurity,
    SiSupabase,
    SiTailwindcss,
    SiTypescript,
} from "react-icons/si";
import type { IconType } from "react-icons";

type Skill = {
    name: string;
    icon: IconType;
};

type SkillCategory = {
    name: string;
    skills: Skill[];
};

const skillCategories: SkillCategory[] = [
    {
        name: "Front-end",
        skills: [
            { name: "JavaScript", icon: SiJavascript },
            { name: "TypeScript", icon: SiTypescript },
            { name: "React", icon: SiReact },
            { name: "Tailwind CSS", icon: SiTailwindcss },
        ],
    },
    {
        name: "Back-end",
        skills: [
            { name: "Java", icon: DiJava },
            { name: "Spring Boot", icon: SiSpringboot },
            { name: "Spring Security", icon: SiSpringsecurity },
            { name: "ExpressJS", icon: SiExpress },
            { name: "Prisma", icon: SiPrisma },
            { name: "C#", icon: TbBrandCSharp },
            { name: "ASP.NET", icon: SiDotnet },
            { name: "MySQL", icon: SiMysql },
            { name: "PostgreSQL", icon: SiPostgresql },
        ],
    },
    {
        name: "DevOps",
        skills: [{ name: "Docker", icon: SiDocker }],
    },
    {
        name: "Cloud",
        skills: [
            { name: "Supabase", icon: SiSupabase },
            { name: "MongoDB", icon: SiMongodb }
        ],
    },
    {
        name: "IA",
        skills: [
            { name: "IA Aplicada", icon: FaBrain },
            { name: "Google Antigravity", icon: FaBrain },
            { name: "GitHub Copilot", icon: SiGithubcopilot },
        ],
    },
];

function Stack() {
    return (
        <motion.section
            initial={{ opacity: 0, y: 30, filter: "blur(5px)" }}
            whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 0.65, ease: "easeInOut", delay: 0.25 }}
            viewport={{ once: true }}
            className="col-span-4 md:col-span-12 mb-32 py-10 md:py-12 mx-auto w-full max-w-[85%] bg-self-center items-center" id="stack">
            <div
                className="mb-8 flex items-center gap-3 sm:mb-12 sm:gap-4"
            >
                <h2 className="font-headline-lg-mobile text-headline-lg-mobile md:font-headline-lg md:text-headline-lg text-on-surface uppercase tracking-tight font-bold text-primary-container">
                    <ParticleView text="STACK" />
                </h2>
                <div className="font-code-sm text-code-sm text-primary-container ml-4">[02]</div>
                <div className="h-[1px] bg-linear-to-r from-red-500 to-white-500 flex-grow"></div>
            </div>
            <div className="terminal-block p-1 rounded-2xl">
                <div className="bg-[#1A1A1A] px-4 py-2 border-b border-[#333333] flex items-center">
                    <div className="flex gap-2">
                        <span className="mac-dots dot-red animate-ping"></span>
                        <span className="mac-dots dot-yellow animate-ping delay-150"></span>
                        <span className="mac-dots dot-green animate-ping delay-300"></span>
                    </div>
                    <span className="ml-3 font-code-sm text-code-sm text-on-surface-variant">skills.json</span>
                </div>
                <div className="space-y-8 bg-[linear-gradient(135deg,#1A1A1A_0%,#2A1015_100%)] p-6 sm:p-8">
                    {skillCategories.map((category, index) => (
                        <section key={category.name} aria-labelledby={`skill-category-${index}`}>
                            <h3
                                id={`skill-category-${index}`}
                                className="mb-4 border-b border-[#333333] pb-2 font-code-sm text-sm font-semibold uppercase tracking-wide text-primary-container"
                            >
                                {category.name}
                            </h3>
                            <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-5">
                                {category.skills.map((skill) => (
                                    <button
                                        type="button"
                                        key={skill.name}
                                        className="stack-skill-button flex min-w-0 flex-col items-center justify-center gap-4 p-4 sm:p-6"
                                    >
                                        <skill.icon
                                            aria-hidden="true"
                                            className="stack-skill-icon text-4xl text-border-muted transition-all"
                                        />
                                        <span className="stack-skill-label font-code-sm text-code-sm text-on-surface-variant">
                                            {skill.name}
                                        </span>
                                    </button>
                                ))}
                            </div>
                        </section>
                    ))}
                </div>
            </div>
        </motion.section>
    );
}

export default Stack;
