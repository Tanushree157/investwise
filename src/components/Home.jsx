import { Link } from 'react-router-dom'
import { Calculator, BarChart3, HandCoins, Coins, Home as HomeIcon, Landmark } from 'lucide-react'

const popular = [
  { name: 'SIP', path: 'sip', text: 'Monthly investing', Icon: HandCoins },
  { name: 'Lump Sum', path: 'lump-sum', text: 'One-time growth', Icon: Coins },
  { name: 'EMI', path: 'emi', text: 'Loan payments', Icon: HomeIcon },
  { name: 'FD', path: 'fd', text: 'Fixed deposit', Icon: Landmark },
]

function Home() {
  return (
    <div className="max-w-3xl mx-auto">
      <section className="text-center py-8 sm:py-14">
        <span className="inline-block text-xs text-emerald-300 bg-emerald-500/10 border border-emerald-400/40 rounded-full px-3 py-1 mb-5">
          Free, no sign-up, for beginners
        </span>
        <h1 className="text-4xl sm:text-5xl font-extrabold leading-tight">
          Plan your money with <span className="text-emerald-400">confidence</span>
        </h1>
        <p className="mt-4 text-slate-300 text-lg max-w-xl mx-auto">
          19 calculators and a strategy comparison tool that shows how your
          investment could grow.
        </p>

        <div className="mt-8 flex flex-col gap-3 max-w-md mx-auto">
          <Link to="/ideas" className="glow-btn px-6 py-3 rounded-xl text-slate-900 font-bold">
            Compare Investment Ideas →
          </Link>
          <Link to="/calculators" className="glass px-6 py-3 font-bold">
            Open Calculators
          </Link>
        </div>

        <div className="mt-8 grid grid-cols-3 gap-3 max-w-md mx-auto">
          {[['19', 'Calculators'], ['4', 'Strategies'], ['100%', 'Free']].map(([big, small]) => (
            <div key={small} className="glass py-3">
              <p className="text-2xl font-bold text-emerald-300">{big}</p>
              <p className="text-xs text-slate-300">{small}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="grid sm:grid-cols-2 gap-4 mb-10">
        <Link to="/ideas" className="grad-card flex items-center gap-4 p-5">
          <div className="flex-1">
            <h2 className="text-xl font-bold">Investment Ideas</h2>
            <p className="text-sm text-slate-300 mt-1">
              Compare Lump Sum, SIP, Step-up SIP and Hybrid side by side.
            </p>
            <p className="text-emerald-400 font-semibold mt-3">Compare now →</p>
          </div>
          <div className="icon-tile w-16 h-16 flex items-center justify-center shrink-0">
            <BarChart3 size={32} className="text-emerald-300" />
          </div>
        </Link>

        <Link to="/calculators" className="grad-card flex items-center gap-4 p-5">
          <div className="flex-1">
            <h2 className="text-xl font-bold">Calculators</h2>
            <p className="text-sm text-slate-300 mt-1">
              SIP, EMI, FD, PPF, EPF, CAGR, SWP and more, with charts.
            </p>
            <p className="text-emerald-400 font-semibold mt-3">Start calculating →</p>
          </div>
          <div className="icon-tile w-16 h-16 flex items-center justify-center shrink-0">
            <Calculator size={32} className="text-emerald-300" />
          </div>
        </Link>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-bold mb-4">Popular calculators</h2>
        <div className="grid grid-cols-2 gap-3">
          {popular.map(({ name, path, text, Icon }) => (
            <Link key={path} to={`/${path}`} className="glass p-4 flex items-center justify-between hover:border-emerald-400/60 transition">
              <div>
                <p className="font-bold">{name}</p>
                <p className="text-xs text-slate-300">{text}</p>
              </div>
              <Icon size={26} className="text-emerald-300 shrink-0" />
            </Link>
          ))}
        </div>
      </section>

      <p className="text-center text-xs text-slate-400 pb-4">
        Educational tool. Projections are assumptions, not financial advice.
      </p>
    </div>
  )
}

export default Home