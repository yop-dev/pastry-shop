export default function LoadingScreen({ progress }: { progress: number }) {
    return (
        <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-obsidian text-white">
            <div className="flex flex-col items-center mb-8">
                <img src="/images/logo.png" alt="The Artisanal Crust Logo" className="w-24 h-24 mb-4 object-contain" />
                <div className="text-3xl font-serif text-gold tracking-widest text-center">THE ARTISANAL CRUST</div>
                <div className="text-sm font-sans text-gray-400 tracking-[0.3em] mt-2">EST. 2026</div>
            </div>
            <div className="w-64 h-1 bg-gray-800 rounded-full overflow-hidden">
                <div
                    className="h-full bg-gold transition-all duration-300 ease-out"
                    style={{ width: `${progress}%` }}
                />
            </div>
            <div className="mt-2 font-mono text-sm text-gold-dim">{progress}%</div>
        </div>
    );
}
