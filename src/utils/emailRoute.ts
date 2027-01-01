import { Resend } from "resend";

interface EmailData {
    email: string;
    assunto: string;
    descricao: string;
}

const resend = new Resend("teste");

export async function sendEmail(data: EmailData): Promise<string | null> {
    try {
        await resend.emails.send({
            from: "onboarding@resend.dev",
            to: "gustavinnsilva93@gmail.com",
            subject: data.assunto,
            html: `<p>${data.descricao}</p>`,
        });
        return null;
    } catch (error) {
        console.error("Error sending email:", error);
        return "Erro ao enviar o email: " + error;
    }
}