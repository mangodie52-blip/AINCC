export default function CalculatorLauncher(){

    const openCalculator = async()=>{

        await fetch(
            "http://localhost:8787/open/calculator",
            {
                method:"POST"
            }
        );

    }


    return (

        <button

            onClick={openCalculator}

            className="
                px-6
                py-3
                rounded-xl
                bg-cyan-500/20
                border
                border-cyan-400
                text-cyan-300
            "

        >

            Launch Calculator

        </button>

    )

}