export default function Footer() {
    return (
        <footer className="bg-obsidian py-20 px-6 border-t border-white/5 relative z-10">
            <div className="max-w-7xl mx-auto flex flex-col items-center text-center">

                <div className="flex flex-col items-center mb-10">
                    <img src="/images/logo.png" alt="The Artisanal Crust Logo" className="w-16 h-16 mb-6 opacity-80" />
                    <h1 className="text-3xl font-serif text-white tracking-widest">THE ARTISANAL CRUST</h1>
                    <p className="text-xs text-gold tracking-[0.3em] mt-2">EST. 2026</p>
                </div>

                <div className="flex gap-12 mb-12">
                    {["Instagram", "Twitter", "Email"].map((link) => (
                        <a key={link} href="#" className="text-gray-500 hover:text-gold transition-colors text-sm uppercase tracking-widest cursor-none-target">
                            {link}
                        </a>
                    ))}
                </div>

                <p className="text-gray-600 text-xs font-mono">
                    &copy; {new Date().getFullYear()} The Artisanal Crust. All rights reserved. <br />
                    Designed with excessive amounts of butter.
                </p>

            </div>
        </footer>
    );
}
