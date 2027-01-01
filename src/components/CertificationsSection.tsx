import { motion } from "framer-motion";
import ParticleView from "./UI/ParticleText";
import CertificationCard, { type CertificationCardProps } from "./cards/CertificationCard";

const certifications: CertificationCardProps[] = [
    {
        title: "Oracle Certified Associate, Java SE 8 Programmer",
        institution: "Oracle",
        issuedAt: "Nov. 2025",
        time: "30",
        description: "Valida conhecimentos de Java SE 8, incluindo orientação a objetos, exceções e recursos da plataforma.",
        technologies: ["Java 8", "POO", "Exceptions"]
    },
    {
        title: "Java Programming",
        institution: "Oracle",
        issuedAt: "Nov. 2025",
        description: "Aborda sintaxe Java, estruturas de controle e os princípios de backend",
        time: "30",
        technologies: ["Java 8", "Banco de Dados", "JDBC", "APIs"]
    },
    {
        title: "Java Fundamentals",
        institution: "Oracle",
        issuedAt: "Nov. 2025",
        time: "30",
        description: "Introdução aos conceitos essenciais da linguagem Java e à criação de aplicações.",
        technologies: ["Java", "Estruturas Condicionais", "Estruturas de Repetição"]
    },
    {
        title: "Introdução a Cibersegurança",
        institution: "Cisco Network Academy",
        issuedAt: "Dez. 2025",
        time: "25",
        description: "Apresenta conceitos de segurança digital, ameaças comuns e práticas para proteger sistemas e redes.",
        technologies: ["Phishing", "Cibersegurança", "CORS", "CSRF", "Hashes"]
    },
    {
        title: "Finalista da 24° FEBRACE",
        institution: "FEBRACE - Feira Brasileira de Engenharia e Ciências",
        issuedAt: "Mar. 2026",
        description: "Finalista de FEBRACE de 2026 na categoria de Engenharia, com o Projeto 'Road Help'",
        technologies: ["Pitch Técnico", "Pesquisa Científica"]
    },
    {
        title: "Spring Boot 3: Desenvolva uma API Rest em Java",
        institution: "Alura",
        issuedAt: "Abr. 2026",
        description: "Desenvolvimento de uma API REST em Java com Spring Boot, criando endpoints e integrando serviços.",
        time: "10",
        technologies: ["Spring Boot", "APIs RESTFUL", "Design Patterns"],
        credentialUrl: "https://cursos.alura.com.br/certificate/5d1afaca-70a9-4c38-a5b2-2e9c7a09077f?lang"
    },
    {
        title: "Lógica de Programação",
        institution: "FIAP",
        issuedAt: "Abr. 2026",
        description: "Fundamentos de lógica e algoritmos com estruturas sequenciais, condicionais e de repetição.",
        time: "20",
        technologies: ["Algoritmos", "Lógica de Programação"],
        credentialUrl: "https://on.fiap.com.br/local/nivelamento/gerar_certificado.php?chave=0ca1146b12a14d98cb7393e0e7784ac6&action=view"
    },
    {
        title: "Spring Boot 3: Aplique boas práticas e proteja uma API Rest",
        institution: "Alura",
        issuedAt: "Mai. 2026",
        description: "Aplicação de boas práticas e mecanismos de segurança para proteger endpoints de uma API REST.",
        time: "12",
        technologies: ["Spring Security", "Tratamento de Erros"],
        credentialUrl: "https://cursos.alura.com.br/certificate/ff32095e-ef70-4869-8cdd-62d5975721c9?lang"
    },

    {
        title: "Associate Android Developer",
        institution: "Google Developers Group",
        issuedAt: "Jun. 2026",
        time: "20",
        description: "Fundamentos do desenvolvimento Android, da criação de interfaces à implementação de aplicativos.",
        technologies: ["Desenvolvimento Android", "Design de Software"],
    },

    {
        title: "Spring Boot 3: documente, teste e prepare uma API para o deploy",
        institution: "Alura",
        issuedAt: "Jul. 2026",
        description: "Documentação de endpoints, testes da API e preparação de uma aplicação Spring Boot para deploy.",
        time: "10",
        technologies: ["Swagger", "Testes automatizados", "Deploy e Integração"],
        credentialUrl: "https://cursos.alura.com.br/certificate/721b153d-a8b1-460b-856a-1b339f8784b4?lang"
    },

    {
        title: "React: escrevendo com TypeScript",
        institution: "Alura",
        issuedAt: "Jul. 2026",
        description: "Criação de interfaces React com TypeScript, tipando componentes, propriedades e dados da aplicação.",
        time: "12",
        technologies: ["React", "Hooks", "TypeScript"],
        credentialUrl: "https://cursos.alura.com.br/certificate/0e6aaf92-3dbd-4e4c-9da0-ecf3298817d4?lang"
    },

    {
        title: "Banco de dados Oracle",
        institution: "FIAP",
        issuedAt: "Set. 2026",
        description: "Introdução a bancos de dados Oracle, consultas SQL e operações de manipulação de dados.",
        time: "80",
        technologies: ["Oracle SQL", "Modelagem de Dados", "Manipulação de Dados"],
        credentialUrl: "https://on.fiap.com.br/local/nanocourses/gerar_certificado.php?chave=9ecd0a29716151a89b584178a3c041c3&action=view"
    },

    {
        title: "Java e Spring Security: proteja suas aplicações web",
        institution: "Alura",
        issuedAt: "Out. 2026",
        description: "Implementação de autenticação e autorização com Spring Security para proteger aplicações web.",
        time: "8",
        technologies: ["Cookies HTTP", "WebSec"],
        credentialUrl: "https://cursos.alura.com.br/certificate/093b47ed-2a99-49f9-b8bf-1659fd376878?lang"
    },

    {
        title: ".NET: persistindo dados com Entity Framework Core",
        institution: "Alura",
        issuedAt: "Nov. 2026",
        description: "Persistência e consulta de dados em aplicações .NET usando Entity Framework Core.",
        time: "8",
        technologies: [".NET", "Entity Framework Core"],
        credentialUrl: "https://cursos.alura.com.br/certificate/58d336cc-7084-485d-b623-4c0d17e9719c?lang"
    },

    {
        title: ".NET: criando uma API Web com ASP.NET Core ",
        institution: "Alura",
        issuedAt: "Dez. 2026",
        description: "Criação de APIs web com ASP.NET Core, estruturando endpoints e integração com serviços.",
        time: "8",
        technologies: ["ASP.NET Core", "MVC Pattern"],
        credentialUrl: "https://cursos.alura.com.br/certificate/e83b39ed-6225-4c8a-8309-cc78086bdd2d?lang"
    }
];

function CertificationSection() {
    return (
        <>
            <section
                className="mx-auto mb-32 w-full min-w-0 max-w-[90%] px-5 py-10 sm:px-6 md:py-12 lg:px-10"
                id="certificacoes"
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
                        <ParticleView text="CERTIFICAÇÕES" />
                    </h2>
                    <div className="ml-1 shrink-0 font-code-sm text-code-sm text-primary-container sm:ml-4">[03]</div>
                </motion.div>
                <motion.div
                    initial={{ opacity: 0, y: 30, filter: "blur(5px)" }}
                    whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                    transition={{ duration: 0.65, ease: "easeInOut", delay: 0.25 }}
                    viewport={{ once: true }}
                    className="custom-scrollbar grid min-w-0 snap-x snap-mandatory grid-flow-col grid-rows-[minmax(17rem,auto)] auto-cols-[100%] gap-4 overflow-x-auto overscroll-x-contain pb-4 md:grid-rows-[repeat(2,17rem)] md:auto-cols-[calc(50%-0.75rem)] md:gap-6"
                >
                    {certifications.map((certification, index) => (
                        <div
                            key={`${certification.title}-${certification.issuedAt}-${index}`}
                            className="h-full min-h-[17rem] snap-start"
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