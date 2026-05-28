import React, { useState } from 'react';
import { Card, SectionTitle, Input, ResultCard, ResultRow, CopyButton, SaveButton, fmt, fmtN } from './UI';

export default function MulchCalc({ settings, onSave }) {
  const [sqft, setSqft] = useState(200);
  const [depth, setDepth] = useState(3);
  const [matCost, setMatCost] = useState(settings.mulchPerCubicYard);
  const [delivery, setDelivery] = useState(0);
  const [laborHours, setLaborHours] = useState(2);
  const [laborRate, setLaborRate] = useState(settings.laborRatePerHour);

  const cubicYards = (sqft * depth) / 324;
  const materialCost = cubicYards * matCost;
  const laborCost = laborHours * laborRate;
  const totalCost = materialCost + laborCost + delivery;
  const clientPrice = totalCost / (1 - settings.defaultProfitMargin / 100);

  const proposal = `MULCH INSTALLATION ESTIMATE
Area: ${sqft.toLocaleString()} sqft at ${depth}" depth
Cubic Yards Needed: ${fmtN(cubicYards)} yds³
Material Cost: ${fmt(materialCost)}
Delivery: ${fmt(delivery)}
Labor (${fmtN(laborHours)} hrs @ ${fmt(laborRate)}/hr): ${fmt(laborCost)}
Total Cost: ${fmt(totalCost)}
Suggested Client Price: ${fmt(clientPrice)}`;

  return (
    <div className="tab-content">
      <SectionTitle>Mulch / Rock Calculator</SectionTitle>
      <Card>
        <h3 className="card-heading">Job Details</h3>
        <Input label="Area Square Footage" value={sqft} onChange={setSqft} suffix="sqft" />
        <Input label="Depth" value={depth} onChange={setDepth} suffix="inches" step="0.5" />
        <Input label="Material Cost" value={matCost} onChange={setMatCost} prefix="$" suffix="/yd³" step="0.5" />
        <Input label="Delivery Cost" value={delivery} onChange={setDelivery} prefix="$" />
        <Input label="Labor Hours" value={laborHours} onChange={setLaborHours} suffix="hrs" step="0.5" />
        <Input label="Labor Rate" value={laborRate} onChange={setLaborRate} prefix="$" suffix="/hr" />
      </Card>
      <ResultCard>
        <h3 className="card-heading">Results</h3>
        <ResultRow label="Cubic Yards Needed" value={`${fmtN(cubicYards)} yds³`} />
        <ResultRow label="Material Cost" value={fmt(materialCost)} />
        <ResultRow label="Delivery" value={fmt(delivery)} />
        <ResultRow label="Labor Cost" value={fmt(laborCost)} />
        <ResultRow label="Total Cost" value={fmt(totalCost)} />
        <ResultRow label="Suggested Client Price" value={fmt(clientPrice)} highlight />
        <div className="result-actions">
          <CopyButton text={proposal} label="Copy Estimate" />
          <SaveButton onSave={() => onSave({ type: 'Mulch', sqft, total: clientPrice, proposal })} />
        </div>
      </ResultCard>
    </div>
  );
}
