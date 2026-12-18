/* ==========================================================
   Engineering Portfolio script (vanilla JS)
   1 Content data  2 Helpers  3 Projects grid + filters
   4 Project modal  5 Gallery  6 Lightbox  7 Nav + fade-in
   Media lists come from media-manifest.js (run build-manifest.js
   after adding files). Edit SECTION 1 to change text.
   ========================================================== */

/* ---------- 1. CONTENT DATA ---------- */
const MEDIA = window.MEDIA || {};
const F = {
  cooling: '01_Cooling_Tower_Grad_Project', solar: '02_Solar_PV_100kW_Research',
  supply: '03_Power_Supply_5V', avo: '04_Avometer_Arduino_LCD', matlab: '05_Advanced_Materials_MATLAB',
  proto: '01_ROV_Prototype_2025', giulietta: '02_ROV_Giulietta_2025', aurora: '03_ROV_2026',
  crane: '04_Crane_Entry_Project', batch: '05_Batch_2025_Training',
  damanhour: '01_Damanhour_Competition', grc: '02_GRC_Competitions', students: '03_Student_Training',
  mercedes: '01_Mercedes_Benz_India', cnc: '02_KIET_CNC_3D_Printing', emob: '03_KIET_E_Mobility',
  kpower: '04_KIET_Power_Systems', daba: '05_El_Daba_Electricity', petrobel: '06_PetroBel_Round_1'
};

/* Filter categories (by engineering discipline) */
const CATS = {
  thermal: 'Thermal & Energy',
  marine: 'Marine / ROV & Mechanical',
  ev: 'EV, Auto & Electronics',
  lead: 'Leadership & STEM'
};

