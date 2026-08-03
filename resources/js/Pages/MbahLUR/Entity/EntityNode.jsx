export default function ModuleNode({

    top,
    left

}) {

    return (

        <div
            className="absolute"
            style={{
                top,
                left
            }}
        >

            <div
                className="
                    h-3
                    w-3

                    rounded-full

                    bg-cyan-300

                    shadow-[0_0_20px_rgba(34,211,238,.8)]

                    animate-pulse
                "
            />

        </div>

    );

}