import MoneyCalculator from './MoneyCalculator'
import { compoundInterest, sip, emi, swp, retirement, ppf, epf, mis,growthData,emiSchedule,swpSchedule } from '../utils/finance'
import { pieOf } from './Charts'

const profitResults = [
  { key: 'invested', label: 'Invested' },
  { key: 'profit', label: 'Profit' },
  { key: 'maturity', label: 'Maturity', big: true },
]


export const FdCalculator = () => (
  <MoneyCalculator
    fields={[
      { key: 'amount', label: 'Deposit amount (₹)', default: 100000 },
      { key: 'rate', label: 'Interest rate (% per year)', default: 7 },
      { key: 'years', label: 'Time period (years)', default: 5 },
    ]}
    compute={(v) => compoundInterest(v.amount, v.rate, v.years, 4)}
    results={profitResults}
    charts={(v, o) => ({ data: growthData((y) => compoundInterest(v.amount, v.rate, y, 4), v.years), pie: pieOf(o.invested, 'Invested', o.profit, 'Profit') })}
  />
)

export const RdCalculator = () => (
  <MoneyCalculator
    fields={[
      { key: 'monthly', label: 'Monthly deposit (₹)', default: 5000 },
      { key: 'rate', label: 'Interest rate (% per year)', default: 7 },
      { key: 'years', label: 'Time period (years)', default: 5 },
    ]}
    compute={(v) => sip(v.monthly, v.rate, v.years)}
    results={profitResults}
    charts={(v, o) => ({ data: growthData((y) => sip(v.monthly, v.rate, y), v.years), pie: pieOf(o.invested, 'Invested', o.profit, 'Profit') })}
  />
)

export const EmiCalculator = () => (
  <MoneyCalculator
    fields={[
      { key: 'loan', label: 'Loan amount (₹)', default: 1000000 },
      { key: 'rate', label: 'Interest rate (% per year)', default: 9 },
      { key: 'years', label: 'Loan term (years)', default: 20 },
    ]}
    compute={(v) => emi(v.loan, v.rate, v.years)}
    results={[
      { key: 'monthly', label: 'Monthly EMI', big: true },
      { key: 'interest', label: 'Total interest' },
      { key: 'total', label: 'Total payment' },
    ]}
    charts={(v, o) => ({ data: emiSchedule(v.loan, v.rate, v.years), aLabel: 'Paid so far', bLabel: 'Balance owed', pie: pieOf(v.loan, 'Principal', o.interest, 'Interest') })}
  />
)

export const SwpCalculator = () => (
  <MoneyCalculator
    fields={[
      { key: 'corpus', label: 'Investment (₹)', default: 1000000 },
      { key: 'withdrawal', label: 'Monthly withdrawal (₹)', default: 5000 },
      { key: 'rate', label: 'Expected return (% per year)', default: 8 },
      { key: 'years', label: 'Time period (years)', default: 10 },
    ]}
    compute={(v) => swp(v.corpus, v.withdrawal, v.rate, v.years)}
    results={[
      { key: 'withdrawn', label: 'Total withdrawn' },
      { key: 'balance', label: 'Balance left', big: true },
    ]}
    charts={(v, o) => ({ data: swpSchedule(v.corpus, v.withdrawal, v.rate, v.years), aLabel: 'Withdrawn', bLabel: 'Balance', pie: pieOf(o.withdrawn, 'Withdrawn', o.balance, 'Balance left') })}
  />
)

export const RetirementCalculator = () => (
  <MoneyCalculator
    fields={[
      { key: 'expense', label: 'Monthly expense today (₹)', default: 30000 },
      { key: 'inflation', label: 'Inflation (% per year)', default: 6 },
      { key: 'toRetire', label: 'Years until retirement', default: 25 },
      { key: 'inRetire', label: 'Years in retirement', default: 25 },
      { key: 'rate', label: 'Expected return (% per year)', default: 8 },
    ]}
    compute={(v) => retirement(v.expense, v.inflation, v.toRetire, v.inRetire, v.rate)}
    results={[
      { key: 'future', label: 'Monthly expense at retirement' },
      { key: 'corpus', label: 'Corpus needed', big: true },
      { key: 'sipNeeded', label: 'Monthly SIP needed' },
    ]}
    Charts={(v, o) => ({ data: growthData((y) => sip(o.sipNeeded, v.rate, y), v.toRetire), pie: pieOf(o.sipNeeded * v.toRetire * 12, 'You invest', o.corpus - o.sipNeeded * v.toRetire * 12, 'Growth') })}
  />
)

export const PpfCalculator = () => (
  <MoneyCalculator
    fields={[
      { key: 'yearly', label: 'Yearly deposit (₹, max 1,50,000)', default: 150000 },
      { key: 'rate', label: 'Interest rate (% per year)', default: 7.1 },
      { key: 'years', label: 'Time period (years)', default: 15 },
    ]}
    compute={(v) => ppf(v.yearly, v.rate, v.years)}
    results={profitResults}
    charts={(v, o) => ({ data: growthData((y) => ppf(v.yearly, v.rate, y), v.years), pie: pieOf(o.invested, 'Invested', o.profit, 'Profit') })}
  />
)

export const EpfCalculator = () => (
  <MoneyCalculator
    fields={[
      { key: 'basic', label: 'Monthly basic salary (₹)', default: 30000 },
      { key: 'percent', label: 'Total contribution (% of basic)', default: 15.67 },
      { key: 'growth', label: 'Yearly salary increase (%)', default: 5 },
      { key: 'rate', label: 'Interest rate (% per year)', default: 8.25 },
      { key: 'years', label: 'Time period (years)', default: 25 },
    ]}
    compute={(v) => epf(v.basic, v.percent, v.growth, v.rate, v.years)}
    results={profitResults}
    charts={(v, o) => ({ data: growthData((y) => epf(v.basic, v.percent, v.growth, v.rate, y), v.years), pie: pieOf(o.invested, 'Invested', o.profit, 'Profit') })}
  />
)

export const MisCalculator = () => (
  <MoneyCalculator
    fields={[
      { key: 'principal', label: 'Investment (₹)', default: 900000 },
      { key: 'rate', label: 'Interest rate (% per year)', default: 7.4 },
      { key: 'years', label: 'Time period (years)', default: 5 },
    ]}
    compute={(v) => mis(v.principal, v.rate, v.years)}
    results={[
      { key: 'monthly', label: 'Monthly income', big: true },
      { key: 'total', label: 'Total interest earned' },
      { key: 'maturity', label: 'Principal returned' },
    ]}
    charts={(v, o) => ({ data: growthData((y) => ({ invested: v.principal, maturity: o.monthly * 12 * y }), v.years), aLabel: 'Principal', bLabel: 'Interest received', pie: pieOf(v.principal, 'Principal', o.total, 'Interest') })}
  />
)