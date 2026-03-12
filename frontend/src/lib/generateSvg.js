const rand = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min

export function defaultTraits() {
  return {
    gender: 'neutral',
    skinColor: '#fde68a',
    hairStyle: 1, // 0-8
    hairColor: '#451a03',
    eyeStyle: 0, // 0-5
    eyeColor: '#6366f1',
    eyewear: 0, // 0-3
    headwear: 0, // 0-3
    topType: 0, // 0-5
    topColor: '#6366f1',
    bottomType: 0, // 0-3
    bottomColor: '#1e293b',
    shoeType: 0, // 0-3
    shoeColor: '#0f172a',
    mood: 'neutral',
    bodySize: 50,
  }
}

export function randomizeTraits(t) {
  const moods = ['neutral', 'happy', 'sad', 'angry', 'surprised']
  return {
    ...defaultTraits(),
    gender: ['masculine', 'feminine', 'neutral'][rand(0, 2)],
    skinColor: ['#fef3c7', '#fcd34d', '#b45309', '#78350f', '#451a03', '#e2e8f0', '#0f172a'][rand(0, 6)],
    hairStyle: rand(0, 8),
    eyeStyle: rand(0, 5),
    hairColor: ['#18181b', '#451a03', '#78350f', '#fbbf24', '#ef4444', '#a855f7', '#06b6d4'][rand(0, 6)],
    topColor: `hsl(${rand(0, 360)}, 60%, 50%)`,
    bottomColor: `hsl(${rand(0, 360)}, 30%, 30%)`,
    shoeColor: `hsl(${rand(0, 360)}, 20%, 20%)`,
    headwear: rand(0, 3),
    eyewear: rand(0, 3),
    eyeColor: `hsl(${rand(0, 360)}, 70%, 50%)`,
    mood: moods[rand(0, 4)],
    bodySize: rand(30, 80)
  }
}

export function buildCharacterSvg(traits) {
  const t = { ...defaultTraits(), ...traits }
  const skin = t.skinColor
  const hair = t.hairColor
  const top = t.topColor
  const bottom = t.bottomColor
  const shoe = t.shoeColor

  const cx = 256
  const scale = 0.98

  return `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
  <defs>
    <filter id="br" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur in="SourceAlpha" stdDeviation="4" />
      <feOffset dx="2" dy="4" />
      <feComponentTransfer><feFuncA type="linear" slope="0.3"/></feComponentTransfer>
      <feMerge><feMergeNode/><feMergeNode in="SourceGraphic"/></feMerge>
    </filter>
    <linearGradient id="bodyGS" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#fff" stop-opacity="0.15"/>
      <stop offset="100%" stop-color="#000" stop-opacity="0.1"/>
    </linearGradient>
    <linearGradient id="eyeGrad" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#fff" stop-opacity="0.8"/>
      <stop offset="100%" stop-color="#fff" stop-opacity="0.1"/>
    </linearGradient>
  </defs>

  <g transform="translate(0, 15) scale(${scale})" filter="url(#br)">
    <!-- LEGS & SHOES -->
    <g id="bottoms">
      ${renderBottoms(cx, 330, t)}
    </g>

    <g id="shoes">
      ${renderShoes(cx, 445, t)}
    </g>

    <!-- ARMS (Back Layer) -->
    ${renderArms(cx, 210, t, true)}

    <!-- BODY/TORSO -->
    <g id="torso">
      ${renderTorso(cx, 210, t)}
    </g>

    <!-- ARMS (Front Layer) -->
    ${renderArms(cx, 210, t, false)}

    <!-- NECK -->
    <path d="M ${cx - 18} 185 Q ${cx} 195 ${cx + 18} 185 V 215 H ${cx - 18} Z" fill="${skin}" stroke="#000" stroke-width="0.5" />
    <path d="M ${cx - 18} 185 Q ${cx} 195 ${cx + 18} 185 V 215 H ${cx - 18} Z" fill="url(#bodyGS)" />

    <!-- HEAD GROUP -->
    <g id="head" transform="translate(${cx}, 140)">
      <!-- Face Base -->
      <path d="M -48 -15 Q -48 65 0 75 Q 48 65 48 -15 Q 48 -75 0 -75 Q -48 -75 -48 -15" fill="${skin}" stroke="#000" stroke-width="1.2" />
      <path d="M -48 -15 Q -48 65 0 75 Q 48 65 48 -15 Q 48 -75 0 -75 Q -48 -75 -48 -15" fill="url(#bodyGS)" />

      <!-- Eyes -->
      ${renderEyes(t)}

      <!-- Nose Detail -->
      <path d="M -3 15 L 0 20 L 3 15" stroke="#000" stroke-width="1.2" fill="none" opacity="0.2" stroke-linecap="round" />

      <!-- Mouth (Reactive) -->
      ${renderMouth(t)}

      <!-- Hair -->
      <g color="${hair}">
        ${renderHair(t)}
      </g>

      <!-- Eyewear -->
      ${renderEyewear(t)}

      <!-- Headwear -->
      ${renderHeadwear(t)}
    </g>
  </g>
</svg>`.trim()
}

