import type { ProjectViewData } from "../modals/ProjectView";

type ProjectCardData = ProjectViewData & {
    status?: string;
};

interface ProjectCardProps {
    project: ProjectCardData;
    onSelect: (project: ProjectViewData) => void;
}

function ProjectCard({ project, onSelect }: ProjectCardProps) {
    return (
        <article
            role="button"
            tabIndex={0}
            aria-haspopup="dialog"
            aria-label={`Ver detalhes do projeto ${project.title}`}
            onClick={() => onSelect(project)}
            onKeyDown={(event) => {
                if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault();
                    onSelect(project);
                }
            }}
            className="group relative flex h-[465px] min-w-0 shrink-0 basis-full snap-start flex-col justify-end overflow-hidden transition-colors duration-[250ms] hover:border-primary-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary-container sm:basis-[calc(50%_-_0.5rem)]"
        >
            {project.image && (
                <img
                    src={project.image}
                    alt=""
                    aria-hidden="true"
                    className="absolute inset-0 w-full rounded-lg border-2 border-[#ff5a5a] p-3 opacity-45 transition-opacity duration-[250ms] group-hover:opacity-100"
                />
            )}
            <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#1A1A1A] via-[#1A1A1A]/85 to-[#1A1A1A]/25"
            />

            {project.status && (
                <span className="absolute right-3 top-3 z-10 border border-primary-container bg-[#1a1a1a] px-2 py-1 font-code-sm text-code-sm text-primary-container">
                    {project.status}
                </span>
            )}

            <div className="relative z-10 p-4 sm:p-[18px]">
                <div className="mb-3 flex flex-wrap gap-1.5">
                    {project.technologies.map((technology) => (
                        <span
                            key={technology}
                            className="border-[#333333] bg-[#1a1a1a3a] px-2 py-1 font-code-sm text-code-sm text-on-surface-variant transition-colors duration-[250ms] hover:border-primary-container hover:text-white"
                        >
                            {technology}
                        </span>
                    ))}
                </div>

                <div className="mb-1.5 flex items-start justify-between gap-2">
                    <h3 className="font-headline-md text-xl font-bold text-on-surface transition-colors duration-[250ms] group-hover:text-primary-container">
                        {project.title}
                    </h3>
                    <span className="material-symbols-outlined shrink-0 text-xl leading-5 text-border-muted transition-colors duration-[250ms] group-hover:text-primary-container">
                        open_in_new
                    </span>
                </div>

                <p className="font-body-md text-body-md line-clamp-2 text-on-surface-variant">
                    {project.description.trim().replaceAll("<br/>", "") + "..."}
                </p>
            </div>
        </article>
    );
}

export default ProjectCard;
