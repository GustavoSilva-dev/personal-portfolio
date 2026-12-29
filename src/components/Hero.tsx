import { motion } from "framer-motion";
import { WritingAnimation } from "./UI/WritingAnimation";
import foto from "../assets/photo.jpeg"
import GradientText from "./UI/gradient-text";
import CardsComponent from "./cards/CardsComponent";

function Hero() {
    const lista: string[] = [
        "CONSOLE.LOG('OLÁ, MUNDO!')",
        "SYSTEM.OUT.PRINTLN('OLÁ, MUNDO!')",
        "PRINT('OLÁ, MUNDO!')",
        "SYSTEM.DEBUG('OLÁ, MUNDO!')",
        "CONSOLE.WRITELINE('OLÁ, MUNDO')"
    ] 

    return (
        <section className="col-span-20 md:col-span-12 mb-32 flex flex-col items-center justify-center gap-8 pt-20 pb-10 sm:flex-row sm:items-start sm:gap-12 md:items-center md:pb-12"
            id="sobre">
            <motion.div initial={{ opacity: 0, x: -20, filter: "blur(10px)" }}
                whileInView={{ opacity: 1, x: 0, filter: "blur(0px)" }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 1.3, ease: "easeOut" }}
                className="relative mx-auto mt-0 w-50 sm:mx-0 sm:ml-20 sm:mt-20 sm:w-80">
                <div
                    className="absolute inset-0 bg-primary-container opacity-20 translate-x-1 translate-y-1 shadow-[0_0_500px_red] rounded-full">
                </div>
                <motion.img 
                    alt="Gustavo Silva"
                    className="h-auto w-100 rounded-full border border-red-500 object-cover grayscale transition-all duration-1000 hover:grayscale-0 sm:w-100"
                    src={foto} />
            </motion.div>
            <div className="flex w-full max-w-xl flex-col items-center gap-5 border-l-0 px-5 py-6 text-center sm:mt-10 sm:w-auto sm:max-w-none sm:items-start sm:border-l sm:border-[#333333] sm:px-0 sm:text-left md:pl-12">
                <motion.div
                    initial={{ opacity: 0, y: 30, filter: "blur(5px)" }}
                    whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                    viewport={{ once: true, margin: "-50px" }}
                    transition={{ duration: 0.8, ease: "easeInOut" }}
                    className="flex gap-2 font-code-sm text-code-sm text-primary-container mb-2 uppercase tracking-widest">
                    &gt;
                    <WritingAnimation words={lista}/>
                    </motion.div>
                <motion.h1 initial={{ opacity: 0, y: 30, filter: "blur(5px)",  letterSpacing: "30px"}}
                    whileInView={{ opacity: 1, y: 0, filter: "blur(0px)", letterSpacing: "1px"}}
                    viewport={{ once: true, margin: "-50px" }}
                    transition={{ duration: 1, ease: "easeInOut" }} className="font-headline-lg-mobile text-headline-lg-mobile !text-[45px] md:!text-[80px] md:!tracking-[-0.04em] !font-[900]">
                    GUSTAVO <div className="-mt-2"></div>
                    <GradientText gradient="linear-gradient(90deg, hsla(0, 100%, 75%, 1) 0%, hsla(0, 81%, 60%, 1) 25%, hsla(0, 100%, 45%, 1) 50%, hsla(0, 81%, 33%, 1) 75%, hsla(0, 95%, 75%, 1) 100%)" text="SILVA"/>
                </motion.h1>

                <motion.h2 initial={{ opacity: 0, y: 30, filter: "blur(5px)" }}
                    whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                    viewport={{ once: true, margin: "-50px" }}
                    transition={{ duration: 1.2, ease: "easeInOut" }}
                    className="font-headline-md text-headline-md text-on-surface-variant mb-4 font-code-sm">Dev.
                    Full Stack</motion.h2>
                <motion.p initial={{ opacity: 0, y: 30, filter: "blur(5px)" }}
                    whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                    viewport={{ once: true, margin: "-50px" }}
                    transition={{ duration: 1.4, ease: "easeInOut" }}
                    className="font-body-lg text-body-md text-on-surface-variant max-w-xl leading-relaxed"
                >
                    Desenvolvedor Full Stack focado em arquitetar sistemas escaláveis e interfaces de
                    alta performance. Experiência prática em desenvolvimento de APIs REST, deploy e integração, banco de dados e IA para produtividade.
                </motion.p>

                <CardsComponent/>
                
            </div>
        </section>
    )
}

export default Hero;