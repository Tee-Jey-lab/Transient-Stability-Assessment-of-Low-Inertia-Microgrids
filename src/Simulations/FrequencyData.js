export function generateFrequencyData(H, R, disturbance, renewables, isAdaptive) {
  const data = []
  const dt = 0.01
  const steps = 500
  const f0 = 50
  const D = 1

  const effectiveH = H * (1 - (renewables / 100) * 0.7)

  let f = f0
  let Pm = 1
  let Pe = 1

  const droopGain = isAdaptive
    ? (1 / R) * (1 + (renewables / 100) * 0.5)
    : 1 / R

  for (let i = 0; i < steps; i++) {
    const t = i * dt
    if (i === 50) Pe += disturbance

    const df = (1 / (2 * effectiveH)) * (Pm - Pe - D * (f - f0) - droopGain * (f - f0)) * dt
    f = f + df
    Pm += (1 / (10 * R)) * (f0 - f) * dt

    data.push({
      time: parseFloat(t.toFixed(2)),
      frequency: parseFloat(f.toFixed(4))
    })
  }

  return data
}