import { useState } from 'react'
import { stepUpSip, growthData } from '../utils/finance'
import NumberInput from './NumberInput'
import Charts, { pieOf } from './Charts'

function StepUpSipCalculator() {
  const [monthly, setMonthly] = useState(5000)
  const [rate, setRate] = useState(12)
  const [years, setYears] = useState(10)
  const [stepUp, setStepUp] = useState(10)

  const result = stepUpSip(monthly, rate, years, stepUp)

  return (
    <div className="max-w-md mx-auto bg-slate-800 rounded-xl p-6">
      <h2 className="text-2xl font-bold text-emerald-400 mb-4">Step-up SIP Calculator</h2>

      <NumberInput label="Starting monthly investment (₹)" value={monthly} onChange={setMonthly} />
      <NumberInput label="Expected return (% per year)" value={rate} onChange={setRate} />
      <NumberInput label="Time period (years)" value={years} onChange={setYears} />
      <NumberInput label="Yearly step-up (%)" value={stepUp} onChange={setStepUp} />

      <p>Invested: ₹{Math.round(result.invested).toLocaleString('en-IN')}</p>
      <p>Profit: ₹{Math.round(result.profit).toLocaleString('en-IN')}</p>
      <p className="text-xl font-bold text-emerald-400">
        Maturity: ₹{Math.round(result.maturity).toLocaleString('en-IN')}
      </p>

      <Charts
        data={growthData((y) => stepUpSip(monthly, rate, y, stepUp), years)}
        pie={pieOf(result.invested, 'Invested', result.profit, 'Profit')}
      />
    </div>
  )
}

export default StepUpSipCalculator