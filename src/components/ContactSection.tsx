import { motion } from "framer-motion";
import ParticleView from "./UI/ParticleText";
import ContactForm from "./ContactForm";

function ContactSection() {
    return (
        <section
            className="mx-auto w-full min-w-0 max-w-[90%] mb-32 px-5 py-10 sm:px-6 md:py-12 lg:px-10"
            id="contato"
        >
            <motion.div
                initial={{ opacity: 0, y: 30, filter: "blur(5px)" }}
                whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                transition={{ duration: 0.65, ease: "easeInOut", delay: 0.25 }}
                viewport={{ once: true }}
                className="mb-8 flex items-center gap-3 sm:mb-12 sm:gap-4"
            >
                <h2 className="shrink-0 font-headline-lg-mobile text-headline-lg-mobile md:font-headline-lg md:text-headline-lg font-bold uppercase text-primary-container">
                    <ParticleView text="CONTATO" />
                </h2>
                <div className="ml-1 shrink-0 font-code-sm text-code-sm text-primary-container sm:ml-4">[04]</div>
                <div className="h-px grow bg-linear-to-r from-red-500 to-white-500" />
            </motion.div>

            <motion.div
                initial={{ opacity: 0, y: 30, filter: "blur(5px)" }}
                whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                transition={{ duration: 0.65, ease: "easeInOut", delay: 0.25 }}
                viewport={{ once: true }}
                className="grid gap-10 lg:grid-cols-[1.15fr_1fr] lg:gap-16"
            >
                <div className="flex flex-col justify-center">
                    <p className="mb-4 font-code-sm text-code-sm uppercase tracking-widest text-primary-container">
                        Vamos conversar
                    </p>
                    <p className="max-w-lg text-4xl font-bold text-on-surface [text-shadow:2px_4px_1px_rgba(185,28,28,0.65)]">
                        Quer conversar sobre algo? Entre em contato!
                    </p>
                    <div className="mt-6 h-1 w-16 bg-primary-container" />
                </div>

                <ContactForm />
            </motion.div>
        </section>
    )
}

export default ContactSection;