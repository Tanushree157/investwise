import { Link } from 'react-router-dom'
import {
  Coins, TrendingUp, Landmark, PieChart, HandCoins, BarChart3, PiggyBank,
  ShieldCheck, Briefcase, Percent, Flame, CandlestickChart, Target, Mail,
  Wallet, Umbrella, Home,
} from 'lucide-react'
import { calculators } from '../calculators'

const icons = {
  'lump-sum': Coins, 'compound-interest': TrendingUp, fd: Landmark,
  'mf-lump-sum': PieChart, sip: HandCoins, 'step-up-sip': BarChart3,
  'mf-sip': PieChart, rd: PiggyBank, ppf: ShieldCheck, epf: Briefcase,
  cagr: Percent, inflation: Flame, 'stock-pl': CandlestickChart, goal: Target,
  'simple-interest': Percent, 'post-office-mis': Mail, swp: Wallet,
  retirement: Umbrella, emi: Home,
}

const categories = [...new Set(calculators.map((c) => c.category))]

function CalculatorsHub() {
  return (
    <div className="max-w-4xl mx-auto">
      <h2 className="text-4xl font-bold">Calculators</h2>
      <p className="text-slate-400 text-lg mt-1 mb-8">Pick a calculator to get started.</p>

      {categories.map((cat) => (
        <section key={cat} className="mb-8">
          <h3 className="text-sm font-semibold uppercase tracking-wide text-teal-300/80 mb-3">
            {cat}
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {calculators
              .filter((c) => c.category === cat)
              .map((c) => {
                const Icon = icons[c.path] || Coins
                return (
                  <Link key={c.path} to={`/${c.path}`} className="grad-card flex items-center gap-4 p-4">
                    <div className="flex-1 min-w-0">
                      <p className="text-xl font-bold">{c.name}</p>
                      <p className="text-sm text-slate-300 mt-1">{c.description}</p>
                      <p className="text-emerald-400 font-semibold mt-3">Open →</p>
                    </div>
                    <div className="icon-tile w-16 h-16 flex items-center justify-center shrink-0">
                      <Icon size={32} className="text-emerald-300" />
                    </div>
                  </Link>
                )
              })}
          </div>
        </section>
      ))}
    </div>
  )
}

export default CalculatorsHub