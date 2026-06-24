import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ReferenceLine, ResponsiveContainer } from "recharts";
import { generateFrequencyData } from "./FrequencyData";

function Simulation({ checked, penetration, spike, inertia, droop }) {
  const data = generateFrequencyData(inertia, droop, spike, penetration, checked)

  return (
    <div className="section2 w-full h-full p-4">
        <ResponsiveContainer width="100%" height="100%">
            <LineChart data={data} margin={{ top: 10, right: 20, left: 0, bottom: 20 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1a3d2e" />
                <XAxis
                    dataKey="time"
                    stroke="#4a7c5e"
                    label={{ value: "Time (s)", position: "insideBottom", offset: -10, fill: "#4a7c5e", fontSize: 12 }}
                />
                <YAxis
                    domain={[47, 51]}
                    stroke="#4a7c5e"
                    label={{ value: "Frequency (Hz)", angle: -90, position: "insideLeft", fill: "#4a7c5e", fontSize: 12 }}
                />
                <Tooltip
                    contentStyle={{ background: "#07191E", border: "1px solid #1a3d2e", borderRadius: "8px" }}
                    labelStyle={{ color: "#4a7c5e" }}
                    itemStyle={{ color: "#4ade80" }}
                    formatter={(val) => [`${val} Hz`, "Frequency"]}
                    labelFormatter={(t) => `Time: ${t}s`}
                />
                <ReferenceLine y={50} stroke="#4ade80" strokeDasharray="4 3" label={{ value: "50 Hz", fill: "#4ade80", fontSize: 11 }} />
                <ReferenceLine y={49.5} stroke="#facc15" strokeDasharray="4 3" label={{ value: "49.5 Hz", fill: "#facc15", fontSize: 11 }} />
                <ReferenceLine y={47} stroke="#ef4444" strokeDasharray="4 3" label={{ value: "47 Hz", fill: "#ef4444", fontSize: 11 }} />
                <Line
                    type="monotone"
                    dataKey="frequency"
                    stroke="#4ade80"
                    strokeWidth={2}
                    dot={false}
                    isAnimationActive={true}
                />
            </LineChart>
        </ResponsiveContainer>
    </div>
  )
}

export default Simulation;