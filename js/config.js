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
};/* V3: source map uses natural image coordinates (normalized to 1000). The river trace is approximate, hand-aligned to the map image. */
(()=>{const c=window.PRESENTATION_CONFIG;const point=(id,label,x,y,color='#22D3EE')=>({id,label,x:1000*x/679,y:1000*y/800,color});c.mapMarkers=[point('snow','Rocky Mountains',558,217),point('powell','Lake Powell',342,396),point('lees','Lees Ferry',305,427,'#e7c068'),point('mead','Lake Mead',190,464),point('vegas','Las Vegas',155,459,'#e7c068'),point('phoenix','Phoenix',291,623,'#e7c068'),point('imperial','Imperial Valley',145,661,'#e7c068'),point('delta','Colorado River Delta',149,709),point('la','Los Angeles',8,575,'#e7c068'),point('sandiego','San Diego',51,656,'#e7c068')];const qPts=[[520,242],[443,282],[369,352],[312,415],[260,458],[176,467],[183,537],[182,593],[169,642],[146,722]];c.mapMarkers.push(...qPts.map((p,i)=>({...point('q'+(i+1),'Q'+(i+1),p[0],p[1]),question:true})));let old=c.slides;const meta=(q,speaker,title)=>({q,speaker,title});c.slides=[...old.slice(0,5),meta('Q3','Sema','Same score, different risk'),meta('Q3','Sema','Three lenses'),meta('Q3','Sema','Phase 1'),meta('Q3','Sema','Hidden risk'),meta('Q4','Sema','Four policies'),meta('Q4','Sema','Wickedness'),...old.slice(9)];c.slides.forEach(m=>{const q=m.q.match(/Q(\d+)/);m.focus=q?['q'+q[1]]:[]});c.basinStations=[{id:'snow',label:'Rocky Mountains',x:970,y:375},{id:'powell',label:'Lake Powell',x:643,y:508},{id:'mead',label:'Lake Mead',x:426,y:538},{id:'canyon',label:'Grand Canyon',x:530,y:548},{id:'cities',label:'Cities and farms',x:332,y:703},{id:'delta',label:'Gulf of California',x:393,y:785},{id:'usa',label:'US map',x:1148,y:79}];c.polls={before:{question:'Are the two policies equally robust?',options:[['A','Policy A'],['B','Policy B'],['equal','Equally robust']]},after:{question:'After the reveal, which would you trust?',options:[['A','Policy A'],['B','Policy B'],['equal','Equally robust']]},tradeoff:{question:'Which priority matters most?',options:[['storage','Protect storage'],['shortage','Lower average shortage'],['balance','Compromise']]}};})();

// Geographic region labels are separate from narrative Q-stops.
PRESENTATION_CONFIG.mapMarkers.push({id:'upper-basin',label:'Upper Basin',x:490,y:205,color:'#46d8e6',region:true},{id:'lower-basin',label:'Lower Basin',x:460,y:700,color:'#f1bd70',region:true});

PRESENTATION_CONFIG.polls.before={question:'Both policies meet the 600 KAF target in 8 of 10 futures. Which would you trust?',options:[['A','Policy A'],['B','Policy B'],['equal','Not enough information']]};
PRESENTATION_CONFIG.polls.after={question:'After the reveal, which policy would you trust?' ,options:[['A','Policy A'],['B','Policy B'],['equal','No preference']]};

// Final polish: shared question wording (adapted from Document Analysis).
PRESENTATION_CONFIG.questions=["What is the case study and engineering decision problem?", "How can the problem be framed using XLRM?", "How is performance measured and robustness assessed?", "What trade-offs exist, and why is this a wicked problem?", "How is uncertainty represented, and what is missing?", "Which stakeholders are represented, and how?", "How does the study connect to CE48V methods?", "Is the analysis sufficient to support a real-world decision?", "How could the study be improved or extended?", "What is the main engineering lesson?"];
PRESENTATION_CONFIG.questionTopics=["Case study and decision", "XLRM problem framing", "Performance and robustness", "Trade-offs and wickedness", "Uncertainty", "Stakeholder representation", "CE48V course connections", "Decision relevance", "Proposed improvements", "Main engineering lesson"];
PRESENTATION_CONFIG.slides.splice(5,0,{q:"Q3",speaker:"Sema",title:"What does robust actually mean?",focus:["q3"]});
PRESENTATION_CONFIG.slides.forEach(m=>{let n=Number(m.q.match(/Q(\d+)/)?.[1]);m.questionNumber=n||0;m.questionText=n?PRESENTATION_CONFIG.questions[n-1]:"Welcome to the presentation";});

// V4.2.1: photo is a separate slide after both drought reveals.
PRESENTATION_CONFIG.slides.splice(3,0,{q:"Q1",speaker:"Hazal",title:"I’ve actually been there",focus:["q1","mead"],questionNumber:1,questionText:PRESENTATION_CONFIG.questions[0]});

// V4.3: local application is a Q9 extension, not a new assessment question.
PRESENTATION_CONFIG.slides.splice(PRESENTATION_CONFIG.slides.length-1,0,{q:'Q9',speaker:'Deniz Ada',title:'From Colorado to Türkiye',focus:['q9'],questionNumber:9,questionText:PRESENTATION_CONFIG.questions[8]});
