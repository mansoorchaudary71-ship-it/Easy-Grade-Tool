/** Finance cluster formulas (Dec 2026). HELOC phases per CFPB guidance;
 * Texas: no state income tax (Texas Comptroller / Tex. Const. art. VIII §24-a),
 * federal estimate uses 2026 brackets + standard deduction (IRS Rev. Proc. 2025-32),
 * FICA 6.2% to $184,500 wage base + 1.45% Medicare + 0.9% Additional Medicare
 * withholding over $200,000 from one employer (IRS Pub. 15 / Topic 751, 2026).
 * Estimate only — employer withholding follows IRS Pub. 15-T and Form W-4. */
export const money = (n: number) =>
  n.toLocaleString('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 2 });
export const money0 = (n: number) =>
  n.toLocaleString('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 });

export function amortizingPayment(principal: number, aprPct: number, years: number): number {
  const n = Math.round(years * 12);
  if (principal <= 0 || n <= 0) return 0;
  const r = aprPct / 100 / 12;
  if (r === 0) return principal / n;
  return (principal * r) / (1 - Math.pow(1 + r, -n));
}

export interface HelocResult {
  creditLimit: number; available: number; interestOnly: number;
  repayment: number; jump: number; jumpPct: number; repaymentInterest: number;
}
export function heloc(homeValue: number, mortgage: number, cltvPct: number, drawn: number, aprPct: number, repayYears: number): HelocResult {
  const creditLimit = Math.max(0, homeValue * (cltvPct / 100) - mortgage);
  const interestOnly = (drawn * (aprPct / 100)) / 12;
  const repayment = amortizingPayment(drawn, aprPct, repayYears);
  return {
    creditLimit,
    available: Math.max(0, creditLimit - drawn),
    interestOnly,
    repayment,
    jump: repayment - interestOnly,
    jumpPct: interestOnly > 0 ? ((repayment - interestOnly) / interestOnly) * 100 : 0,
    repaymentInterest: Math.max(0, repayment * Math.round(repayYears * 12) - drawn),
  };
}

export type FilingStatus = 'single' | 'mfj' | 'hoh';
const STD_2026: Record<FilingStatus, number> = { single: 16100, mfj: 32200, hoh: 24150 };
const BRACKETS_2026: Record<FilingStatus, [number, number][]> = {
  // [upper bound of taxable income, rate]
  single: [[12400, .10], [50400, .12], [105700, .22], [201775, .24], [256225, .32], [640600, .35], [Infinity, .37]],
  mfj: [[24800, .10], [100800, .12], [211400, .22], [403550, .24], [512450, .32], [768700, .35], [Infinity, .37]],
  hoh: [[17700, .10], [67450, .12], [105700, .22], [201750, .24], [256200, .32], [640600, .35], [Infinity, .37]],
};
export function federalTax2026(taxable: number, status: FilingStatus): number {
  let tax = 0, prev = 0;
  for (const [cap, rate] of BRACKETS_2026[status]) {
    if (taxable <= prev) break;
    tax += (Math.min(taxable, cap) - prev) * rate;
    prev = cap;
  }
  return Math.max(0, tax);
}
export interface PaycheckResult {
  grossPerPeriod: number; federalPerPeriod: number; socialPerPeriod: number;
  medicarePerPeriod: number; texasPerPeriod: number; otherPerPeriod: number;
  netPerPeriod: number; netAnnual: number; federalAnnual: number; taxable: number;
}
export function texasPaycheck(salary: number, periods: number, status: FilingStatus, pretax401k: number, otherPerPeriod: number): PaycheckResult {
  const taxable = Math.max(0, salary - pretax401k - STD_2026[status]);
  const federalAnnual = federalTax2026(taxable, status);
  const socialAnnual = Math.min(salary, 184500) * 0.062;
  const medicareAnnual = salary * 0.0145 + Math.max(0, salary - 200000) * 0.009;
  const netAnnual = salary - federalAnnual - socialAnnual - medicareAnnual - pretax401k - otherPerPeriod * periods;
  return {
    grossPerPeriod: salary / periods,
    federalPerPeriod: federalAnnual / periods,
    socialPerPeriod: socialAnnual / periods,
    medicarePerPeriod: medicareAnnual / periods,
    texasPerPeriod: 0,
    otherPerPeriod,
    netPerPeriod: netAnnual / periods,
    netAnnual, federalAnnual, taxable,
  };
}

export interface FutureValueResult { futureValue: number; contributions: number; interest: number; }
export function futureValue(pv: number, monthly: number, annualRatePct: number, years: number, compoundsPerYear: number): FutureValueResult {
  const r = annualRatePct / 100 / compoundsPerYear;
  const n = compoundsPerYear * years;
  const growth = Math.pow(1 + r, n);
  // Monthly contributions converted to per-compounding-period amount.
  const perPeriod = monthly * (12 / compoundsPerYear);
  const annuity = r === 0 ? perPeriod * n : perPeriod * ((growth - 1) / r);
  const fv = pv * growth + annuity;
  const contributions = pv + monthly * 12 * years;
  return { futureValue: fv, contributions, interest: fv - contributions };
}