function renderMouth(t) {
  const m = t.mood
  if (m === 'happy') return `<path d="M -15 35 Q 0 50 15 35" stroke="#000" stroke-width="2.5" fill="none" stroke-linecap="round" opacity="0.6" />`
  if (m === 'sad') return `<path d="M -15 45 Q 0 35 15 45" stroke="#000" stroke-width="2.5" fill="none" stroke-linecap="round" opacity="0.6" />`
  if (m === 'angry') return `<path d="M -12 42 H 12" stroke="#000" stroke-width="3" fill="none" stroke-linecap="round" opacity="0.8" />`
  if (m === 'surprised') return `<ellipse cx="0" cy="42" rx="8" ry="12" fill="none" stroke="#000" stroke-width="2" opacity="0.5" />`
  return `<path d="M -10 40 Q 0 42 10 40" stroke="#000" stroke-width="1.8" fill="none" stroke-linecap="round" opacity="0.4" />`
}

function renderHair(t) {
  const styles = [
    `<path d="M -48 -25 Q 0 -85 48 -25 Z" fill="currentColor" opacity="0.9" />`, // Buzz
    `<path d="M -50 -30 Q -30 -100 40 -70 Q 60 -50 55 -10 Q 30 10 -50 -10 Z" fill="currentColor" />`, // Quiff
    `<path d="M -52 -15 Q -52 -100 20 -80 Q 60 -70 60 40 Q 30 30 -52 -15 Z" fill="currentColor" />`, // Side Part
    `<path d="M -48 -25 L -35 -75 L -15 -50 L 5 -85 L 25 -50 L 45 -80 L 52 -15 Z" fill="currentColor" />`, // Spiky
    `<circle cx="0" cy="-45" r="55" fill="currentColor" />`, // Afro
    `<path d="M -55 -15 Q -55 -90 0 -90 Q 55 -90 55 -15 V 55 Q 0 45 -55 55 Z" fill="currentColor" />`, // Bob
    `<path d="M -52 -20 Q -60 -110 60 -110 Q 65 -20 60 0 H -52 Z" fill="currentColor" />`, // Top Knot
    `<g><circle cx="-35" cy="-35" r="25" fill="currentColor"/><circle cx="35" cy="-35" r="25" fill="currentColor"/><path d="M -50 -20 Q 0 -85 50 -20 Z" fill="currentColor"/></g>`, // Buns
    `<path d="M -50 -20 Q -40 -120 40 -120 Q 50 -20 45 40 Q 35 120 0 100 Q -35 120 -45 40 Z" fill="currentColor" />` // Long Flowing
  ]
  return styles[t.hairStyle] || styles[0]
}

