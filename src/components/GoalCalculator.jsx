import { useState } from 'react'
import { goalPlanner, sip, growthData } from '../utils/finance'
import NumberInput from './NumberInput'
import Charts, { pieOf } from './Charts'

function GoalCalculator() {
  const [target, setTarget] = useState(1000000)
  const [rate, setRate] = useState(12)
  const [years, setYears] = useState(10)

  const result = goalPlanner(target, rate, years)

  return (
    <div className="max-w-md mx-auto bg-slate-800 rounded-xl p-6">
      <h2 className="text-2xl font-bold text-emerald-400 mb-4">Investment Goal Calculator</h2>

      <NumberInput label="Target amount (₹)" value={target} onChange={setTarget} />
      <NumberInput label="Expected return (% per year)" value={rate} onChange={setRate} />
      <NumberInput label="Time to reach goal (years)" value={years} onChange={setYears} />

      <p className="text-xl font-bold text-emerald-400">
        Monthly SIP needed: ₹{Math.round(result.monthly).toLocaleString('en-IN')}
      </p>
      <p>Total you invest: ₹{Math.round(result.invested).toLocaleString('en-IN')}</p>
      <p>Growth earned: ₹{Math.round(result.profit).toLocaleString('en-IN')}</p>
      <p className="text-slate-400 mt-2">
        Or invest once today: ₹{Math.round(result.lumpSumNeeded).toLocaleString('en-IN')}
      </p>

      <Charts
        data={growthData((y) => sip(result.monthly, rate, y), years)}
        pie={pieOf(result.invested, 'You invest', result.profit, 'Growth')}
      />
    </div>
  )
}

export default GoalCalculator