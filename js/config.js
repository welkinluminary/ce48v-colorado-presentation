window.PRESENTATION_CONFIG = {
  // Harita üzerindeki yanıp sönen noktalar (0-1000 koordinatları)
  mapMarkers: [
    { id: 'powell',   label: 'Lake Powell (P3490)', x: 505, y: 385, color: '#22D3EE' },
    { id: 'lees',     label: 'Lees Ferry',          x: 472, y: 440, color: '#FACC15' },
    { id: 'mead',     label: 'Lake Mead (M1000)',   x: 285, y: 520, color: '#F97316' },
    { id: 'imperial', label: 'Imperial Valley',     x: 255, y: 865, color: '#A78BFA' },
    { id: 'delta',    label: 'Colorado Delta (MX)', x: 225, y: 940, color: '#EF4444' }
  ],

  // Her slayt için konuşmacı ve haritanın Prezi zoom hedefi
  slides: [
    { q: 'COVER', speaker: 'Group 4',   title: 'Cover & Remote',         camera: { scale: 1.06, tx: 14, ty: 0,   dim: 0.25 }, focus: ['powell', 'mead'] },
    { q: 'Q1a–b', speaker: 'Hazal',     title: 'CRB Crisis (~25%)',      camera: { scale: 1.85, tx: 18, ty: 8,   dim: 0.62 }, focus: ['powell', 'mead'] },
    { q: 'Q1c–d', speaker: 'Hazal',     title: '2000–2022 & Decision',   camera: { scale: 2.35, tx: 34, ty: -4,  dim: 0.72 }, focus: ['mead'] },
    { q: 'Q2a–d', speaker: 'Hazal',     title: 'XLRM & R-R-V',           camera: { scale: 1.45, tx: 10, ty: 4,   dim: 0.78 }, focus: ['powell', 'lees', 'mead'] },
    { q: 'Q2b',   speaker: 'Hazal',     title: 'Lake Mead Simulator',    camera: { scale: 2.60, tx: 38, ty: -6,  dim: 0.80 }, focus: ['mead'] },
    { q: 'Q3a',   speaker: 'Sema',      title: 'M ≠ Robustness',         camera: { scale: 1.60, tx: 15, ty: 0,   dim: 0.82 }, focus: ['powell', 'mead'] },
    { q: 'Q3b',   speaker: 'Sema',      title: '463 → 4 Filtering',      camera: { scale: 1.35, tx: 5,  ty: -5,  dim: 0.86 }, focus: ['mead'] },
    { q: 'Q4a–b', speaker: 'Sema',      title: 'Trade-offs & Synergies', camera: { scale: 1.90, tx: 22, ty: 2,   dim: 0.84 }, focus: ['powell', 'mead'] },
    { q: 'Q4c',   speaker: 'Sema',      title: 'Wicked Problem',         camera: { scale: 1.30, tx: 8,  ty: 2,   dim: 0.78 }, focus: ['powell', 'lees', 'mead'] },
    { q: 'Q5',    speaker: 'Enes',      title: '500 cLHS SOWs & Gaps',   camera: { scale: 2.10, tx: 28, ty: -30, dim: 0.82 }, focus: ['lees', 'imperial'] },
    { q: 'Q6',    speaker: 'Enes',      title: 'Stakeholders Gap',       camera: { scale: 2.55, tx: 36, ty: -42, dim: 0.76 }, focus: ['delta', 'imperial'] },
    { q: 'Q7', speaker: 'Deniz Ada', title: 'Same engineering toolbox', camera: { scale: 1, tx: 0, ty: 0, dim: 0.86 }, focus: [] },
    { q: 'Q7', speaker: 'Deniz Ada', title: 'Our Pareto front', camera: { scale: 1, tx: 0, ty: 0, dim: 0.86 }, focus: [] },
    { q: 'Q7', speaker: 'Deniz Ada', title: 'Tutorial 6', camera: { scale: 1, tx: 0, ty: 0, dim: 0.86 }, focus: [] },
    { q: 'Q7', speaker: 'Deniz Ada', title: 'Cross-paper comparison', camera: { scale: 1, tx: 0, ty: 0, dim: 0.86 }, focus: [] },
    { q: 'Q8', speaker: 'Deniz Ada', title: 'Critical assessment', camera: { scale: 1, tx: 0, ty: 0, dim: 0.86 }, focus: [] },
    { q: 'Q9', speaker: 'Deniz Ada', title: 'Missing fourth step', camera: { scale: 1, tx: 0, ty: 0, dim: 0.86 }, focus: [] },
    { q: 'Q9', speaker: 'Deniz Ada', title: 'Proposed extensions', camera: { scale: 1, tx: 0, ty: 0, dim: 0.86 }, focus: [] },
    { q: 'Q10', speaker: 'Deniz Ada', title: 'Main engineering lesson', camera: { scale: 1, tx: 0, ty: 0, dim: 0.86 }, focus: [] }
  ],

  // Lake Mead Simülatörü — Makale Fig. 7 & 8'deki 4 finalist politika
  policies: [
    { id: 'ID 402', role: 'Storage-First (UB)',   color: '#A855F7', tiers: [{ elev: 1035, vol: 2000 }] },
    { id: 'ID 256', role: 'Balanced Compromise',  color: '#38BDF8', tiers: [{ elev: 1025, vol: 1925 }] },
    { id: 'ID 177', role: '4-Tier Knee-Point',    color: '#10B981', tiers: [
        { elev: 1025, vol: 1550 }, { elev: 955, vol: 1600 },
        { elev: 925,  vol: 1750 }, { elev: 900, vol: 1775 }
      ] },
    { id: 'ID 364', role: 'Low Avg Shortage (LB)',color: '#F97316', tiers: [{ elev: 1035, vol: 1050 }] }
  ]
};