function renderEyes(t) {
  const color = t.eyeColor
  const styles = [
    // 0: Classic
    `<g><circle cx="-20" cy="0" r="12" fill="#fff" /><circle cx="20" cy="0" r="12" fill="#fff" />
        <circle cx="-20" cy="0" r="6" fill="${color}" /><circle cx="20" cy="0" r="6" fill="${color}" />
        <circle cx="-18" cy="-3" r="2" fill="#fff" opacity="0.8" /><circle cx="22" cy="-3" r="2" fill="#fff" opacity="0.8" /></g>`,
    // 1: Focused
    `<g><rect x="-30" y="-4" width="20" height="8" rx="4" fill="#fff" /><rect x="10" y="-4" width="20" height="8" rx="4" fill="#fff" />
        <circle cx="-20" cy="0" r="4" fill="${color}" /><circle cx="20" cy="0" r="4" fill="${color}" /></g>`,
    // 2: Closed
    `<g stroke="#000" stroke-width="2.5" fill="none" opacity="0.6">
        <path d="M -30 2 Q -20 10 -10 2" /><path d="M 10 2 Q 20 10 30 2" /></g>`,
    // 3: Visor/Robotic
    `<g><rect x="-35" y="-6" width="70" height="12" rx="6" fill="#111" />
        <rect x="-30" y="-2" width="60" height="4" rx="2" fill="${color}" opacity="0.8">
          <animate attributeName="opacity" values="0.8;0.3;0.8" dur="2s" repeatCount="indefinite" />
        </rect></g>`,
    // 4: Tired
    `<g><path d="M -32 5 Q -20 -10 -8 5" fill="#fff" opacity="0.8" /><path d="M 8 5 Q 20 -10 32 5" fill="#fff" opacity="0.8" />
        <path d="M -32 5 Q -20 12 -8 5" fill="none" stroke="#000" stroke-width="1" opacity="0.3" />
        <circle cx="-20" cy="0" r="3" fill="${color}" /><circle cx="20" cy="0" r="3" fill="${color}" /></g>`,
    // 5: Sparkle
    `<g><circle cx="-20" cy="0" r="13" fill="#fff" /><circle cx="20" cy="0" r="13" fill="#fff" />
        <circle cx="-20" cy="0" r="7" fill="${color}" /><circle cx="20" cy="0" r="7" fill="${color}" />
        <path d="M -24 -4 L -21 -2 L -18 -4 L -20 -1 Z" fill="#fff" />
        <path d="M 16 -4 L 19 -2 L 22 -4 L 20 -1 Z" fill="#fff" /></g>`
  ]
  return styles[t.eyeStyle] || styles[0]
}

function renderEyewear(t) {
  if (t.eyewear === 1) { // Glasses
    return `<g stroke="#000" stroke-width="2" fill="none" opacity="0.8">
      <rect x="-35" y="-12" width="28" height="24" rx="6" />
      <rect x="7" y="-12" width="28" height="24" rx="6" />
      <path d="M -7 0 H 7" />
    </g>`
  }
  if (t.eyewear === 2) { // Shades
    return `<g fill="#000"><rect x="-38" y="-15" width="32" height="28" rx="4" /><rect x="6" y="-15" width="32" height="28" rx="4" /><path d="M -6 -2 H 6" stroke="#000" stroke-width="6" /></g>`
  }
  if (t.eyewear === 3) { // Monocle
    return `<g stroke="#d4af37" stroke-width="2" fill="rgba(212,175,55,0.1)"><circle cx="20" cy="0" r="18" /><path d="M 38 0 L 50 20" /></g>`
  }
  return ''
}

function renderHeadwear(t) {
  if (t.headwear === 1) { // Tactical Helmet
    return `<g><path d="M -50 -30 Q 0 -85 50 -30 V 0 H -50 Z" fill="#334155"/><rect x="-55" y="-10" width="110" height="15" rx="4" fill="#1e293b"/></g>`
  }
  if (t.headwear === 2) { // Beanie
    return `<path d="M -50 -15 Q 0 -95 50 -15 Q 50 10 -50 10 Z" fill="#475569" />`
  }
  if (t.headwear === 3) { // Crown
    return `<path d="M -40 -10 L -50 -50 L -25 -30 L 0 -60 L 25 -30 L 50 -50 L 40 -10 Z" fill="#fbbf24" stroke="#d97706" stroke-width="2" />`
  }
  return ''
}

