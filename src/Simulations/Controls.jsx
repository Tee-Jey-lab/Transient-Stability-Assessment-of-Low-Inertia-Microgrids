function Control({ checked, setChecked, penetration, setPenetration, spike, setSpike, inertia, setInertia, droop, setDroop }) {
    

    return (
        <div className="flex flex-col place-items-center py-7 section1 border-r sm:gap-15 gap-13">
            <h1 className="font-extrabold text-center text-emerald-400 text-xl border-2 p-2 border-dashed">Simulator Controls</h1>
            <div className="flex flex-col gap-3 relative text-emerald-300 border-t-1 border-dotted">
                <h2 className="absolute p-1 -top-[20px] bg-mist-900 left-5 text-lg font-bold">Grid Mode</h2>
                <div className="md:flex gap-3 pt-5">
                    <label htmlFor="fixed" className="flex gap-2 md:gap-3 text-lg">
                        <input type="radio" id="fixed" checked={checked} onClick={() => setChecked(true)} />
                        <h3>Fixed Droop</h3>
                    </label>
                    <label htmlFor="adaptive" className="flex gap-2 md:gap-3 text-lg">
                        <input type="radio" id="adaptive" checked={!checked} onClick={() => setChecked(false)} />
                        <h3>Adaptive Droop</h3>
                    </label>
                </div>
            </div>
            <div className="grid border-t w-[100%] relative text-emerald-500 pt-5 px-2 gap-3">
                <h2 className="absolute p-1 -top-[20px] bg-mist-900 left-5 text-lg font-bold">Grid Profile</h2>
                <div>
                    <h4>Renewable Penetration</h4>
                    <label className="flex items-center justify-center">
                            <input className="w-[80%] outline-none h-1 bg-neutral-500 rounded-full appearance-none cursor-pointer" type="range" min={0} max='100' onChange={(e) => setPenetration(e.target.value)} value={penetration} id="penetration" />
                            <span className="ml-1">{penetration}%</span>
                    </label>
                </div>
                <div>
                    <h4>Load Disturbance Spike</h4>
                    <label htmlFor="" className="flex items-center justify-center">
                        <input className="w-[70%] outline-none h-1 bg-neutral-500 rounded-full appearance-none cursor-pointer" type="range" min={0} max={20} onChange={(e) => setSpike(e.target.value)} value={spike} id="spike" />
                        <span className="ml-1">{spike} MW</span>
                    </label>
                </div>
            </div>
            <div className="grid border-t w-[100%] relative text-emerald-500 pt-5 px-2 gap-3">
                <h2 className="absolute p-1 -top-[20px] bg-mist-900 left-5 sm:text-lg font-bold">Stability Parameters</h2>
                <div>
                    <h4>Inertia Constant (H)</h4>
                    <label className="flex items-center justify-center">
                        <input type="range" min={1.0} max={10.0} step={0.5} value={inertia}  onChange={(e) => setInertia(parseFloat(e.target.value))} className="w-[70%] outline-none h-1 bg-neutral-500 rounded-full appearance-none cursor-pointer" />
                        <span className="ml-2">{inertia.toFixed(1)} s</span>
                    </label>
                </div>
                <div>
                    <h4>Droop Coefficient (R)</h4>
                    <label className="flex items-center justify-center">
                        <input type="range" min={2.0} max={10.0} step={0.5} value={droop}  onChange={(e) => setDroop(parseFloat(e.target.value))} className="w-[70%] outline-none h-1 bg-neutral-500 rounded-full appearance-none cursor-pointer" />
                        <span className="ml-1">{droop.toFixed(1)} %</span>
                    </label>
                </div>
            </div>
        </div>
    )
}

export default Control;