/* thumb: [folder key, filename fragment]. media: folder key for the modal gallery. */
const PROJECTS = [
  {
    cat: 'marine', kind: 'Competition 2026', folder: F.aurora, thumb: [F.aurora, '5.24.59 AM (3)'],
    title: 'Aurora ROV (MATE ROV 2026)',
    role: 'Chief of The ROV Mechanical Team | Alexandria University Robotics (AUR)',
    summary: '8-thruster, 6-DOF competition ROV with a redesigned HDPE frame. 3rd in Egypt.',
    overview: 'Aurora is the 2026 evolution of our competition ROV. As Chief of The ROV Mechanical Team I led the redesign: the frame moved from PVC to high-density polyethylene (HDPE) and the geometry was reworked for the new mission tasks, with 8 thrusters giving full 6-DOF control. I supervised and helped build and assemble every subsystem. Competed at MATE ROV Egypt, 23-25 April 2026, AASTMT main campus, Alexandria.',
    tags: ['SolidWorks', 'HDPE Fabrication', 'Thruster Layout', 'Pneumatic Grippers', 'Team Leadership'],
    stats: [['3rd', 'Egypt, MATE ROV 2026'], ['8', 'Thrusters'], ['6 DOF', 'Full motion control'], ['HDPE', 'Frame material (was PVC)']]
  },
  {
    cat: 'marine', kind: 'Competition 2025', folder: F.giulietta, thumb: [F.giulietta, 'pool-3'],
    title: 'Giulietta ROV (MATE ROV 2025)',
    role: 'Mechanical Design | Alexandria University Robotics (AUR)',
    summary: '6-thruster, 5-DOF ROV. 2nd in Egypt and 8th internationally (Michigan, USA).',
    overview: 'Giulietta was our 2025 competition vehicle. I designed the structural frame, the pneumatic grippers and the thruster mounting system. The grippers are parallel-jaw units driven by compact pneumatic cylinders through a solenoid valve manifold, with buoyancy foam and waterproof camera housings completing the build.',
    tags: ['SolidWorks', 'Pneumatic Grippers', 'Frame Design', 'Thruster Mounting', 'Waterproof Housings'],
    stats: [['2nd', 'Egypt, 2025'], ['8th', 'International, Michigan USA'], ['6', 'Thrusters'], ['5 DOF', 'Motion control']]
  },
  {
    cat: 'thermal', kind: 'Research', folder: F.solar, thumb: [F.solar, '4.44.15 AM.jpeg'],
    title: '100.8 kW Grid-Connected Solar PV System',
    role: 'Undergraduate Research | Supervised by Dr. Kareem M. AboRas',
    summary: 'Verified 100.8 kW three-phase grid-tied PV inverter baseline in MATLAB/Simulink. Paper targeted for 2027.',
    overview: 'Ongoing research supervised by <a href="https://www.researchgate.net/profile/Kareem-Aboras" target="_blank" rel="noopener noreferrer">Dr. Kareem M. AboRas</a>. The model is a 100.8 kW (18S x 8P) grid-tied PV plant with a boost converter and MPPT, three-phase inverter with dq current control, LCL filter and 400 V / 11 kV transformer. It tracks the maximum power point at 99.81%, with PF = 0.9998, THDi = 0.45% (within IEEE 519/1547) and 96.20% DC-to-MV efficiency. Next steps: fuzzy variable-step MPPT, active LCL damping and weak-grid PLL stability. This work grew out of my KIET Power & Energy Systems training, which was the seed of the paper we are preparing for publication.',
    tags: ['MATLAB R2022b', 'Simulink', 'MPPT', 'LCL Filter', 'dq Control', 'IEEE 519/1547'],
    stats: [['100.8 kW', '18S x 8P array'], ['99.81%', 'MPP tracking'], ['0.45%', 'Grid current THDi'], ['96.20%', 'DC-to-MV efficiency']]
  },
  {
    cat: 'thermal', kind: 'Graduation Project', folder: F.cooling, thumb: [F.cooling, '8.09.43 PM'],
    title: 'Wet Cooling Tower Engineering Design',
    role: 'Graduation Project | Alexandria University',
    summary: 'Thermal sizing, heat and mass transfer analysis and a full 3D SolidWorks assembly.',
    overview: 'Mechanical and thermal design of a wet cooling tower: sizing from the thermal load, heat and mass transfer analysis through the fill, water and air flow requirements, and a complete SolidWorks assembly (tower with top fan, spray nozzles, fill, pumps, piping and basin) with multi-view engineering drawings. Detailed design numbers will be added when the calculations are finalized.',
    tags: ['Heat & Mass Transfer', 'Thermal Sizing', 'SolidWorks', 'Engineering Drawings', 'Thermal-Fluids'],
    stats: [['Wet CT', 'Tower type'], ['3D CAD', 'Full assembly + drawings']]
  },
  {
    cat: 'ev', kind: 'Training 2026', folder: F.mercedes, thumb: [F.mercedes, '1.10.55 PM.jpeg'],
    title: 'Mercedes-Benz India Training',
    role: 'KIET University & Mercedes-Benz India | Greater Noida, India | July 2026 (3 weeks)',
    summary: 'Engine and gearbox disassembly/reassembly and diagnostics on real Mercedes-Benz powertrains.',
    overview: 'Three weeks of on-site training: full disassembly and reassembly of the M264 engine and the 7G-Tronic 7-speed automatic gearbox, plus fault diagnosis on an E 250 CDI using XENTRY / WIS.',
    tags: ['M264 Engine', '7G-Tronic Gearbox', 'XENTRY / WIS', 'Diagnostics', 'Automotive Systems'],
    stats: [['3 wks', 'On-site, India'], ['M264', 'Engine rebuild'], ['7G-Tronic', '7-speed gearbox']]
  },
  {
    cat: 'thermal', kind: 'Training 2025-2026', folder: F.petrobel, thumb: [F.petrobel, '1.14.00 PM.jpeg'],
    title: 'PetroBel Field Training (3 Rounds)',
    role: 'Belayim Petroleum Company (PetroBel) | Egypt',
    summary: 'Three field rounds across Belayim and Abu Madi: mechanical, electrical, and drilling-rig exposure.',
    overview: '<b>Belayim, 26/07-01/08/2025 (Mechanical track, 56 h, Excellent):</b> gas liquefaction plants, loading and distribution stations; pumps, heaters, heat exchangers and turbines.<br><b>Abu Madi, 09/08-15/08/2025 (Electrical track, 56 h, Excellent):</b> power generation plants and distribution stations; generators, motors and measurement instruments.<br><b>Belayim, 05/09-11/09/2026 (Multidisciplinary):</b> 2 days electrical, 2 days mechanical and 2 days petroleum rig and drilling engineering.',
    tags: ['Pumps & Turbines', 'Heat Exchangers', 'Power Generation', 'Gas Processing', 'Drilling Rigs'],
    stats: [['3', 'Field rounds'], ['56 h', 'Per 2025 round'], ['Excellent', 'Evaluation (2025)']]
  },
  {
    cat: 'lead', kind: 'Competition 2026', folder: F.damanhour, thumb: [F.damanhour, '5.34.32 AM'],
    title: 'El Behira Robo & Coding Competition',
    role: 'Head of the Judges Committee & Lead Mentor | February 2026',
    summary: 'Mentored two teams to 1st and 2nd place among 50+ teams while heading the judging committee.',
    overview: 'The competition was STEM.org accredited and supported by the Ministry of Communications and Information Technology. My two teams placed first and second: the +12 category with a Smart Recycling Sorting Bin (Arduino and sensors sorting metal, organic, paper and plastic) and the under-12 category with a touchless Smart Water-Saving Faucet (ultrasonic proximity sensing).',
    tags: ['Arduino', 'Sensors', 'Mentoring', 'Judging', 'STEM Education'],
    stats: [['1st & 2nd', 'Among 50+ teams'], ['Head', 'Judges Committee']]
  },
  {
    cat: 'lead', kind: 'Academy', folder: F.students, thumb: [F.students, '6.30.22 AM'],
    title: 'Robotics Academy (Founder & Lead Instructor)',
    role: 'Robotics Academy | El Behira | 2025 - Present',
    summary: 'Founded and run an academy teaching real engineering to 100+ students aged 10-18.',
    overview: 'I teach Arduino, electronics, C/C++ programming, mechanical prototyping and competition preparation, and every level ends with a hands-on capstone project. Students go on to compete regionally and internationally.',
    tags: ['Arduino', 'Electronics', 'C/C++', 'Prototyping', 'Curriculum Design'],
    stats: [['100+', 'Students taught'], ['10-18', 'Age range'], ['2025+', 'Running since']]
  },
  {
    cat: 'thermal', kind: 'Training 2026', folder: F.kpower, thumb: [F.kpower, '1.26.57 PM'],
    title: 'Power & Energy Systems Training (KIET)',
    role: 'KIET University | Greater Noida, India | August 2026 (1 week)',
    summary: 'Power distribution and energy management, and the first grid-tied PV Simulink model.',
    overview: 'One week on power distribution and energy management systems. The grid-tied PV Simulink model I built here was the seed of the 100.8 kW solar PV research paper we are now preparing for publication.',
    tags: ['Power Distribution', 'Energy Management', 'Simulink', 'Solar PV'],
    stats: [['1 wk', 'On-site, India'], ['Seed', 'Of the 2027 PV paper']]
  },
  {
    cat: 'ev', kind: 'Training 2026', folder: F.emob, thumb: [F.emob, '1.06.38 PM (1)'],
    title: 'E-Mobility Systems Training (KIET)',
    role: 'KIET University | Greater Noida, India | August 2026 (1 week)',
    summary: 'Electric scooter powertrain disassembly and analysis.',
    overview: 'Hands-on analysis of an electric scooter powertrain: hub BLDC motor, motor controller, battery management system and regenerative braking.',
    tags: ['BLDC Motor', 'Motor Controller', 'BMS', 'Regenerative Braking', 'EV Powertrain'],
    stats: [['1 wk', 'On-site, India'], ['BLDC', 'Hub motor drive']]
  },
  {
    cat: 'marine', kind: 'Training 2026', folder: F.cnc, thumb: [F.cnc, '1.08.12 PM (1).jpeg'],
    title: 'CNC & 3D Printing: Manufacturing and Prototyping',
    role: 'KIET University | Greater Noida, India | July 2026 (1 week)',
    summary: 'Hands-on 3-axis CNC, lathe, laser cutting and 3D printing.',
    overview: 'Operated 3-axis CNC machines, lathes, laser cutters and 3D printers, taking parts from CAD to finished prototypes.',
    tags: ['3-Axis CNC', 'Lathe', 'Laser Cutting', '3D Printing', 'CAD to CAM'],
    stats: [['3-axis', 'CNC milling'], ['4', 'Processes mastered']]
  },
  {
    cat: 'marine', kind: 'Team Project', folder: F.crane, thumb: [F.crane, '5.27.40 AM.jpeg'],
    title: 'AUR Entry Project: Servo-Driven Crane',
    role: 'Sole Mechanical Engineer | November 2024',
    summary: 'Wood and acrylic mobile crane driven by servo motors and a rack-and-pinion mechanism.',
    overview: 'My entry project for the AUR team. I was the only mechanical engineer on the team, so I designed the crane in SolidWorks and fabricated and assembled it myself. Servo motors and gears drive the arm and the rack-and-pinion gripper.',
    tags: ['SolidWorks', 'Servo Motors', 'Rack & Pinion', 'Laser-Cut Wood & Acrylic'],
    stats: [['Nov 2024', 'Joined AUR'], ['100%', 'Design and build']]
  },
  {
    cat: 'marine', kind: 'Team Project', folder: F.proto, thumb: [F.proto, 'proto-3'],
    title: 'Experimental Prototype ROV (Feb 2025)',
    role: 'Frame & Camera Holder Design | AUR',
    summary: 'Test vehicle for propulsion, cameras and sealing, with no manipulators.',
    overview: 'A testbed vehicle built in February 2025 to validate the thruster layout, waterproof camera enclosures, sealing and buoyancy. I designed its frame and the camera holders.',
    tags: ['SolidWorks', 'Frame Design', 'Camera Housings', 'Sealing'],
    stats: [['Feb 2025', 'Built'], ['Testbed', 'No manipulators']]
  },
  {
    cat: 'marine', kind: 'Course Project', folder: F.matlab, thumb: [F.matlab, 'combined-2'],
    title: 'Composite Pressure Vessel Stress Tool (MATLAB)',
    role: 'Advanced Materials, Term 9 | Team of 3',
    summary: 'MATLAB tool that transforms global vessel stresses into lamina stresses for fibre angles 0-90 degrees.',
    overview: 'Interactive program for thin-walled vessels. It computes global stresses (closed tube, open tube, sphere and combined cyclic bending, torsion, axial load and pressure), applies the 3x3 transformation matrix for theta from 0 to 90 degrees in 1 degree steps, plots sigma1, sigma2 and sigma6 and reports the best fibre orientation. Every case was checked against hand calculations.',
    tags: ['MATLAB', 'Composite Mechanics', 'Stress Transformation', 'Thin-Walled Vessels'],
    stats: [['4', 'Load cases'], ['0-90 deg', 'Fibre angle sweep'], ['Hand-checked', 'All cases verified']]
  },
  {
    cat: 'lead', kind: 'Competition 2025-2026', folder: F.grc, thumb: [F.grc, '5.13.25 AM.jpeg'],
    title: 'Global Robotics Challenge (GRC)',
    role: 'Lead Mentor & Technical Supervisor | 2025-2026',
    summary: 'Mentored teams to podium results with a smart sorting bin, smart farm and gas detector.',
    overview: '2025: Smart Sorting System for Recycling, 3rd place and Best Idea Award (Saudi Arabia). 2026: Smart Farm Automation System, 2nd place (regional) and Smart Gas Detection System, 5th place (regional).',
    tags: ['Arduino', 'Automation', 'Sensors', 'Mentoring'],
    stats: [['3rd', '2025 + Best Idea Award'], ['2nd', '2026 Smart Farm'], ['5th', '2026 Gas Detection']]
  },
  {
    cat: 'lead', kind: 'Team Mentorship', folder: F.batch, thumb: [F.giulietta, 'giulietta-team'],
    title: 'AUR Mechanical Training & Mentorship',
    role: 'Mechanical Trainer | Batch 2025 and Batch 2026',
    summary: 'Trained 10 recruits in 2025 and gave 2 online lectures in 2026 on ROV design and manufacturing.',
    overview: 'In 2025 I trained 10 new team members in SolidWorks, mechanical design, manufacturing and hands-on tasks. In 2026, while I was abroad on training, I still delivered two online lectures covering ROV mechanical design and manufacturing end to end.',
    tags: ['SolidWorks', 'Teaching', 'Manufacturing', 'ROV Design'],
    stats: [['10', 'Recruits trained (2025)'], ['2', 'Online lectures (2026)']]
  },
  {
    cat: 'ev', kind: 'Course Project', folder: F.supply, thumb: [F.supply, 'prototype-1'],
    title: '5V Regulated Linear Power Supply',
    role: 'Electronic Devices, Term 4 | Team of 4',
    summary: 'Transformer, bridge rectifier, filter and LM7805 regulator, designed, simulated and built.',
    overview: '220 Vrms to a fixed 5 V DC output at 250 mA with ripple below 3%. Design steps: LM7805 regulator, 9-0-9 V transformer, four 1N4001 bridge diodes, a 470 uF filter capacitor (397 uF calculated), decoupling capacitors, reverse-bias protection, a 1 A input fuse and an LED indicator. Simulated in NI Multisim and built on a breadboard.',
    tags: ['LM7805', 'Rectifier Design', 'NI Multisim', 'Power Electronics'],
    stats: [['5 V', 'Regulated output'], ['250 mA', 'Design load'], ['< 3%', 'Ripple factor']]
  },
  {
    cat: 'ev', kind: 'Course Project', folder: F.avo, thumb: [F.avo, 'avometer-lcd'],
    title: 'Arduino Digital Avometer',
    role: 'Electrical Measurements & Instrumentation, Term 4 | Team project',
    summary: 'Reads voltage, current and resistance and shows them live on a 16x2 LCD.',
    overview: 'An Arduino Nano measures voltage and current through its ADC and calculates resistance from a divider with a known reference resistor. Tested on a 330 ohm load it displayed 328.57 ohm, a 0.43% error.',
    tags: ['Arduino Nano', 'ADC', 'LCD 16x2', 'Measurement Error Analysis'],
    stats: [['0.43%', 'Resistance error'], ['3', 'Quantities (V, I, R)']]
  },
  {
    cat: 'thermal', kind: 'Training 2024', folder: F.daba, thumb: [F.daba, 'none'],
    title: 'El Daba Electricity Distribution Company',
    role: 'Trainee Engineer | Summer 2024',
    summary: 'High-voltage distribution networks, grid operations, maintenance and safety.',
    overview: 'Training on high-voltage power distribution networks, grid operation, electrical maintenance and safety procedures.',
    tags: ['Power Distribution', 'Grid Operations', 'Electrical Maintenance', 'Safety'],
    stats: [['2024', 'Summer training']]
  }
];

