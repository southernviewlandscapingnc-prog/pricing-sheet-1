import React, { useState } from 'react';
import { useSettings, useEstimates } from './hooks/useSettings';
import Settings from './components/Settings';
import MowingCalc from './components/MowingCalc';
import MulchCalc from './components/MulchCalc';
import { PineStrawCalc, SodCalc, BedEdgingCalc, SeedingCalc } from './components/OtherCalcs';
import ProjectCalc from './components/ProjectCalc';
import ScopeGenerator from './components/ScopeGenerator';
import MaterialSheet from './components/MaterialSheet';
import SavedEstimates from './components/SavedEstimates';
import {
  Settings as SettingsIcon, Scissors, Layers, Leaf, Square,
  Slash, Sprout, FolderOpen, FileText, Clipboard, Bookmark, ChevronLeft, ChevronRight
} from 'lucide-react';
import './App.css';

const TABS = [
  { id: 'mowing', label: 'Mowing', icon: Scissors, shortLabel: 'Mow' },
  { id: 'mulch', label: 'Mulch/Rock', icon: Layers, shortLabel: 'Mulch' },
  { id: 'pinestraw', label: 'Pine Straw', icon: Leaf, shortLabel: 'Straw' },
  { id: 'sod', label: 'Sod', icon: Square, shortLabel: 'Sod' },
  { id: 'edging', label: 'Bed Edging', icon: Slash, shortLabel: 'Edge' },
  { id: 'seeding', label: 'Seeding/Aeration', icon: Sprout, shortLabel: 'Seed' },
  { id: 'project', label: 'Project Price', icon: FolderOpen, shortLabel: 'Project' },
  { id: 'scope', label: 'Scope of Work', icon: FileText, shortLabel: 'Scope' },
  { id: 'materials', label: 'Material Sheet', icon: Clipboard, shortLabel: 'Materials' },
  { id: 'saved', label: 'Saved', icon: Bookmark, shortLabel: 'Saved' },
  { id: 'settings', label: 'Settings', icon: SettingsIcon, shortLabel: 'Settings' },
];

export default function App() {
  const { settings, updateSettings } = useSettings();
  const { estimates, saveEstimate, deleteEstimate } = useEstimates();
  const [activeTab, setActiveTab] = useState('mowing');

  const currentTabIndex = TABS.findIndex(t => t.id === activeTab);

  const handleSave = (data) => {
    saveEstimate(data);
  };

  const renderTab = () => {
    switch (activeTab) {
      case 'mowing': return <MowingCalc settings={settings} onSave={handleSave} />;
      case 'mulch': return <MulchCalc settings={settings} onSave={handleSave} />;
      case 'pinestraw': return <PineStrawCalc settings={settings} onSave={handleSave} />;
      case 'sod': return <SodCalc settings={settings} onSave={handleSave} />;
      case 'edging': return <BedEdgingCalc settings={settings} onSave={handleSave} />;
      case 'seeding': return <SeedingCalc settings={settings} onSave={handleSave} />;
      case 'project': return <ProjectCalc settings={settings} onSave={handleSave} />;
      case 'scope': return <ScopeGenerator onSave={handleSave} />;
      case 'materials': return <MaterialSheet />;
      case 'saved': return <SavedEstimates estimates={estimates} onDelete={deleteEstimate} />;
      case 'settings': return <Settings settings={settings} updateSettings={updateSettings} />;
      default: return null;
    }
  };

  return (
    <div className="app">
      {/* Header */}
      <header className="header">
        <div className="header-inner">
          <div className="header-brand">
            <span className="header-logo">🌿</span>
            <span className="header-title">GreenPrice</span>
          </div>
          {estimates.length > 0 && (
            <div className="header-badge" onClick={() => setActiveTab('saved')}>
              {estimates.length} saved
            </div>
          )}
        </div>
        {/* Tab scroll row */}
        <div className="tab-scroll">
          {TABS.map(tab => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                className={`tab-pill ${activeTab === tab.id ? 'tab-pill--active' : ''}`}
                onClick={() => setActiveTab(tab.id)}
              >
                <Icon size={13} />
                <span>{tab.shortLabel}</span>
              </button>
            );
          })}
        </div>
      </header>

      {/* Content */}
      <main className="main">
        {renderTab()}
      </main>

      {/* Bottom nav arrows */}
      <nav className="bottom-nav">
        <button
          className="nav-arrow"
          onClick={() => setActiveTab(TABS[Math.max(0, currentTabIndex - 1)].id)}
          disabled={currentTabIndex === 0}
        >
          <ChevronLeft size={20} />
        </button>
        <span className="nav-current">{TABS[currentTabIndex]?.label}</span>
        <button
          className="nav-arrow"
          onClick={() => setActiveTab(TABS[Math.min(TABS.length - 1, currentTabIndex + 1)].id)}
          disabled={currentTabIndex === TABS.length - 1}
        >
          <ChevronRight size={20} />
        </button>
      </nav>
    </div>
  );
}
