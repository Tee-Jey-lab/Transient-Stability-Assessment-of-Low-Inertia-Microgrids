function AboutPage() {
    const refs = [
        {
            code: "[1]",
            citation: "P. Kundur, Power System Stability and Control. New York: McGraw-Hill, 1994."
        },
        {
            code: "[2]",
            citation: "R. H. Lasseter, \"MicroGrids,\" in Proc. IEEE Power Engineering Society Winter Meeting, New York, NY, USA, Jan. 2002, pp. 305–308. doi: 10.1109/PESW.2002.985003"
        },
        {
            code: "[3]",
            citation: "R. H. Lasseter, \"Smart Distribution: Coupled Microgrids,\" Proc. IEEE, vol. 99, no. 6, pp. 1074–1082, Jun. 2011."
        },
        {
            code: "[4]",
            citation: "N. Hatziargyriou, Microgrids: Architectures and Control. Chichester, UK: Wiley-IEEE Press, 2014."
        },
        {
            code: "[5]",
            citation: "J. M. Guerrero, J. C. Vasquez, J. Matas, L. G. de Vicuña, and M. Castilla, \"Hierarchical Control of Droop-Controlled AC and DC Microgrids,\" IEEE Trans. Ind. Electron., vol. 58, no. 1, pp. 158–172, Jan. 2011."
        }
    ]

    const stack = [
        {
            icon: "⚙",
            title: "Mathematical Engine",
            body: "Pure JavaScript discrete-time integration of the swing equation — 500 time steps at Δt = 0.01 s, computing frequency deviation in real time from slider parameters with no external physics library."
        },
        {
            icon: "⚛",
            title: "React",
            body: "Component-based architecture with lifted state — slider values flow from a single parent into both the chart and comparison panel simultaneously, ensuring every render reflects the current grid parameters."
        },
        {
            icon: "🎨",
            title: "Tailwind CSS",
            body: "Utility-first responsive layout with CSS grid template areas for the simulator dashboard — controls, chart, and comparison panel arranged without a single media query."
        },
        {
            icon: "📈",
            title: "Recharts",
            body: "ResponsiveContainer with a LineChart consuming a 500-point frequency dataset. Reference lines at 50 Hz, 49.5 Hz, and 47 Hz mark nominal, warning, and critical thresholds."
        }
    ]

    return (
        <div className="about-page bg-[#07192D] text-emerald-100 min-h-screen px-6 sm:px-16 lg:px-32 py-16">

            {/* ── Header ── */}
            <div className="mb-16 border-b border-dashed border-[#1a3d2e] pb-10">
                <p className="text-xs tracking-widest uppercase text-[#4a7c5e] mb-3 font-mono">Tee-Jey Labs · Technical Documentation</p>
                <h1 className="text-3xl sm:text-4xl font-bold text-emerald-400 mb-4 leading-tight">
                    Adaptive Droop Control for Frequency<br className="hidden sm:block" /> Stabilisation in Low-Inertia Microgrids
                </h1>
                <p className="text-[#4a7c5e] text-sm max-w-2xl leading-relaxed">
                    An interactive simulator and educational tool accompanying a final-year research project in Electrical and Electronic Engineering. Built to make power systems physics visible, interactive, and explainable.
                </p>
            </div>

            {/* ── Section 1: Motivation ── */}
            <section className="mb-16">
                <p className="text-xs tracking-widest uppercase text-[#4a7c5e] mb-2 font-mono">01 / Project Motivation</p>
                <h2 className="text-2xl font-semibold text-emerald-300 mb-6">The Problem with a Renewable Grid</h2>

                <p className="text-emerald-200 leading-relaxed mb-5 max-w-3xl">
                    For over a century, electricity grids were anchored by large synchronous generators — coal, gas, and hydro turbines whose massive spinning rotors stored enormous kinetic energy. That stored energy acted as a natural shock absorber. When demand suddenly spiked, rotors slowed slightly, releasing energy instantly and buying the grid seconds to respond. Engineers call this property <span className="text-emerald-400 font-medium">inertia</span>.
                </p>
                <p className="text-emerald-200 leading-relaxed mb-5 max-w-3xl">
                    Solar panels and wind turbines connect to the grid through power electronic inverters. Inverters have no rotating mass. They contribute <span className="text-emerald-400 font-medium">zero inertia</span>. As renewable penetration increases and synchronous generators are retired, grids are becoming <em>low-inertia systems</em> — and the consequences are measurable. A fault that once caused frequency to fall at 0.1 Hz/s now causes it to fall at 1–3 Hz/s. The grid has milliseconds, not seconds, to respond.
                </p>
                <p className="text-emerald-200 leading-relaxed max-w-3xl">
                    This simulator makes that physics visible. Drag the inertia constant down, raise renewable penetration, and trigger a disturbance — then watch the frequency collapse in real time. That is not an animation. It is the swing equation running live in your browser.
                </p>
            </section>

            {/* ── Section 2: Physics ── */}
            <section className="mb-16">
                <p className="text-xs tracking-widest uppercase text-[#4a7c5e] mb-2 font-mono">02 / Governing Physics</p>
                <h2 className="text-2xl font-semibold text-emerald-300 mb-6">The Mathematical Model</h2>

                {/* Swing equation display */}
                <div className="swing-eq border border-[#1a3d2e] rounded-2xl p-6 sm:p-8 mb-8 bg-[#0a2218] max-w-2xl">
                    <p className="text-xs tracking-widest uppercase text-[#4a7c5e] mb-4 font-mono">The Swing Equation</p>
                    <div className="text-center py-4">
                        <span className="font-mono text-2xl sm:text-3xl text-emerald-300 tracking-wide">
                            <span className="text-[#4a7c5e]">2H</span>
                            <span className="text-emerald-400"> / </span>
                            <span className="text-[#4a7c5e]">ωₛ</span>
                            <span className="text-emerald-200"> · dω/dt </span>
                            <span className="text-emerald-400"> = </span>
                            <span className="text-lime-400"> Pₘ </span>
                            <span className="text-emerald-400"> − </span>
                            <span className="text-yellow-400"> Pₑ</span>
                        </span>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-5 border-t border-[#1a3d2e] pt-5">
                        <div>
                            <p className="font-mono text-emerald-400 text-sm font-medium">H — Inertia Constant</p>
                            <p className="text-xs text-[#4a7c5e] leading-relaxed mt-1">Stored kinetic energy relative to rated power. Low H means frequency collapses faster after a disturbance.</p>
                        </div>
                        <div>
                            <p className="font-mono text-lime-400 text-sm font-medium">Pₘ — Mechanical Power</p>
                            <p className="text-xs text-[#4a7c5e] leading-relaxed mt-1">Generation output from the microsource. Rises slowly as the governor or droop controller responds.</p>
                        </div>
                        <div>
                            <p className="font-mono text-yellow-400 text-sm font-medium">Pₑ — Electrical Load</p>
                            <p className="text-xs text-[#4a7c5e] leading-relaxed mt-1">Demand from the network. The load disturbance slider adds a sudden step increase, creating the Pₘ − Pₑ imbalance.</p>
                        </div>
                    </div>
                </div>

                {/* Droop control */}
                <h3 className="text-lg font-semibold text-emerald-300 mb-4">Control Strategies</h3>

                <div className="grid sm:grid-cols-2 gap-4 max-w-3xl">
                    <div className="border border-[#1a3d2e] rounded-xl p-5 bg-[#0a2218]">
                        <div className="flex items-center gap-2 mb-3">
                            <span className="w-2 h-2 rounded-full bg-yellow-400 inline-block"></span>
                            <p className="font-mono text-sm font-medium text-yellow-400">Fixed Droop Control</p>
                        </div>
                        <p className="text-xs text-[#4a7c5e] leading-relaxed mb-3">
                            A linear relationship between frequency deviation and power response — f = f₀ − R · (P − P₀). The droop coefficient R is set once and never changes.
                        </p>
                        <p className="text-xs text-[#4a7c5e] leading-relaxed">
                            Stable and simple, but leaves a permanent steady-state frequency offset. Performs poorly when renewable penetration shifts the effective inertia of the system.
                        </p>
                    </div>
                    <div className="border border-emerald-800 rounded-xl p-5 bg-[#0a2218]">
                        <div className="flex items-center gap-2 mb-3">
                            <span className="w-2 h-2 rounded-full bg-emerald-400 inline-block"></span>
                            <p className="font-mono text-sm font-medium text-emerald-400">Adaptive Droop Control</p>
                        </div>
                        <p className="text-xs text-[#4a7c5e] leading-relaxed mb-3">
                            The droop gain modifies itself dynamically based on current grid conditions — specifically renewable penetration level and the depth of the frequency deviation.
                        </p>
                        <p className="text-xs text-[#4a7c5e] leading-relaxed">
                            In this simulator, PSO continuously optimises the droop parameters while SVM classifies the current grid state — stable, stressed, or critical — to select the appropriate response profile.
                        </p>
                    </div>
                </div>
            </section>

            {/* ── Section 3: Tech Stack ── */}
            <section className="mb-16">
                <p className="text-xs tracking-widest uppercase text-[#4a7c5e] mb-2 font-mono">03 / Architecture & Stack</p>
                <h2 className="text-2xl font-semibold text-emerald-300 mb-6">How It Was Built</h2>

                <div className="grid sm:grid-cols-2 gap-4 max-w-3xl">
                    {stack.map((item) => (
                        <div key={item.title} className="border border-[#1a3d2e] rounded-xl p-5 bg-[#0a2218]">
                            <div className="flex items-center gap-2 mb-2">
                                <span className="text-lg">{item.icon}</span>
                                <p className="font-mono text-sm font-medium text-emerald-400">{item.title}</p>
                            </div>
                            <p className="text-xs text-[#4a7c5e] leading-relaxed">{item.body}</p>
                        </div>
                    ))}
                </div>
            </section>

            {/* ── Section 4: References ── */}
            <section className="mb-8">
                <p className="text-xs tracking-widest uppercase text-[#4a7c5e] mb-2 font-mono">04 / Academic References</p>
                <h2 className="text-2xl font-semibold text-emerald-300 mb-6">Bibliography</h2>

                <div className="flex flex-col gap-3 max-w-3xl">
                    {refs.map((ref) => (
                        <div key={ref.code} className="flex gap-4 border-b border-[#1a3d2e] pb-3">
                            <span className="font-mono text-xs text-emerald-400 min-w-[28px] mt-0.5">{ref.code}</span>
                            <p className="text-xs text-[#4a7c5e] leading-relaxed">{ref.citation}</p>
                        </div>
                    ))}
                </div>
            </section>

            {/* ── Footer note ── */}
            <div className="border-t border-dashed border-[#1a3d2e] pt-8">
                <p className="text-xs text-[#2d5c3e] font-mono">
                    Built by Jemeel · Tee-Jey Labs · Final Year Project · Electrical & Electronic Engineering · 2026
                </p>
            </div>

        </div>
    )
}

export default AboutPage;