function renderTorso(cx, y, t) {
  const color = t.topColor
  const broad = t.gender === 'masculine' ? 1.25 : 1.0
  const w = 65 * broad

  const styles = [
    // 0: Tech Tee
    `<g><path d="M ${cx - w} ${y} Q ${cx} ${y - 20} ${cx + w} ${y} L ${cx + w - 12} ${y + 130} H ${cx - w + 12} Z" fill="${color}" />
        <path d="M ${cx - w / 2} ${y + 30} H ${cx + w / 2}" stroke="#000" stroke-width="1" opacity="0.1" /></g>`,
    // 1: Heavy Hoodie
    `<g><path d="M ${cx - w - 5} ${y - 5} Q ${cx} ${y - 30} ${cx + w + 5} ${y - 5} L ${cx + w - 5} ${y + 140} H ${cx - w + 5} Z" fill="${color}" />
        <circle cx="${cx}" cy="${y - 5}" r="30" fill="${color}" filter="brightness(0.9)" />
        <rect x="${cx - 25}" y="${y + 80}" width="50" height="30" rx="15" fill="#000" opacity="0.1" /></g>`,
    // 2: Cyber Suit
    `<g><path d="M ${cx - w} ${y} Q ${cx} ${y - 20} ${cx + w} ${y} L ${cx + w - 12} ${y + 130} H ${cx - w + 12} Z" fill="#0f172a" />
        <path d="M ${cx} ${y} L ${cx - 25} ${y + 130} L ${cx + 25} ${y + 130} Z" fill="#fff" />
        <path d="M ${cx - 30} ${y} L ${cx} ${y + 40} L ${cx + 30} ${y} Z" fill="#0f172a" />
        <rect x="${cx - 4}" y="${y + 25}" width="8" height="25" fill="#ef4444" /></g>`,
    // 3: Exo Armor
    `<g><path d="M ${cx - w} ${y} Q ${cx} ${y - 25} ${cx + w} ${y} L ${cx + w - 5} ${y + 135} H ${cx - w + 5} Z" fill="#1e293b" />
        <rect x="${cx - 30}" y="${y + 20}" width="60" height="80" rx="8" fill="#334155" stroke="#475569" />
        <circle cx="${cx}" cy="${y + 60}" r="15" fill="#38bdf8"><animate attributeName="opacity" values="1;0.5;1" dur="3s" repeatCount="indefinite"/></circle></g>`,
    // 4: Trench Coat
    `<g><path d="M ${cx - w - 5} ${y} Q ${cx} ${y - 15} ${cx + w + 5} ${y} L ${cx + w + 15} ${y + 200} H ${cx - w - 15} Z" fill="${color}" />
        <path d="M ${cx} ${y + 10} V ${y + 200}" stroke="#000" stroke-width="2" opacity="0.2" /></g>`,
    // 5: Utility Vest
    `<g><path d="M ${cx - w} ${y} H ${cx + w} V ${y + 120} H ${cx - w} Z" fill="${color}" />
        <rect x="${cx - w + 10}" y="${y + 20}" width="20" height="20" rx="2" fill="#000" opacity="0.2" />
        <rect x="${cx + w - 30}" y="${y + 20}" width="20" height="20" rx="2" fill="#000" opacity="0.2" /></g>`
  ]
  return styles[t.topType] || styles[0]
}

