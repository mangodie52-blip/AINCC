export default function Landing() {

    return (

        <div
            className="
                relative
                flex
                min-h-screen
                items-center
                justify-center
                overflow-hidden
                bg-[#070B12]
            "
        >

            {/* Ambient Glow */}

            <div
                className="
                    absolute
                    h-[700px]
                    w-[700px]
                    rounded-full
                    bg-cyan-500/10
                    blur-[180px]
                    animate-pulse
                "
            />

            {/* AI CORE */}

            <div
                className="
                    relative
                    flex
                    flex-col
                    items-center
                    select-none
                "
            >

                {/* Outer Ring */}

                <div
                    className="
                        absolute
                        h-56
                        w-56
                        rounded-full
                        border
                        border-cyan-400/10
                        animate-ping
                    "
                />

                {/* Main Orb */}

                <button
                    className="
                        relative
                        flex
                        h-44
                        w-44
                        items-center
                        justify-center
                        rounded-full

                        border
                        border-cyan-400/40

                        bg-gradient-to-br
                        from-slate-900
                        to-slate-950

                        shadow-[0_0_80px_rgba(34,211,238,.35)]

                        transition-all
                        duration-500

                        hover:scale-105
                        hover:border-cyan-300
                        hover:shadow-[0_0_120px_rgba(34,211,238,.6)]
                    "
                >

                    <span
                        className="
                            text-8xl
                            font-black
                            text-white
                            tracking-tight
                        "
                    >
                        N
                    </span>

                </button>

                {/* Title */}

                <h1
                    className="
                        mt-12
                        text-4xl
                        font-bold
                        tracking-[0.45em]
                        text-white
                    "
                >
                    AINCC
                </h1>

                <p
                    className="
                        mt-4
                        text-xs
                        tracking-[0.5em]
                        uppercase
                        text-slate-500
                    "
                >
                    Artificial Intelligence
                </p>

                <p
                    className="
                        text-xs
                        tracking-[0.45em]
                        uppercase
                        text-slate-600
                    "
                >
                    Neats Control Center
                </p>

                <div
                    className="
                        mt-16
                        flex
                        items-center
                        gap-3
                        text-[11px]
                        tracking-[0.35em]
                        uppercase
                        text-cyan-300/70
                    "
                >

                    <div
                        className="
                            h-2
                            w-2
                            rounded-full
                            bg-cyan-400
                            animate-pulse
                        "
                    />

                    Click N Core To Initialize

                </div>

            </div>

        </div>

    );

}