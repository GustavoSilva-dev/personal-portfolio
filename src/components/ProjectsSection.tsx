import { useCallback, useState } from "react";
import { motion } from "framer-motion";
import ParticleView from "./UI/ParticleText";
import ProjectView, { type ProjectViewData } from "./modals/ProjectView";
import ProjectCard from "./cards/ProjectCard";
import taskcoinImage from "../assets/taskcoin-print.jpg";
import techsolutionsImage from "../assets/tech-solutions.jpg"
import barbersyncImage from "../assets/barbersync.png"
import vollmedImage from "../assets/vollmed.jpeg"
import roadhelpImage from "../assets/roadhelp.jpg"
import trackfitImage from "../assets/trackfit.png"
import sampareportImage from "../assets/sampareport.png"

type Project = ProjectViewData & {
    status?: string;
};

const projects: Project[] = [
    {
        title: "BarberSync",
        technologies: ["React", "TypeScript", "Spring Security", "Spring Boot", "Docker", "JUnit", "Github Actions", "Google Antigravity"],
        description: "SaaS ERP multi-barbearia para gestão operacional, agendamento e controle financeiro. <br/><br/>O foco técnico do projeto vai além do CRUD tradicional: a arquitetura está sendo modelada com isolamento multi-tenant, prevenção de race conditions em agendamentos simultâneos, autenticação robusta com JWT e refresh tokens, controle de acesso por perfil (RBAC) e trilha de auditoria. <br/><br/>O projeto já conta com mais de 40 testes unitários e de integração em funcionamento e segue em desenvolvimento ativo, com evolução planejada para dashboards financeiros, gestão de equipe/horários e integração com meios de pagamento.",
        image: barbersyncImage,
        status: "EM_DESENVOLVIMENTO",
    },
    {
        title: "Road Help",
        technologies: ["React", "Node.js", "ExpressJS", "TomTom Maps API", "MongoDB", "PWA"],
        description: "Software de GPS dedicado para veículos de carga, com geração otimizada de rotas para determinadas escalas de veículos. <br/><br/>A aplicação permite o usuário cadastrar um veículo de carga, determinando altura, largura e comprimento, e automaticamente viabiliza rotas conforme o veículo especificado, com distância em KM e tempo estimado, utilizando a integração de serviços da TomTom Maps API para coleta de dados e registros urbanos. <br/><br/>São apresentadas duas rotas, a rota vermelha (que representa uma rota convencional de um veículo) e a rota azul (que representa a rota otimizada para veículos de carga). <br/><br/>O projeto ganhou destaque ao ser um dos finalistas da FEBRACE de 2026, na categoria de Engenharia.",
        image: roadhelpImage,
        githubUrl: "https://github.com/GustavoSilva-dev/RoadHelp"
    },
    {
        title: "TaskCoin",
        technologies: ["React", "Java", "Spring Boot", "Docker", "PostgreSQL", "Supabase", "PWA"],
        description: "App PWA de gerenciamento e gamificação de tarefas familiares com sistema de recompensas e streak diário, permitindo aos responsáveis auditarem tarefas. <br/><br/>O TaskCoin é uma plataforma web e mobile (PWA) desenvolvida para transformar a rotina familiar por meio da gamificação. A aplicação permite que pais gerenciem, acompanhem e incentivem a consistência de hábitos saudáveis e tarefas diárias de seus filhos, que acumulam moedas virtuais (TaskCoins) para resgatar recompensas reais acordadas em família. <br/><br/>Além disso, a aplicação permite um ecossistema de níveis no painel dos filhos, com até 10 níveis atribuíveis, e uma mecânica de ofensiva, captando os dias sequenciais de prática de tarefas, focando em estimular as crianças a utilizarem o aplicativo e a realizarem tarefas cadastradas de maneira regular.",
        image: taskcoinImage,
    },
    {
        title: "SampaReport",
        technologies: ["React", "TypeScript", "Spring Boot", "Oracle Database", "Cloudinary", "OpenStreetMap API"],
        description: "Plataforma web de zeladoria colaborativa, permitindo usuários relatarem chamados e terem transparência sobre o andamento de cada chamado, com logs de auditoria, dashboards de gerenciamento administrativo e quórum comunitário. <br/><br/>Dentro da plataforma, existem 2 perfis de usuários, o administrativo, que gerencia os chamados urbanos, e o comum, que representa o usuário comum da plataforma. O usuário comum pode abrir chamados de zeladoria, anexar imagens (utilizando serviços de cloud e API da Cloudinary) e visualizar status dos chamados. <br/><br/>Todo chamado só vai para o painel da prefeitura ao passar da fase de quórum, recebendo 5 apoios da comunidade da plataforma. Além disso, o próprio usuário consegue auditar as mudanças de status de cada chamado, sabendo há quantos dias o chamado foi aberto, quando foi fechado, etc. <br/><br/>Esse foi o nosso projeto da Global Solution 2026.2 da FIAP, na qual fomos finalistas, recebendo notas acima de 90 em todas as matérias.",
        image: sampareportImage,
    },
    {
        title: "TrackFit",
        technologies: ["Next.js", "React", "TypeScript", "Java", "Spring Boot", "MySQL", "Tailwind"],
        description: "Micropainel de controle para monitorar o consumo diário de calorias e os exercícios físicos. <br/><br/>Desenvolvi como um pequeno projeto de controle pessoal, utilizando o banco de dados nativo do computador e plataforma hospedada localmente, onde consigo rastrear o consumo calórico, os dias em que treinei, não treinei, etc.",
        image: trackfitImage,
    },
    {
        title: "VOLL MED - API",
        technologies: ["Java", "Spring Boot", "Spring Security", "JUnit", "Hibernate", "MySQL", "Swagger"],
        description: "API RESTful completa de controle de uma clínica médica, com controle de fluxo de consultas e testes unitários e de integração.",
        image: vollmedImage,
    },
    {
        title: "Tech Solutions S.A.",
        technologies: ["Java 8", "Java Swing", "MySQL", "JDBC"],
        description: "Sistema Desktop para gestão de acesso de um estacionamento, com controle e gestão de entrada e saída de veículos e visitantes.",
        image: techsolutionsImage,
    },
];

