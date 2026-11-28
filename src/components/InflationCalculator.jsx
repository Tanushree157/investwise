import { useState } from 'react'
import { inflation, growthData } from '../utils/finance'
import NumberInput from './NumberInput'
import Charts from './Charts'

function InflationCalculator() {
  const [amount, setAmount] = useState(100000)
  const [rate, setRate] = useState(6)
  const [years, setYears] = useState(10)

  const result = inflation(amount, rate, years)

  return (
    <div className="max-w-md mx-auto bg-slate-800 rounded-xl p-6">
      <h2 className="text-2xl font-bold text-emerald-400 mb-4">Inflation Calculator</h2>

      <NumberInput label="Amount today (₹)" value={amount} onChange={setAmount} />
      <NumberInput label="Inflation rate (% per year)" value={rate} onChange={setRate} />
      <NumberInput label="Time period (years)" value={years} onChange={setYears} />

      <p>
        Future cost of the same thing: ₹
        {Math.round(result.futureCost).toLocaleString('en-IN')}
      </p>
      <p className="text-xl font-bold text-emerald-400">
        Today's money will be worth: ₹
        {Math.round(result.futureValue).toLocaleString('en-IN')}
      </p>

      <Charts
        aLabel="Buying power of your money"
        bLabel="Cost of the same thing"
        data={growthData(
          (y) => inflation(amount, rate, y) && {
            invested: inflation(amount, rate, y).futureValue,
            maturity: inflation(amount, rate, y).futureCost,
          },
          years
        )}
      />
    </div>
  )
}

export default InflationCalculator