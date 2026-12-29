import { motion } from "framer-motion";
import { useState } from "react";
import { GiAchievement } from "react-icons/gi";

export interface CertificationCardProps {
    title: string;
    institution: string;
    issuedAt: string;
    description?: string;
    technologies?: string[];
    credentialUrl?: string;
    time?: string;
}

function CertificationCard({
    title,
    institution,
    issuedAt,
    description,
    technologies,
    time,
    credentialUrl,
}: CertificationCardProps) {
    const [isHover, setIsHover] = useState(false);

    return (
        <motion.article
            initial="rest"
            whileHover="hover"
            variants={{
                rest: { scale: 1 },
                hover: {
                    boxShadow: "0px 0px 24px rgba(239, 68, 68, 0.25)",
                    transition: { duration: 0.1, ease: "easeInOut" },
                },
            }}
            onHoverStart={() => setIsHover(true)}
            onHoverEnd={() => setIsHover(false)}
            transition={{ duration: 0.1, ease: "easeInOut" }}
            className="terminal-block h-full relative overflow-hidden rounded-lg bg-[linear-gradient(135deg,#1A1A1A_0%,#2A1015_100%)] p-5 transition-all duration-300 hover:border-primary-container"
        >
            <motion.div
                variants={{
                    rest: { right: 0, x: 0, filter: "brightness(1)" },
                    hover: {
                        right: "100%",
                        x: "100%",
                        filter: "brightness(0.5)",
                        transition: { duration: 0.5, ease: "easeInOut" },
                    },
                }}
                transition={{ duration: 0.5, ease: "easeInOut" }}
                aria-hidden="true"
                className="absolute top-0 bottom-0 z-0 w-5 scale-110 scale-y-200 rotate-10 bg-[linear-gradient(hsla(0,100%,68%,1)_0%,hsla(0,100%,64%,1)_50%,hsla(0,81%,33%,1)_100%,teal)] opacity-100"
            />
            <div className="relative z-10 flex h-full flex-col justify-center">
                <div className="mb-4 flex flex-col gap-2 md:flex-row md:items-start md:justify-between md:gap-4">
                    <div className="flex min-w-0 items-start gap-3">
                        <GiAchievement
                            aria-hidden="true"
                            className={`mt-1 shrink-0 opacity-40 text-primary-container animate-ping ${isHover ? 'text-5xl rotate-[-5deg]' : 'text-4xl rotate-0'} duration-500 transition-all absolute z-0`}
                        />
                        <GiAchievement
                            aria-hidden="true"
                            className={`mt-1 shrink-0 text-primary-container ${isHover ? 'text-5xl rotate-[-5deg]' : 'text-4xl rotate-0'} duration-500 transition-all relative z-100`}
                        />
                        
                        <div className="min-w-0 flex-1 md:flex-none">
                            <h3 className="line-clamp-2 break-words font-headline-md text-md font-bold text-on-surface md:max-w-[calc(100%-2.5rem)]">
                                {title}
                            </h3>
                            <p className="line-clamp-2 font-code-sm text-code-sm text-primary-container">
                                {institution}
                            </p>
                        </div>
                    </div>
                    <span className="shrink-0 self-end whitespace-nowrap font-code-sm text-code-sm text-on-surface-variant md:self-auto">
                        {issuedAt}
                    </span>
                </div>
                {description && (
                    <p className="mb-3 line-clamp-2 font-body-sm text-body-sm text-on-surface-variant">
                        {description}
                    </p>
                )}
                {(technologies?.length || time) && (
                    <div className="mb-3 flex flex-wrap gap-1.5">
                        {technologies?.map((technology) => (
                            <span
                                key={technology}
                                className="border border-[#333333] px-2 py-1 font-code-sm text-[12px] text-on-surface-variant"
                            >
                                {technology}
                            </span>
                        ))}
                        {time && (
                            <span className="border border-primary-container/60 bg-primary-container/10 px-2 py-1 font-code-sm text-[12px] text-primary-container">
                                {time}h
                            </span>
                        )}
                    </div>
                )}
                {credentialUrl && (
                    <a
                        href={credentialUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-code-sm text-code-sm text-primary-container  bg-primary-container/10 p-2 rounded-lg hover:scale-101 hover:shadow-lg hover:bg-primary-container/20 hover:duration-250 transition-all duration-250"
                    >
                        Ver credencial
                    </a>
                )}
            </div>
        </motion.article>
    );
}

export default CertificationCard;
