import React, { useState } from 'react';
import { Card, SectionTitle, Input, Checkbox, ResultCard, CopyButton, fmt } from './UI';

const SERVICES = [
  { id: 'mowing', label: '🌿 Mowing' },
  { id: 'mulch', label: '🪵 Mulch / Rock' },
  { id: 'pinestraw', label: '🌲 Pine Straw' },
  { id: 'sod', label: '🟩 Sod Installation' },
  { id: 'edging', label: '✂️ Bed Edging' },
  { id: 'seeding', label: '🌱 Seeding / Aeration / Fert' },
  { id: 'cleanup', label: '🍂 Debris Cleanup' },
  { id: 'trimming', label: '🌳 Tree / Shrub Trimming' },
  { id: 'blowing', label: '💨 Blowing & Cleanup' },
  { id: 'weeding', label: '🥀 Weed Control / Removal' },
];

const SCOPE_TEMPLATES = {
  mowing: 'Mow all turf areas to a uniform height using commercial-grade equipment. All clippings will be discharged, bagged, or mulched as agreed upon.',
  mulch: 'Install fresh mulch/rock to a depth of approximately 3 inches in all designated bed areas. Edges will be maintained to provide a clean, defined border.',
  pinestraw: 'Install fresh pine straw bales in all designated landscape bed areas. Material will be spread evenly to appropriate coverage depth.',
  sod: 'Remove existing vegetation and prepare soil as needed. Install fresh sod in designated areas, ensuring proper contact with soil. Water-in upon completion.',
  edging: 'Edge all landscape bed borders and sidewalks/hardscapes using a commercial bed edger to create a clean, well-defined edge.',
  seeding: 'Aerate lawn to reduce compaction and improve water infiltration. Apply premium grass seed and starter fertilizer appropriate for region and grass type.',
  cleanup: 'Remove all debris, leaves, sticks, and organic material from lawn and bed areas. All debris will be bagged/hauled off-site.',
  trimming: 'Trim all shrubs, ornamentals, and low-hanging tree limbs to improve aesthetics and promote healthy growth.',
  blowing: 'Blow all hard surfaces including driveways, walkways, and patios clean of all debris and clippings.',
  weeding: 'Remove all visible weeds from landscape beds by hand and/or approved herbicide treatment as appropriate.',
};

export default function ScopeGenerator({ onSave }) {
  const [customerName, setCustomerName] = useState('');
  const [address, setAddress] = useState('');
  const [date, setDate] = useState(new Date().toLocaleDateString());
  const [totalPrice, setTotalPrice] = useState(0);
  const [notes, setNotes] = useState('');
  const [selected, setSelected] = useState({});

  const toggleService = (id) => {
    setSelected(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const selectedServices = SERVICES.filter(s => selected[s.id]);

  const scopeText = `LANDSCAPING SCOPE OF WORK
${'='.repeat(40)}
Client: ${customerName || '[Client Name]'}
Property: ${address || '[Property Address]'}
Date: ${date}
${'='.repeat(40)}

SERVICES TO BE PROVIDED:
${selectedServices.map((s, i) => `
${i + 1}. ${s.label.replace(/^[^\s]+ /, '')}
${SCOPE_TEMPLATES[s.id]}`).join('\n')}

TERMS & CONDITIONS:
• All work will be completed in a professional and workmanlike manner.
• Payment is due upon completion unless prior arrangements have been made.
• Property owner is responsible for marking any underground utilities.
• We are not responsible for damage to unmarked irrigation lines or utilities.

${notes ? `ADDITIONAL NOTES:\n${notes}\n` : ''}
${totalPrice > 0 ? `TOTAL ESTIMATED PRICE: ${fmt(totalPrice)}` : ''}

Accepted by: _________________________ Date: ___________
${customerName || '[Client Name]'}`;

  return (
    <div className="tab-content">
      <SectionTitle>Scope of Work Generator</SectionTitle>

      <Card>
        <h3 className="card-heading">Client Info</h3>
        <Input label="Customer Name" type="text" value={customerName} onChange={setCustomerName} placeholder="John Smith" />
        <Input label="Property Address" type="text" value={address} onChange={setAddress} placeholder="123 Main St, Charlotte NC" />
        <Input label="Date" type="text" value={date} onChange={setDate} />
        <Input label="Total Price (optional)" value={totalPrice} onChange={setTotalPrice} prefix="$" />
      </Card>

      <Card>
        <h3 className="card-heading">Services Included</h3>
        {SERVICES.map(s => (
          <Checkbox key={s.id} label={s.label} checked={!!selected[s.id]} onChange={() => toggleService(s.id)} />
        ))}
      </Card>

      <Card>
        <h3 className="card-heading">Additional Notes</h3>
        <textarea
          className="field-input field-textarea"
          placeholder="Any special instructions, materials preferences, access notes..."
          value={notes}
          onChange={e => setNotes(e.target.value)}
          rows={3}
        />
      </Card>

      {selectedServices.length > 0 && (
        <ResultCard>
          <h3 className="card-heading">Preview</h3>
          <pre className="scope-preview">{scopeText}</pre>
          <div className="result-actions">
            <CopyButton text={scopeText} label="Copy Scope of Work" />
          </div>
        </ResultCard>
      )}
    </div>
  );
}
