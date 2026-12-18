import { Fragment, useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

export interface ProjectViewData {
    title: string;
    technologies: string[];
    description: string;
    image: string | null;
    githubUrl?: string;
}

interface ProjectViewProps {
    project: ProjectViewData | null;
    onClose: () => void;
}

function getValidGitHubUrl(url?: string) {
    if (!url) return null;

    try {
        const parsedUrl = new URL(url);
        const isGitHub = parsedUrl.hostname === "github.com" || parsedUrl.hostname === "www.github.com";

        return parsedUrl.protocol === "https:" && isGitHub ? parsedUrl.toString() : null;
    } catch {
        return null;
    }
}

function renderDescription(description: string) {
    const lines = description.split(/<br\s*\/?>|\r?\n/gi);

    return lines.map((line, index) => (
        <Fragment key={index}>
            {line}
            {index < lines.length - 1 && <br />}
        </Fragment>
    ));
}

function ProjectView({ project, onClose }: ProjectViewProps) {
    const dialogRef = useRef<HTMLDivElement>(null);
    const closeButtonRef = useRef<HTMLButtonElement>(null);
    const shouldReduceMotion = useReducedMotion();
    const animationDuration = shouldReduceMotion ? 0 : 0.3;

    useEffect(() => {
        if (!project) return;

        const previousOverflow = document.body.style.overflow;
        const previouslyFocusedElement = document.activeElement;
        document.body.style.overflow = "hidden";
        closeButtonRef.current?.focus();

        function handleKeyDown(event: KeyboardEvent) {
            if (event.key === "Escape") {
                onClose();
                return;
            }

            if (event.key !== "Tab" || !dialogRef.current) return;

            const focusableElements = dialogRef.current.querySelectorAll<HTMLElement>(
                'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
            );
            const firstElement = focusableElements[0];
            const lastElement = focusableElements[focusableElements.length - 1];

            if (!firstElement || !lastElement) {
                event.preventDefault();
            } else if (event.shiftKey && document.activeElement === firstElement) {
                event.preventDefault();
                lastElement.focus();
            } else if (!event.shiftKey && document.activeElement === lastElement) {
                event.preventDefault();
                firstElement.focus();
            }
        }

        document.addEventListener("keydown", handleKeyDown);

        return () => {
            document.body.style.overflow = previousOverflow;
            document.removeEventListener("keydown", handleKeyDown);
            if (previouslyFocusedElement instanceof HTMLElement) {
                previouslyFocusedElement.focus();
            }
        };
    }, [onClose, project]);

    const githubUrl = getValidGitHubUrl(project?.githubUrl);

    return createPortal(
        <AnimatePresence>
            {project && (
                <motion.div
                    key="project-view-overlay"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: animationDuration, ease: "easeInOut" }}
                    onClick={onClose}
                    data-lenis-prevent=""
                    className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm sm:p-6"
                >
                    <motion.div
                        ref={dialogRef}
                        role="dialog"
                        aria-modal="true"
                        aria-labelledby="project-view-title"
                        initial={{ opacity: 0, scale: shouldReduceMotion ? 1 : 0.96 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: shouldReduceMotion ? 1 : 0.96 }}
                        transition={{ duration: animationDuration, ease: "easeInOut" }}
                        onClick={(event) => event.stopPropagation()}
                        data-lenis-prevent=""
                        className="custom-scrollbar relative max-h-[90dvh] w-full max-w-4xl overflow-x-hidden overflow-y-auto overscroll-contain border border-primary-container/50 bg-[linear-gradient(135deg,#1A1A1A_0%,#2A1015_100%)] shadow-2xl shadow-black/50"
                    >
                        <header className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-[#333] bg-[#1A1A1A]/95 px-5 py-4 backdrop-blur sm:px-8">
                                <h2 id="project-view-title" className="font-headline-md text-2xl font-bold text-on-surface sm:text-3xl">
                                    {project.title}
                                </h2>
                                <button
                                    ref={closeButtonRef}
                                    type="button"
                                    onClick={onClose}
                                    aria-label="Fechar detalhes do projeto"
                                    className="flex h-10 w-10 shrink-0 items-center justify-center border border-[#555] text-on-surface-variant transition-colors duration-[250ms] hover:border-primary-container hover:text-primary-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary-container"
                                >
                                    <span aria-hidden="true" className="material-symbols-outlined">close</span>
                                </button>
                            </header>

                            <div className="w-full border-b border-[#333] bg-black/30 p-3 sm:p-5">
                                {project.image ? (
                                    <img
                                        src={project.image}
                                        alt={`Preview do projeto ${project.title}`}
                                        className="max-h-[55vh] w-full rounded border border-[#333] object-contain"
                                    />
                                ) : (
                                    <div className="flex aspect-video w-full items-center justify-center border border-dashed border-[#555] font-code-sm text-code-sm text-on-surface-variant">
                                        Preview indisponível
                                    </div>
                                )}
                            </div>

                            <div className="p-5 sm:p-8">
                                <span className="mb-3 block font-code-sm text-code-sm uppercase tracking-widest text-primary-container">
                                    Descrição
                                </span>
                                <p className="mb-7 font-body-md text-body-md leading-relaxed text-on-surface-variant">
                                    {renderDescription(project.description)}
                                </p>

                                <div className="mb-7">
                                    <h3 className="mb-3 font-code-sm text-code-sm uppercase tracking-wider text-primary-container">
                                        Tecnologias
                                    </h3>
                                    <div className="flex flex-wrap gap-2">
                                        {project.technologies.map((technology) => (
                                            <span
                                                key={technology}
                                                className="border border-[#444] px-2.5 py-1.5 font-code-sm text-code-sm text-on-surface-variant"
                                            >
                                                {technology}
                                            </span>
                                        ))}
                                    </div>
                                </div>

                                <div>
                                    <h3 className="mb-3 font-code-sm text-code-sm uppercase tracking-wider text-primary-container">
                                        GitHub
                                    </h3>
                                    {githubUrl ? (
                                        <a
                                            href={githubUrl}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="inline-flex items-center gap-2 border border-primary-container px-4 py-2 font-code-sm text-code-sm text-on-surface transition-colors duration-[250ms] hover:bg-primary-container hover:text-black focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary-container"
                                        >
                                            Acessar repositório
                                            <span aria-hidden="true" className="material-symbols-outlined text-base">open_in_new</span>
                                        </a>
                                    ) : (
                                        <p className="font-code-sm text-code-sm text-on-surface-variant">
                                            Repositório em breve
                                        </p>
                                    )}
                                </div>
                        </div>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>,
        document.body
    );
}

export default ProjectView;
