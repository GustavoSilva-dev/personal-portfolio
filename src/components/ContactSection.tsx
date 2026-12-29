import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import ParticleView from "./UI/ParticleText";
import { validateContactForm, type ContactFormErrors } from "../utils/validateContactForm";

function ContactSection() {
    const [errors, setErrors] = useState<ContactFormErrors>({});
    const [feedback, setFeedback] = useState("");

    function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();

        const formData = new FormData(event.currentTarget);
        const validationErrors = validateContactForm({
            email: String(formData.get("email") ?? ""),
            subject: String(formData.get("subject") ?? ""),
            description: String(formData.get("description") ?? ""),
        });

        setErrors(validationErrors);

        if (Object.keys(validationErrors).length > 0) {
            setFeedback("");
            return;
        }

        setFeedback("Validação concluída. O envio de mensagens ainda não está configurado.");
    }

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
                <h2 className="shrink-0 font-headline-lg-mobile text-headline-lg-mobile md:font-headline-lg md:text-headline-lg font-bold uppercase tracking-widest text-primary-container">
                    <ParticleView text="CONTATO" />
                </h2>
                <div className="ml-1 shrink-0 font-code-sm text-code-sm text-primary-container sm:ml-4">[04]</div>
                <div className="h-px grow bg-outline-variant" />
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
                    <p className="max-w-md text-headline-lg font-medium leading-relaxed text-on-surface sm:text-headline-md">
                        Quer conversar sobre algo? Entre em contato comigo!
                    </p>
                    <div className="mt-6 h-1 w-16 bg-primary-container" />
                </div>

                <form
                    className="terminal-block space-y-6 rounded-lg p-5 sm:p-8"
                    onSubmit={handleSubmit}
                    noValidate
                >
                    <div>
                        <label htmlFor="contact-email" className="mb-2 block font-code-sm text-code-sm text-on-surface">
                            Email do usuário
                        </label>
                        <input
                            id="contact-email"
                            name="email"
                            type="email"
                            autoComplete="email"
                            required
                            aria-invalid={Boolean(errors.email)}
                            aria-describedby={errors.email ? "contact-email-error" : undefined}
                            className="w-full border border-[#444] bg-black/40 px-4 py-3 text-on-surface outline-none transition-colors placeholder:text-on-surface-variant/60 focus:border-primary-container focus:ring-1 focus:ring-primary-container"
                            placeholder="voce@exemplo.com"
                        />
                        {errors.email && (
                            <p id="contact-email-error" className="mt-2 text-sm text-primary-container" role="alert">
                                {errors.email}
                            </p>
                        )}
                    </div>

                    <div>
                        <label htmlFor="contact-subject" className="mb-2 block font-code-sm text-code-sm text-on-surface">
                            Assunto
                        </label>
                        <input
                            id="contact-subject"
                            name="subject"
                            type="text"
                            required
                            aria-invalid={Boolean(errors.subject)}
                            aria-describedby={errors.subject ? "contact-subject-error" : undefined}
                            className="w-full border border-[#444] bg-black/40 px-4 py-3 text-on-surface outline-none transition-colors placeholder:text-on-surface-variant/60 focus:border-primary-container focus:ring-1 focus:ring-primary-container"
                            placeholder="Sobre o que vamos conversar?"
                        />
                        {errors.subject && (
                            <p id="contact-subject-error" className="mt-2 text-sm text-primary-container" role="alert">
                                {errors.subject}
                            </p>
                        )}
                    </div>

                    <div>
                        <label htmlFor="contact-description" className="mb-2 block font-code-sm text-code-sm text-on-surface">
                            Descrição
                        </label>
                        <textarea
                            id="contact-description"
                            name="description"
                            rows={5}
                            required
                            aria-invalid={Boolean(errors.description)}
                            aria-describedby={errors.description ? "contact-description-error" : undefined}
                            className="w-full resize-y border border-[#444] bg-black/40 px-4 py-3 text-on-surface outline-none transition-colors placeholder:text-on-surface-variant/60 focus:border-primary-container focus:ring-1 focus:ring-primary-container"
                            placeholder="Escreva sua mensagem..."
                        />
                        {errors.description && (
                            <p id="contact-description-error" className="mt-2 text-sm text-primary-container" role="alert">
                                {errors.description}
                            </p>
                        )}
                    </div>

                    <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
                        <button
                            type="submit"
                            className="border border-primary-container bg-primary-container px-6 py-3 font-code-sm text-code-sm font-bold uppercase tracking-wider text-black transition-colors hover:bg-transparent hover:text-primary-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary-container focus-visible:outline-offset-4"
                        >
                            Enviar mensagem
                        </button>
                        <p className="text-sm text-on-surface-variant" role="status" aria-live="polite">
                            {feedback}
                        </p>
                    </div>
                </form>
            </motion.div>
        </section>
    )
}

export default ContactSection;