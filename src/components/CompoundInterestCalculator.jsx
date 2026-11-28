import { useState } from 'react'
import { compoundInterest, growthData } from '../utils/finance'
import NumberInput from './NumberInput'
import Charts, { pieOf } from './Charts'

function CompoundInterestCalculator() {
  const [principal, setPrincipal] = useState(100000)
  const [rate, setRate] = useState(12)
  const [years, setYears] = useState(10)
  const [times, setTimes] = useState(4)

  const result = compoundInterest(principal, rate, years, times)

  return (
    <div className="max-w-md mx-auto bg-slate-800 rounded-xl p-6">
      <h2 className="text-2xl font-bold text-emerald-400 mb-4">Compound Interest Calculator</h2>

      <NumberInput label="Principal (₹)" value={principal} onChange={setPrincipal} />
      <NumberInput label="Interest rate (% per year)" value={rate} onChange={setRate} />
      <NumberInput label="Time period (years)" value={years} onChange={setYears} />

      <label className="block mb-5">
        Compounding frequency
        <select
          value={times}
          onChange={(e) => setTimes(Number(e.target.value))}
          className="w-full mt-1 p-2 rounded bg-slate-700"
        >
          <option value={1}>Yearly</option>
          <option value={2}>Half-yearly</option>
          <option value={4}>Quarterly</option>
          <option value={12}>Monthly</option>
        </select>
      </label>

      <p>Invested: ₹{Math.round(result.invested).toLocaleString('en-IN')}</p>
      <p>Profit: ₹{Math.round(result.profit).toLocaleString('en-IN')}</p>
      <p className="text-xl font-bold text-emerald-400">
        Maturity: ₹{Math.round(result.maturity).toLocaleString('en-IN')}
      </p>

      <Charts
        data={growthData((y) => compoundInterest(principal, rate, y, times), years)}
        pie={pieOf(result.invested, 'Invested', result.profit, 'Profit')}
      />
    </div>
  )
}

export default CompoundInterestCalculator