function renderArms(cx, y, t, isBack) {
  const skin = t.skinColor
  const color = t.topColor
  const broad = t.gender === 'masculine' ? 1.25 : 1.0
  const w = 65 * broad

  if (isBack) {
    return `
      <path d="M ${cx - w} ${y + 10} Q ${cx - w - 40} ${y + 10} ${cx - w - 55} ${y + 110}" stroke="${color}" stroke-width="28" stroke-linecap="round" fill="none" />
      <path d="M ${cx + w} ${y + 10} Q ${cx + w + 40} ${y + 10} ${cx + w + 55} ${y + 110}" stroke="${color}" stroke-width="28" stroke-linecap="round" fill="none" />
    `
  } else {
    return `
      <g>
        <path d="M ${cx - w - 55} ${y + 110} L ${cx - w - 40} ${y + 190}" stroke="${skin}" stroke-width="24" stroke-linecap="round" fill="none" />
        <path d="M ${cx + w + 55} ${y + 110} L ${cx + w + 40} ${y + 190}" stroke="${skin}" stroke-width="24" stroke-linecap="round" fill="none" />
        <circle cx="${cx - w - 40}" cy="${y + 195}" r="15" fill="${skin}" stroke="#000" stroke-width="0.5" />
        <circle cx="${cx + w + 40}" cy="${y + 195}" r="15" fill="${skin}" stroke="#000" stroke-width="0.5" />
      </g>
    `
  }
}

function renderBottoms(cx, y, t) {
  const color = t.bottomColor
  const styles = [
    `<g><path d="M ${cx - 50} ${y} H ${cx + 50} L ${cx + 65} ${y + 120} H ${cx + 15} L ${cx} ${y + 40} L ${cx - 15} ${y + 120} H ${cx - 65} Z" fill="${color}" />
        <path d="M ${cx} ${y} V ${y + 40}" stroke="#000" stroke-width="1" opacity="0.2" /></g>`, // Cargo
    `<path d="M ${cx - 45} ${y} H ${cx + 45} L ${cx + 50} ${y + 60} H ${cx - 50} Z" fill="${color}" />`, // Shorts
    `<path d="M ${cx - 45} ${y} Q ${cx} ${y - 5} ${cx + 45} ${y} L ${cx + 80} ${y + 110} H ${cx - 80} Z" fill="${color}" />`, // Skirt
    `<g><path d="M ${cx - 45} ${y} H ${cx + 45} L ${cx + 55} ${y + 130} H ${cx - 55} Z" fill="${color}" />
        <rect x="${cx - 40}" y="${y + 20}" width="80" height="5" rx="2" fill="#000" opacity="0.2" /></g>` // Formal
  ]
  return styles[t.bottomType] || styles[0]
}

function renderShoes(cx, y, t) {
  const color = t.shoeColor
  const styles = [
    `<g fill="${color}"><path d="M ${cx - 60} ${y} Q ${cx - 90} ${y} ${cx - 100} ${y + 30} H ${cx - 20} V ${y} Z" />
        <path d="M ${cx + 60} ${y} Q ${cx + 90} ${y} ${cx + 100} ${y + 30} H ${cx + 20} V ${y} Z" />
        <path d="M ${cx - 100} ${y + 25} H ${cx - 20}" stroke="#fff" stroke-width="6" opacity="0.3" /></g>`, // Sneakers
    `<g fill="${color}"><path d="M ${cx - 65} ${y - 10} H ${cx - 25} V ${y + 35} H ${cx - 110} Q ${cx - 110} ${y + 10} ${cx - 65} ${y - 10}" />
        <path d="M ${cx + 65} ${y - 10} H ${cx + 25} V ${y + 35} H ${cx + 110} Q ${cx + 110} ${y + 10} ${cx + 65} ${y - 10}" /></g>`, // Boots
    `<g fill="${color}"><path d="M ${cx - 55} ${y} L ${cx - 95} ${y + 25} H ${cx - 15} V ${y} Z" />
        <path d="M ${cx + 55} ${y} L ${cx + 95} ${y + 25} H ${cx + 15} V ${y} Z" /></g>` // Formal
  ]
  return styles[t.shoeType] || styles[0]
}
