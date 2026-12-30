// ==========================================
// AUTOS Y GRÁFICOS SVG - V16.16 SPONSORS
// ==========================================

const grid = [
    { id: 1, team: "McLaren (V12)",
      pL: "#fff", pD: "#e5e5e5", sL: "#ff2a00", sD: "#b80000", tL: "#fff", tD: "#e5e5e5",
      ec: "#fff", ep: "#fff", ea: "url(#cS)", wm: "#fff", wa: "url(#cS)",
      harmonicRatio: 3.0, shiftUpRpm: 14800, maxRpm: 15100, dropOctave: true, osc1Vol: 0.85, osc2Vol: 0.9, osc3Vol: 0.9 },
      
    { id: 5, team: "Williams (V10)",
      pL: "#002fa7", pD: "#001b66", sL: "#ffffff", sD: "#e5e5e5", tL: "#fcd116", tD: "#d4ad0a",
      ec: "#fcd116", ep: "#002fa7", ea: "url(#cP)", wm: "#ffffff", wa: "url(#cS)", cm: "url(#cT)",
      harmonicRatio: 2.5, shiftUpRpm: 13900, maxRpm: 14200, dropOctave: false, osc1Vol: 1.0, osc2Vol: 1.0, osc3Vol: 1.0 },

    { id: 19, team: "Benetton (V8)",
      pL: "#fcd116", pD: "#d4ad0a", sL: "#007a33", sD: "#005a22", tL: "#002fa7", tD: "#001b66",
      ec: "#fcd116", ep: "#fcd116", ea: "url(#cP)", wm: "#fcd116", wa: "url(#cP)",
      harmonicRatio: 2.0, shiftUpRpm: 13500, maxRpm: 13800, dropOctave: true, osc1Vol: 0.8, osc2Vol: 1.0, osc3Vol: 0.0 },

    { id: 27, team: "Ferrari (V12)",
      pL: "#cc0000", pD: "#990000", sL: "#cc0000", sD: "#990000", tL: "#fcd116", tD: "#d4ad0a",
      ec: "#cc0000", ep: "#111111", ea: "#111111", wm: "#fcd116", wa: "url(#cT)",
      harmonicRatio: 3.0, shiftUpRpm: 14800, maxRpm: 15100, dropOctave: true, osc1Vol: 0.85, osc2Vol: 0.95, osc3Vol: 0.85 },

    { id: 32, team: "Jordan (V8)",
      pL: "#008855", pD: "#005533", sL: "#0033aa", sD: "#001166", tL: "#008855", tD: "#005533",
      ec: "#008855", ep: "#008855", ea: "url(#cP)", wm: "#0c8b3b", wa: "url(#cP)",
      harmonicRatio: 2.0, shiftUpRpm: 13200, maxRpm: 13500, dropOctave: true, osc1Vol: 0.9, osc2Vol: 1.0, osc3Vol: 0.0 },

    { id: 4, team: "Tyrrell (V10)",
      pL: "#333333", pD: "#111111", sL: "#ffffff", sD: "#e5e5e5", tL: "#333333", tD: "#111111",
      ec: "#333333", ep: "#111111", ea: "url(#cP)", wm: "#ffffff", wa: "url(#cS)",
      harmonicRatio: 2.5, shiftUpRpm: 13600, maxRpm: 13900, dropOctave: false, osc1Vol: 1.0, osc2Vol: 1.0, osc3Vol: 1.0 },

    { id: 23, team: "Minardi (V12)",
      pL: "#ffcc00", pD: "#cca300", sL: "#111111", sD: "#000000", tL: "#ffffff", tD: "#e5e5e5",
      ec: "#111111", ep: "#ffcc00", ea: "url(#cS)", wm: "#141414", wa: "url(#cS)",
      harmonicRatio: 3.0, shiftUpRpm: 14200, maxRpm: 14500, dropOctave: true, osc1Vol: 0.85, osc2Vol: 0.95, osc3Vol: 0.85 },

    { id: 11, team: "Lotus (V8)",
      pL: "#ffffff", pD: "#e5e5e5", sL: "#006633", sD: "#004422", tL: "#ffcc00", tD: "#cca300",
      ec: "#006633", ep: "#ffffff", ea: "url(#cP)", wm: "#14843e", wa: "url(#cS)",
      harmonicRatio: 2.0, shiftUpRpm: 13000, maxRpm: 13300, dropOctave: true, osc1Vol: 0.8, osc2Vol: 1.0, osc3Vol: 0.0 },

    { id: 25, team: "Ligier (V12)",
      pL: "#0055ff", pD: "#0033cc", sL: "#ffffff", sD: "#e5e5e5", tL: "#0055ff", tD: "#0033cc",
      ec: "#0055ff", ep: "#0055ff", ea: "url(#cP)", wm: "#0029b8", wa: "url(#cP)",
      harmonicRatio: 3.0, shiftUpRpm: 14000, maxRpm: 14300, dropOctave: true, osc1Vol: 0.85, osc2Vol: 0.9, osc3Vol: 0.9 },

    { id: 15, team: "Leyton House (V10)",
      pL: "#00aacc", pD: "#0088aa", sL: "#00aacc", sD: "#0088aa", tL: "#1d7a4c", tD: "#114d2f",
      ec: "#186b42", ep: "#00aacc", ea: "url(#cP)", wm: "#141414", wa: "#141414", cm: "url(#cT)",
      harmonicRatio: 2.5, shiftUpRpm: 13800, maxRpm: 14100, dropOctave: false, osc1Vol: 1.0, osc2Vol: 1.0, osc3Vol: 1.0 },

    { id: 21, team: "Dallara (V10)",
      pL: "#cc0000", pD: "#990000", sL: "#ffffff", sD: "#e5e5e5", tL: "#cc0000", tD: "#990000",
      ec: "#cc0000", ep: "#cc0000", ea: "url(#cP)", wm: "#ffffff", wa: "url(#cS)",
      harmonicRatio: 2.5, shiftUpRpm: 13500, maxRpm: 13800, dropOctave: false, osc1Vol: 0.9, osc2Vol: 1.0, osc3Vol: 0.9 },

    { id: 7, team: "Brabham (V12)",
      pL: "#000066", pD: "#000044", sL: "#ffffff", sD: "#e5e5e5", tL: "#000066", tD: "#000044",
      ec: "#ffffff", ep: "#000066", ea: "url(#cP)", wm: "#071e49", wa: "url(#cP)",
      harmonicRatio: 3.0, shiftUpRpm: 13800, maxRpm: 14100, dropOctave: true, osc1Vol: 0.85, osc2Vol: 0.9, osc3Vol: 0.9 },

    { id: 9, team: "Footwork (V12)",
      pL: "#ffffff", pD: "#e5e5e5", sL: "#cc0000", sD: "#990000", tL: "#ffffff", tD: "#e5e5e5",
      ec: "#cc0000", ep: "#ffffff", ea: "url(#cS)", wm: "#b4b6ba", wa: "#b4b6ba",
      harmonicRatio: 3.0, shiftUpRpm: 13500, maxRpm: 13800, dropOctave: true, osc1Vol: 0.85, osc2Vol: 0.95, osc3Vol: 0.85 },
];

