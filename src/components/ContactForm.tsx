import { useState, type FormEvent } from "react";
import { sendEmail } from "../utils/emailRoute";
import { validateContactForm, type ContactFormErrors } from "../utils/validateContactForm";

function ContactForm() {
    const [errors, setErrors] = useState<ContactFormErrors>({});
    const [feedback, setFeedback] = useState("");

    async function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();

        const formData = new FormData(event.currentTarget);
        const validationErrors = validateContactForm({
            email: String(formData.get("email") ?? ""),
            subject: String(formData.get("subject") ?? ""),
            description: String(formData.get("description") ?? ""),
        });

        setErrors(validationErrors);
        if (Object.keys(validationErrors).length === 0) {
            const errorHandler = await sendEmail({
                email: String(formData.get("email") ?? ""),
                assunto: String(formData.get("subject") ?? ""),
                descricao: String(formData.get("description") ?? "")
            });

            errorHandler === null ? setFeedback("Mensagem enviada com sucesso!") : setFeedback(errorHandler);
        } else setFeedback("");

        return;
    }

    return (
        <form
            className="terminal-block space-y-6 rounded-lg p-5 sm:p-8 bg-[linear-gradient(135deg,#1A1A1A_0%,#2A1015_100%)]"
            onSubmit={handleSubmit}
            noValidate
        >
            <div>
                <label htmlFor="contact-email" className="mb-2 block font-code-sm text-code-sm text-on-surface">
                    Email
                </label>
                <input
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? "contact-email-error" : undefined}
                    className="w-full rounded-md border border-[#444] bg-black/40 px-4 py-3 text-on-surface outline-none transition-colors duration-300 placeholder:text-on-surface-variant/60 focus:border-[#ff5a5a] focus:ring-1 focus:ring-[#ff5a5a] focus:duration-300"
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
                    className="w-full rounded-md border border-[#444] bg-black/40 px-4 py-3 text-on-surface outline-none transition-colors duration-300 placeholder:text-on-surface-variant/60 focus:border-[#ff5a5a] focus:ring-1 focus:ring-[#ff5a5a] focus:duration-300"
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
                    className="w-full rounded-md resize-y border border-[#444] bg-black/40 px-4 py-3 text-on-surface outline-none transition-colors duration-300 placeholder:text-on-surface-variant/60 focus:border-[#ff5a5a] focus:ring-1 focus:ring-[#ff5a5a] focus:duration-300"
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
    );
}


export default ContactForm;
