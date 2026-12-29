import { motion } from "framer-motion";
import ParticleView from "./UI/ParticleText";
import CertificationCard, { type CertificationCardProps } from "./cards/CertificationCard";

const certifications: CertificationCardProps[] = [
    {
        title: "Oracle Certified Associate, Java SE 8 Programmer",
        institution: "Oracle",
        issuedAt: "Nov. 2025",
        description: "Valida conhecimentos de Java SE 8, incluindo orientação a objetos, exceções e recursos da plataforma.",
    },
    {
        title: "Java Programming",
        institution: "Oracle",
        issuedAt: "Nov. 2025",
        description: "Aborda sintaxe Java, estruturas de controle e os princípios da programação orientada a objetos.",
    },
    {
        title: "Java Fundamentals",
        institution: "Oracle",
        issuedAt: "Nov. 2025",
        description: "Introdução aos conceitos essenciais da linguagem Java e à criação de aplicações.",
    },
    {
        title: "Introdução a Cibersegurança",
        institution: "Cisco Network Academy",
        issuedAt: "Dez. 2025",
        description: "Apresenta conceitos de segurança digital, ameaças comuns e práticas para proteger sistemas e redes.",
    },
    {
        title: "Finalista da 24° FEBRACE",
        institution: "FEBRACE - Feira Brasileira de Engenharia e Ciências",
        issuedAt: "Mar. 2026",
        description: "Finalista de FEBRACE de 2026 na categoria de Engenharia, com o Projeto 'Road Help'",
    },
    {
        title: "Spring Boot 3: Desenvolva uma API Rest em Java",
        institution: "Alura",
        issuedAt: "Abr. 2026",
        description: "Desenvolvimento de uma API REST em Java com Spring Boot, criando endpoints e integrando serviços.",
    },
    {
        title: "Lógica de Programação",
        institution: "FIAP",
        issuedAt: "Abr. 2026",
        description: "Fundamentos de lógica e algoritmos com estruturas sequenciais, condicionais e de repetição.",
    },
    {
        title: "Spring Boot 3: Aplique boas práticas e proteja uma API Rest",
        institution: "Alura",
        issuedAt: "Mai. 2026",
        description: "Aplicação de boas práticas e mecanismos de segurança para proteger endpoints de uma API REST.",
    },

    {
        title: "Associate Android Developer",
        institution: "Google Developers Group",
        issuedAt: "Jun. 2026",
        description: "Fundamentos do desenvolvimento Android, da criação de interfaces à implementação de aplicativos.",
    },

    {
        title: "Spring Boot 3: documente, teste e prepare uma API para o deploy",
        institution: "Alura",
        issuedAt: "Jul. 2026",
        description: "Documentação de endpoints, testes da API e preparação de uma aplicação Spring Boot para deploy.",
    },

    {
        title: "React: escrevendo com TypeScript",
        institution: "Alura",
        issuedAt: "Jul. 2026",
        description: "Criação de interfaces React com TypeScript, tipando componentes, propriedades e dados da aplicação.",
    },

    {
        title: "Spring Boot 3: documente, teste e prepare uma API para o deploy",
        institution: "Alura",
        issuedAt: "Jul. 2026",
        description: "Documentação de endpoints, testes da API e preparação de uma aplicação Spring Boot para deploy.",
    },

    {
        title: "Banco de dados Oracle",
        institution: "FIAP",
        issuedAt: "Set. 2026",
        description: "Introdução a bancos de dados Oracle, consultas SQL e operações de manipulação de dados.",
    },

    {
        title: "Java e Spring Security: proteja suas aplicações web",
        institution: "Alura",
        issuedAt: "Out. 2026",
        description: "Implementação de autenticação e autorização com Spring Security para proteger aplicações web.",
    },

    {
        title: ".NET: persistindo dados com Entity Framework Core",
        institution: "Alura",
        issuedAt: "Nov. 2026",
        description: "Persistência e consulta de dados em aplicações .NET usando Entity Framework Core.",
    },

    {
        title: ".NET: criando uma API Web com ASP.NET Core ",
        institution: "Alura",
        issuedAt: "Dez. 2026",
        description: "Criação de APIs web com ASP.NET Core, estruturando endpoints e integração com serviços.",
    }
];

function CertificationSection() {
    return (
        <>
            <section
                className="mx-auto w-full min-w-0 max-w-[90%] mb-32 px-5 py-10 sm:px-6 md:py-12 lg:px-10"
                id="certificacoes"
            >
                <motion.div
                    initial={{ opacity: 0, y: 30, filter: "blur(5px)" }}
                    whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                    transition={{ duration: 0.65, ease: "easeInOut", delay: 0.25 }}
                    viewport={{ once: true }}
                    className="mb-8 flex items-center gap-3 sm:mb-12 sm:gap-4"
                >
                    <div className="h-px grow bg-outline-variant" />
                    <h2 className="shrink-0 font-headline-lg-mobile text-headline-lg-mobile tracking-tight font-bold text-primary-container">
                        <ParticleView text="CERTIFICAÇÕES" />
                    </h2>
                    <div className="ml-1 shrink-0 font-code-sm text-code-sm text-primary-container sm:ml-4">[03]</div>
                </motion.div>
                <motion.div
                    initial={{ opacity: 0, y: 30, filter: "blur(5px)" }}
                    whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                    transition={{ duration: 0.65, ease: "easeInOut", delay: 0.25 }}
                    viewport={{ once: true }}
                    className="custom-scrollbar grid min-w-0 snap-x snap-mandatory grid-flow-col grid-rows-[repeat(2,13rem)] auto-cols-[calc(50%-0.75rem)] gap-6 overflow-x-auto overscroll-x-contain pb-4"
                >
                    {certifications.map((certification, index) => (
                        <div
                            key={`${certification.title}-${certification.issuedAt}-${index}`}
                            className="h-full snap-start"
                        >
                            <CertificationCard {...certification} />
                        </div>
                    ))}
                </motion.div>
            </section>
        </>
    )
}

export default CertificationSection;