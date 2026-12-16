import React, { useMemo, useState } from 'react';
import { CARD, INPUT, LABEL, RESULT_BOX, ERROR_TEXT } from './ui';
import { heloc, texasPaycheck, futureValue, money, money0, type FilingStatus } from '../../utils/financeMath';

const grid: React.CSSProperties = { display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(150px,1fr))', gap: 12 };
const num = (s: string) => (s.trim() === '' ? NaN : Number(s));
function Field({ id, label, value, set, step }: { id: string; label: string; value: string; set: (s: string) => void; step?: string }) {
  return (<div><label className={LABEL} htmlFor={id}>{label}</label>
    <input id={id} className={INPUT} value={value} onChange={(e) => set(e.target.value)} inputMode="decimal" step={step} /></div>);
}
function Select({ id, label, value, set, options }: { id: string; label: string; value: string; set: (s: string) => void; options: [string, string][] }) {
  return (<div><label className={LABEL} htmlFor={id}>{label}</label>
    <select id={id} className={INPUT} value={value} onChange={(e) => set(e.target.value)}>
      {options.map(([v, t]) => <option key={v} value={v}>{t}</option>)}
    </select></div>);
}
const Row = ({ k, v, strong }: { k: string; v: string; strong?: boolean }) => (
  <p style={{ display: 'flex', justifyContent: 'space-between', gap: 16, margin: '6px 0' }}>
    <span>{k}</span><span style={{ fontWeight: strong ? 900 : 700, fontVariantNumeric: 'tabular-nums' }}>{v}</span></p>
);

export const HelocTool: React.FC = () => {
  const [home, setHome] = useState('500000'); const [mort, setMort] = useState('300000');
  const [cltv, setCltv] = useState('85'); const [drawn, setDrawn] = useState('50000');
  const [apr, setApr] = useState('8'); const [repay, setRepay] = useState('20');
  const vals = [home, mort, cltv, drawn, apr, repay].map(num);
  const ok = vals.every((v) => Number.isFinite(v) && v >= 0) && vals[0] > 0 && vals[2] > 0 && vals[2] <= 100 && vals[5] > 0;
  const r = useMemo(() => (ok ? heloc(vals[0], vals[1], vals[2], vals[3], vals[4], vals[5]) : null), [home, mort, cltv, drawn, apr, repay]); // eslint-disable-line
  return (<div className={CARD}><div style={grid}>
    <Field id="heloc-home" label="Home value ($)" value={home} set={setHome} />
    <Field id="heloc-mort" label="Mortgage balance ($)" value={mort} set={setMort} />
    <Field id="heloc-cltv" label="Max combined LTV (%)" value={cltv} set={setCltv} />
    <Field id="heloc-drawn" label="Amount drawn ($)" value={drawn} set={setDrawn} />
    <Field id="heloc-apr" label="HELOC APR (%)" value={apr} set={setApr} step="0.01" />
    <Field id="heloc-repay" label="Repayment term (years)" value={repay} set={setRepay} />
  </div><div className={RESULT_BOX} style={{ marginTop: 16 }}>
    {r ? (<>
      <Row k="Estimated credit limit" v={money0(r.creditLimit)} strong />
      <Row k="Still available to draw" v={money0(r.available)} />
      <Row k="Draw period: interest-only / month" v={money(r.interestOnly)} strong />
      <Row k="Repayment period: principal + interest / month" v={money(r.repayment)} strong />
      <Row k="Payment jump when repayment starts" v={`${money(r.jump)} (+${r.jumpPct.toFixed(1)}%)`} />
      <Row k="Total interest over repayment term" v={money(r.repaymentInterest)} />
      <p style={{ margin: '10px 0 0', fontSize: 13 }}>Estimate at a fixed rate. Most HELOC rates are variable, so both payments can change. Not a loan offer.</p>
    </>) : <p className={ERROR_TEXT}>Enter a home value above $0, a combined LTV between 1% and 100%, and a repayment term above 0 years.</p>}
  </div></div>);
};

