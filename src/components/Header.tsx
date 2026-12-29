import "../index.css"
import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";

const navigationLinks = [
    { label: "Experiência", href: "#experiencia" },
    { label: "Projetos", href: "#projetos" },
    { label: "Stack", href: "#stack" },
    { label: "Certificações", href: "#certificacoes" },
    { label: "Contato", href: "#contato" },
];

function Header() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    return (
    <nav
        className="docked full-width fixed top-0 left-0 w-full z-50 backdrop-blur-md border-b border-outline-variant transition-all duration-300">
        <div
            className="flex justify-between items-center w-full px-margin-mobile md:px-margin-desktop py-4 max-w-container-max mx-auto">
            <h1 className="font-headline-md text-headline-md tracking-tighter dark:text-primary font-black">
                GUSTAVO_<span className="text-primary-container">SILVA</span>
            </h1>
            <div className="hidden items-center gap-3 lg:flex">
                {navigationLinks.map(({ label, href }) => (
                    <motion.a
                        key={href}
                        whileHover={{ backgroundColor: "#531b1b", border: "0.5px solid red", translateY: -2 }}
                        transition={{ duration: 0.2 }}
                        className="rounded-lg px-2 font-headline-md text-md font-bold uppercase text-white transition-colors duration-200"
                        href={href}
                    >
                        {label}
                    </motion.a>
                ))}
            </div>
            <div className="hidden items-center gap-4 lg:flex">
                <a className="font-label-caps text-label-caps uppercase px-6 py-3 bg-white text-black border border-white hover:bg-transparent hover:text-primary-container hover:border-primary-container transition-all duration-300 rounded-md"
                    href="#contato">
                    Hire Me
                </a>
            </div>
            <button
                type="button"
                aria-label={isMenuOpen ? "Fechar menu" : "Abrir menu"}
                aria-controls="mobile-navigation"
                aria-expanded={isMenuOpen}
                onClick={() => setIsMenuOpen((open) => !open)}
                className="flex flex-col gap-1.5 p-2 text-on-surface-variant transition-colors hover:text-primary focus:outline-none lg:hidden"
            >
                <span className={`h-0.5 w-6 bg-current transition-transform duration-300 ${isMenuOpen ? "translate-y-2 rotate-45" : ""}`} />
                <span className={`h-0.5 w-6 bg-current transition-opacity duration-300 ${isMenuOpen ? "opacity-0" : ""}`} />
                <span className={`h-0.5 w-6 bg-current transition-transform duration-300 ${isMenuOpen ? "-translate-y-2 -rotate-45" : ""}`} />
            </button>
        </div>
        <AnimatePresence>
            {isMenuOpen && (
                <motion.div
                    id="mobile-navigation"
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.25, ease: "easeInOut" }}
                    className="absolute left-0 right-0 top-full overflow-hidden border-b border-outline-variant bg-[#131313]/95 backdrop-blur-md lg:hidden"
                >
                    <div className="flex flex-col gap-2 px-5 py-4">
                        {navigationLinks.map(({ label, href }) => (
                            <a
                                key={href}
                                href={href}
                                onClick={() => setIsMenuOpen(false)}
                                className="rounded-lg px-3 py-2 font-headline-md text-md font-bold uppercase text-white transition-colors hover:bg-[#531b1b] hover:text-primary-container"
                            >
                                {label}
                            </a>
                        ))}
                        <a
                            href="#contato"
                            onClick={() => setIsMenuOpen(false)}
                            className="mt-2 rounded-md border border-white bg-white px-6 py-3 text-center font-label-caps text-label-caps uppercase text-black transition-all hover:border-primary-container hover:bg-transparent hover:text-primary-container"
                        >
                            Hire Me
                        </a>
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    </nav>
    )
}

export default Header;