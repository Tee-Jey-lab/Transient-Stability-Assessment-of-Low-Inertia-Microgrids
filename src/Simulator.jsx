import { useState } from "react";
import Control from "./Simulations/Controls";
import Display from "./Simulations/Display";
import Simulation from "./Simulations/Simulation";

function SimulatePage() {
    const [ checked, setChecked ] = useState(true);
    const [ penetration, setPenetration ] = useState(45);
    const [ spike, setSpike ] = useState(2);
    const [ inertia, setInertia ] = useState(1.5);
    const [ droop, setDroop ] = useState(2);

    return (
        <>
            <div 
            className="simulator min-h-[calc(100vh-64px)] sm:min-h-[calc(100vh-58px)] grid-cols-5 grid-rows-3 bg-mist-900">
                <Control
                    checked={checked} setChecked={setChecked}
                    penetration={penetration} setPenetration={setPenetration}
                    spike={spike} setSpike={setSpike}
                    inertia={inertia} setInertia={setInertia}
                    droop={droop} setDroop={setDroop}
                />
                <Simulation
                    checked={checked}
                    penetration={penetration}
                    spike={spike}
                    inertia={inertia}
                    droop={droop}
                />
                <Display
                    penetration={penetration}
                    spike={spike}
                    inertia={inertia}
                    droop={droop}
                />
            </div>
        </>
    )
};

export default SimulatePage;