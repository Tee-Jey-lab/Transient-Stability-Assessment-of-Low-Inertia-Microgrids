import { generateFrequencyData } from "./FrequencyData";

function getMetrics(data) {
  const f0 = 50
  const dt = 0.01
  const disturbanceIndex = 50

  let minFreq = f0
  let nadirIndex = disturbanceIndex
  let recoveryTime = null

  for (let i = disturbanceIndex; i < data.length; i++) {
    const f = data[i].frequency

    if (f < minFreq) {
      minFreq = f
      nadirIndex = i
    }

    if (i > nadirIndex && f >= 49.5 && recoveryTime === null) {
      recoveryTime = ((i - disturbanceIndex) * dt).toFixed(2)
    }
  }

  const status = minFreq >= 49.5 ? "stable" : minFreq >= 48.5 ? "warning" : "critical"

  return {
    minFreq: minFreq.toFixed(3),
    nadirTime: ((nadirIndex - disturbanceIndex) * dt).toFixed(2),
    recoveryTime: recoveryTime ?? "No recovery",
    status
  }
}

function Display({ penetration, spike, inertia, droop }) {
  const fixedData = generateFrequencyData(inertia, droop, spike, penetration, false)
  const adaptiveData = generateFrequencyData(inertia, droop, spike, penetration, true)

  const fixedMetrics = getMetrics(fixedData)
  const adaptiveMetrics = getMetrics(adaptiveData)

  const adaptiveWins = parseFloat(adaptiveMetrics.minFreq) > parseFloat(fixedMetrics.minFreq)

  const statusColor = {
    stable: "text-emerald-400 border-emerald-400",
    warning: "text-yellow-400 border-yellow-400",
    critical: "text-red-400 border-red-400"
  }

  const metrics = [
    { label: "Min Frequency", fixed: `${fixedMetrics.minFreq} Hz`, adaptive: `${adaptiveMetrics.minFreq} Hz` },
    { label: "Time to Nadir", fixed: `${fixedMetrics.nadirTime} s`, adaptive: `${adaptiveMetrics.nadirTime} s` },
    { label: "Recovery Time", fixed: `${fixedMetrics.recoveryTime === "No recovery" ? "—" : fixedMetrics.recoveryTime + " s"}`, adaptive: `${adaptiveMetrics.recoveryTime === "No recovery" ? "—" : adaptiveMetrics.recoveryTime + " s"}` },
  ]

  return (
    <div className="section3 border-t p-4 bg-[#07191E] text-emerald-300">
      <div className="flex flex-col gap-4">

        <div className="flex justify-between items-center flex-wrap gap-3">
          <h2 className="text-emerald-400 font-bold text-lg">Performance Comparison</h2>
          <div className="flex gap-3">
            <span className={`border px-3 py-1 rounded-full text-xs font-semibold ${statusColor[fixedMetrics.status]}`}>
              Fixed: {fixedMetrics.status}
            </span>
            <span className={`border px-3 py-1 rounded-full text-xs font-semibold ${statusColor[adaptiveMetrics.status]}`}>
              Adaptive: {adaptiveMetrics.status}
            </span>
            {adaptiveWins && (
              <span className="border border-emerald-400 text-emerald-400 px-3 py-1 rounded-full text-xs font-semibold">
                ✓ Adaptive wins
              </span>
            )}
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-3">
          {metrics.map((m) => (
            <div key={m.label} className="border border-[#1a3d2e] rounded-xl p-3 flex flex-col gap-2">
                <p className="text-xs text-[#4a7c5e] uppercase tracking-widest">{m.label}</p>
                <div className="flex justify-between items-center">
                    <div className="text-center flex-1">
                    <p className="text-xs text-[#4a7c5e] mb-1">Fixed</p>
                    <p className="text-base font-medium text-yellow-400">{m.fixed}</p>
                    </div>
                    <div className="w-px h-8 bg-[#1a3d2e]"/>
                    <div className="text-center flex-1">
                    <p className="text-xs text-[#4a7c5e] mb-1">Adaptive</p>
                    <p className="text-base font-medium text-emerald-400">{m.adaptive}</p>
                    </div>
                </div>
            </div>
          ))}
        </div>

        <p className="text-xs text-[#4a7c5e] leading-relaxed">
          {adaptiveMetrics.status === "critical"
            ? "Grid collapse detected under current parameters. Try reducing the disturbance spike or increasing the inertia constant."
            : adaptiveWins
            ? `Adaptive droop maintained a higher minimum frequency (${adaptiveMetrics.minFreq} Hz vs ${fixedMetrics.minFreq} Hz), demonstrating improved stability under ${penetration}% renewable penetration.`
            : `Under these conditions fixed and adaptive droop perform similarly. Try increasing renewable penetration or disturbance spike to see the difference.`
          }
        </p>

      </div>
    </div>
  )
}

export default Display