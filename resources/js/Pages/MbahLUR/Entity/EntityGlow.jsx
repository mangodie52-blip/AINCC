export default function EntityGlow({
    aware = false,
    charging = false,
    charge = 0
}) {

    const intensity = charging
        ? 0.4 + (charge / 100) * 0.6
        : aware
            ? 0.7
            : 0.35;


    return (

        <div
            className="
                absolute
                h-[420px]
                w-[420px]

                rounded-full

                blur-3xl

                transition-all
                duration-700

                pointer-events-none
            "

            style={{

                background:
                    "radial-gradient(circle, rgba(0,220,255,0.65), transparent 65%)",

                opacity: intensity,

                transform:
                    charging
                    ? `scale(${1 + charge / 500})`
                    : aware
                        ? "scale(1.15)"
                        : "scale(1)"

            }}
        />

    );

}