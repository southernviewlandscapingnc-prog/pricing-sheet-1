import { useState, useEffect } from 'react';

export const DEFAULT_SETTINGS = {
  // Mowing tiers: [{maxSqft, price}]
  mowingTiers: [
    { maxSqft: 5000, price: 45 },
    { maxSqft: 10000, price: 65 },
    { maxSqft: 15000, price: 85 },
    { maxSqft: 20000, price: 110 },
    { maxSqft: 30000, price: 145 },
    { maxSqft: 999999, price: 180 },
  ],
  mulchPerCubicYard: 85,
  pinestrawPerBale: 7.5,
  sodPerSqft: 1.25,
  bedEdgingPerLinearFoot: 1.75,
  seedingPerSqft: 0.12,
  laborRatePerHour: 55,
  equipmentCostPerHour: 15,
  defaultProfitMargin: 30,
  minimumServicePrice: 45,
  firstCutSurchargePercent: 10,
};

export const DEFAULT_ESTIMATES = [];

export function useSettings() {
  const [settings, setSettings] = useState(() => {
    try {
      const saved = localStorage.getItem('gp_settings');
      return saved ? { ...DEFAULT_SETTINGS, ...JSON.parse(saved) } : DEFAULT_SETTINGS;
    } catch {
      return DEFAULT_SETTINGS;
    }
  });

  useEffect(() => {
    localStorage.setItem('gp_settings', JSON.stringify(settings));
  }, [settings]);

  const updateSettings = (updates) => {
    setSettings(prev => ({ ...prev, ...updates }));
  };

  return { settings, updateSettings, setSettings };
}

export function useEstimates() {
  const [estimates, setEstimates] = useState(() => {
    try {
      const saved = localStorage.getItem('gp_estimates');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem('gp_estimates', JSON.stringify(estimates));
  }, [estimates]);

  const saveEstimate = (estimate) => {
    const id = Date.now().toString();
    const newEstimate = { ...estimate, id, createdAt: new Date().toISOString() };
    setEstimates(prev => [newEstimate, ...prev]);
    return id;
  };

  const deleteEstimate = (id) => {
    setEstimates(prev => prev.filter(e => e.id !== id));
  };

  return { estimates, saveEstimate, deleteEstimate };
}
