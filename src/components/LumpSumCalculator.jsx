import { useState } from 'react'
import NumberInput from './NumberInput'
import { lumpSum,growthData } from '../utils/finance'
import Charts, { pieOf } from './Charts'

function LumpSumCalculator() {
  const [amount, setAmount] = useState(100000)
  const [rate, setRate] = useState(12)
  const [years, setYears] = useState(10)

  const result = lumpSum(amount, rate, years)

  return (
    <div className="max-w-md mx-auto bg-slate-800 rounded-xl p-6">
      <h2 className="text-2xl font-bold text-emerald-400 mb-4">Lump Sum Calculator</h2>

      <NumberInput label="Investment amount (₹)" value={amount} onChange={setAmount} />
      <NumberInput label="Expected return (% per year)" value={rate} onChange={setRate} />
      <NumberInput label="Time period (years)" value={years} onChange={setYears} />

      <p>Invested: ₹{Math.round(result.invested).toLocaleString('en-IN')}</p>
      <p>Profit: ₹{Math.round(result.profit).toLocaleString('en-IN')}</p>
      <p className="text-xl font-bold text-emerald-400">
        Maturity: ₹{Math.round(result.maturity).toLocaleString('en-IN')}
      </p>
      <Charts
  data={growthData((y) => lumpSum(amount, rate, y), years)}
  pie={pieOf(result.invested, 'Invested', result.profit, 'Profit')}
/>
    </div>
  )
}

export default LumpSumCalculator