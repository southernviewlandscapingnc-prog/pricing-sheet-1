import React, { useState } from 'react';
import { Card, SectionTitle, Input, ResultCard, ResultRow, CopyButton, SaveButton, fmt, fmtN } from './UI';

export function PineStrawCalc({ settings, onSave }) {
  const [sqft, setSqft] = useState(300);
  const [coverage, setCoverage] = useState(50);
  const [pricePerBale, setPricePerBale] = useState(settings.pinestrawPerBale);
  const [laborHours, setLaborHours] = useState(2);
  const [laborRate, setLaborRate] = useState(settings.laborRatePerHour);

  const bales = Math.ceil(sqft / coverage);
  const materialCost = bales * pricePerBale;
  const laborCost = laborHours * laborRate;
  const totalPrice = (materialCost + laborCost) / (1 - settings.defaultProfitMargin / 100);

  const proposal = `PINE STRAW INSTALLATION ESTIMATE
Area: ${sqft.toLocaleString()} sqft
Bales Needed: ${bales} bales (${coverage} sqft/bale)
Material Cost: ${fmt(materialCost)}
Labor: ${fmt(laborCost)}
Total Client Price: ${fmt(totalPrice)}`;

  return (
    <div className="tab-content">
      <SectionTitle>Pine Straw Calculator</SectionTitle>
      <Card>
        <h3 className="card-heading">Job Details</h3>
        <Input label="Area Square Footage" value={sqft} onChange={setSqft} suffix="sqft" />
        <Input label="Coverage per Bale" value={coverage} onChange={setCoverage} suffix="sqft/bale" />
        <Input label="Price per Bale" value={pricePerBale} onChange={setPricePerBale} prefix="$" step="0.25" />
        <Input label="Labor Hours" value={laborHours} onChange={setLaborHours} suffix="hrs" step="0.5" />
        <Input label="Labor Rate" value={laborRate} onChange={setLaborRate} prefix="$" suffix="/hr" />
      </Card>
      <ResultCard>
        <h3 className="card-heading">Results</h3>
        <ResultRow label="Bales Needed" value={`${bales} bales`} />
        <ResultRow label="Material Cost" value={fmt(materialCost)} />
        <ResultRow label="Labor Cost" value={fmt(laborCost)} />
        <ResultRow label="Total Client Price" value={fmt(totalPrice)} highlight />
        <div className="result-actions">
          <CopyButton text={proposal} label="Copy Estimate" />
          <SaveButton onSave={() => onSave({ type: 'Pine Straw', sqft, total: totalPrice, proposal })} />
        </div>
      </ResultCard>
    </div>
  );
}

export function SodCalc({ settings, onSave }) {
  const [sqft, setSqft] = useState(500);
  const [pricePerSqft, setPricePerSqft] = useState(settings.sodPerSqft);
  const [laborHours, setLaborHours] = useState(4);
  const [laborRate, setLaborRate] = useState(settings.laborRatePerHour);
  const [prepCosts, setPrepCosts] = useState(0);

  const sodMaterial = sqft * pricePerSqft;
  const laborCost = laborHours * laborRate;
  const totalCost = sodMaterial + laborCost + prepCosts;
  const clientPrice = totalCost / (1 - settings.defaultProfitMargin / 100);

  const proposal = `SOD INSTALLATION ESTIMATE
Area: ${sqft.toLocaleString()} sqft
Sod Material (${fmtN(pricePerSqft, 2)}/sqft): ${fmt(sodMaterial)}
Site Prep: ${fmt(prepCosts)}
Labor (${fmtN(laborHours)} hrs): ${fmt(laborCost)}
Total Cost: ${fmt(totalCost)}
Total Installation Price: ${fmt(clientPrice)}`;

  return (
    <div className="tab-content">
      <SectionTitle>Sod Calculator</SectionTitle>
      <Card>
        <h3 className="card-heading">Job Details</h3>
        <Input label="Square Footage" value={sqft} onChange={setSqft} suffix="sqft" />
        <Input label="Sod Price per sqft" value={pricePerSqft} onChange={setPricePerSqft} prefix="$" step="0.01" />
        <Input label="Labor Hours" value={laborHours} onChange={setLaborHours} suffix="hrs" step="0.5" />
        <Input label="Labor Rate" value={laborRate} onChange={setLaborRate} prefix="$" suffix="/hr" />
        <Input label="Prep / Grading Costs" value={prepCosts} onChange={setPrepCosts} prefix="$" />
      </Card>
      <ResultCard>
        <h3 className="card-heading">Results</h3>
        <ResultRow label="Sod Material" value={fmt(sodMaterial)} />
        <ResultRow label="Site Prep" value={fmt(prepCosts)} />
        <ResultRow label="Labor Cost" value={fmt(laborCost)} />
        <ResultRow label="Total Installation Price" value={fmt(clientPrice)} highlight />
        <div className="result-actions">
          <CopyButton text={proposal} label="Copy Estimate" />
          <SaveButton onSave={() => onSave({ type: 'Sod', sqft, total: clientPrice, proposal })} />
        </div>
      </ResultCard>
    </div>
  );
}

