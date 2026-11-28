import { useState } from 'react'
import { simpleInterest, growthData } from '../utils/finance'
import NumberInput from './NumberInput'
import Charts, { pieOf } from './Charts'

function SimpleInterestCalculator() {
  const [principal, setPrincipal] = useState(100000)
  const [rate, setRate] = useState(10)
  const [years, setYears] = useState(5)

  const result = simpleInterest(principal, rate, years)

  return (
    <div className="max-w-md mx-auto bg-slate-800 rounded-xl p-6">
      <h2 className="text-2xl font-bold text-emerald-400 mb-4">Simple Interest Calculator</h2>

      <NumberInput label="Principal (₹)" value={principal} onChange={setPrincipal} />
      <NumberInput label="Interest rate (% per year)" value={rate} onChange={setRate} />
      <NumberInput label="Time period (years)" value={years} onChange={setYears} />

      <p>Invested: ₹{Math.round(result.invested).toLocaleString('en-IN')}</p>
      <p>Profit: ₹{Math.round(result.profit).toLocaleString('en-IN')}</p>
      <p className="text-xl font-bold text-emerald-400">
        Maturity: ₹{Math.round(result.maturity).toLocaleString('en-IN')}
      </p>

      <Charts
        data={growthData((y) => simpleInterest(principal, rate, y), years)}
        pie={pieOf(result.invested, 'Invested', result.profit, 'Profit')}
      />
    </div>
  )
}

export default SimpleInterestCalculator