export const TexasPaycheckTool: React.FC = () => {
  const [salary, setSalary] = useState('75000'); const [freq, setFreq] = useState('26');
  const [status, setStatus] = useState<FilingStatus>('single'); const [k401, setK401] = useState('0');
  const [other, setOther] = useState('0');
  const vals = [salary, k401, other].map(num);
  const ok = vals.every((v) => Number.isFinite(v) && v >= 0) && vals[0] > 0 && vals[1] <= vals[0];
  const r = useMemo(() => (ok ? texasPaycheck(vals[0], Number(freq), status, vals[1], vals[2]) : null), [salary, freq, status, k401, other]); // eslint-disable-line
  return (<div className={CARD}><div style={grid}>
    <Field id="tx-salary" label="Annual salary ($)" value={salary} set={setSalary} />
    <Select id="tx-freq" label="Pay frequency" value={freq} set={setFreq}
      options={[['52', 'Weekly (52)'], ['26', 'Every 2 weeks (26)'], ['24', 'Twice a month (24)'], ['12', 'Monthly (12)']]} />
    <Select id="tx-status" label="Filing status" value={status} set={(s) => setStatus(s as FilingStatus)}
      options={[['single', 'Single'], ['mfj', 'Married filing jointly'], ['hoh', 'Head of household']]} />
    <Field id="tx-401k" label="Pre-tax 401(k) per year ($)" value={k401} set={setK401} />
    <Field id="tx-other" label="Other deductions per paycheck ($)" value={other} set={setOther} />
  </div><div className={RESULT_BOX} style={{ marginTop: 16 }}>
    {r ? (<>
      <Row k="Gross pay per paycheck" v={money(r.grossPerPeriod)} />
      <Row k="Federal income tax (estimate)" v={`− ${money(r.federalPerPeriod)}`} />
      <Row k="Social Security (6.2%)" v={`− ${money(r.socialPerPeriod)}`} />
      <Row k="Medicare (1.45% + any additional)" v={`− ${money(r.medicarePerPeriod)}`} />
      <Row k="Texas state income tax" v="$0.00" strong />
      {r.otherPerPeriod > 0 && <Row k="Other deductions" v={`− ${money(r.otherPerPeriod)}`} />}
      <Row k="Estimated take-home pay" v={money(r.netPerPeriod)} strong />
      <Row k="Estimated take-home per year" v={money(r.netAnnual)} />
      <p style={{ margin: '10px 0 0', fontSize: 13 }}>2026 estimate using the standard deduction. Your employer withholds by IRS Publication 15-T and your Form W-4, so a real stub can differ. Not tax advice.</p>
    </>) : <p className={ERROR_TEXT}>Enter an annual salary above $0; pre-tax 401(k) cannot exceed the salary.</p>}
  </div></div>);
};

export const FutureValueTool: React.FC = () => {
  const [pv, setPv] = useState('10000'); const [monthly, setMonthly] = useState('200');
  const [rate, setRate] = useState('7'); const [years, setYears] = useState('10');
  const [comp, setComp] = useState('12');
  const vals = [pv, monthly, rate, years].map(num);
  const ok = vals.every((v) => Number.isFinite(v) && v >= 0) && vals[3] > 0 && (vals[0] > 0 || vals[1] > 0);
  const r = useMemo(() => (ok ? futureValue(vals[0], vals[1], vals[2], vals[3], Number(comp)) : null), [pv, monthly, rate, years, comp]); // eslint-disable-line
  return (<div className={CARD}><div style={grid}>
    <Field id="fv-pv" label="Starting amount ($)" value={pv} set={setPv} />
    <Field id="fv-monthly" label="Monthly contribution ($)" value={monthly} set={setMonthly} />
    <Field id="fv-rate" label="Annual return / rate (%)" value={rate} set={setRate} step="0.01" />
    <Field id="fv-years" label="Years" value={years} set={setYears} />
    <Select id="fv-comp" label="Compounding" value={comp} set={setComp}
      options={[['1', 'Annually'], ['2', 'Semiannually'], ['4', 'Quarterly'], ['12', 'Monthly'], ['365', 'Daily']]} />
  </div><div className={RESULT_BOX} style={{ marginTop: 16 }}>
    {r ? (<>
      <Row k="Future value" v={money(r.futureValue)} strong />
      <Row k="You put in (start + contributions)" v={money(r.contributions)} />
      <Row k="Growth / interest earned" v={money(r.interest)} strong />
      <p style={{ margin: '10px 0 0', fontSize: 13 }}>Assumes a constant rate and end-of-period contributions, before tax, fees and inflation. Returns are not guaranteed.</p>
    </>) : <p className={ERROR_TEXT}>Enter a starting amount or monthly contribution above $0, and years above 0.</p>}
  </div></div>);
};
