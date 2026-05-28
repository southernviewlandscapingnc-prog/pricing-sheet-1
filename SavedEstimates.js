import React from 'react';
import { Card, SectionTitle, CopyButton, fmt } from './UI';
import { Trash2, FileText } from 'lucide-react';

export default function SavedEstimates({ estimates, onDelete }) {
  if (estimates.length === 0) {
    return (
      <div className="tab-content">
        <SectionTitle>Saved Estimates</SectionTitle>
        <div className="empty-state">
          <FileText size={48} strokeWidth={1} />
          <p>No saved estimates yet.</p>
          <p className="helper-text">Use the calculators and tap "Save Estimate" to store estimates here.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="tab-content">
      <SectionTitle>Saved Estimates</SectionTitle>
      {estimates.map(e => (
        <Card key={e.id}>
          <div className="estimate-header">
            <div>
              <span className="estimate-type">{e.type}</span>
              <span className="estimate-date">{new Date(e.createdAt).toLocaleDateString()}</span>
            </div>
            <div className="estimate-actions">
              <span className="estimate-price">{fmt(e.total)}</span>
              <button className="btn btn--ghost btn--icon" onClick={() => onDelete(e.id)}><Trash2 size={16} /></button>
            </div>
          </div>
          {e.proposal && (
            <div className="estimate-body">
              <CopyButton text={e.proposal} label="Copy Proposal" />
            </div>
          )}
        </Card>
      ))}
    </div>
  );
}