/* ---------- 2. HELPERS ---------- */
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const dec = s => { try { return decodeURIComponent(s); } catch (e) { return s; } };
const isCert = p => /cert|screenshot/i.test(dec(p));

function find(folder, frag) {
  const m = MEDIA[folder];
  return m ? (m.images.find(p => dec(p).includes(frag)) || m.images[0] || null) : null;
}
function mediaOf(p) {
  const m = MEDIA[p.folder] || { images: [], videos: [] };
  const imgs = [...m.images].sort((a, b) => isCert(b) - isCert(a)); // certificates first
  return { images: imgs, videos: m.videos };
}

/* Inline SVG placeholder so a missing file never shows a broken icon. */
function placeholder(text, w = 800, h = 500) {
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' width='${w}' height='${h}'>
    <defs><linearGradient id='g' x1='0' y1='0' x2='1' y2='1'><stop offset='0' stop-color='#172033'/><stop offset='1' stop-color='#0b1120'/></linearGradient></defs>
    <rect width='100%' height='100%' fill='url(#g)'/>
    <text x='50%' y='50%' fill='#38bdf8' font-family='monospace' font-size='20' text-anchor='middle'>${text}</text></svg>`;
  return 'data:image/svg+xml;utf8,' + encodeURIComponent(svg);
}

function img(src, alt, label = 'photo coming soon', h = 500) {
  const el = document.createElement('img');
  el.loading = 'lazy';
  el.alt = alt;
  el.onerror = () => { el.onerror = null; el.src = placeholder(label, 800, h); };
  el.src = src || placeholder(label, 800, h);
  return el;
}

/* <video> loads metadata only (no heavy auto-download). #t=0.1 shows a first frame. */
function video(src, { hoverPlay = false, controls = true } = {}) {
  const el = document.createElement('video');
  el.preload = 'metadata';
  el.muted = true; el.loop = true; el.playsInline = true; el.controls = controls;
  el.src = src + '#t=0.1';
  if (hoverPlay) {
    el.addEventListener('mouseenter', () => el.play().catch(() => {}));
    el.addEventListener('mouseleave', () => { el.pause(); el.currentTime = 0.1; });
  }
  return el;
}

/* ---------- 3. PROJECTS GRID + FILTERS ---------- */
const grid = $('#projectGrid');

function renderProjects(filter = 'all') {
  grid.innerHTML = '';
  PROJECTS.filter(p => filter === 'all' || p.cat === filter).forEach(p => {
    const card = document.createElement('button');
    card.className = 'pcard';
    card.type = 'button';
    card.setAttribute('aria-label', 'Open details: ' + p.title);

    const media = document.createElement('div');
    media.className = 'pcard__media';
    media.appendChild(img(find(p.thumb[0], p.thumb[1]), p.title, p.title.split(' ').slice(0, 3).join(' ')));
    const badge = document.createElement('span');
    badge.className = 'pcard__badge';
    badge.textContent = p.kind;
    media.appendChild(badge);

    const body = document.createElement('div');
    body.className = 'pcard__body';
    body.innerHTML = `<h3>${p.title}</h3><p class="pcard__role">${p.role}</p><p>${p.summary}</p><span class="pcard__more">View details →</span>`;

    card.append(media, body);
    card.addEventListener('click', () => openModal(p));
    grid.appendChild(card);
  });
}

$('#filters').addEventListener('click', e => {
  const chip = e.target.closest('.chip');
  if (!chip) return;
  $$('.chip').forEach(c => c.classList.toggle('is-active', c === chip));
  renderProjects(chip.dataset.filter);
});

/* ---------- 4. PROJECT MODAL ---------- */
const modal = $('#modal');
const modalBody = $('#modalBody');
let lastFocus = null;
const MODAL_PHOTO_CAP = 16;

function openModal(p) {
  lastFocus = document.activeElement;
  modalBody.innerHTML = `
    <span class="pcard__badge pcard__badge--inline">${CATS[p.cat]} · ${p.kind}</span>
    <h2 id="modalTitle">${p.title}</h2>
    <p class="pcard__role">${p.role}</p>
    <h4>Overview</h4><p>${p.overview}</p>
    <h4>Tools &amp; Skills</h4><div class="tags">${p.tags.map(t => `<span class="tag">${t}</span>`).join('')}</div>
    <h4>Highlights</h4><div class="stats">${p.stats.map(s => `<div class="stat"><b>${s[0]}</b><span>${s[1]}</span></div>`).join('')}</div>
    <h4>Gallery</h4><div class="mgallery" id="mgallery"></div>`;

  const mg = $('#mgallery', modalBody);
  const { images, videos } = mediaOf(p);
  const shown = images.slice(0, MODAL_PHOTO_CAP);
  const items = shown.map(src => ({ src, caption: p.title }));
  videos.forEach(src => mg.appendChild(video(src, { controls: true })));
  shown.forEach((src, i) => {
    const el = img(src, p.title);
    el.addEventListener('click', () => openLightbox(items, i));
    mg.appendChild(el);
  });
  if (!images.length && !videos.length) {
    mg.innerHTML = '<p class="muted">Photos for this project are coming soon.</p>';
  }

  modal.hidden = false;
  document.body.classList.add('no-scroll');
  $('.modal__close', modal).focus();
}

function closeModal() {
  modal.hidden = true;
  modalBody.innerHTML = ''; // also stops any playing video
  document.body.classList.remove('no-scroll');
  if (lastFocus) lastFocus.focus();
}
modal.addEventListener('click', e => { if (e.target.closest('[data-close]')) closeModal(); });

/* ---------- 5. MEDIA GALLERY ---------- */
/* Highlights: 1 extra photo and 1 video per project (when available). */
function galleryItems() {
  const photos = [], videos = [];
  PROJECTS.forEach(p => {
    const { images, videos: v } = mediaOf(p);
    const thumb = find(p.thumb[0], p.thumb[1]);
    const pick = images.filter(s => !isCert(s) && s !== thumb)[1];
    if (pick) photos.push({ type: 'photo', src: pick, caption: p.title });
    if (v[0]) videos.push({ type: 'video', src: v[0], caption: p.title });
  });
  /* interleave so videos are spread through the masonry */
  const out = [];
  const step = Math.max(1, Math.floor(photos.length / Math.max(1, videos.length)));
  let vi = 0;
  photos.forEach((ph, i) => { out.push(ph); if ((i + 1) % step === 0 && vi < videos.length) out.push(videos[vi++]); });
  while (vi < videos.length) out.push(videos[vi++]);
  return out;
}

function renderGallery() {
  const wrap = $('#galleryGrid');
  const items = galleryItems();
  const photos = items.filter(x => x.type === 'photo');
  items.forEach(g => {
    const fig = document.createElement('figure');
    fig.className = 'gitem fade';
    if (g.type === 'video') {
      fig.innerHTML = '<span class="tagv">VIDEO</span>';
      fig.appendChild(video(g.src, { hoverPlay: true }));
    } else {
      const el = img(g.src, g.caption, g.caption, 450);
      el.addEventListener('click', () => openLightbox(photos, photos.indexOf(g)));
      fig.appendChild(el);
    }
    const cap = document.createElement('figcaption');
    cap.textContent = g.caption;
    fig.appendChild(cap);
    wrap.appendChild(fig);
  });
}

/* ---------- 6. LIGHTBOX ---------- */
const lb = $('#lightbox');
let lbItems = [], lbIndex = 0;

function showLb() {
  const item = lbItems[lbIndex];
  const el = $('#lbImg');
  el.onerror = () => { el.onerror = null; el.src = placeholder('image unavailable', 1200, 750); };
  el.src = item.src;
  el.alt = item.caption;
  $('#lbCap').textContent = `${item.caption} (${lbIndex + 1}/${lbItems.length})`;
}
function openLightbox(items, index) {
  lbItems = items; lbIndex = Math.max(0, index);
  showLb();
  lb.hidden = false;
  document.body.classList.add('no-scroll');
}
function closeLightbox() {
  lb.hidden = true;
  if (modal.hidden) document.body.classList.remove('no-scroll');
}
function stepLb(d) { lbIndex = (lbIndex + d + lbItems.length) % lbItems.length; showLb(); }

lb.addEventListener('click', e => {
  const act = e.target.closest('[data-lb]')?.dataset.lb;
  if (act === 'close' || e.target === lb) closeLightbox();
  if (act === 'prev') stepLb(-1);
  if (act === 'next') stepLb(1);
});

/* Keyboard: Escape closes the top-most layer, arrows navigate the lightbox */
document.addEventListener('keydown', e => {
  if (!lb.hidden) {
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') stepLb(-1);
    if (e.key === 'ArrowRight') stepLb(1);
  } else if (!modal.hidden && e.key === 'Escape') {
    closeModal();
  }
});

/* ---------- 7. NAV + FADE-IN ---------- */
const navLinks = $('#navLinks');
const navToggle = $('#navToggle');
navToggle.addEventListener('click', () => {
  const open = navLinks.classList.toggle('is-open');
  navToggle.setAttribute('aria-expanded', open);
});
navLinks.addEventListener('click', e => {
  if (e.target.tagName === 'A') { navLinks.classList.remove('is-open'); navToggle.setAttribute('aria-expanded', false); }
});

const sections = $$('main section[id]');
const spy = new IntersectionObserver(entries => {
  entries.forEach(en => {
    if (en.isIntersecting) $$('a', navLinks).forEach(a => a.classList.toggle('is-active', a.getAttribute('href') === '#' + en.target.id));
  });
}, { rootMargin: '-45% 0px -50% 0px' });
sections.forEach(s => spy.observe(s));

const fadeObs = new IntersectionObserver(entries => {
  entries.forEach(en => { if (en.isIntersecting) { en.target.classList.add('is-visible'); fadeObs.unobserve(en.target); } });
}, { threshold: 0.1 });

/* ---------- INIT ---------- */
renderProjects();
renderGallery();
$$('.fade').forEach(el => fadeObs.observe(el));
$('#year').textContent = new Date().getFullYear();
