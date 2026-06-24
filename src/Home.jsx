function Homepage() {

    return (
        <>
            <div className="mb-10">
                <span className="text-center grid gap-3">
                    <h1 className="font-bold text-3xl bg-gradient-to-r from-zinc-600 via-amber-400/70 to-emerald-300/60 bg-clip-text text-transparent">Transient Stability Assessment of Low-Inertia Microgrids</h1>
                    <span>
                        <p className="text-stone-50 font-semibold">"Any sufficiently advanced technology is indistinguishable from magic."</p>
                        <p className="font-bold text-[white]"> — Arthur C. Clarke</p>
                    </span>
                </span>
                <div>
                    <div className="grid mt-15 gap-3">
                        <div className="grid place-items-center">
                            <div className="border p-2 rounded-xl shadow-2xl mx-2 sm:w-[80%]">
                                <h2 className="font-semibold text-xl text-neutral-200">MicroGrid</h2>
                                <h3 className="text-[#fff] text-lg font-medium">
                                    Microgrids are small-scale power grids that operate independently to generate electricity for a localized area, such as a university campus, hospital complex, military base or geographical region.
                                </h3>
                            </div>
                        </div>
                        <div className="md:flex">
                            <div className="border m-2 px-2 text-center rounded-xl">
                                <h3 className="border-b-1 font-bold text-[black] h-20 content-center">What is inertia in a power system and why it matters</h3>
                                <h4 className="py-2 font-semibold text-mist-300">
                                    In a traditional power grid, large spinning turbines act as natural shock absorbers. Their sheer rotating mass resists sudden changes in frequency — buying the grid precious seconds to respond when something goes wrong. This resistance is called inertia. Modern microgrids powered by solar panels and batteries have no spinning mass. When demand suddenly spikes, there is nothing to slow the collapse. Frequency can fall to dangerous levels in under two seconds. This is the low-inertia problem.
                                </h4>
                            </div>
                            <div className="border m-2 px-2 text-center rounded-xl">
                                <h3 className="border-b-1 font-bold text-[black] h-20 content-center">What droop control is</h3>
                                <h4 className="py-2 font-semibold text-mist-300">
                                    Droop control is the inverter's way of pretending to be a synchronous generator. When an inverter detects that grid frequency is falling, it automatically increases its power output — mimicking the natural response of a spinning turbine. The steepness of this response is called the droop coefficient. Set it too shallow and the inverter barely reacts. Set it too steep and the system becomes unstable. Fixed droop sets this value once and never changes it — which works in predictable grids but struggles when renewable generation is constantly shifting.
                                </h4>
                            </div>
                            <div className="border m-2 px-2 text-center rounded-xl">
                                <h3 className="border-b-1 font-bold text-[black] h-20 content-center">What PSO-SVM does and why it is better</h3>
                                <h4 className="py-2 font-semibold text-mist-300">Particle Swarm Optimisation — PSO — is an AI technique inspired by the collective behaviour of bird flocks. Instead of setting the droop coefficient once, PSO continuously searches for the optimal value based on current grid conditions. But to do that intelligently it needs to know what state the grid is currently in. That is where the Support Vector Machine — SVM — comes in. SVM classifies the grid state in real time — stable, stressed, or critical — and PSO tunes the droop response accordingly. Together they create a control system that adapts rather than reacts.</h4>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Homepage;