let cCar = grid[0];
let sUp = cCar.shiftUpRpm;
let maxR = cCar.maxRpm;

let spC = new Image(), spL = new Image(), spR = new Image();

function getDefs() { 
    return `<defs><linearGradient id="cS" x1="0%" y1="0%" x2="0%" y2="100%"><stop offset="0%" stop-color="${cCar.sL}"/><stop offset="100%" stop-color="${cCar.sD}"/></linearGradient><linearGradient id="cP" x1="0%" y1="0%" x2="100%" y2="0%"><stop offset="0%" stop-color="${cCar.pD}"/><stop offset="50%" stop-color="${cCar.pL}"/><stop offset="100%" stop-color="${cCar.pD}"/></linearGradient><linearGradient id="cT" x1="0%" y1="0%" x2="100%" y2="0%"><stop offset="0%" stop-color="${cCar.tD}"/><stop offset="50%" stop-color="${cCar.tL}"/><stop offset="100%" stop-color="${cCar.tD}"/></linearGradient><filter id="sB" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="5"/></filter></defs><ellipse cx="250" cy="258" rx="218" ry="9" fill="#000000" opacity="0.85" filter="url(#sB)"/>`; 
}

function getWingSponsor(id) {
    switch (id) {
        case 1: // McLaren - Marlboro
            return `<g transform="translate(250, 88) scale(0.88, 1.15)"><text x="0" y="0" font-family="'Times New Roman', Georgia, serif" font-weight="900" font-size="30" fill="#111111" stroke="#111111" stroke-width="0.9" text-anchor="middle" letter-spacing="-0.8">Marlboro</text></g>`;
        case 5: // Williams - Canon (C con gancho vectorial + anon)
            return `<g transform="translate(190, 62)"><path d="M 30 9 C 24 1, 7 1, 3 15 C 0 28, 12 34, 24 31 C 28 30, 30 28, 31 25 L 25 23 C 23 26, 18 27, 14 25 C 9 23, 8 15, 13 9 C 16 6, 22 6, 25 10 L 18 11 L 21 15 L 31 12 Z" fill="#ce0c12"/><text x="32" y="29" font-family="Georgia, 'Times New Roman', serif" font-weight="900" font-size="32" fill="#ce0c12" stroke="#ce0c12" stroke-width="0.8" letter-spacing="-1.2">anon</text></g>`;
        case 19: // Benetton - CAMEL
            return `<text x="250" y="88" font-family="Georgia, 'Times New Roman', serif" font-weight="900" font-size="30" fill="#0a1c66" stroke="#0a1c66" stroke-width="0.6" text-anchor="middle" letter-spacing="1.5">CAMEL</text>`;
        case 27: // Ferrari - Agip
            return `<text x="250" y="87" font-family="Arial, Helvetica, sans-serif" font-weight="900" font-style="italic" font-size="31" fill="#111111" stroke="#111111" stroke-width="0.9" text-anchor="middle" letter-spacing="-1">Agip</text>`;
        case 32: // Jordan - 7•UP
            return `<g transform="translate(250, 88)"><text x="-30" y="1" font-family="'Arial Black', Arial, sans-serif" font-weight="900" font-style="italic" font-size="31" fill="#083616" text-anchor="middle">7</text><circle cx="-9" cy="-9" r="7.2" fill="#083616"/><text x="24" y="1" font-family="'Arial Black', Arial, sans-serif" font-weight="900" font-style="italic" font-size="27" fill="#083616" text-anchor="middle">UP</text><text x="-32" y="-1" font-family="'Arial Black', Arial, sans-serif" font-weight="900" font-style="italic" font-size="31" fill="#ffffff" text-anchor="middle">7</text><circle cx="-11" cy="-11" r="7.2" fill="#e4161a"/><text x="22" y="-1" font-family="'Arial Black', Arial, sans-serif" font-weight="900" font-style="italic" font-size="27" fill="#ffffff" text-anchor="middle">UP</text></g>`;
        case 4: // Tyrrell - BRAUN (A elevada vectorial)
            return `<g transform="translate(194, 62)" fill="#111111"><text x="0" y="29" font-family="'Arial Black', Arial, sans-serif" font-weight="900" font-size="27" letter-spacing="0.5">BR</text><path d="M 46 29 V 12 A 10 10 0 0 1 66 12 V 29 H 60.5 V 22 H 51.5 V 29 Z M 51.5 17.5 H 60.5 V 12.2 A 4.5 4.5 0 0 0 51.5 12.2 Z" fill-rule="evenodd"/><text x="69" y="29" font-family="'Arial Black', Arial, sans-serif" font-weight="900" font-size="27" letter-spacing="0.5">UN</text></g>`;
        case 23: // Minardi - MINARDI
            return `<text x="250" y="88" font-family="'Arial Black', Arial, sans-serif" font-weight="900" font-style="italic" font-size="28" fill="#ffd408" text-anchor="middle" letter-spacing="1.2">MINARDI</text>`;
        case 11: // Lotus - LOTUS
            return `<text x="250" y="88" font-family="'Arial Black', Arial, sans-serif" font-weight="900" font-size="29" fill="#ffd80c" text-anchor="middle" letter-spacing="3">LOTUS</text>`;
        case 25: // Ligier - GITANES
            return `<text x="250" y="88" font-family="'Arial Narrow', 'Arial Black', Arial, sans-serif" font-weight="900" font-size="29" fill="#ffffff" text-anchor="middle" letter-spacing="1.5">GITANES</text>`;
        case 15: // Leyton House - LEYTON HOUSE
            return `<g transform="translate(250, 86) scale(0.84, 1.08)"><text x="0" y="0" font-family="'Arial Narrow', 'Arial Black', Arial, sans-serif" font-weight="900" font-size="25" fill="#ffffff" text-anchor="middle" letter-spacing="0.4">LEYTON HOUSE</text></g>`;
        case 21: // Dallara - FIN-ECO
            return `<text x="250" y="88" font-family="Georgia, 'Times New Roman', serif" font-weight="900" font-style="italic" font-size="28" fill="#18227e" stroke="#18227e" stroke-width="0.6" text-anchor="middle" letter-spacing="0.5">FIN-ECO</text>`;
        case 7: // Brabham - YAMAHA + emblema diapasones
            return `<g transform="translate(174, 78)" stroke="#ffffff" fill="none"><circle cx="0" cy="0" r="12.5" stroke-width="2.2"/><line x1="0" y1="-10" x2="0" y2="9" stroke-width="2"/><line x1="-8.5" y1="5" x2="7.5" y2="-4.5" stroke-width="2"/><line x1="8.5" y1="5" x2="-7.5" y2="-4.5" stroke-width="2"/></g><text x="264" y="88" font-family="'Arial Black', Arial, sans-serif" font-weight="900" font-size="26" fill="#ffffff" text-anchor="middle" letter-spacing="0.8">YAMAHA</text>`;
        case 9: // Footwork - FOOTWORK
            return `<g transform="translate(250, 88) scale(0.92, 1.05)"><text x="0" y="0" font-family="'Arial Black', Arial, sans-serif" font-weight="900" font-style="italic" font-size="27" fill="#d20e12" text-anchor="middle" letter-spacing="0.3">FOOTWORK</text></g>`;
        default:
            return `<text x="250" y="86" font-family="'Arial Black', sans-serif" font-weight="900" font-size="21" fill="#111111" text-anchor="middle">${(cCar.team || '').replace(/\s*\([^)]*\)/g, '').trim().toUpperCase()}</text>`;
    }
}

