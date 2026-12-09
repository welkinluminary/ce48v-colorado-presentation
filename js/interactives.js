/* 4 CANLI İNTERAKTİF MODÜL: NASA Perde, Lake Mead Simülatörü, 463→4 PC Eleme, 500 SOW */
window.Interactives = (function () {
  const CFG = window.PRESENTATION_CONFIG;

  // --- 1. NASA 2000 vs 2022 SÜRGÜLÜ PERDE (SLIDE 3) ---
  function setCurtain(val) {
    const range = document.getElementById('curtain-range');
    const after = document.getElementById('curtain-after');
    const line  = document.getElementById('curtain-line');
    if (!range) return;
    range.value = val;
    after.style.clipPath = `inset(0 0 0 ${val}%)`;
    line.style.left = `${val}%`;
  }

  // --- 2. LAKE MEAD SU SEVİYESİ SİMÜLATÖRÜ (SLIDE 5) ---
  function getCutback(policy, elev) {
    let cut = 0;
    policy.tiers.forEach(t => { if (elev <= t.elev) cut = t.vol; });
    return cut;
  }

  function setMeadElevation(elev) {
    const slider = document.getElementById('mead-slider');
    if (!slider) return;
    slider.value = elev;
    document.getElementById('mead-elev-val').textContent = `${Number(elev).toLocaleString()} ft`;

    const pct = Math.max(4, Math.min(98, ((elev - 895) / (1100 - 895)) * 100));
    document.getElementById('mead-water').style.height = `${pct}%`;

    const badge = document.getElementById('mead-status-badge');
    if (elev > 1035) { badge.className = 'badge-yes'; badge.textContent = 'NORMAL OPERATION'; }
    else if (elev > 1000) { badge.className = 'badge-mid'; badge.textContent = 'SHORTAGE TIERS ACTIVE'; }
    else { badge.className = 'badge-no'; badge.textContent = 'CRITICAL: BELOW M1000!'; }

    const wrap = document.getElementById('policy-bars');
    wrap.innerHTML = CFG.policies.map(p => {
      const cut = getCutback(p, elev);
      const w = (cut / 2200) * 100;
      return `
        <div class="policy-row">
          <div class="policy-row-head">
            <span><strong class="mono" style="color:${p.color}">${p.id}</strong> · <span style="color:var(--text-muted);font-size:12px">${p.role}</span></span>
            <strong class="mono" style="color:${cut > 0 ? p.color : '#64748B'}">${cut > 0 ? '-' + cut.toLocaleString() + ' KAF' : '0 KAF'}</strong>
          </div>
          <div class="policy-bar-bg"><div class="policy-bar-fill" style="width:${w}%; background:${p.color}"></div></div>
        </div>`;
    }).join('');
  }

  // --- 3. CANLI 463 → 14 → 9 → 4 PARALEL KOORDİNAT ELEMESİ (SLIDE 7) ---
  const pcAxes = ['sat.M1000', 'sat.P3490', 'sat.LB.Avg', 'LB.Max (Maximin)', 'Regret'];
  let pcData = [];
  function generatePcData() {
    // Tekrarlanabilir yapay veri: 4 finalist + 5 uzlaşma + 5 Maximin tuzağı + 70 arka plan çizgisi (463'ü temsil eder)
    const finalists = [
      { id: '402', group: 'final', color: '#A855F7', v: [0.10, 0.14, 0.30, 0.48, 0.15] },
      { id: '256', group: 'final', color: '#38BDF8', v: [0.18, 0.22, 0.25, 0.44, 0.24] },
      { id: '177', group: 'final', color: '#10B981', v: [0.24, 0.28, 0.20, 0.36, 0.28] },
      { id: '364', group: 'final', color: '#F97316', v: [0.30, 0.34, 0.12, 0.24, 0.34] }
    ];
    const safe9 = Array.from({ length: 5 }, (_, i) => ({
      group: 'safe9', color: '#38BDF8',
      v: [0.16 + i * 0.03, 0.20 + i * 0.02, 0.18 + i * 0.03, 0.32 + i * 0.05, 0.35 + i * 0.04]
    }));
    const trap5 = Array.from({ length: 5 }, (_, i) => ({
      group: 'trap', color: '#EF4444',
      v: [0.14 + i * 0.03, 0.18 + i * 0.03, 0.15 + i * 0.03, 0.84 + i * 0.03, 0.72 + i * 0.04]
    }));
    const rest = Array.from({ length: 75 }, (_, i) => ({
      group: 'rest', color: 'rgba(148,163,184,0.22)',
      v: [((i * 37) % 100) / 100, ((i * 53) % 100) / 100, ((i * 29) % 100) / 100, ((i * 71) % 100) / 100, ((i * 43) % 100) / 100]
    }));
    pcData = [...rest, ...safe9, ...trap5, ...finalists];
  }

  function setPcPhase(phase) {
    const canvas = document.getElementById('pc-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const W = 760, H = 285; if(canvas.width!==W*3||canvas.height!==H*3){canvas.width=W*3;canvas.height=H*3;} ctx.setTransform(3,0,0,3,0,0);
    const padX = 56, padY = 34, usableW = W - padX * 2, usableH = H - padY * 2;

    document.querySelectorAll('#pc-phase-btns .phase-btn').forEach(b =>
      b.classList.toggle('active', Number(b.dataset.phase) === Number(phase))
    );

    ctx.clearRect(0, 0, W, H);

    // Çizgileri çiz
    pcData.forEach(p => {
      let show = false, stroke = p.color, width = 1.2, alpha = 0.35;
      if (phase === 0) { show = true; stroke = p.group === 'rest' ? '#64748B' : '#38BDF8'; alpha = 0.28; }
      if (phase === 1 && p.group !== 'rest') { show = true; stroke = '#22D3EE'; width = 2.2; alpha = 0.85; }
      if (phase === 2 && p.group !== 'rest') {
        show = true;
        stroke = p.group === 'trap' ? '#EF4444' : 'rgba(56,189,248,0.45)';
        width = p.group === 'trap' ? 3.2 : 1.8; alpha = 1;
      }
      if (phase === 3 && (p.group === 'safe9' || p.group === 'final')) { show = true; stroke = '#10B981'; width = 2.2; alpha = 0.85; }
      if (phase === 4 && p.group === 'final') { show = true; stroke = p.color; width = 3.2; alpha = 1; }
      if (!show) return;

      ctx.save();
      ctx.globalAlpha = alpha; ctx.strokeStyle = stroke; ctx.lineWidth = width;
      ctx.beginPath();
      p.v.forEach((val, i) => {
        const x = padX + (usableW / (pcAxes.length - 1)) * i;
        const y = padY + usableH * (1 - val); // Aşağı yön = daha iyi (0 tabanda, 1 tepede)
        if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      });
      ctx.stroke();
      ctx.restore();
    });

    // Dikey Eksenler
    pcAxes.forEach((label, i) => {
      const x = padX + (usableW / (pcAxes.length - 1)) * i;
      ctx.strokeStyle = 'rgba(226,232,240,0.45)'; ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.moveTo(x, padY); ctx.lineTo(x, H - padY); ctx.stroke();
      ctx.fillStyle = '#E2E8F0'; ctx.font = '600 12px "JetBrains Mono", monospace'; ctx.textAlign = 'center';
      ctx.fillText(label, x, 18);
    });
    ctx.fillStyle = '#10B981'; ctx.font = '600 11px "JetBrains Mono", monospace'; ctx.textAlign = 'left';
    ctx.fillText('▼ LOWER = BETTER PERFORMANCE', padX, H - 8);

    // Phase 2'de Maximin Felaket Elipsi
    if (phase === 2) {
      const xTrap = padX + (usableW / (pcAxes.length - 1)) * 3;
      ctx.save();
      ctx.strokeStyle = '#EF4444'; ctx.lineWidth = 3; ctx.setLineDash([7, 5]);
      ctx.beginPath(); ctx.ellipse(xTrap, padY + 26, 42, 22, 0, 0, Math.PI * 2); ctx.stroke();
      ctx.fillStyle = '#FCA5A5'; ctx.font = '700 11px "JetBrains Mono", monospace'; ctx.textAlign = 'center';
      ctx.fillText('5 POLICIES > 3,000 KAF!', xTrap, padY + 62);
      ctx.restore();
    }

    const meta = [
      { badge: '463 Policies', cls: 'badge-yes', text: '<strong>All Borg MOEA policies:</strong> 463 nondominated rules before robustness filtering.' },
      { badge: '14 "Robust"',  cls: 'badge-yes', text: '<strong>Phase 1 (Satisficing ≥ 0.7):</strong> 14 shortlisted by the initial satisficing criteria.' },
      { badge: '5 TRAP!',      cls: 'badge-no',  text: '<strong>Phase 2 (Maximin 100th pct):</strong> 5 of the 14 hide 3,000–3,700 KAF single-year disasters!' },
      { badge: '9 Survivors',  cls: 'badge-yes', text: '<strong>Brushed LB.Max &lt; 2,500 KAF:</strong> Catastrophic policies eliminated; 9 robust policies remain.' },
      { badge: '4 Finalists',  cls: 'badge-yes', text: '<strong>Regret Finalists:</strong> ID 402 (purple), ID 256 (blue), ID 177 (green 4-tier), ID 364 (orange).' }
    ][phase];
    const b = document.getElementById('pc-count-badge');
    b.className = meta.cls; b.textContent = meta.badge;
    document.getElementById('pc-caption').innerHTML = meta.text;
  }

  // --- 4. 500 cLHS SOW ANİMASYONU (500'E ULAŞINCA SABİT KALIR, BAŞA SARMAZ) ---
  let sowPlayed=false,sowTimer=null,sowPaused=false,sowSpeed=1,sowCount=0,sowLast=0,sowCredit=0;
  // Stratified schematic points, NOT the article's actual conditioned sample.
  function permutation(n,seed){let a=Array.from({length:n},(_,i)=>i),v=seed;for(let i=n-1;i>0;i--){v=(1664525*v+1013904223)>>>0;const j=v%(i+1);[a[i],a[j]]=[a[j],a[i]];}return a;}
  const perm=permutation(500,47), colors=permutation(500,129), order=permutation(500,813);
  const sowPoints=order.map(i=>({x:(i+.5)/500,y:(perm[i]+.5)/500,elev:(colors[i]+.5)/500}));
  function drawSow(){const canvas=document.getElementById('sow-canvas');if(!canvas)return;const ctx=canvas.getContext('2d'),W=540,H=270,pad=44;if(canvas.width!==W*3||canvas.height!==H*3){canvas.width=W*3;canvas.height=H*3;}ctx.setTransform(3,0,0,3,0,0);
    ctx.clearRect(0,0,W,H);ctx.strokeStyle='rgba(148,163,184,0.22)';ctx.lineWidth=1;
    for(let g=0;g<=5;g++){const gx=pad+(W-pad*2)*g/5,gy=pad+(H-pad*2)*g/5;ctx.beginPath();ctx.moveTo(gx,pad);ctx.lineTo(gx,H-pad);ctx.stroke();ctx.beginPath();ctx.moveTo(pad,gy);ctx.lineTo(W-pad,gy);ctx.stroke();}
    ctx.fillStyle='#94A3B8';ctx.font='11px monospace';ctx.fillText('drier',pad,H-12);ctx.fillText('wetter',W-pad-42,H-12);ctx.fillText('6.0 MAF',1,pad+6);ctx.fillText('4.2 MAF',1,H-pad);
    for(let k=0;k<sowCount;k++){const p=sowPoints[k];ctx.fillStyle=p.elev<.33?'#F97316':p.elev<.66?'#FACC15':'#22D3EE';ctx.beginPath();ctx.arc(pad+p.x*(W-pad*2),H-pad-p.y*(H-pad*2),2.9,0,Math.PI*2);ctx.fill();}document.getElementById('sow-counter').textContent=`${sowCount} / 500 SOWs`;}
  function sowStep(t){if(sowPaused)return;const dt=sowLast?Math.min(t-sowLast,100):0;sowLast=t;sowCredit+=dt*.045*sowSpeed;const n=Math.floor(sowCredit);sowCredit-=n;sowCount=Math.min(500,sowCount+n);drawSow();if(sowCount<500)sowTimer=requestAnimationFrame(sowStep);else sowTimer=null;}
  function playSowAnimation(){if(sowTimer)cancelAnimationFrame(sowTimer);sowCount=0;sowLast=0;sowCredit=0;sowPaused=false;sowPlayed=true;drawSow();sowTimer=requestAnimationFrame(sowStep);}
  function pauseSow(){sowPaused=true;if(sowTimer)cancelAnimationFrame(sowTimer);sowTimer=null;}
  function resumeSow(){if(sowCount>=500||!sowPaused)return;sowPaused=false;sowLast=0;sowTimer=requestAnimationFrame(sowStep);}
  function setSowSpeed(v){sowSpeed=Math.max(.25,Math.min(3,Number(v)||1));}

  function initAll() {
    generatePcData();
    const cr = document.getElementById('curtain-range');
    if (cr) cr.addEventListener('input', e => setCurtain(e.target.value));
    const ms = document.getElementById('mead-slider');
    if (ms) { ms.addEventListener('input', e => setMeadElevation(Number(e.target.value))); setMeadElevation(1045); }
    document.querySelectorAll('#pc-phase-btns .phase-btn').forEach(btn => {
      btn.addEventListener('click', () => setPcPhase(Number(btn.dataset.phase)));
    });
    setPcPhase(0);
    const rep = document.getElementById('sow-replay-btn');
    if (rep) rep.addEventListener('click', playSowAnimation);
  }

  return {
    initAll,
    setCurtain,
    setMeadElevation,
    setPcPhase,
    sowState:()=>({count:sowCount,paused:sowPaused,speed:sowSpeed}), setSowCount:(n)=>{pauseSow();sowCount=Math.max(0,Math.min(500,+n||0));drawSow();},
    playSowOnce: () => { if (!sowPlayed) playSowAnimation(); },
    replaySow: playSowAnimation, pauseSow, resumeSow, setSowSpeed
  };
})();