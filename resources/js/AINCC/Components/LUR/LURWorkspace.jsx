import {
    useState,
    useEffect
} from "react";

/*
|--------------------------------------------------------------------------
|
|   LUR WORKSPACE
|
|   "Workspace bukan sekadar panel.
|    Workspace adalah ruang dimana
|    LUR bekerja bersama pengguna."
|
|--------------------------------------------------------------------------
*/

export default function LURWorkspace({

    active = false

}) {

    /*
    |--------------------------------------------------------------------------
    | STATES
    |--------------------------------------------------------------------------
    */

    const [phase, setPhase] =
        useState(0);

    const [visible, setVisible] =
        useState(false);

    /*
    |--------------------------------------------------------------------------
    | DEPLOY SEQUENCE
    |--------------------------------------------------------------------------
    */

    useEffect(() => {

        if (!active) {

            setPhase(0);

            setVisible(false);

            return;

        }

        setVisible(true);

        const timeline = [

            {
                time: 100,
                phase: 1
            },

            {
                time: 450,
                phase: 2
            },

            {
                time: 850,
                phase: 3
            },

            {
                time: 1200,
                phase: 4
            }

        ];

        const timers = timeline.map(item =>

            setTimeout(() => {

                setPhase(item.phase);

            }, item.time)

        );

        return () => {

            timers.forEach(clearTimeout);

        };

    }, [active]);

    if (!active)
        return null;

    /*
    |--------------------------------------------------------------------------
    | RENDER
    |--------------------------------------------------------------------------
    */

    return (

        <div

            className="
                absolute
                left-1/2
                top-[58%]

                -translate-x-1/2

                pointer-events-auto

                z-40
            "

        >

            <div

                className={`

                    transition-all

                    duration-700

                    ${

                        visible

                            ?

                            "opacity-100 translate-y-0 scale-100"

                            :

                            "opacity-0 -translate-y-8 scale-90"

                    }

                `}

            >

                {/* =====================================
                    DEPLOY LINE
                ===================================== */}

                {

                    phase >= 1 &&

                    <div

                        className="
                            absolute

                            left-1/2

                            -top-24

                            -translate-x-1/2

                            w-[2px]

                            h-24

                            bg-cyan-300

                            shadow-[0_0_25px_cyan]

                            animate-pulse
                        "

                    />

                }

                {/* =====================================
                    FRAME
                ===================================== */}

                <div

                    className="
                        relative

                        w-[460px]

                        rounded-2xl

                        border

                        border-cyan-400/20

                        bg-slate-950/40

                        backdrop-blur-xl

                        overflow-hidden

                        shadow-[0_0_60px_rgba(34,211,238,.18)]
                    "

                >
                    {/* =====================================
                        HOLOGRAM SCAN
                    ===================================== */}

                    {
                        phase >= 2 &&

                        <div

                            className="
                                absolute
                                inset-0
                                overflow-hidden
                                pointer-events-none
                            "

                        >

                            <div

                                className="
                                    absolute

                                    left-0
                                    top-0

                                    w-full
                                    h-[2px]

                                    bg-cyan-300

                                    shadow-[0_0_25px_cyan]

                                    animate-[scan_3s_linear_infinite]
                                "

                            />

                        </div>

                    }


                    {/* =====================================
                        HEADER
                    ===================================== */}

                    {

                        phase >= 2 &&

                        <div

                            className="
                                relative

                                border-b

                                border-cyan-400/20

                                py-5

                                text-center
                            "

                        >

                            <div

                                className="
                                    text-cyan-300

                                    text-xl

                                    tracking-[0.7em]
                                "

                            >

                                L U R

                            </div>


                            <div

                                className="
                                    mt-2

                                    text-[11px]

                                    tracking-[0.45em]

                                    text-cyan-500

                                    uppercase
                                "

                            >

                                HOLOGRAPHIC WORKSPACE

                            </div>

                        </div>

                    }


                    {/* =====================================
                        BODY
                    ===================================== */}

                    {

                        phase >= 3 &&

                        <div

                            className="
                                relative

                                min-h-[240px]

                                flex

                                items-center

                                justify-center
                            "

                        >

                            {/* CORE */}

                            <div

                                className="
                                    relative

                                    w-24
                                    h-24

                                    rounded-full

                                    border

                                    border-cyan-300/40

                                    flex

                                    items-center

                                    justify-center
                                "

                            >

                                <div

                                    className="
                                        w-10
                                        h-10

                                        rounded-full

                                        bg-cyan-300

                                        shadow-[0_0_40px_cyan]

                                        animate-pulse
                                    "

                                />

                            </div>



                            {/* COMMAND */}

                            <div

                                className="
                                    absolute

                                    left-8

                                    top-1/2

                                    -translate-y-1/2

                                    px-4
                                    py-2

                                    rounded-xl

                                    border

                                    border-cyan-400/20

                                    bg-cyan-400/5

                                    text-cyan-300

                                    tracking-[0.3em]

                                    text-xs

                                    hover:bg-cyan-400/10

                                    transition-all

                                    duration-300

                                    cursor-pointer
                                "

                            >

                                COMMAND

                            </div>



                            {/* MEMORY */}

                            <div

                                className="
                                    absolute

                                    right-8

                                    top-1/2

                                    -translate-y-1/2

                                    px-4
                                    py-2

                                    rounded-xl

                                    border

                                    border-cyan-400/20

                                    bg-cyan-400/5

                                    text-cyan-300

                                    tracking-[0.3em]

                                    text-xs

                                    hover:bg-cyan-400/10

                                    transition-all

                                    duration-300

                                    cursor-pointer
                                "

                            >

                                MEMORY

                            </div>



                            {/* CONTEXT */}

                            <div

                                className="
                                    absolute

                                    left-1/2

                                    bottom-5

                                    -translate-x-[140px]

                                    px-4
                                    py-2

                                    rounded-xl

                                    border

                                    border-cyan-400/20

                                    bg-cyan-400/5

                                    text-cyan-300

                                    tracking-[0.3em]

                                    text-xs

                                    hover:bg-cyan-400/10

                                    transition-all

                                    duration-300

                                    cursor-pointer
                                "

                            >

                                CONTEXT

                            </div>



                            {/* CONVERSATION */}

                            <div

                                className="
                                    absolute

                                    left-1/2

                                    bottom-5

                                    translate-x-[40px]

                                    px-4
                                    py-2

                                    rounded-xl

                                    border

                                    border-cyan-400/20

                                    bg-cyan-400/5

                                    text-cyan-300

                                    tracking-[0.3em]

                                    text-xs

                                    hover:bg-cyan-400/10

                                    transition-all

                                    duration-300

                                    cursor-pointer
                                "

                            >

                                CONVERSATION

                            </div>

                        </div>

                    }
                    {/* =====================================
                        FOOTER
                    ===================================== */}

                    {
                        phase >= 4 &&

                        <div

                            className="
                                relative

                                border-t

                                border-cyan-400/20

                                px-6
                                py-4

                                flex

                                items-center

                                justify-between

                                text-[11px]

                                tracking-[0.35em]

                                text-cyan-500
                            "

                        >

                            <div>

                                STATUS : ONLINE

                            </div>

                            <div

                                className="
                                    flex

                                    items-center

                                    gap-2
                                "

                            >

                                <div

                                    className="
                                        w-2
                                        h-2

                                        rounded-full

                                        bg-cyan-300

                                        animate-pulse
                                    "

                                />

                                READY

                            </div>

                        </div>

                    }



                    {/* =====================================
                        GRID OVERLAY
                    ===================================== */}

                    {

                        phase >= 2 &&

                        <div

                            className="
                                absolute

                                inset-0

                                pointer-events-none

                                opacity-10

                                bg-[linear-gradient(rgba(34,211,238,.35)_1px,transparent_1px),linear-gradient(90deg,rgba(34,211,238,.35)_1px,transparent_1px)]

                                bg-[size:22px_22px]
                            "

                        />

                    }



                    {/* =====================================
                        OUTER GLOW
                    ===================================== */}

                    <div

                        className="
                            absolute

                            -inset-1

                            rounded-2xl

                            border

                            border-cyan-400/10

                            pointer-events-none

                            animate-pulse
                        "

                    />

                </div>

            </div>

        </div>

    );

}