export type ContactFormValues = {
    email: string;
    subject: string;
    description: string;
};

export type ContactFormErrors = Partial<Record<keyof ContactFormValues, string>>;

export function validateContactForm(values: ContactFormValues): ContactFormErrors {
    const errors: ContactFormErrors = {};
    const email = values.email.trim();

    if (!email) {
        errors.email = "Informe seu email.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        errors.email = "Informe um email válido.";
    }

    if (!values.subject.trim()) {
        errors.subject = "Informe o assunto.";
    }

    if (!values.description.trim()) {
        errors.description = "Escreva uma descrição.";
    }

    return errors;
}
