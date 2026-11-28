import { useState, useEffect } from 'react'
import { Link, NavLink, Routes, Route, Navigate, useLocation } from 'react-router-dom'
import { calculators } from './calculators'
import Home from './components/Home'
import CalculatorsHub from './components/CalculatorsHub'
import InvestmentIdeas from './components/InvestmentIdeas'

const categories = [...new Set(calculators.map((c) => c.category))]

function Menu() {
  return (
    <div className="space-y-4">
      {categories.map((cat) => (
        <div key={cat}>
          <p className="text-xs uppercase text-slate-400 mb-1">{cat}</p>
          <div className="flex flex-wrap gap-2">
            {calculators
              .filter((c) => c.category === cat)
              .map((c) => (
                <NavLink
                  key={c.path}
                  to={`/${c.path}`}
                  title={c.description}
                  className={({ isActive }) =>
                    `px-3 py-1 rounded-full text-sm ${
                      isActive ? 'bg-emerald-500 text-slate-900' : 'bg-slate-700 hover:bg-slate-600'
                    }`
                  }
                >
                  {c.name}
                </NavLink>
              ))}
          </div>
        </div>
      ))}
    </div>
  )
}

function App() {
  const location = useLocation()
  const isCalc = calculators.some((c) => location.pathname === `/${c.path}`)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    setOpen(false)
    window.scrollTo(0, 0)
  }, [location.pathname])

  return (
    <div className="min-h-screen text-white">
      <header className="sticky top-0 z-20 bg-[#0b1220]/70 backdrop-blur border-b border-white/10">
        <div className="max-w-6xl mx-auto flex items-center justify-between px-4 py-3">
          <Link to="/" className="text-xl font-bold">
            Invest<span className="text-emerald-400">Wise</span>
          </Link>
          <div className="flex items-center gap-2">
            <NavLink to="/calculators" className="pill-glass px-3 py-1.5 rounded-full text-sm font-semibold">
              Calculators
            </NavLink>
            <NavLink to="/ideas" className="pill-glass px-3 py-1.5 rounded-full text-sm font-semibold text-emerald-300">
              Ideas
            </NavLink>
            {isCalc && (
              <button
                onClick={() => setOpen(!open)}
                className="lg:hidden pill-glass px-3 py-1.5 rounded-full text-sm"
              >
                {open ? 'Close' : 'Menu'}
              </button>
            )}
          </div>
        </div>

        {isCalc && open && (
          <div className="lg:hidden max-h-[70vh] overflow-y-auto border-t border-white/10 px-4 py-4">
            <Menu />
          </div>
        )}
      </header>

      <div className="max-w-6xl mx-auto px-4 py-6 lg:flex lg:gap-8">
        {isCalc && (
          <aside className="hidden lg:block w-64 shrink-0">
            <div className="sticky top-20 max-h-[calc(100vh-6rem)] overflow-y-auto pr-2">
              <Link to="/calculators" className="block text-sm text-emerald-400 mb-3">
                ← All calculators
              </Link>
              <Menu />
            </div>
          </aside>
        )}

        <main className="flex-1 min-w-0">
          {isCalc && (
            <Link to="/calculators" className="lg:hidden inline-block text-sm text-emerald-400 mb-4">
              ← All calculators
            </Link>
          )}

          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/calculators" element={<CalculatorsHub />} />

            {calculators.map((c) => (
              <Route
                key={c.path}
                path={`/${c.path}`}
                element={
                  <div>
                    <p className="text-slate-400 text-sm mb-3 text-center">{c.description}</p>
                    <c.component />
                  </div>
                }
              />
            ))}

            <Route path="/ideas" element={<InvestmentIdeas />} />
            <Route path="*" element={<Navigate to="/" />} />
          </Routes>
        </main>
      </div>

      <footer className="text-center text-xs text-slate-500 py-8 px-4">
        © 2026 InvestWise · Educational tool, not financial advice
      </footer>
    </div>
  )
}

export default App