export function BedEdgingCalc({ settings, onSave }) {
  const [linearFeet, setLinearFeet] = useState(100);
  const [pricePerFoot, setPricePerFoot] = useState(settings.bedEdgingPerLinearFoot);

  const total = Math.max(linearFeet * pricePerFoot, settings.minimumServicePrice);

  const proposal = `BED EDGING ESTIMATE
Linear Feet: ${linearFeet.toLocaleString()} ft
Price per Linear Foot: ${fmt(pricePerFoot)}
Total Price: ${fmt(total)}`;

  return (
    <div className="tab-content">
      <SectionTitle>Bed Edging Calculator</SectionTitle>
      <Card>
        <h3 className="card-heading">Job Details</h3>
        <Input label="Linear Feet" value={linearFeet} onChange={setLinearFeet} suffix="ft" />
        <Input label="Price per Linear Foot" value={pricePerFoot} onChange={setPricePerFoot} prefix="$" step="0.25" />
      </Card>
      <ResultCard>
        <h3 className="card-heading">Results</h3>
        <ResultRow label="Linear Feet" value={`${linearFeet.toLocaleString()} ft`} />
        <ResultRow label="Total Price" value={fmt(total)} highlight />
        <div className="result-actions">
          <CopyButton text={proposal} label="Copy Estimate" />
          <SaveButton onSave={() => onSave({ type: 'Bed Edging', linearFeet, total, proposal })} />
        </div>
      </ResultCard>
    </div>
  );
}

export function SeedingCalc({ settings, onSave }) {
  const [sqft, setSqft] = useState(2000);
  const [pricePerSqft, setPricePerSqft] = useState(settings.seedingPerSqft);
  const [seedCost, setSeedCost] = useState(0);
  const [fertCost, setFertCost] = useState(0);
  const [laborHours, setLaborHours] = useState(3);
  const [laborRate, setLaborRate] = useState(settings.laborRatePerHour);

  const serviceFee = sqft * pricePerSqft;
  const laborCost = laborHours * laborRate;
  const totalCost = serviceFee + seedCost + fertCost + laborCost;
  const clientPrice = totalCost / (1 - settings.defaultProfitMargin / 100);

  const proposal = `SEEDING / AERATION / FERTILIZATION ESTIMATE
Area: ${sqft.toLocaleString()} sqft
Service Fee (${fmtN(pricePerSqft, 3)}/sqft): ${fmt(serviceFee)}
Seed Cost: ${fmt(seedCost)}
Fertilizer Cost: ${fmt(fertCost)}
Labor (${fmtN(laborHours)} hrs @ ${fmt(laborRate)}/hr): ${fmt(laborCost)}
Total Project Price: ${fmt(clientPrice)}`;

  return (
    <div className="tab-content">
      <SectionTitle>Seeding / Aeration / Fert</SectionTitle>
      <Card>
        <h3 className="card-heading">Job Details</h3>
        <Input label="Square Footage" value={sqft} onChange={setSqft} suffix="sqft" />
        <Input label="Price per sqft" value={pricePerSqft} onChange={setPricePerSqft} prefix="$" step="0.001" />
        <Input label="Seed Cost" value={seedCost} onChange={setSeedCost} prefix="$" />
        <Input label="Fertilizer Cost" value={fertCost} onChange={setFertCost} prefix="$" />
        <Input label="Labor Hours" value={laborHours} onChange={setLaborHours} suffix="hrs" step="0.5" />
        <Input label="Labor Rate" value={laborRate} onChange={setLaborRate} prefix="$" suffix="/hr" />
      </Card>
      <ResultCard>
        <h3 className="card-heading">Results</h3>
        <ResultRow label="Service Fee" value={fmt(serviceFee)} />
        <ResultRow label="Seed + Fertilizer" value={fmt(seedCost + fertCost)} />
        <ResultRow label="Labor Cost" value={fmt(laborCost)} />
        <ResultRow label="Total Project Price" value={fmt(clientPrice)} highlight />
        <div className="result-actions">
          <CopyButton text={proposal} label="Copy Estimate" />
          <SaveButton onSave={() => onSave({ type: 'Seeding/Aeration', sqft, total: clientPrice, proposal })} />
        </div>
      </ResultCard>
    </div>
  );
}
