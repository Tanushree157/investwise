import SipCalculator from './components/SipCalculator'
import StepUpSipCalculator from './components/StepUpSipCalculator'
import LumpSumCalculator from './components/LumpSumCalculator'
import CagrCalculator from './components/CagrCalculator'
import InflationCalculator from './components/InflationCalculator'
import SimpleInterestCalculator from './components/SimpleInterestCalculator'
import CompoundInterestCalculator from './components/CompoundInterestCalculator'
import StockCalculator from './components/StockCalculator'
import GoalCalculator from './components/GoalCalculator'
import { FdCalculator, RdCalculator, EmiCalculator, SwpCalculator, RetirementCalculator, PpfCalculator, EpfCalculator, MisCalculator } from './components/extraCalculators'

export const calculators = [
  { name: 'Lump Sum', path: 'lump-sum', category: 'Lump sum growth', component: LumpSumCalculator,
    description: 'See how a one-time investment grows over the years.' },
  { name: 'SIP', path: 'sip', category: 'Regular deposits', component: SipCalculator,
    description: 'Find the future value of investing a fixed amount every month.' },
  { name: 'Step-up SIP', path: 'step-up-sip', category: 'Regular deposits', component: StepUpSipCalculator,
    description: 'Like SIP, but your monthly amount rises by a fixed % each year.' },
  { name: 'CAGR', path: 'cagr', category: 'Analysis tools', component: CagrCalculator,
    description: 'Find the yearly growth rate between a start and an end value.' },
  { name: 'Inflation', path: 'inflation', category: 'Analysis tools', component: InflationCalculator,
    description: 'See how rising prices reduce what your money can buy.' },
  { name: 'Simple Interest', path: 'simple-interest', category: 'Simple interest', component: SimpleInterestCalculator,
    description: 'Interest earned only on your original amount, with no compounding.' },
  { name: 'Compound Interest', path: 'compound-interest', category: 'Lump sum growth', component: CompoundInterestCalculator,
    description: 'See how often interest is added changes your final amount.' },
  { name: 'Stock P&L', path: 'stock-pl', category: 'Analysis tools', component: StockCalculator,
  description: 'Find your profit or loss from buying and selling shares.' },
  { name: 'Investment Goal', path: 'goal', category: 'Analysis tools', component: GoalCalculator,
  description: 'Find the monthly SIP needed to reach a target amount.' },
  { name: 'FD', path: 'fd', category: 'Lump sum growth', component: FdCalculator,
  description: 'Fixed deposit growth with quarterly compounding.' },
{ name: 'MF Lump Sum', path: 'mf-lump-sum', category: 'Lump sum growth', component: LumpSumCalculator,
  description: 'Estimate a one-time mutual fund investment at an assumed return.' },
{ name: 'RD', path: 'rd', category: 'Regular deposits', component: RdCalculator,
  description: 'Recurring deposit: save a fixed amount every month.' },
{ name: 'MF SIP', path: 'mf-sip', category: 'Regular deposits', component: SipCalculator,
  description: 'Estimate a monthly mutual fund SIP at an assumed return.' },
{ name: 'SWP', path: 'swp', category: 'Withdrawals and retirement', component: SwpCalculator,
  description: 'See how long your money lasts when you withdraw monthly.' },
{ name: 'Retirement', path: 'retirement', category: 'Withdrawals and retirement', component: RetirementCalculator,
  description: 'Find the corpus and monthly SIP needed to retire comfortably.' },
{ name: 'EMI', path: 'emi', category: 'Loans', component: EmiCalculator,
  description: 'Find your monthly loan payment and total interest.' },
{ name: 'PPF', path: 'ppf', category: 'Regular deposits', component: PpfCalculator,
  description: 'Long-term yearly savings with tax-free, government-set interest.' },
{ name: 'EPF', path: 'epf', category: 'Regular deposits', component: EpfCalculator,
  description: 'Estimate your provident fund from salary and yearly raises.' },
{ name: 'Post Office MIS', path: 'post-office-mis', category: 'Simple interest', component: MisCalculator,
  description: 'Earn a fixed monthly income from a one-time deposit.' },
]