function getCar() { 
    const coverFill = cCar.cm || 'url(#cP)';
    return `<path d="M 115 244 L 385 244 L 385 258 C 385 261, 382 262, 378 262 L 122 262 C 118 262, 115 261, 115 258 Z" fill="#111111"/><path d="M 115 175 C 145 152, 210 152, 225 158 L 275 158 C 290 152, 355 152, 385 175 C 395 185, 390 220, 382 240 C 378 252, 368 260, 350 260 C 320 260, 305 248, 285 220 C 275 205, 225 205, 215 220 C 195 248, 180 260, 150 260 C 132 260, 122 252, 118 240 C 110 220, 105 185, 115 175 Z" fill="url(#cS)"/>
<path d="M 115 175 C 145 152, 210 152, 225 158 L 275 158 C 290 152, 355 152, 385 175 C 390 195, 380 215, 370 220 C 330 220, 310 175, 250 175 C 190 175, 170 220, 130 220 C 120 215, 110 195, 115 175 Z" fill="url(#cP)"/><path d="M 115 175 C 140 155, 210 155, 220 165 C 220 185, 120 195, 115 175 Z" fill="${cCar.pL}"/><path d="M 385 175 C 360 155, 290 155, 280 165 C 280 185, 380 195, 385 175 Z" fill="${cCar.pL}"/><path d="M 118 255 C 116 255, 115 257, 115 260 C 115 262, 117 262, 120 262 L 188 262 C 190 262, 192 260, 190 257 C 187 255, 182 255, 177 255 Z" fill="#111111"/><path d="M 382 255 C 384 255, 385 257, 385 260 C 385 262, 383 262, 380 262 L 312 262 C 310 262, 308 260, 310 257 C 313 255, 318 255, 323 255 Z" fill="#111111"/>
<path d="M 375 255 C 378 255, 380 257, 380 260 C 380 262, 378 262, 375 262 L 315 262 C 312 262, 310 260, 312 257 C 315 255, 320 255, 325 255 Z" fill="#111111"/><g transform="translate(0, -6)"><path d="M 236 92 C 236 62, 264 62, 264 92 C 264 100, 236 100, 236 92 Z" fill="${cCar.ec}"/><ellipse cx="250" cy="78" rx="7.5" ry="5.5" fill="#0a0a0a"/><circle cx="250" cy="115" r="8.5" fill="#fcd116"/><path d="M 243 113 Q 250 111 257 113 Q 257 116 250 116 Q 243 116 243 113 Z" fill="#111111"/><path d="M 238 92 C 242 125, 210 150, 185 180 C 175 190, 325 190, 315 180 C 290 150, 258 125, 262 92 Z" fill="${coverFill}"/><path d="M 248 92 Q 250 120 248 180 Q 250 180 252 180 Q 250 120 252 92 Z" fill="#cccccc"/></g><g stroke="#1a1a1a" stroke-width="4" stroke-linecap="butt"><line x1="115" y1="180" x2="212" y2="197"/><line x1="115" y1="220" x2="212" y2="220"/><line x1="385" y1="180" x2="288" y2="197"/><line x1="385" y1="220" x2="288" y2="220"/></g>

<g stroke="#1a1a1a" stroke-width="7" stroke-linecap="butt"><line x1="115" y1="195" x2="212" y2="206"/><line x1="385" y1="195" x2="288" y2="206"/></g>
<path d="M 198 212 C 200 192, 220 188, 250 188 C 280 188, 300 192, 302 212 C 305 235, 300 258, 292 258 L 208 258 C 200 258, 195 235, 198 212 Z" fill="#141414"/><circle cx="230" cy="204" r="7" fill="#151515" stroke="#333" stroke-width="2.1"/><circle cx="270" cy="204" r="7" fill="#151515" stroke="#333" stroke-width="2.1"/><circle cx="230" cy="204" r="4.2" fill="#0d0d0d"/><circle cx="270" cy="204" r="4.2" fill="#0d0d0d"/>


<path d="M 188 260 C 192 238, 205 220, 225 218 L 275 218 C 295 220, 308 238, 312 260 C 300 262, 200 262, 188 260 Z" fill="#080808"/><rect x="243" y="210" width="14" height="9" fill="#f00" rx="2.5"/><rect x="245" y="212" width="10" height="5" fill="#f66" rx="1"/>
<g><rect x="18" y="130" width="97" height="130" rx="14" fill="#0f0f0f"/><rect x="385" y="130" width="97" height="130" rx="14" fill="#0f0f0f"/></g><g transform="translate(0, 10)"><line x1="242" y1="62" x2="242" y2="235" stroke="#111" stroke-width="2.8" stroke-linecap="round"/><line x1="258" y1="62" x2="258" y2="235" stroke="#111" stroke-width="2.8" stroke-linecap="round"/><rect x="115" y="58" width="7" height="168" rx="3.5" fill="${cCar.ep}"/><rect x="115" y="58" width="7" height="34" rx="3.5" fill="${cCar.ea}"/><rect x="378" y="58" width="7" height="168" rx="3.5" fill="${cCar.ep}"/><rect x="378" y="58" width="7" height="34" rx="3.5" fill="${cCar.ea}"/>
<rect x="378" y="58" width="7" height="168" rx="3.5" fill="${cCar.ep}"/><rect x="378" y="58" width="7" height="34" rx="3.5" fill="${cCar.ea}"/><rect x="122" y="162" width="256" height="10" rx="2.5" fill="#111111"/>
<rect x="122" y="58" width="256" height="40" fill="${cCar.wm}" stroke="#e0e0e0" stroke-width="0.8"/><path d="M 122 58 L 158 58 C 156 78, 156 80, 158 98 L 122 98 Z" fill="${cCar.wa}"/><path d="M 378 58 L 342 58 C 344 78, 344 80, 342 98 L 378 98 Z" fill="${cCar.wa}"/>${getWingSponsor(cCar.id)}</g>`; 
}

