import { useState } from 'react'
import { Coins, HandCoins, BarChart3, PieChart } from 'lucide-react'
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts'
import { compareStrategies } from '../utils/finance'
import NumberInput from './NumberInput'

const info = {
  'Lump Sum': {
    Icon: Coins,
    line: 'Invest everything on day one.',
    note: 'All money works from day 1, so compounding has the most time. But you take the full timing risk: if the market falls right after, you feel it all.',
  },
  'SIP': {
    Icon: HandCoins,
    line: 'Invest a fixed amount every month.',
    note: 'Money goes in small parts, so you buy at many different prices. It lowers timing risk, but money waiting to be invested earns nothing in this model.',
  },
  'Step-up SIP': {
    Icon: BarChart3,
    line: 'Start small, raise it every year.',
    note: 'Starts small and grows each year, like a rising salary. Easier on the budget early, but the later money has less time to grow.',
  },
  'Hybrid': {
    Icon: PieChart,
    line: 'Part lump sum, part monthly.',
    note: 'A middle path between growth and protection from bad timing.',
  },
}

const colors = ['#34d399', '#60a5fa', '#a78bfa', '#f0abfc']

function InvestmentIdeas() {
  const [capital, setCapital] = useState(600000)
  const [rate, setRate] = useState(12)
  const [years, setYears] = useState(10)
  const [stepUp, setStepUp] = useState(10)
  const [lumpPercent, setLumpPercent] = useState(50)

  const results = compareStrategies(capital, rate, years, stepUp, lumpPercent)
  const fmt = (n) => (Number.isFinite(n) ? '₹' + Math.round(n).toLocaleString('en-IN') : '—')
  const best = Math.max(...results.map((r) => r.maturity))

  return (
    <div className="max-w-3xl mx-auto">
      <h2 className="text-4xl font-bold">Investment Ideas</h2>
      <p className="text-slate-400 text-lg mt-1 mb-6">
        Same money, same time. See how the strategy changes the result.
      </p>

      <div className="glass p-5 mb-6">
        <div className="grid sm:grid-cols-2 gap-x-4">
          <NumberInput label="Total money to invest (₹)" value={capital} onChange={setCapital} />
          <NumberInput label="Assumed return (% per year)" value={rate} onChange={setRate} />
          <NumberInput label="Time period (years)" value={years} onChange={setYears} />
          <NumberInput label="Step-up (% per year)" value={stepUp} onChange={setStepUp} />
          <NumberInput label="Hybrid: % as lump sum" value={lumpPercent} onChange={setLumpPercent} />
        </div>
      </div>

      <div className="glass p-5 mb-6">
        <p className="text-sm font-semibold uppercase tracking-wide text-teal-300/80 mb-3">
          Final value by strategy
        </p>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={results}>
              <XAxis dataKey="name" stroke="#94a3b8" tick={{ fontSize: 12 }} />
              <YAxis
                stroke="#94a3b8"
                tickFormatter={(v) => (v >= 10000000 ? `${(v / 10000000).toFixed(1)}Cr` : `${(v / 100000).toFixed(0)}L`)}
              />
              <Tooltip formatter={(v) => fmt(v)} contentStyle={{ background: '#131d31', border: '1px solid #334155' }} />
              <Bar dataKey="maturity" radius={[6, 6, 0, 0]}>
                {results.map((r, i) => (
                  <Cell key={r.name} fill={colors[i]} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <h3 className="text-sm font-semibold uppercase tracking-wide text-teal-300/80 mb-3">
        How each strategy works
      </h3>
      <div className="grid sm:grid-cols-2 gap-3 mb-6">
        {results.map((r, i) => {
          const { Icon, line, note } = info[r.name]
          const isBest = r.maturity === best
          return (
            <div key={r.name} className="grad-card p-4">
              <div className="flex items-start gap-3">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <p className="text-xl font-bold">{r.name}</p>
                    {isBest && (
                      <span className="text-xs text-emerald-300 bg-emerald-500/15 border border-emerald-400/40 rounded-full px-2 py-0.5">
                        Highest value
                      </span>
                    )}
                  </div>
                  <p className="text-sm text-slate-300 mt-1">{line}</p>
                </div>
                <div className="icon-tile w-14 h-14 flex items-center justify-center shrink-0">
                  <Icon size={28} style={{ color: colors[i] }} />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2 mt-4">
                <div className="bg-white/5 rounded-lg p-2">
                  <p className="text-xs text-slate-400">Invested</p>
                  <p className="font-bold">{fmt(r.invested)}</p>
                </div>
                <div className="bg-white/5 rounded-lg p-2">
                  <p className="text-xs text-slate-400">Final value</p>
                  <p className="font-bold" style={{ color: colors[i] }}>{fmt(r.maturity)}</p>
                </div>
              </div>

              <p className="text-xs text-slate-400 mt-3">{note}</p>
            </div>
          )
        })}
      </div>

      <p className="text-center text-xs text-slate-400 pb-4">
        Assumes a steady return, and money waiting to be invested earns nothing. Real markets rise and fall.
        Educational tool, not financial advice.
      </p>
    </div>
  )
}

export default InvestmentIdeas