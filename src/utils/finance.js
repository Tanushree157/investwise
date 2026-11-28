// ---------- Core growth ----------
export function lumpSum(amount, annualRate, years) {
  const maturity = amount * Math.pow(1 + annualRate / 100, years)
  return { invested: amount, maturity, profit: maturity - amount }
}

export function sip(monthly, annualRate, years) {
  const r = annualRate / 100 / 12
  const n = years * 12
  const maturity =
    r === 0 ? monthly * n : monthly * ((Math.pow(1 + r, n) - 1) / r) * (1 + r)
  const invested = monthly * n
  return { invested, maturity, profit: maturity - invested }
}

export function sipGrowth(monthly, annualRate, years) {
  const data = []
  for (let y = 1; y <= years; y++) {
    const r = sip(monthly, annualRate, y)
    data.push({
      year: y,
      invested: Math.round(r.invested),
      value: Math.round(r.maturity),
    })
  }
  return data
}

export function stepUpSip(monthly, annualRate, years, stepUpPercent) {
  const r = annualRate / 100 / 12
  let balance = 0
  let invested = 0
  let contribution = monthly
  for (let month = 1; month <= years * 12; month++) {
    balance = (balance + contribution) * (1 + r)
    invested += contribution
    if (month % 12 === 0) contribution = contribution * (1 + stepUpPercent / 100)
  }
  return { invested, maturity: balance, profit: balance - invested }
}

export function simpleInterest(principal, annualRate, years) {
  const interest = (principal * annualRate * years) / 100
  return { invested: principal, profit: interest, maturity: principal + interest }
}

export function compoundInterest(principal, annualRate, years, timesPerYear) {
  const n = timesPerYear
  const maturity = principal * Math.pow(1 + annualRate / 100 / n, n * years)
  return { invested: principal, maturity, profit: maturity - principal }
}

// ---------- Analysis ----------
export function cagr(start, end, years) {
  return (Math.pow(end / start, 1 / years) - 1) * 100
}

export function inflation(amount, ratePercent, years) {
  const factor = Math.pow(1 + ratePercent / 100, years)
  return { futureCost: amount * factor, futureValue: amount / factor }
}

export function stockProfit(buyPrice, sellPrice, quantity) {
  const invested = buyPrice * quantity
  const maturity = sellPrice * quantity
  const profit = maturity - invested
  const percent = invested === 0 ? 0 : (profit / invested) * 100
  return { invested, maturity, profit, percent }
}

export function goalPlanner(target, annualRate, years) {
  const r = annualRate / 100 / 12
  const n = years * 12
  const factor = r === 0 ? n : ((Math.pow(1 + r, n) - 1) / r) * (1 + r)
  const monthly = target / factor
  const invested = monthly * n
  const lumpSumNeeded = target / Math.pow(1 + annualRate / 100, years)
  return { monthly, invested, profit: target - invested, lumpSumNeeded }
}

// ---------- Loans, withdrawals, retirement ----------
export function emi(loan, annualRate, years) {
  const r = annualRate / 100 / 12
  const n = years * 12
  const monthly =
    r === 0 ? loan / n : (loan * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1)
  const total = monthly * n
  return { monthly, total, interest: total - loan }
}

export function swp(corpus, withdrawal, annualRate, years) {
  const r = annualRate / 100 / 12
  let balance = corpus
  let withdrawn = 0
  for (let m = 0; m < years * 12; m++) {
    balance = balance * (1 + r) - withdrawal
    withdrawn += withdrawal
    if (balance <= 0) {
      balance = 0
      break
    }
  }
  return { withdrawn, balance }
}

export function retirement(monthlyExpense, inflationRate, yearsToRetire, yearsInRetirement, annualRate) {
  const future = monthlyExpense * Math.pow(1 + inflationRate / 100, yearsToRetire)
  const r = annualRate / 100 / 12
  const n = yearsInRetirement * 12
  const corpus = r === 0 ? future * n : (future * (1 - Math.pow(1 + r, -n))) / r
  const sipNeeded = goalPlanner(corpus, annualRate, yearsToRetire).monthly
  return { future, corpus, sipNeeded }
}

// ---------- Govt schemes ----------
export function ppf(yearly, annualRate, years) {
  const r = annualRate / 100
  const maturity =
    r === 0 ? yearly * years : yearly * ((Math.pow(1 + r, years) - 1) / r) * (1 + r)
  const invested = yearly * years
  return { invested, maturity, profit: maturity - invested }
}

export function epf(basic, contributionPercent, salaryGrowth, annualRate, years) {
  const r = annualRate / 100 / 12
  let balance = 0
  let invested = 0
  let salary = basic
  for (let m = 1; m <= years * 12; m++) {
    const c = (salary * contributionPercent) / 100
    balance = (balance + c) * (1 + r)
    invested += c
    if (m % 12 === 0) salary = salary * (1 + salaryGrowth / 100)
  }
  return { invested, maturity: balance, profit: balance - invested }
}

export function mis(principal, annualRate, years) {
  const monthly = (principal * annualRate) / 100 / 12
  return { monthly, total: monthly * years * 12, maturity: principal }
}

export function growthData(calc, years) {
  const data = []
  for (let y = 1; y <= Math.floor(years || 0); y++) {
    const r = calc(y)
    data.push({ year: y, invested: Math.round(r.invested), value: Math.round(r.maturity) })
  }
  return data
}

export function emiSchedule(loan, annualRate, years) {
  const r = annualRate / 100 / 12
  const monthly = emi(loan, annualRate, years).monthly
  let balance = loan
  const data = []
  for (let m = 1; m <= years * 12; m++) {
    balance = balance * (1 + r) - monthly
    if (m % 12 === 0)
      data.push({ year: m / 12, invested: Math.round(monthly * m), value: Math.max(0, Math.round(balance)) })
  }
  return data
}

export function swpSchedule(corpus, withdrawal, annualRate, years) {
  const r = annualRate / 100 / 12
  let balance = corpus
  let withdrawn = 0
  const data = []
  for (let m = 1; m <= years * 12; m++) {
    const pay = Math.min(withdrawal, balance * (1 + r))
    balance = balance * (1 + r) - pay
    withdrawn += pay
    if (m % 12 === 0)
      data.push({ year: m / 12, invested: Math.round(withdrawn), value: Math.round(balance) })
  }
  return data
}

// ---------- Investment Ideas ----------
export function compareStrategies(capital, rate, years, stepUp, lumpPercent) {
  const months = years * 12

  let factor = 0
  for (let k = 0; k < years; k++) factor += Math.pow(1 + stepUp / 100, k)
  const firstMonth = capital / (12 * factor)

  const lumpPart = (capital * lumpPercent) / 100
  const sipPart = capital - lumpPart

  const lump = lumpSum(capital, rate, years)
  const plain = sip(capital / months, rate, years)
  const step = stepUpSip(firstMonth, rate, years, stepUp)
  const hLump = lumpSum(lumpPart, rate, years)
  const hSip = sip(sipPart / months, rate, years)

  return [
    { name: 'Lump Sum', invested: capital, maturity: lump.maturity },
    { name: 'SIP', invested: capital, maturity: plain.maturity },
    { name: 'Step-up SIP', invested: capital, maturity: step.maturity },
    { name: 'Hybrid', invested: capital, maturity: hLump.maturity + hSip.maturity },
  ].map((s) => ({ ...s, profit: s.maturity - s.invested }))
}