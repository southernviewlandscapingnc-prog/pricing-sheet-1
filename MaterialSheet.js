import React, { useState } from 'react';
import { Card, SectionTitle, Input, ResultCard, CopyButton } from './UI';
import { Plus, Trash2 } from 'lucide-react';

const EQUIPMENT_OPTIONS = [
  'Zero-turn mower', 'Push mower', 'String trimmer', 'Edger',
  'Leaf blower', 'Chainsaw', 'Hedge trimmer', 'Aerator',
  'Sod cutter', 'Rototiller', 'Wheelbarrow', 'Hand tools',
  'Trailer', 'Dump truck',
];

export default function MaterialSheet() {
  const [materials, setMaterials] = useState([
    { item: '', qty: '', unit: '', notes: '' }
  ]);
  const [equipment, setEquipment] = useState([]);
  const [laborItems, setLaborItems] = useState([
    { task: '', hours: '' }
  ]);
  const [jobNotes, setJobNotes] = useState('');

  const addMaterial = () => setMaterials([...materials, { item: '', qty: '', unit: '', notes: '' }]);
  const removeMaterial = (i) => setMaterials(materials.filter((_, idx) => idx !== i));
  const updateMaterial = (i, field, val) => setMaterials(materials.map((m, idx) => idx === i ? { ...m, [field]: val } : m));

  const addLabor = () => setLaborItems([...laborItems, { task: '', hours: '' }]);
  const removeLabor = (i) => setLaborItems(laborItems.filter((_, idx) => idx !== i));
  const updateLabor = (i, field, val) => setLaborItems(laborItems.map((l, idx) => idx === i ? { ...l, [field]: val } : l));

  const toggleEquipment = (item) => {
    setEquipment(prev => prev.includes(item) ? prev.filter(e => e !== item) : [...prev, item]);
  };

  const totalHours = laborItems.reduce((sum, l) => sum + (parseFloat(l.hours) || 0), 0);

  const sheetText = `MATERIAL & EQUIPMENT CHECKLIST
${'='.repeat(40)}

MATERIALS:
${materials.filter(m => m.item).map(m => `• ${m.item}: ${m.qty} ${m.unit}${m.notes ? ` — ${m.notes}` : ''}`).join('\n') || 'None listed'}

EQUIPMENT:
${equipment.length ? equipment.map(e => `• ${e}`).join('\n') : 'None listed'}

LABOR:
${laborItems.filter(l => l.task).map(l => `• ${l.task}: ${l.hours} hrs`).join('\n') || 'None listed'}
Total Labor: ${totalHours.toFixed(1)} hrs

${jobNotes ? `NOTES:\n${jobNotes}` : ''}`;

  return (
    <div className="tab-content">
      <SectionTitle>Material Sheet</SectionTitle>

      <Card>
        <h3 className="card-heading">Materials</h3>
        {materials.map((m, i) => (
          <div key={i} className="material-row">
            <input className="field-input material-item" placeholder="Item" value={m.item}
              onChange={e => updateMaterial(i, 'item', e.target.value)} />
            <input className="field-input material-qty" placeholder="Qty" type="number" value={m.qty}
              onChange={e => updateMaterial(i, 'qty', e.target.value)} />
            <input className="field-input material-unit" placeholder="Unit" value={m.unit}
              onChange={e => updateMaterial(i, 'unit', e.target.value)} />
            <button className="btn btn--ghost btn--icon" onClick={() => removeMaterial(i)}><Trash2 size={14} /></button>
          </div>
        ))}
        <button className="btn btn--outline btn--sm" onClick={addMaterial}><Plus size={14} /> Add Material</button>
      </Card>

      <Card>
        <h3 className="card-heading">Equipment Needed</h3>
        <div className="equipment-grid">
          {EQUIPMENT_OPTIONS.map(item => (
            <button
              key={item}
              className={`equipment-chip ${equipment.includes(item) ? 'equipment-chip--active' : ''}`}
              onClick={() => toggleEquipment(item)}
            >
              {item}
            </button>
          ))}
        </div>
      </Card>

      <Card>
        <h3 className="card-heading">Labor Tasks</h3>
        {laborItems.map((l, i) => (
          <div key={i} className="labor-row">
            <input className="field-input labor-task" placeholder="Task description" value={l.task}
              onChange={e => updateLabor(i, 'task', e.target.value)} />
            <input className="field-input labor-hours" placeholder="Hrs" type="number" value={l.hours}
              onChange={e => updateLabor(i, 'hours', e.target.value)} />
            <button className="btn btn--ghost btn--icon" onClick={() => removeLabor(i)}><Trash2 size={14} /></button>
          </div>
        ))}
        <button className="btn btn--outline btn--sm" onClick={addLabor}><Plus size={14} /> Add Task</button>
        {totalHours > 0 && <p className="helper-text" style={{ marginTop: 8 }}>Total: {totalHours.toFixed(1)} hrs</p>}
      </Card>

      <Card>
        <h3 className="card-heading">Notes</h3>
        <textarea
          className="field-input field-textarea"
          placeholder="Job notes, access info, special instructions..."
          value={jobNotes}
          onChange={e => setJobNotes(e.target.value)}
          rows={3}
        />
      </Card>

      <ResultCard>
        <div className="result-actions">
          <CopyButton text={sheetText} label="Copy Material Sheet" />
        </div>
      </ResultCard>
    </div>
  );
}
