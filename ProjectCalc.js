import React, { useState } from 'react';
import { Card, SectionTitle, Input, Slider, ResultCard, ResultRow, CopyButton, SaveButton, fmt } from './UI';

export default function ProjectCalc({ settings, onSave }) {
  const [materials, setMaterials] = useState(0);
  const [equipment, setEquipment] = useState(0);
  const [laborHours, setLaborHours] = useState(0);
  const [laborRate, setLaborRate] = useState(settings.laborRatePerHour);
  const [delivery, setDelivery] = useState(0);
  const [dumpFees, setDumpFees] = useState(0);
  const [overhead, setOverhead] = useState(0);
  const [margin, setMargin] = useState(settings.defaultProfitMargin);

  const laborCost = laborHours * laborRate;
  const totalCost = materials + equipment + laborCost + delivery + dumpFees + overhead;
  const clientPrice = totalCost / (1 - margin / 100);
  const profit = clientPrice - totalCost;

  const proposal = `PROJECT PRICING ESTIMATE
Materials: ${fmt(materials)}
Equipment: ${fmt(equipment)}
Labor (${laborHours} hrs @ ${fmt(laborRate)}/hr): ${fmt(laborCost)}
Delivery: ${fmt(delivery)}
Dump Fees: ${fmt(dumpFees)}
Overhead: ${fmt(overhead)}
────────────────────
Total Cost: ${fmt(totalCost)}
Profit (${margin}%): ${fmt(profit)}
Client Price: ${fmt(clientPrice)}`;

  return (
    <div className="tab-content">
      <SectionTitle>Project Pricing</SectionTitle>
      <Card>
        <h3 className="card-heading">Costs</h3>
        <Input label="Materials" value={materials} onChange={setMaterials} prefix="$" />
        <Input label="Equipment" value={equipment} onChange={setEquipment} prefix="$" />
        <Input label="Labor Hours" value={laborHours} onChange={setLaborHours} suffix="hrs" step="0.5" />
        <Input label="Labor Rate" value={laborRate} onChange={setLaborRate} prefix="$" suffix="/hr" />
        <Input label="Delivery" value={delivery} onChange={setDelivery} prefix="$" />
        <Input label="Dump Fees" value={dumpFees} onChange={setDumpFees} prefix="$" />
        <Input label="Overhead" value={overhead} onChange={setOverhead} prefix="$" />
      </Card>
      <Card>
        <Slider
          label="Profit Margin"
          value={margin}
          onChange={setMargin}
          min={5} max={60} step={1}
          display={`${margin}%`}
        />
      </Card>
      <ResultCard>
        <h3 className="card-heading">Results</h3>
        <ResultRow label="Total Cost" value={fmt(totalCost)} />
        <ResultRow label={`Profit (${margin}%)`} value={fmt(profit)} />
        <ResultRow label="Client Price" value={fmt(clientPrice)} highlight />
        <div className="result-actions">
          <CopyButton text={proposal} label="Copy Estimate" />
          <SaveButton onSave={() => onSave({ type: 'Project', total: clientPrice, proposal })} />
        </div>
      </ResultCard>
    </div>
  );
}
