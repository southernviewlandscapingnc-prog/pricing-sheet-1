import React, { useState } from 'react';
import { Card, SectionTitle, Input, Select, Checkbox, ResultCard, ResultRow, CopyButton, SaveButton, fmt, fmtN } from './UI';

const DIFFICULTY = { easy: 0.85, normal: 1.0, hard: 1.2 };
const TRIM = { light: 0.9, normal: 1.0, heavy: 1.15 };

function getMowingBase(sqft, tiers) {
  const sorted = [...tiers].sort((a, b) => a.maxSqft - b.maxSqft);
  for (const tier of sorted) {
    if (sqft <= tier.maxSqft) return tier.price;
  }
  return sorted[sorted.length - 1]?.price || 0;
}

export default function MowingCalc({ settings, onSave }) {
  const [sqft, setSqft] = useState(5000);
  const [difficulty, setDifficulty] = useState('normal');
  const [trimLevel, setTrimLevel] = useState('normal');
  const [firstCut, setFirstCut] = useState(false);

  const base = getMowingBase(sqft, settings.mowingTiers);
  const adjusted = base * DIFFICULTY[difficulty] * TRIM[trimLevel];
  const surcharge = firstCut ? adjusted * (settings.firstCutSurchargePercent / 100) : 0;
  const total = Math.max(adjusted + surcharge, settings.minimumServicePrice);
  const laborHours = (sqft / 1000) * 0.25 * DIFFICULTY[difficulty] * TRIM[trimLevel];
  const biweekly = total * 1.15;

  const proposal = `MOWING SERVICE ESTIMATE
Property Size: ${sqft.toLocaleString()} sqft
Difficulty: ${difficulty.charAt(0).toUpperCase() + difficulty.slice(1)}
Trimming: ${trimLevel.charAt(0).toUpperCase() + trimLevel.slice(1)}
${firstCut ? `First Cut / Overgrown Surcharge: ${fmt(surcharge)}\n` : ''}
Estimated Labor Time: ${fmtN(laborHours)} hrs
Weekly Price: ${fmt(total)}
Bi-Weekly Price: ${fmt(biweekly)}`;

  return (
    <div className="tab-content">
      <SectionTitle>Mowing Calculator</SectionTitle>

      <Card>
        <h3 className="card-heading">Property Details</h3>
        <Input label="Square Footage" value={sqft} onChange={setSqft} suffix="sqft" min={0} />
        <Select label="Difficulty Level" value={difficulty} onChange={setDifficulty}
          options={[{ value: 'easy', label: '😊 Easy — Flat, open' }, { value: 'normal', label: '😐 Normal — Typical yard' }, { value: 'hard', label: '😤 Hard — Hills / obstacles' }]} />
        <Select label="Trimming Level" value={trimLevel} onChange={setTrimLevel}
          options={[{ value: 'light', label: '✂️ Light' }, { value: 'normal', label: '✂️✂️ Normal' }, { value: 'heavy', label: '✂️✂️✂️ Heavy' }]} />
        <Checkbox label="First Cut / Overgrown (+10%)" checked={firstCut} onChange={setFirstCut} />
      </Card>

      <ResultCard>
        <h3 className="card-heading">Results</h3>
        <ResultRow label="Base Price" value={fmt(base)} />
        <ResultRow label="After Adjustments" value={fmt(adjusted)} />
        {firstCut && <ResultRow label={`First Cut Surcharge (${settings.firstCutSurchargePercent}%)`} value={fmt(surcharge)} />}
        <ResultRow label="Est. Labor Time" value={`${fmtN(laborHours)} hrs`} />
        <ResultRow label="Weekly Price" value={fmt(total)} highlight />
        <ResultRow label="Bi-Weekly Price" value={fmt(biweekly)} highlight />
        <div className="result-actions">
          <CopyButton text={proposal} label="Copy Estimate" />
          <SaveButton onSave={() => onSave({ type: 'Mowing', sqft, total, proposal })} />
        </div>
      </ResultCard>
    </div>
  );
}
