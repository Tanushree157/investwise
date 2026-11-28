import { useState } from 'react'
import { stockProfit } from '../utils/finance'
import NumberInput from './NumberInput'
import Charts, { pieOf } from './Charts'

function StockCalculator() {
  const [buy, setBuy] = useState(100)
  const [sell, setSell] = useState(120)
  const [qty, setQty] = useState(50)

  const result = stockProfit(buy, sell, qty)
  const isLoss = result.profit < 0

  return (
    <div className="max-w-md mx-auto bg-slate-800 rounded-xl p-6">
      <h2 className="text-2xl font-bold text-emerald-400 mb-4">Stock Profit & Loss</h2>

      <NumberInput label="Buy price per share (₹)" value={buy} onChange={setBuy} />
      <NumberInput label="Sell price per share (₹)" value={sell} onChange={setSell} />
      <NumberInput label="Quantity (shares)" value={qty} onChange={setQty} />

      <p>Invested: ₹{Math.round(result.invested).toLocaleString('en-IN')}</p>
      <p>Sold for: ₹{Math.round(result.maturity).toLocaleString('en-IN')}</p>
      <p className={`text-xl font-bold ${isLoss ? 'text-red-400' : 'text-emerald-400'}`}>
        {isLoss ? 'Loss' : 'Profit'}: ₹{Math.abs(Math.round(result.profit)).toLocaleString('en-IN')}
        {' '}({result.percent.toFixed(2)}%)
      </p>

      <Charts
        pie={
          isLoss
            ? pieOf(result.maturity, 'Recovered', -result.profit, 'Loss')
            : pieOf(result.invested, 'Invested', result.profit, 'Profit')
        }
        pieColors={isLoss ? ['#94a3b8', '#f87171'] : undefined}
      />
    </div>
  )
}

export default StockCalculator