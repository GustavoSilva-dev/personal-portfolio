import ParticleView from "./UI/ParticleText";
import { FaBrain } from "react-icons/fa";
import { DiJava } from "react-icons/di";
import { TbBrandCSharp } from "react-icons/tb";
import {
    SiDocker,
    SiDotnet,
    SiExpress,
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

const skills: Skill[] = [
    { name: "Java", icon: DiJava },
    { name: "JavaScript", icon: SiJavascript },
    { name: "TypeScript", icon: SiTypescript },
    { name: "React", icon: SiReact },
    { name: "Tailwind CSS", icon: SiTailwindcss },
    { name: "Spring Boot", icon: SiSpringboot },
    { name: "Spring Security", icon: SiSpringsecurity },
    { name: "Docker", icon: SiDocker },
    { name: "MySQL", icon: SiMysql },
    { name: "PostgreSQL", icon: SiPostgresql },
    { name: "Supabase", icon: SiSupabase },
    { name: "MongoDB", icon: SiMongodb },
    { name: "ExpressJS", icon: SiExpress },
    { name: "Prisma", icon: SiPrisma },
    { name: "C#", icon: TbBrandCSharp },
    { name: "ASP.NET", icon: SiDotnet },
    { name: "IA", icon: FaBrain },
];

function Stack() {
    return (
        <section className="col-span-4 md:col-span-12 pt-32 mx-auto w-full max-w-[85%] self-center items-center" id="stack">
            <div className="flex items-center gap-1 mb-12">
                <h2 className="font-headline-lg-mobile text-headline-lg-mobile md:font-headline-lg md:text-headline-lg text-on-surface uppercase tracking-tight font-bold text-primary-container tracking-widest">
                    <ParticleView text="STACK"/>
                </h2>
                <div className="font-code-sm text-code-sm text-primary-container ml-4">[02]</div>
                <div className="h-[1px] bg-outline-variant flex-grow"></div>
            </div>
            <div className="terminal-block p-1 rounded-2xl">
                <div className="bg-[#1A1A1A] px-4 py-2 border-b border-[#333333] flex items-center">
                    <div className="flex gap-2">
                        <span className="mac-dots dot-red animate-ping"></span>
                        <span className="mac-dots dot-yellow animate-ping"></span>
                        <span className="mac-dots dot-green animate-ping"></span>
                    </div>
                    <span className="ml-3 font-code-sm text-code-sm text-on-surface-variant">skills.json</span>
                </div>
                <div className="p-8 bg-[#0A0A0A]">
                    <div className="grid grid-cols-4 lg:grid-cols-6 gap-4">
                        {skills.map((skill) => (
                            <div
                                key={skill.name}
                                className="border border-[#333333] p-6 flex flex-col items-center justify-center gap-4 hover:border-primary-container hover:text-primary-container transition-all group bg-surface-card/50"
                            >
                                <skill.icon
                                    aria-hidden="true"
                                    className="text-4xl text-border-muted group-hover:text-primary-container group-hover:scale-110 transition-all"
                                />
                                <span className="font-code-sm text-code-sm text-on-surface-variant group-hover:text-primary-container">
                                    {skill.name}
                                </span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}

export default Stack;
