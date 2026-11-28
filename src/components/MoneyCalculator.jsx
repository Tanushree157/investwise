import { useState } from 'react'
import NumberInput from './NumberInput'
import Charts from './Charts'

function MoneyCalculator({ fields, compute, results, charts }) {
  const [values, setValues] = useState(
    Object.fromEntries(fields.map((f) => [f.key, f.default]))
  )
  const out = compute(values)

  return (
    <div className="max-w-md mx-auto bg-slate-800 rounded-xl p-6">
      {fields.map((f) => (
        <NumberInput
          key={f.key}
          label={f.label}
          value={f.default}
          onChange={(n) => setValues({ ...values, [f.key]: n })}
        />
      ))}
      {results.map((r) => (
        <p key={r.key} className={r.big ? 'text-xl font-bold text-emerald-400' : ''}>
          {r.label}: ₹{Math.round(out[r.key]).toLocaleString('en-IN')}
        </p>
      ))}
      {charts && <Charts {...charts(values, out)} />}
    </div>
  )
}

export default MoneyCalculator