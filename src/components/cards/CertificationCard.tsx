import { motion } from "framer-motion";
import { FaCertificate } from "react-icons/fa";
import { useState } from "react";
import { IoIosStar } from "react-icons/io";

export interface CertificationCardProps {
    title: string;
    institution: string;
    issuedAt: string;
    description?: string;
    credentialUrl?: string;
}

function CertificationCard({
    title,
    institution,
    issuedAt,
    description,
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
                className="absolute top-0 bottom-0 z-0 w-5 scale-110 rotate-10 bg-[linear-gradient(hsla(0,100%,68%,1)_0%,hsla(0,100%,64%,1)_50%,hsla(0,81%,33%,1)_100%,teal)] opacity-100"
            />
            <div className="relative z-10 flex flex-col justify-center h-full">
                <div className="mb-4 flex items-start justify-between gap-4">
                    <div className="flex items-start gap-3">
                        <IoIosStar
                            aria-hidden="true"
                            className={`mt-1 shrink-0 text-primary-container animate-pulse ${isHover ? 'text-5xl rotate-[-5deg]' : 'text-4xl rotate-0'} duration-500 transition-all`}
                        />
                        
                        <div>
                            <h3 className="line-clamp-2 font-headline-md text-md font-bold text-on-surface">
                                {title}
                            </h3>
                            <p className="line-clamp-2 font-code-sm text-code-sm text-primary-container">
                                {institution}
                            </p>
                        </div>
                    </div>
                    <span className="shrink-0 font-code-sm text-code-sm text-on-surface-variant">
                        {issuedAt}
                    </span>
                </div>
                {description && (
                    <p className="mb-4 line-clamp-3 font-body-md text-body-sm text-on-surface-variant">
                        {description}
                    </p>
                )}
                {credentialUrl && (
                    <a
                        href={credentialUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-code-sm text-code-sm text-primary-container underline-offset-4 hover:underline"
                    >
                        Ver credencial
                    </a>
                )}
            </div>
        </motion.article>
    );
}

export default CertificationCard;