function ProjectsSection() {
    const [selectedProject, setSelectedProject] = useState<ProjectViewData | null>(null);
    const closeProject = useCallback(() => setSelectedProject(null), []);

    return (
        <>
            <section
                className="mx-auto mb-32 w-full min-w-0 max-w-[90%] px-5 py-10 sm:px-6 md:py-12 lg:px-10"
                id="projetos"
            >
                <motion.div
                    initial={{ opacity: 0, y: 30, filter: "blur(5px)" }}
                    whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                    transition={{ duration: 0.65, ease: "easeInOut", delay: 0.25 }}
                    viewport={{ once: true }}
                    className="mb-8 flex items-center gap-3 sm:mb-12 sm:gap-4"
                >
                    <div className="h-px grow bg-linear-to-r from-white-500 to-red-500" />
                    <h2 className="shrink-0 font-headline-lg-mobile text-headline-lg-mobile tracking-tight font-bold text-primary-container">
                        <ParticleView text="PROJETOS" />
                    </h2>
                    <div className="ml-1 shrink-0 font-code-sm text-code-sm text-primary-container sm:ml-4">[01]</div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 30, filter: "blur(5px)" }}
                    whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                    transition={{ duration: 0.65, ease: "easeInOut", delay: 0.25 }}
                    viewport={{ once: true }}
                    className="custom-scrollbar flex min-w-0 snap-x snap-mandatory gap-4 overflow-x-auto pb-4"
                >
                    {projects.map((project) => (
                        <ProjectCard
                            key={project.title}
                            project={project}
                            onSelect={setSelectedProject}
                        />
                    ))}
                </motion.div>
            </section>
            <ProjectView project={selectedProject} onClose={closeProject} />
        </>
    );
}

export default ProjectsSection;
