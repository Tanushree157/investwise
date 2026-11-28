import { useState } from 'react'
import { cagr, growthData } from '../utils/finance'
import NumberInput from './NumberInput'
import Charts from './Charts'

function CagrCalculator() {
  const [start, setStart] = useState(100000)
  const [end, setEnd] = useState(310585)
  const [years, setYears] = useState(10)

  const result = cagr(start, end, years)
  const ok = Number.isFinite(result)

  return (
    <div className="max-w-md mx-auto bg-slate-800 rounded-xl p-6">
      <h2 className="text-2xl font-bold text-emerald-400 mb-4">CAGR Calculator</h2>

      <NumberInput label="Starting value (₹)" value={start} onChange={setStart} />
      <NumberInput label="Ending value (₹)" value={end} onChange={setEnd} />
      <NumberInput label="Time period (years)" value={years} onChange={setYears} />

      <p className="text-xl font-bold text-emerald-400">
        CAGR: {ok ? result.toFixed(2) : '0.00'}%
      </p>

      <Charts
        aLabel="Start value"
        bLabel="Grown value"
        data={
          ok
            ? growthData(
                (y) => ({ invested: start, maturity: start * Math.pow(1 + result / 100, y) }),
                years
              )
            : []
        }
      />
    </div>
  )
}

export default CagrCalculator