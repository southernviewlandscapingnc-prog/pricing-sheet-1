import React, { useState } from 'react';
import { Copy, Check } from 'lucide-react';

export function Card({ children, className = '' }) {
  return (
    <div className={`card ${className}`}>
      {children}
    </div>
  );
}

export function SectionTitle({ children }) {
  return <h2 className="section-title">{children}</h2>;
}

export function Label({ children, htmlFor }) {
  return <label className="field-label" htmlFor={htmlFor}>{children}</label>;
}

export function Input({ label, id, type = 'number', value, onChange, prefix, suffix, min, step, placeholder }) {
  return (
    <div className="input-group">
      {label && <Label htmlFor={id}>{label}</Label>}
      <div className="input-wrapper">
        {prefix && <span className="input-affix prefix">{prefix}</span>}
        <input
          id={id}
          type={type}
          value={value}
          onChange={e => onChange(type === 'number' ? parseFloat(e.target.value) || 0 : e.target.value)}
          min={min}
          step={step}
          placeholder={placeholder}
          className={`field-input ${prefix ? 'has-prefix' : ''} ${suffix ? 'has-suffix' : ''}`}
        />
        {suffix && <span className="input-affix suffix">{suffix}</span>}
      </div>
    </div>
  );
}

export function Select({ label, id, value, onChange, options }) {
  return (
    <div className="input-group">
      {label && <Label htmlFor={id}>{label}</Label>}
      <select
        id={id}
        value={value}
        onChange={e => onChange(e.target.value)}
        className="field-input field-select"
      >
        {options.map(o => (
          <option key={o.value} value={o.value}>{o.label}</option>
        ))}
      </select>
    </div>
  );
}

export function Checkbox({ label, checked, onChange }) {
  return (
    <label className="checkbox-label">
      <input type="checkbox" checked={checked} onChange={e => onChange(e.target.checked)} className="checkbox-input" />
      <span className="checkbox-custom" />
      <span>{label}</span>
    </label>
  );
}

export function ResultRow({ label, value, highlight }) {
  return (
    <div className={`result-row ${highlight ? 'result-row--highlight' : ''}`}>
      <span className="result-label">{label}</span>
      <span className="result-value">{value}</span>
    </div>
  );
}

export function ResultCard({ children }) {
  return <div className="result-card">{children}</div>;
}

export function CopyButton({ text, label = 'Copy' }) {
  const [copied, setCopied] = useState(false);
  const handleCopy = () => {
    navigator.clipboard.writeText(text).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };
  return (
    <button className="btn btn--outline btn--sm" onClick={handleCopy}>
      {copied ? <><Check size={14} /> Copied!</> : <><Copy size={14} /> {label}</>}
    </button>
  );
}

export function Slider({ label, value, onChange, min = 0, max = 100, step = 1, display }) {
  return (
    <div className="input-group">
      <div className="slider-header">
        <Label>{label}</Label>
        <span className="slider-value">{display || `${value}%`}</span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={e => onChange(parseFloat(e.target.value))}
        className="slider"
      />
    </div>
  );
}

export function SaveButton({ onSave }) {
  const [saved, setSaved] = useState(false);
  return (
    <button className="btn btn--primary" onClick={() => { onSave(); setSaved(true); setTimeout(() => setSaved(false), 2000); }}>
      {saved ? <><Check size={16} /> Saved!</> : 'Save Estimate'}
    </button>
  );
}

export function fmt(n) {
  return '$' + (Math.round(n * 100) / 100).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

export function fmtN(n, decimals = 1) {
  return (Math.round(n * Math.pow(10, decimals)) / Math.pow(10, decimals)).toLocaleString();
}
