import { useEffect, useRef, useState } from "react";
import { router } from "@inertiajs/react";

export default function Landing() {

    // ==========================================
    // SOUND
    // ==========================================

    const ainccLandingSound = "/aincc/ambience/ainccwaterdrop.wav";

    const audioRef = useRef(null);

    // ==========================================
    // STATE
    // ==========================================

    const [started, setStarted] = useState(false);

    const [rippleKey, setRippleKey] = useState(0);

    const rippleInterval = useRef(null);

    // ==========================================
    // INITIALIZE CORE
    // ==========================================

    /* ==========================================================================

    TINGKARACAK NINGGANG BATU, LAUN-LAUN JADI LEGOK.

    "Setetes air yang jatuh di atas batu,
    lambat laun akan membuat cekungan."

    Kami percaya...

    Artificial Intelligence tidak lahir dari satu lompatan besar.

    Ia lahir dari ribuan perbaikan kecil.

    Satu ide.
    Satu baris kode.
    Satu kesalahan.
    Satu pembelajaran.

    Hingga akhirnya...
    sesuatu yang sederhana mampu memberi dampak besar.

    Water Drop bukan sekadar startup sound.

    Ia adalah simbol konsistensi.

    ------------------------------------------------------------------------

    AINCC
    Artificial Intelligence Neats Control Center

    Simple Technology.
    Real Impact.

=========================================================================== */

const initializeCore = () => {

    if (started) return;

    setStarted(true);

    if (audioRef.current) {

        audioRef.current.currentTime = 0;

        audioRef.current.play().catch(() => {});

    }

    // Ripple pertama dimulai bersamaan dengan tetesan air
    setRippleKey(Date.now());

    // Gelombang berikutnya mengikuti ritme sound
    rippleInterval.current = setInterval(() => {

        setRippleKey(Date.now());

    }, 3500);

};

    // ==========================================
    // AUTO REDIRECT
    // ==========================================

    useEffect(() => {

        if (!started) return;

        const timer = setTimeout(() => {

            clearInterval(rippleInterval.current);

            // ganti route sesuai project kamu
           router.visit("/aincc/entity");

        }, 5000);

        return () => {

            clearTimeout(timer);

            clearInterval(rippleInterval.current);

        };

    }, [started]);

    // ==========================================
    // VIEW
    // ==========================================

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

            {/* ==========================================
                AUDIO
            ========================================== */}

            <audio
                ref={audioRef}
                preload="auto"
                src={ainccLandingSound}
            />

            {/* ==========================================
                AMBIENT GLOW
            ========================================== */}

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

            {/* ==========================================
                AI CORE
            ========================================== */}

            <div
                className="
                    relative
                    flex
                    flex-col
                    items-center
                    select-none
                "
            >
                {/* ==========================================
                    WATER RIPPLE
                ========================================== */}

                {started && (

                    <div
                        key={rippleKey}
                        className="
                            absolute
                            h-56
                            w-56
                            rounded-full
                            border
                            border-cyan-400/20
                            animate-water-ripple
                            pointer-events-none
                        "
                    />

                )}

                {/* ==========================================
                    MAIN ORB
                ========================================== */}

                <button

                    onClick={initializeCore}

                    disabled={started}

                    className={`
                        relative
                        z-10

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

                        ${started
                            ? "scale-105 shadow-[0_0_120px_rgba(34,211,238,.6)]"
                            : "hover:scale-105 hover:border-cyan-300 hover:shadow-[0_0_120px_rgba(34,211,238,.6)]"
                        }
                    `}
                >

                    <span
                        className={`
                            text-8xl
                            font-black
                            text-orange-400
                            tracking-tight

                            drop-shadow-[0_0_25px_rgba(251,146,60,.8)]

                            transition-all
                            duration-700

                            ${started
                                ? "scale-110"
                                : ""
                            }
                        `}
                    >
                        N
                    </span>

                </button>

                {/* ==========================================
                    TITLE
                ========================================== */}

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

                {/* ==========================================
                    STATUS
                ========================================== */}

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
                        className={`
                            h-2
                            w-2
                            rounded-full
                            bg-cyan-400

                            ${started
                                ? "animate-ping"
                                : "animate-pulse"
                            }
                        `}
                    />

                    {

                        started

                            ? "AINCC Core Initializing..."

                            : "Click N Core To Initialize"

                    }

                </div>

            </div>

        </div>

    );

}