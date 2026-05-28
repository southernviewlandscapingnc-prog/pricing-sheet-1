import React, { useState } from 'react';
import { Plus, Trash2, Save } from 'lucide-react';
import { Card, SectionTitle, Input, Slider, fmt } from './UI';
import { DEFAULT_SETTINGS } from '../hooks/useSettings';

export default function Settings({ settings, updateSettings }) {
  const [tiers, setTiers] = useState(settings.mowingTiers);
  const [saved, setSaved] = useState(false);

  const updateTier = (idx, field, val) => {
    const updated = tiers.map((t, i) => i === idx ? { ...t, [field]: val } : t);
    setTiers(updated);
  };

  const addTier = () => {
    setTiers([...tiers, { maxSqft: 0, price: 0 }]);
  };

  const removeTier = (idx) => {
    setTiers(tiers.filter((_, i) => i !== idx));
  };

  const handleSave = () => {
    updateSettings({ ...settings, mowingTiers: tiers });
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const handleReset = () => {
    setTiers(DEFAULT_SETTINGS.mowingTiers);
    updateSettings(DEFAULT_SETTINGS);
  };

  return (
    <div className="tab-content">
      <SectionTitle>Pricing Settings</SectionTitle>
      <p className="helper-text">All settings are saved to your phone automatically.</p>

      {/* Mowing Tiers */}
      <Card>
        <h3 className="card-heading">🌿 Mowing Price Tiers</h3>
        <p className="helper-text">Set price by max square footage. Last tier covers everything above.</p>
        {tiers.map((tier, idx) => (
          <div key={idx} className="tier-row">
            <div className="tier-fields">
              <div className="input-group tier-field">
                <label className="field-label">Up to (sqft)</label>
                <input
                  type="number"
                  className="field-input"
                  value={tier.maxSqft === 999999 ? '' : tier.maxSqft}
                  placeholder={idx === tiers.length - 1 ? '∞' : ''}
                  onChange={e => updateTier(idx, 'maxSqft', idx === tiers.length - 1 ? 999999 : parseFloat(e.target.value) || 0)}
                />
              </div>
              <div className="input-group tier-field">
                <label className="field-label">Price ($)</label>
                <input
                  type="number"
                  className="field-input"
                  value={tier.price}
                  onChange={e => updateTier(idx, 'price', parseFloat(e.target.value) || 0)}
                />
              </div>
            </div>
            <button className="btn btn--ghost btn--icon" onClick={() => removeTier(idx)}>
              <Trash2 size={16} />
            </button>
          </div>
        ))}
        <button className="btn btn--outline btn--sm" onClick={addTier} style={{ marginTop: 8 }}>
          <Plus size={14} /> Add Tier
        </button>
      </Card>

      {/* Unit Prices */}
      <Card>
        <h3 className="card-heading">💰 Unit Prices</h3>
        <Input label="Mulch (per cubic yard)" prefix="$" value={settings.mulchPerCubicYard}
          onChange={v => updateSettings({ mulchPerCubicYard: v })} />
        <Input label="Pine Straw (per bale)" prefix="$" value={settings.pinestrawPerBale}
          onChange={v => updateSettings({ pinestrawPerBale: v })} />
        <Input label="Sod Installation (per sqft)" prefix="$" value={settings.sodPerSqft}
          onChange={v => updateSettings({ sodPerSqft: v })} step="0.01" />
        <Input label="Bed Edging (per linear foot)" prefix="$" value={settings.bedEdgingPerLinearFoot}
          onChange={v => updateSettings({ bedEdgingPerLinearFoot: v })} step="0.01" />
        <Input label="Seeding / Aeration / Fert (per sqft)" prefix="$" value={settings.seedingPerSqft}
          onChange={v => updateSettings({ seedingPerSqft: v })} step="0.001" />
      </Card>

      {/* Labor & Equipment */}
      <Card>
        <h3 className="card-heading">🔧 Labor & Equipment</h3>
        <Input label="Labor Rate (per hour)" prefix="$" value={settings.laborRatePerHour}
          onChange={v => updateSettings({ laborRatePerHour: v })} />
        <Input label="Equipment Cost (per hour)" prefix="$" value={settings.equipmentCostPerHour}
          onChange={v => updateSettings({ equipmentCostPerHour: v })} />
      </Card>

      {/* Business Settings */}
      <Card>
        <h3 className="card-heading">📊 Business Settings</h3>
        <Slider
          label="Default Profit Margin"
          value={settings.defaultProfitMargin}
          onChange={v => updateSettings({ defaultProfitMargin: v })}
          min={5} max={60} step={1}
          display={`${settings.defaultProfitMargin}%`}
        />
        <Input label="Minimum Service Price" prefix="$" value={settings.minimumServicePrice}
          onChange={v => updateSettings({ minimumServicePrice: v })} />
        <Input label="First Cut / Overgrown Surcharge" suffix="%" value={settings.firstCutSurchargePercent}
          onChange={v => updateSettings({ firstCutSurchargePercent: v })} />
      </Card>

      <div className="action-row">
        <button className="btn btn--primary btn--full" onClick={handleSave}>
          <Save size={16} /> {saved ? 'Saved!' : 'Save All Settings'}
        </button>
        <button className="btn btn--ghost btn--sm" onClick={handleReset} style={{ marginTop: 8 }}>
          Reset to Defaults
        </button>
      </div>
    </div>
  );
}
