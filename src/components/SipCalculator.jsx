import { useState } from 'react'
import { sip, growthData } from '../utils/finance'
import NumberInput from './NumberInput'
import Charts, { pieOf } from './Charts'

function SipCalculator() {
  const [monthly, setMonthly] = useState(5000)
  const [rate, setRate] = useState(12)
  const [years, setYears] = useState(10)

  const result = sip(monthly, rate, years)

  return (
    <div className="max-w-md mx-auto bg-slate-800 rounded-xl p-6">
      <h2 className="text-2xl font-bold text-emerald-400 mb-4">SIP Calculator</h2>

      <NumberInput label="Monthly investment (₹)" value={monthly} onChange={setMonthly} />
      <NumberInput label="Expected return (% per year)" value={rate} onChange={setRate} />
      <NumberInput label="Time period (years)" value={years} onChange={setYears} />

      <p>Invested: ₹{Math.round(result.invested).toLocaleString('en-IN')}</p>
      <p>Profit: ₹{Math.round(result.profit).toLocaleString('en-IN')}</p>
      <p className="text-xl font-bold text-emerald-400">
        Maturity: ₹{Math.round(result.maturity).toLocaleString('en-IN')}
      </p>

      <Charts
        data={growthData((y) => sip(monthly, rate, y), years)}
        pie={pieOf(result.invested, 'Invested', result.profit, 'Profit')}
      />
    </div>
  )
}

export default SipCalculator