function genSp() {
    spC.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 500 300" width="1000" height="600">${getDefs()}<g stroke="#1a1a1a" stroke-width="4" stroke-linecap="round"><line x1="144" y1="130" x2="240" y2="140"/><line x1="144" y1="145" x2="240" y2="145"/><line x1="356" y1="130" x2="260" y2="140"/><line x1="356" y1="145" x2="260" y2="145"/></g><g><rect x="100" y="110" width="44" height="60" rx="6" fill="#0f0f0f"/><rect x="356" y="110" width="44" height="60" rx="6" fill="#0f0f0f"/></g>${getCar()}</svg>`);
    spL.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 500 300" width="1000" height="600">${getDefs()}<g stroke="#1a1a1a" stroke-width="4" stroke-linecap="round"><line x1="137" y1="130" x2="240" y2="140"/><line x1="137" y1="145" x2="240" y2="145"/><line x1="352" y1="130" x2="260" y2="140"/><line x1="352" y1="145" x2="260" y2="145"/></g><g><path d="M 96 110 H 131 A 6 6 0 0 1 137 116 V 164 A 6 6 0 0 1 131 170 H 96 Z" fill="#0f0f0f"/><ellipse cx="96" cy="140" rx="5.6" ry="30" fill="#0a0a0a"/><ellipse cx="96" cy="140" rx="2.8" ry="18" fill="#141414" stroke="#333" stroke-width="1.5"/><path d="M 352 110 H 387 A 6 6 0 0 1 393 116 V 164 A 6 6 0 0 1 387 170 H 352 Z" fill="#0f0f0f"/><ellipse cx="352" cy="140" rx="4.2" ry="30" fill="#050505"/></g>${getCar()}</svg>`);
    spR.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 500 300" width="1000" height="600">${getDefs()}<g stroke="#1a1a1a" stroke-width="4" stroke-linecap="round"><line x1="148" y1="130" x2="240" y2="140"/><line x1="148" y1="145" x2="240" y2="145"/><line x1="363" y1="130" x2="260" y2="140"/><line x1="363" y1="145" x2="260" y2="145"/></g><g><path d="M 113 110 H 148 V 170 H 113 A 6 6 0 0 1 107 164 V 116 A 6 6 0 0 1 113 110 Z" fill="#0f0f0f"/><ellipse cx="148" cy="140" rx="4.2" ry="30" fill="#050505"/><path d="M 369 110 H 404 V 170 H 369 A 6 6 0 0 1 363 164 V 116 A 6 6 0 0 1 369 110 Z" fill="#0f0f0f"/><ellipse cx="404" cy="140" rx="5.6" ry="30" fill="#0a0a0a"/><ellipse cx="404" cy="140" rx="2.8" ry="18" fill="#141414" stroke="#333" stroke-width="1.5"/></g>${getCar()}</svg>`);
}

function initB() { 
    const c = document.getElementById('team-buttons'); 
    if (!c) return; 

    c.innerHTML = ''; 
    grid.forEach(car => { 
        const b = document.createElement('button'); 
        b.className = 'team-btn' + (car.id === cCar.id ? ' selected' : ''); 
        b.innerText = `${car.team}`; 
        b.onclick = () => {
            if (!audioInitialized) initAudio();
            cCar = car;
            sUp = car.shiftUpRpm;
            maxR = car.maxRpm;
            genSp();
            initB();
            canvas.focus();
        }; 
        c.appendChild(b); 
    }); 
}
