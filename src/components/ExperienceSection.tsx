import { motion } from "framer-motion";
import ParticleView from "./UI/ParticleText";
import ExperienceCard from "./cards/ExperienceCard";

function ExperienceSection() {
    return (
        <div>
            <section className="col-span-4 md:col-span-12 mb-32 px-5 py-10 md:px-15 md:py-12" id="experiencia">
                <div className="flex flex-col gap-8 justify-center md:!grid md:grid-cols-[1.2fr_1.2fr] md:gap-20 ">
                    <motion.div
                        initial={{ opacity: 0, y: 30, filter: "blur(5px)" }}
                        whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                        transition={{ duration: 0.65, ease: "easeInOut", delay: 0.25 }}
                        viewport={{ once: true }}
                        className="min-w-0 md:ml-20">
                        <motion.div 
                        whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                        className="flex items-center gap-4 mb-8">
                            <h2
                                className="flex gap-2 font-headline-lg-mobile text-headline-lg-mobile md:text-headline-md text-on-surface font-bold text-primary-container">
                                &gt;
                                <ParticleView text="Experiência Profissional"/>
                            </h2>
                        </motion.div>
                        <motion.div
                        initial={{ opacity: 0, y: 30, filter: "blur(5px)" }}
                        whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                        transition={{ duration: 0.65, ease: "easeInOut", delay: 0.25 }}
                        viewport={{ once: true }}
                        className="experience-timeline">
                            <div className="experience-timeline-item">
                                <ExperienceCard
                                    company="Vivo | Telefônica Brasil"
                                    role="Estagiário em Análise de Sistemas"
                                    period="Out. 2026 - Presente"
                                    description="Atuação no desenvolvimento e manutenção de sistemas corporativos, contribuindo para a evolução de aplicações internas e automação de processos. Experiência com tecnologias do ecossistema .NET, utilizando C#, ASP.NET e Entity Framework."
                                    technologies={["C#", "ASP.NET", "Entity Framework", ".NET"]}
                                />
                            </div>
                            <div className="experience-timeline-item">
                                <ExperienceCard
                                    company="TAAK"
                                    role="Estagiário de Desenvolvimento"
                                    period="Ago. 2026 - Set. 2026"
                                    description="Atuação no ecossistema Salesforce."
                                    technologies={["Salesforce", "Apex"]}
                                />
                            </div>
                        </motion.div>
                    </motion.div>

                    <motion.div
                        className="flex flex-col gap-5 md:mr-20">
                        <div className="flex items-center gap-4 mb-3">
                            <motion.h2
                                initial={{ opacity: 0, y: 30, filter: "blur(5px)" }}
                                whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                                transition={{ duration: 0.65, ease: "easeInOut", delay: 0.25 }}
                                viewport={{ once: true }}
                                className="flex gap-2 font-headline-lg-mobile text-headline-lg-mobile md:text-headline-md text-on-surface font-bold text-primary-container">
                                &gt;
                                <ParticleView text="Experiência Acadêmica"/>
                            </motion.h2>
                        </div>
                        <div className="experience-timeline">
                            <motion.div 
                            initial={{ opacity: 0, y: 30, filter: "blur(5px)" }}
                            whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                            transition={{ duration: 0.65, ease: "easeInOut", delay: 0.25 }}
                            viewport={{ once: true }}
                            className="experience-timeline-item">
                                <ExperienceCard
                                    company="FIAP (Faculdade de Informática e Administração Paulista)"
                                    role="Análise e Desenvolvimento de Sistemas • 2 anos"
                                    description="Ensino Superior (Graduação). Foco em engenharia de software, arquitetura de sistemas, desenvolvimento web e mobile, e inteligência artificial."
                                    technologies={[]}
                                />
                            </motion.div>

                            <motion.div 
                            initial={{ opacity: 0, y: 30, filter: "blur(5px)" }}
                            whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                            transition={{ duration: 0.65, ease: "easeInOut", delay: 0.25 }}
                            viewport={{ once: true }}
                            className="experience-timeline-item">
                                <ExperienceCard
                                    company="CEAP (Centro Educacional Assistencial Profisionalizante)"
                                    role="Técnico em Informática • 2 anos"
                                    description="Curso Técnico. Fundamentos de programação, manutenção de computadores, redes e banco de dados."
                                    technologies={[]}
                                />
                            </motion.div>
                        </div>
                    </motion.div>
                </div>
            </section >
        </div >
    )
}

export default ExperienceSection;