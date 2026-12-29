import { motion } from "framer-motion";

interface ExperienceCardProps {
    company: string;
    role: string;
    period?: string;
    description: string;
    technologies: string[];
}

function ExperienceCard({ company, role, period, description, technologies }: ExperienceCardProps) {
    return (
        <motion.div
            initial="rest"
            whileHover="hover"
            variants={{
                rest: { scale: 1 },
                hover: {
                    scale: 1.05,
                    boxShadow: "0px 0px 24px rgba(239, 68, 68, 0.31)",
                    transition: { duration: 0.10, ease: "easeInOut" }
                }
            }}
            transition={{ duration: 0.10, ease: "easeInOut" }}
            className="terminal-block rounded-lg bg-[linear-gradient(135deg,#1A1A1A_0%,#2A1015_100%)] p-6 hover:border-primary-container transition-all relative group duration-300 overflow-hidden">
            <motion.div
                variants={{
                    rest: { right: 0, x: 0, filter: "brightness(1)" },
                    hover: {
                        right: "100%",
                        x: "100%",
                        filter: "brightness(0.5)",
                        transition: { duration: 0.5, ease: "easeInOut" }
                    }
                }}
                transition={{ duration: 0.5, ease: "easeInOut" }}
                className="absolute top-0 bottom-0 w-5 scale-110 rotate-10 bg-[linear-gradient(hsla(0,100%,68%,1)_0%,hsla(0,100%,64%,1)_50%,hsla(0,81%,33%,1)_100%,teal)] opacity-100 z-0">
            </motion.div>
            <div className="relative z-10">
                <div className="flex justify-between items-start mb-2">
                    <h3 className="font-headline-md text-lg text-on-surface font-bold">{company}</h3>
                    {period && (
                        <span className="font-code-sm text-xs text-on-surface-variant">{period}</span>
                    )}
                </div>
                <h4 className={`font-code-sm text-sm text-primary-container ${technologies.length > 0 ? "mb-4" : "mb-2"}`}>{role}</h4>
                <p className={`font-body-md text-sm text-on-surface-variant ${technologies.length > 0 ? "mb-4" : ""}`}>
                    {description}
                </p>
                {technologies.length > 0 && (
                    <div className="flex flex-wrap gap-2 mt-4">
                        {technologies.map((technology) => (
                            <span
                                key={technology}
                                className="font-code-sm text-xs text-on-surface-variant border border-[#333333] px-2 py-1 hover:border-primary-container hover:text-white duration-200 cursor-default">
                                {technology}
                            </span>
                        ))}
                    </div>
                )}
            </div>
        </motion.div>
    );
}

export default ExperienceCard;
