let currentState = 'language'; 
let currentLangIndex = 0;
let currentMenuIndex = 0;
let userLang = 'en'; 

let selectedGameMode = '';
let currentCarIndex = 0;
let lastSelectedCarIndex = 0;
let selectedDriver = ''; 

function setMenuMusicVolume(audio) {
    if (!audio) return;
    const isTouch = window.matchMedia && window.matchMedia('(hover: none) or (pointer: coarse)').matches;
    audio.volume = isTouch ? 1.0 : 0.4;
}
window.setMenuMusicVolume = setMenuMusicVolume;

function reproducirMusicaPrincipal() {
    let audio = document.getElementById('menu-bgm');
    if (audio) setMenuMusicVolume(audio);
    if (audio && !audio.src.includes('menumusic.mp3')) {
        audio.src = 'music/menumusic.mp3';
        audio.currentTime = 0;
        audio.play().catch(e => console.log(e));
    }
}


// ==========================================
// BASE DE DATOS E IMÁGENES
// ==========================================
const f1Teams1991 = [
    { id: 'mclaren', name: 'MCLAREN HONDA', img: 'cars/mclaren.png', chassis: 'MP4/6', engine: 'HONDA RA121E V12', disp: '3499 cc', hp: '710 HP', weight: '505 KG', gearbox: '6-SPD MANUAL', brakes: 'CARBON/CARBON', tyres: 'GOODYEAR', d1: '1. A. SENNA', d2: '2. G. BERGER' },
    { id: 'williams', name: 'WILLIAMS RENAULT', img: 'cars/williams.png', chassis: 'FW14', engine: 'RENAULT RS3 V10', disp: '3493 cc', hp: '700 HP', weight: '505 KG', gearbox: '6-SPD SEMI-AUTO', brakes: 'CARBON/CARBON', tyres: 'GOODYEAR', d1: '5. N. MANSELL', d2: '6. R. PATRESE' },
    { id: 'ferrari', name: 'FERRARI', img: 'cars/ferrari.png', chassis: '642 / 643', engine: 'FERRARI 037 V12', disp: '3499 cc', hp: '710 HP', weight: '505 KG', gearbox: '7-SPD SEMI-AUTO', brakes: 'CARBON/CARBON', tyres: 'GOODYEAR', d1: '27. A. PROST', d2: '28. J. ALESI' },
    { id: 'benetton', name: 'BENETTON FORD', img: 'cars/benetton.png', chassis: 'B191', engine: 'FORD HBA5 V8', disp: '3494 cc', hp: '660 HP', weight: '505 KG', gearbox: '6-SPD MANUAL', brakes: 'CARBON/CARBON', tyres: 'PIRELLI', d1: '19. M. SCHUMACHER', d2: '20. N. PIQUET' },
    { id: 'jordan', name: 'JORDAN FORD', img: 'cars/jordan.png', chassis: '191', engine: 'FORD HBA4 V8', disp: '3494 cc', hp: '650 HP', weight: '505 KG', gearbox: '6-SPD MANUAL', brakes: 'CARBON/CARBON', tyres: 'GOODYEAR', d1: '32. B. GACHOT', d2: '33. A. DE CESARIS' },
    { id: 'tyrrell', name: 'TYRRELL HONDA', img: 'cars/tyrrell.png', chassis: '020', engine: 'HONDA RA101E V10', disp: '3493 cc', hp: '680 HP', weight: '505 KG', gearbox: '6-SPD MANUAL', brakes: 'CARBON/CARBON', tyres: 'PIRELLI', d1: '3. S. NAKAJIMA', d2: '4. S. MODENA' },
    { id: 'minardi', name: 'MINARDI FERRARI', img: 'cars/minardi.png', chassis: 'M191', engine: 'FERRARI 037 V12', disp: '3499 cc', hp: '700 HP', weight: '505 KG', gearbox: '6-SPD MANUAL', brakes: 'CARBON/CARBON', tyres: 'PIRELLI', d1: '23. P. MARTINI', d2: '24. G. MORBIDELLI' },
    { id: 'lotus', name: 'LOTUS JUDD', img: 'cars/lotus.png', chassis: '102B', engine: 'JUDD EV V8', disp: '3496 cc', hp: '640 HP', weight: '505 KG', gearbox: '6-SPD MANUAL', brakes: 'CARBON/CARBON', tyres: 'GOODYEAR', d1: '11. M. HÄKKINEN', d2: '12. J. HERBERT' },
    { id: 'ligier', name: 'LIGIER LAMBORGHINI', img: 'cars/ligier.png', chassis: 'JS35', engine: 'LAMBORGHINI 3512 V12', disp: '3493 cc', hp: '640 HP', weight: '505 KG', gearbox: '6-SPD MANUAL', brakes: 'CARBON/CARBON', tyres: 'GOODYEAR', d1: '25. T. BOUTSEN', d2: '26. E. COMAS' },
    { id: 'leyton', name: 'LEYTON HOUSE ILMOR', img: 'cars/leyton.png', chassis: 'CG911', engine: 'ILMOR 2175A V10', disp: '3493 cc', hp: '680 HP', weight: '505 KG', gearbox: '6-SPD MANUAL', brakes: 'CARBON/CARBON', tyres: 'GOODYEAR', d1: '15. M. GUGELMIN', d2: '16. I. CAPELLI' },
    { id: 'dallara', name: 'DALLARA JUDD', img: 'cars/dallara.png', chassis: '191', engine: 'JUDD GV V10', disp: '3496 cc', hp: '660 HP', weight: '505 KG', gearbox: '6-SPD MANUAL', brakes: 'CARBON/CARBON', tyres: 'PIRELLI', d1: '21. E. PIRRO', d2: '22. J.J. LEHTO' },
    { id: 'brabham', name: 'BRABHAM YAMAHA', img: 'cars/brabham.png', chassis: 'BT60Y', engine: 'YAMAHA OX99 V12', disp: '3498 cc', hp: '660 HP', weight: '505 KG', gearbox: '6-SPD MANUAL', brakes: 'CARBON/CARBON', tyres: 'PIRELLI', d1: '7. M. BRUNDLE', d2: '8. M. BLUNDELL' },
    { id: 'footwork', name: 'FOOTWORK PORSCHE', img: 'cars/footwork.png', chassis: 'FA12', engine: 'PORSCHE 3512 V12', disp: '3499 cc', hp: '680 HP', weight: '505 KG', gearbox: '6-SPD MANUAL', brakes: 'CARBON/CARBON', tyres: 'GOODYEAR', d1: '9. M. ALBORETO', d2: '10. A. CAFFI' }
];

const teamImages = {};
f1Teams1991.forEach(team => {
    const imagen = new Image();
    imagen.onload = () => {
        if (currentState === 'carousel' && f1Teams1991[currentCarIndex] && f1Teams1991[currentCarIndex].id === team.id) {
            const cvsC = document.getElementById('carousel-canvas');
            if (cvsC) dibujarF1(cvsC.getContext('2d'), team);
        }
    };
    imagen.src = team.img;
    teamImages[team.id] = imagen;
});

// DECLARACIÓN DEL DICCIONARIO DE IDIOMAS (Faltaba esto y generaba el error)
const diccionario = {
    en: {
        fp: "FREE PRACTISE", gp: "GRAND PRIX", ch: "CHAMPIONSHIP", opt: "OPTIONS", back: "BACK",
        chas: "CHASSIS", eng: "ENGINE", disp: "CAPACITY", pwr: "MAX POWER", wgt: "WEIGHT",
        gear: "GEARBOX", brk: "BRAKES", tyr: "TYRES", brakes_val: "CARBON/CARBON",
        sel: "SELECT", round_lbl: "ROUND: ", length_lbl: "LENGTH: ",
        hub_title: "RACE WEEKEND", hub_setup: "CAR SETUP", hub_qualy: "QUALIFYING", hub_race: "RACE",
        set_title: "CAR SETUP", set_aero: "AERODYNAMICS", set_gear: "GEAR RATIO", set_trans: "TRANSMISSION", set_tires: "TYRES", start: "START RACE",
        trans_auto: "AUTO", trans_manual: "MANUAL",
        gear_short: "SHORT", gear_mid: "MID", gear_long: "LONG",
        tire_soft: "SOFT", tire_mid: "MID", tire_hard: "HARD",
        aero_low: "LOW", aero_mid: "MID", aero_high: "HIGH",
        opt_title: "GAME OPTIONS", opt_diff: "DIFFICULTY", opt_laps: "RACE LAPS", opt_units: "SPEED UNITS",
        diff_rookie: "ROOKIE", diff_advanced: "ADVANCED", diff_pro: "PRO", diff_expert: "EXPERT",
        laps_5: "5 LAPS", laps_10: "10 LAPS", laps_15: "15 LAPS",
        units_kph: "KPH (KM/H)", units_mph: "MPH",
        opt_controls: "CONTROLS / JOYSTICK", back_menu: "BACK TO MENU",
        new_ch: "NEW CHAMPIONSHIP", cont_ch: "CONTINUE", save_game: "SAVE GAME", next_round: "NEXT ROUND",
        yes_retire: "YES (RETIRE)", no_resume: "NO (RESUME)",
        hud_race_ctrl: "RACE CONTROL", hud_lap: "LAP ", hud_chrono: "CHRONO",
        hud_tires: "TIRES", hud_gear: "GEAR",
        btn_pause: "❚❚ PAUSE", btn_ingame_back: "BACK",
        touch_gas: "▲ GAS", touch_brk: "▼ BRK", pc_ctrl_title: "CONTROLS"
    },
    es: {
        fp: "PRÁCTICA LIBRE", gp: "GRAN PREMIO", ch: "CAMPEONATO", opt: "OPCIONES", back: "VOLVER",
        chas: "CHASIS", eng: "MOTOR", disp: "CILINDRADA", pwr: "POTENCIA MÁX", wgt: "PESO MÍN",
        gear: "CAJA", brk: "FRENOS", tyr: "NEUMÁTICO", brakes_val: "CARBONO/CARBONO",
        sel: "SELECCIONAR", round_lbl: "RONDA: ", length_lbl: "LONGITUD: ",
        hub_title: "GRAN PREMIO", hub_setup: "CONFIG. AUTO", hub_qualy: "CLASIFICACIÓN", hub_race: "CARRERA",
        set_title: "CONFIG. AUTO", set_aero: "AERODINÁMICA", set_gear: "RELACIÓN DE CAJA", set_trans: "TRANSMISIÓN", set_tires: "NEUMÁTICOS", start: "SALIR A PISTA",
        trans_auto: "AUTOMÁTICA", trans_manual: "MANUAL",
        gear_short: "CORTA", gear_mid: "MEDIA", gear_long: "LARGA",
        tire_soft: "BLANDOS", tire_mid: "MEDIOS", tire_hard: "DUROS",
        aero_low: "BAJA", aero_mid: "MEDIA", aero_high: "ALTA",
        opt_title: "OPCIONES DE JUEGO", opt_diff: "DIFICULTAD", opt_laps: "VUELTAS", opt_units: "UNIDADES",
        diff_rookie: "NOVATO", diff_advanced: "AVANZADO", diff_pro: "PRO", diff_expert: "EXPERTO",
        laps_5: "5 VUELTAS", laps_10: "10 VUELTAS", laps_15: "15 VUELTAS",
        units_kph: "KM/H", units_mph: "MPH",
        opt_controls: "CONTROLES / JOYSTICK", back_menu: "VOLVER AL MENÚ",
        new_ch: "NUEVO CAMPEONATO", cont_ch: "CONTINUAR", save_game: "GUARDAR JUEGO", next_round: "SIGUIENTE FECHA",
        yes_retire: "SÍ (ABANDONAR)", no_resume: "NO (REANUDAR)",
        hud_race_ctrl: "CONTROL DE CARRERA", hud_lap: "VTA ", hud_chrono: "CRONO",
        hud_tires: "GOMAS", hud_gear: "MARCHA",
        btn_pause: "❚❚ PAUSA", btn_ingame_back: "VOLVER",
        touch_gas: "▲ ACL", touch_brk: "▼ FRN", pc_ctrl_title: "CONTROLES"
    }
};

// ==========================================
// NAVEGACIÓN PRINCIPAL
// ==========================================
function applyLanguageUI(lang) {
    const d = diccionario[lang] || diccionario.en;
    const setTxt = (id, val) => { const el = document.getElementById(id); if (el) el.innerText = val; };
    const setSel = (sel, val) => { const el = document.querySelector(sel); if (el) el.innerText = val; };

    // Menú Principal
    setTxt('menu-fp', d.fp);
    setTxt('menu-gp', d.gp);
    setTxt('menu-ch', d.ch);
    setTxt('menu-options', d.opt);
    setTxt('menu-back', d.back);

    // Carrusel y Pistas
    setTxt('btn-carousel-back', d.back);
    setTxt('btn-track-back', d.back);
    const roundSpan = document.getElementById('track-round');
    if (roundSpan && roundSpan.parentElement && roundSpan.parentElement.firstChild && roundSpan.parentElement.firstChild.nodeType === 3) {
        roundSpan.parentElement.firstChild.nodeValue = d.round_lbl;
    }
    const lenSpan = document.getElementById('track-length');
    if (lenSpan && lenSpan.parentElement && lenSpan.parentElement.firstChild && lenSpan.parentElement.firstChild.nodeType === 3) {
        lenSpan.parentElement.firstChild.nodeValue = d.length_lbl;
    }

    // Submenú Campeonato
    setTxt('champ-submenu-title', d.ch);
    setTxt('btn-new-championship', d.new_ch);
    setTxt('btn-continue-championship', d.cont_ch);
    setTxt('btn-champ-mode-back', d.back);

    // Race Hub
    setSel('#gp-hub-screen .setup-title-box', d.hub_title);
    setTxt('btn-hub-setup', d.hub_setup);
    setTxt('btn-hub-qualy', d.hub_qualy);
    setTxt('btn-hub-race', d.hub_race);
    setTxt('btn-hub-back', d.back);

    // Car Setup (Garage)
    setTxt('setup-title', d.set_title);
    setTxt('lbl-setup-trans', d.set_trans);
    setTxt('lbl-setup-gears', d.set_gear);
    setTxt('lbl-setup-tires', d.set_tires);
    setTxt('lbl-setup-aero', d.set_aero);
    setTxt('btn-setup-back', d.back);
    setTxt('btn-setup-start', d.start);
    setSel('.setup-list[data-type="trans"] li[data-val="auto"]', d.trans_auto);
    setSel('.setup-list[data-type="trans"] li[data-val="manual"]', d.trans_manual);
    setSel('.setup-list[data-type="gears"] li[data-val="short"]', d.gear_short);
    setSel('.setup-list[data-type="gears"] li[data-val="mid"]', d.gear_mid);
    setSel('.setup-list[data-type="gears"] li[data-val="long"]', d.gear_long);
    setSel('.setup-list[data-type="tires"] li[data-val="soft"]', d.tire_soft);
    setSel('.setup-list[data-type="tires"] li[data-val="mid"]', d.tire_mid);
    setSel('.setup-list[data-type="tires"] li[data-val="hard"]', d.tire_hard);
    setSel('.setup-list[data-type="aero"] li[data-val="low"]', d.aero_low);
    setSel('.setup-list[data-type="aero"] li[data-val="mid"]', d.aero_mid);
    setSel('.setup-list[data-type="aero"] li[data-val="high"]', d.aero_high);

    // Opciones de Juego
    setSel('#options-screen .setup-title-box', d.opt_title);
    const optHeaders = document.querySelectorAll('#options-screen .panel-header');
    if (optHeaders[0]) optHeaders[0].innerText = d.opt_diff;
    if (optHeaders[1]) optHeaders[1].innerText = d.opt_laps;
    if (optHeaders[2]) optHeaders[2].innerText = d.opt_units;
        setSel('.setup-list[data-type="difficulty"] li[data-val="rookie"]', d.diff_rookie);
    setSel('.setup-list[data-type="difficulty"] li[data-val="advanced"]', d.diff_advanced);
    setSel('.setup-list[data-type="difficulty"] li[data-val="pro"]', d.diff_pro);
    setSel('.setup-list[data-type="difficulty"] li[data-val="expert"]', d.diff_expert);
    setSel('.setup-list[data-type="laps"] li[data-val="5"]', d.laps_5);
    setSel('.setup-list[data-type="laps"] li[data-val="10"]', d.laps_10);
    setSel('.setup-list[data-type="laps"] li[data-val="15"]', d.laps_15);
    setSel('.setup-list[data-type="units"] li[data-val="kph"]', d.units_kph);
    setSel('.setup-list[data-type="units"] li[data-val="mph"]', d.units_mph);
    setTxt('btn-open-controls', d.opt_controls);
    setTxt('btn-options-back', d.back_menu);

    // Modales y Winner
    setTxt('btn-quit-yes', d.yes_retire);
    setTxt('btn-quit-no', d.no_resume);
    setTxt('btn-winner-close', d.cont_ch);

    // HUD y Controles In-Game
    const leftTitles = document.querySelectorAll('#zone-left .info-box .title');
    if (leftTitles[0]) leftTitles[0].innerText = d.hud_race_ctrl;
    if (leftTitles[1]) leftTitles[1].innerText = d.hud_chrono;
    const lapSpan = document.getElementById('ui-lap');
    if (lapSpan && lapSpan.parentElement && lapSpan.parentElement.firstChild && lapSpan.parentElement.firstChild.nodeType === 3) {
        lapSpan.parentElement.firstChild.nodeValue = d.hud_lap;
    }
    const fuelEl = document.getElementById('ui-fuel');
    if (fuelEl && fuelEl.previousElementSibling) fuelEl.previousElementSibling.textContent = d.hud_tires;
    const gearEl = document.getElementById('ui-gear');
    if (gearEl && gearEl.previousElementSibling) gearEl.previousElementSibling.textContent = d.hud_gear;

    setTxt('btn-pause', d.btn_pause);
    setTxt('btn-ingame-back', d.btn_ingame_back);
    setTxt('btn-accel-touch', d.touch_gas);
    setTxt('btn-brake-touch', d.touch_brk);
    setSel('.controls-guide h4', d.pc_ctrl_title);

    if (typeof window.updatePcControlsGuide === 'function') window.updatePcControlsGuide();
    if (window.uiCache) {
        window.uiCache.lblLang = '';
        window.uiCache.leaderboard = '';
    }
}
window.applyLanguageUI = applyLanguageUI;

function irAlMenu(lang) {
    reproducirMusicaPrincipal();
    setMenuMusicVolume(document.getElementById('menu-bgm'));

    userLang = lang;
    applyLanguageUI(lang);

    document.getElementById('splash-screen').classList.remove('active');
    document.getElementById('main-menu').classList.add('active');
    document.getElementById('background-layer').style.filter = 'brightness(0.4)'; 
    currentState = 'menu';
}

function volverAIdioma() {
    document.getElementById('main-menu').classList.remove('active');
    document.getElementById('splash-screen').classList.add('active');
    document.getElementById('background-layer').style.filter = 'none'; 
    currentState = 'language';
    let menuItems = document.querySelectorAll('#menu-list li');
    menuItems[currentMenuIndex].classList.remove('selected');
    currentMenuIndex = 0;
    menuItems[currentMenuIndex].classList.add('selected');
}

document.addEventListener('DOMContentLoaded', () => {
    const langItems = document.querySelectorAll('.lang-option');
    const menuItems = document.querySelectorAll('#menu-list li');

    langItems.forEach((item, index) => {
        item.addEventListener('click', () => {
            if (currentState === 'language') {
                langItems[currentLangIndex].classList.remove('selected');
                currentLangIndex = index;
                langItems[currentLangIndex].classList.add('selected');
                irAlMenu(item.getAttribute('data-lang'));
            }
        });
    });

    menuItems.forEach((item, index) => {
        item.addEventListener('click', () => {
            if (currentState === 'menu') {
                menuItems[currentMenuIndex].classList.remove('selected');
                currentMenuIndex = index;
                menuItems[currentMenuIndex].classList.add('selected');
                
                let selectedMode = item.getAttribute('data-mode');
                if (selectedMode === 'options') {
                     document.getElementById('main-menu').classList.remove('active');
                     document.getElementById('options-screen').classList.add('active');
                     currentState = 'options';
                }
                else if (selectedMode === 'championship') {
                     document.getElementById('main-menu').classList.remove('active');
                     document.getElementById('champ-mode-screen').classList.add('active');
                     currentState = 'champ_mode';
                }
                else if (selectedMode === 'back') volverAIdioma();
                else abrirCarrusel(selectedMode);
            }
        });
    });
});

// ==========================================
// CARRUSEL DE AUTOS
// ==========================================
function dibujarF1(ctx, team) {
    const cvs = ctx.canvas;
    const dpr = Math.min(window.devicePixelRatio || 1, 3);
    const targetW = Math.round(600 * dpr);
    const targetH = Math.round(200 * dpr);
    if (cvs.width !== targetW || cvs.height !== targetH) {
        cvs.width = targetW;
        cvs.height = targetH;
    }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';
    ctx.clearRect(0, 0, 600, 200);
    const img = teamImages[team.id];
    if (img.complete && img.naturalWidth !== 0) {
        const w = 550; 
        const h = img.height * (w / img.width);
        const x = 300 - (w / 2);
        const y = 90 - (h / 2); 
        ctx.fillStyle = 'rgba(0,0,0,0.6)';
        ctx.beginPath(); ctx.ellipse(300, y + h + 5, w * 0.45, 8, 0, 0, Math.PI*2); ctx.fill();
        ctx.drawImage(img, x, y, w, h);
    }
}

function abrirCarrusel(modo) {
    selectedGameMode = modo;
    document.getElementById('main-menu').classList.remove('active');
    document.getElementById('carousel-screen').classList.add('active');
    currentState = 'carousel';
    currentCarIndex = lastSelectedCarIndex;
    actualizarCarruselVisual();
}

function cerrarCarrusel() {
    document.getElementById('carousel-screen').classList.remove('active');
    document.getElementById('main-menu').classList.add('active');
    currentState = 'menu';
    reproducirMusicaPrincipal();
}

function actualizarCarruselVisual() {
    const team = f1Teams1991[currentCarIndex];
    const dict = diccionario[userLang];
    
    document.getElementById('carousel-team-name').innerText = team.name;
    document.getElementById('lbl-chassis').innerText = dict.chas;
    document.getElementById('val-chassis').innerText = team.chassis;
    document.getElementById('lbl-engine').innerText = dict.eng;
    document.getElementById('val-engine').innerText = team.engine;
    document.getElementById('lbl-disp').innerText = dict.disp;
    document.getElementById('val-disp').innerText = team.disp;
    document.getElementById('lbl-hp').innerText = dict.pwr;
    document.getElementById('val-hp').innerText = team.hp;
    document.getElementById('lbl-weight').innerText = dict.wgt;
    document.getElementById('val-weight').innerText = team.weight;
    
    let gb = team.gearbox;
    if (userLang === 'es') gb = gb.replace('6-SPD MANUAL', 'MANUAL 6-VEL').replace('6-SPD SEMI-AUTO', 'SEMI-AUTO 6-VEL').replace('7-SPD SEMI-AUTO', 'SEMI-AUTO 7-VEL');
    document.getElementById('lbl-gearbox').innerText = dict.gear;
    document.getElementById('val-gearbox').innerText = gb;
    
    document.getElementById('lbl-brakes').innerText = dict.brk;
    document.getElementById('val-brakes').innerText = (userLang === 'es' && team.brakes === 'CARBON/CARBON') ? dict.brakes_val : team.brakes;
    document.getElementById('lbl-tyres').innerText = dict.tyr;
    document.getElementById('val-tyres').innerText = team.tyres;
    
    document.getElementById('btn-driver1').innerText = team.d1;
    document.getElementById('btn-driver2').innerText = team.d2;
    
    const ctxC = document.getElementById('carousel-canvas').getContext('2d');
    dibujarF1(ctxC, team);

    document.getElementById("btn-prev-car").style.opacity = currentCarIndex === 0 ? "0.3" : "1";
    document.getElementById("btn-prev-car").style.pointerEvents = currentCarIndex === 0 ? "none" : "auto";
    document.getElementById("btn-next-car").style.opacity = currentCarIndex === f1Teams1991.length - 1 ? "0.3" : "1";
    document.getElementById("btn-next-car").style.pointerEvents = currentCarIndex === f1Teams1991.length - 1 ? "none" : "auto";
}

document.getElementById('btn-prev-car').addEventListener('click', () => {
    if (currentCarIndex > 0) { currentCarIndex--; actualizarCarruselVisual(); }
});
document.getElementById('btn-next-car').addEventListener('click', () => {
    if (currentCarIndex < f1Teams1991.length - 1) { currentCarIndex++; actualizarCarruselVisual(); }
});
document.getElementById('btn-carousel-back').addEventListener('click', cerrarCarrusel);

// ==========================================
// SELECCIÓN DE PISTAS
// ==========================================
document.getElementById('btn-driver1').addEventListener('click', () => abrirMenuPistas(f1Teams1991[currentCarIndex].d1));
document.getElementById('btn-driver2').addEventListener('click', () => abrirMenuPistas(f1Teams1991[currentCarIndex].d2));

function abrirMenuPistas(pilotoElegido) {
    lastSelectedCarIndex = currentCarIndex;
    window.selectedDriver = pilotoElegido; 
    document.getElementById('carousel-screen').classList.remove('active');
    document.getElementById('track-screen').classList.add('active'); 
    currentState = 'tracks';

    const flechaIzq = document.getElementById('btn-prev');
    const flechaDer = document.getElementById('btn-next');
    const btnSeleccionar = document.getElementById('btn-track-select');
    
    if (selectedGameMode === 'championship') {
        flechaIzq.style.display = 'none';
        flechaDer.style.display = 'none';
        if (btnSeleccionar) btnSeleccionar.innerText = diccionario[userLang].cont_ch;
    } else {
        flechaIzq.style.display = 'block';
        flechaDer.style.display = 'block';
        if (btnSeleccionar) btnSeleccionar.innerText = diccionario[userLang].sel;
    }

    if (typeof getMaxTrackIndex === 'function' && typeof currentIndex !== 'undefined') {
        const maxIdx = getMaxTrackIndex();
        if (currentIndex > maxIdx) currentIndex = maxIdx;
        if (typeof updateCarousel === 'function') updateCarousel(currentIndex);
    }
}

document.getElementById('btn-track-back').addEventListener('click', () => {
    document.getElementById('track-screen').classList.remove('active');
    document.getElementById('carousel-screen').classList.add('active');
    currentState = 'carousel';
});

// ==========================================
// ENRUTADOR PRINCIPAL (BOTÓN SELECT / CONTINUE)
// ==========================================
document.getElementById('btn-track-select').addEventListener('click', () => {
    document.getElementById('track-screen').classList.remove('active');
    
    if (selectedGameMode === 'free_practise') {
        abrirMenuSetup();
    } else {
        let hub = document.getElementById('gp-hub-screen');
        if (!hub) return;

        let hubWrapper = hub.querySelector('.setup-wrapper');
        let trackImg = document.querySelector('.track-image'); 
        let trackTitle = document.querySelector('#gp-name') || document.getElementById('track-name');
        
        if (trackTitle) {
            let hubTitle = document.getElementById('hub-track-name');
            if (hubTitle) hubTitle.innerText = trackTitle.innerText;
        }
        
        if (trackImg && trackImg.src && hubWrapper) {
            hubWrapper.style.background = `linear-gradient(rgba(10,10,10,0.85), rgba(10,10,10,0.85)), url('${trackImg.src}') center/cover no-repeat`;
        }

        hub.classList.add('active');
        currentState = 'hub';
        
        const btnHubBack = document.getElementById('btn-hub-back');
        if (btnHubBack) {
            btnHubBack.innerText = (selectedGameMode === 'championship') 
                ? ((userLang === 'es') ? 'ABANDONAR CAMPEONATO' : 'ABANDON CHAMPIONSHIP') 
                : ((userLang === 'es') ? 'VOLVER' : 'BACK');
        }
    }
});

// ==========================================
// OPCIONES Y SETUP
// ==========================================
let gameSettings = { difficulty: 'rookie', laps: 5, units: 'kph' };
let playerSetup = { aero: 'mid', gears: 'mid', tires: 'mid', trans: 'auto' };

document.getElementById('btn-options-back').addEventListener('click', () => {
    document.getElementById('options-screen').classList.remove('active');
    document.getElementById('main-menu').classList.add('active'); 
    currentState = 'menu';
    reproducirMusicaPrincipal();
});

// ==========================================
// CONFIGURADOR DE CONTROLES (TECLADO + JOYSTICK USB)
// ==========================================
(function() {
    const STORAGE_KEY = 'f1_1991_control_bindings_v2';

    const DEFAULT_BINDINGS = {
        kb: {
            U: 'ArrowUp',
            D: 'ArrowDown',
            L: 'ArrowLeft',
            R: 'ArrowRight',
            GearUp: 'Numpad0',
            GearDown: 'Numpad1',
            Pause: 'KeyP',
            Fullscreen: 'KeyF'
        },
        gp: {
            U: { type: 'button', index: 2 },
            D: { type: 'button', index: 3 },
            L: { type: 'axis', index: 0, dir: -1 },
            R: { type: 'axis', index: 0, dir: 1 },
            GearUp: { type: 'button', index: 1 },
            GearDown: { type: 'button', index: 0 },
            Pause: { type: 'button', index: 9 },
            Fullscreen: null
        }
    };

    const ACTIONS = [
        { key: 'U', en: 'ACCELERATE', es: 'ACELERAR' },
        { key: 'D', en: 'BRAKE', es: 'FRENAR' },
        { key: 'L', en: 'STEER LEFT', es: 'DOBLAR IZQ.' },
        { key: 'R', en: 'STEER RIGHT', es: 'DOBLAR DER.' },
        { key: 'GearUp', en: 'GEAR UP (MANUAL)', es: 'SUBIR MARCHA' },
        { key: 'GearDown', en: 'GEAR DOWN (MANUAL)', es: 'BAJAR MARCHA' },
        { key: 'Pause', en: 'PAUSE', es: 'PAUSA' },
        { key: 'Fullscreen', en: 'FULL SCREEN', es: 'PANTALLA COMPLETA' }
    ];

    function cloneDefaults() {
        return JSON.parse(JSON.stringify(DEFAULT_BINDINGS));
    }

    function loadBindings() {
        const base = cloneDefaults();
        try {
            const raw = localStorage.getItem(STORAGE_KEY);
            if (!raw) return base;
            const parsed = JSON.parse(raw);
            if (parsed && parsed.kb) Object.assign(base.kb, parsed.kb);
            if (parsed && parsed.gp) Object.assign(base.gp, parsed.gp);
        } catch (err) {}
        return base;
    }

    function saveBindings() {
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(window.controlBindings));
        } catch (err) {}
    }

    window.controlBindings = loadBindings();
    window.isRemappingControl = false;

    function formatKeyCode(code) {
        if (!code) return '---';
        const map = {
            ArrowUp: '↑', ArrowDown: '↓', ArrowLeft: '←', ArrowRight: '→',
            Space: 'SPACE', ShiftLeft: 'L-SHIFT', ShiftRight: 'R-SHIFT',
            ControlLeft: 'L-CTRL', ControlRight: 'R-CTRL', AltLeft: 'L-ALT',
            Enter: 'ENTER'
        };
        if (map[code]) return map[code];
        if (code.startsWith('Key')) return code.slice(3);
        if (code.startsWith('Digit')) return code.slice(5);
        if (code.startsWith('Numpad')) return 'NUM ' + code.slice(6);
        return code.toUpperCase();
    }

    function formatGpBinding(bind) {
        if (!bind) return '---';
        if (bind.type === 'button') return 'BTN ' + (bind.index + 1);
        if (bind.type === 'axis') {
            if (bind.index === 0) return bind.dir < 0 ? 'PAD ←' : 'PAD →';
            if (bind.index === 1) return bind.dir < 0 ? 'PAD ↑' : 'PAD ↓';
            return 'AXIS ' + bind.index + (bind.dir < 0 ? ' (-)' : ' (+)');
        }
        return '---';
    }

    window.updatePcControlsGuide = function() {
        const ul = document.querySelector('.controls-guide ul');
        if (!ul || !window.controlBindings) return;
        const kb = window.controlBindings.kb;
        const isEs = (typeof userLang !== 'undefined' && userLang === 'es');
        const moveStr = `${formatKeyCode(kb.L)} ${formatKeyCode(kb.R)} ${formatKeyCode(kb.U)} ${formatKeyCode(kb.D)}`;
        if (isEs) {
            ul.innerHTML = `
                <li><b>${moveStr}</b> Doblar, Acelerar, Frenar</li>
                <li><b>${formatKeyCode(kb.GearUp)}</b> Subir Marcha</li>
                <li><b>${formatKeyCode(kb.GearDown)}</b> Bajar Marcha</li>
                <li><b>${formatKeyCode(kb.Pause)}</b> Pausa &nbsp;|&nbsp; <b>${formatKeyCode(kb.Fullscreen)}</b> Pantalla Completa</li>
                <li class="note">Acelerar + Frenar = Sostener RPM</li>
            `;
        } else {
            ul.innerHTML = `
                <li><b>${moveStr}</b> Steer, Gas, Brake</li>
                <li><b>${formatKeyCode(kb.GearUp)}</b> Gear Up</li>
                <li><b>${formatKeyCode(kb.GearDown)}</b> Gear Down</li>
                <li><b>${formatKeyCode(kb.Pause)}</b> Pause &nbsp;|&nbsp; <b>${formatKeyCode(kb.Fullscreen)}</b> Full Screen</li>
                <li class="note">Gas + Brake = RPM Hold</li>
            `;
        }
    };

    let listenState = null;
    let gpPollRaf = null;
    let statusInterval = null;

    function getActiveGamepad() {
        if (!navigator.getGamepads) return null;
        const pads = navigator.getGamepads();
        for (let i = 0; i < pads.length; i++) {
            if (pads[i] && pads[i].connected) return pads[i];
        }
        return null;
    }

    function updateGamepadStatus() {
        const el = document.getElementById('ctrl-gamepad-status');
        if (!el) return;
        const isEs = (typeof userLang !== 'undefined' && userLang === 'es');
        const gp = getActiveGamepad();
        if (gp) {
            const shortName = (gp.id || 'USB Gamepad').slice(0, 42);
            el.classList.add('connected');
            el.textContent = (isEs ? 'JOYSTICK CONECTADO: ' : 'JOYSTICK CONNECTED: ') + shortName;
        } else {
            el.classList.remove('connected');
            el.textContent = isEs
                ? 'JOYSTICK: NO DETECTADO (APRETÁ CUALQUIER BOTÓN DEL JOYSTICK)'
                : 'JOYSTICK: NOT DETECTED (PRESS ANY BUTTON ON GAMEPAD)';
        }
    }

    function cancelListening() {
        listenState = null;
        window.isRemappingControl = false;
        if (gpPollRaf) {
            cancelAnimationFrame(gpPollRaf);
            gpPollRaf = null;
        }
        renderBindingsTable();
    }

    function renderBindingsTable() {
        const tbody = document.getElementById('ctrl-bindings-tbody');
        if (!tbody) return;
        const isEs = (typeof userLang !== 'undefined' && userLang === 'es');

        const titleEl = document.getElementById('controls-screen-title');
        const thAct = document.getElementById('ctrl-th-action');
        const thKb = document.getElementById('ctrl-th-kb');
        const thGp = document.getElementById('ctrl-th-gp');
        const hintEl = document.getElementById('ctrl-hint');
        const btnReset = document.getElementById('btn-controls-reset');
        const btnBack = document.getElementById('btn-controls-back');

        if (titleEl) titleEl.textContent = isEs ? 'CONTROLES' : 'CONTROLS';
        if (thAct) thAct.textContent = isEs ? 'ACCIÓN' : 'ACTION';
        if (thKb) thKb.textContent = isEs ? 'TECLADO' : 'KEYBOARD';
        if (thGp) thGp.textContent = 'JOYSTICK';
        if (hintEl) hintEl.textContent = isEs
            ? 'Acelerar + Frenar = Sostener RPM | ESC para cancelar'
            : 'Accelerate + Brake = RPM Hold | Press ESC to cancel';
        if (btnReset) btnReset.textContent = isEs ? 'RESTAURAR DEFECTO' : 'RESET DEFAULT';
        if (btnBack) btnBack.textContent = isEs ? 'VOLVER' : 'BACK';

        tbody.innerHTML = '';
        ACTIONS.forEach(act => {
            const tr = document.createElement('tr');
            const isKbListen = listenState && listenState.device === 'kb' && listenState.action === act.key;
            const isGpListen = listenState && listenState.device === 'gp' && listenState.action === act.key;

            const kbText = isKbListen ? (isEs ? 'PULSÁ UNA TECLA...' : 'PRESS A KEY...') : formatKeyCode(window.controlBindings.kb[act.key]);
            const gpText = isGpListen ? (isEs ? 'PULSÁ UN BOTÓN...' : 'PRESS A BUTTON...') : formatGpBinding(window.controlBindings.gp[act.key]);

            tr.innerHTML = `
                <td>${isEs ? act.es : act.en}</td>
                <td><button type="button" class="ctrl-bind-btn ${isKbListen ? 'listening' : ''}" data-dev="kb" data-act="${act.key}">${kbText}</button></td>
                <td><button type="button" class="ctrl-bind-btn ${isGpListen ? 'listening' : ''}" data-dev="gp" data-act="${act.key}">${gpText}</button></td>
            `;
            tbody.appendChild(tr);
        });
    }

    function startGpListening(action) {
        const gp = getActiveGamepad();
        const restAxes = gp && gp.axes ? Array.from(gp.axes) : [];
        const restButtons = gp && gp.buttons ? gp.buttons.map(b => !!b.pressed) : [];

        function poll() {
            if (!listenState || listenState.device !== 'gp') return;
            const pad = getActiveGamepad();
            if (pad) {
                for (let b = 0; b < pad.buttons.length; b++) {
                    if (pad.buttons[b].pressed && !restButtons[b]) {
                        const newBind = { type: 'button', index: b };
                        Object.keys(window.controlBindings.gp).forEach(k => {
                            const cur = window.controlBindings.gp[k];
                            if (k !== action && cur && cur.type === newBind.type && cur.index === newBind.index) {
                                window.controlBindings.gp[k] = null;
                            }
                        });
                        window.controlBindings.gp[action] = newBind;
                        saveBindings();
                        cancelListening();
                        return;
                    }
                    if (!pad.buttons[b].pressed) restButtons[b] = false;
                }
                for (let a = 0; a < pad.axes.length; a++) {
                    const baseVal = (typeof restAxes[a] === 'number') ? restAxes[a] : 0;
                    const val = pad.axes[a];
                    if (Math.abs(val - baseVal) > 0.55 && Math.abs(val) > 0.5) {
                        const newBind = { type: 'axis', index: a, dir: val < 0 ? -1 : 1 };
                        Object.keys(window.controlBindings.gp).forEach(k => {
                            const cur = window.controlBindings.gp[k];
                            if (k !== action && cur && cur.type === newBind.type && cur.index === newBind.index && cur.dir === newBind.dir) {
                                window.controlBindings.gp[k] = null;
                            }
                        });
                        window.controlBindings.gp[action] = newBind;
                        saveBindings();
                        cancelListening();
                        return;
                    }
                }
            }
            gpPollRaf = requestAnimationFrame(poll);
        }
        gpPollRaf = requestAnimationFrame(poll);
    }

    document.addEventListener('DOMContentLoaded', () => {
        window.updatePcControlsGuide();

        const btnOpen = document.getElementById('btn-open-controls');
        const btnBack = document.getElementById('btn-controls-back');
        const btnReset = document.getElementById('btn-controls-reset');
        const tbody = document.getElementById('ctrl-bindings-tbody');

        if (btnOpen) {
            btnOpen.addEventListener('click', () => {
                document.getElementById('options-screen').classList.remove('active');
                document.getElementById('controls-screen').classList.add('active');
                currentState = 'controls';
                cancelListening();
                updateGamepadStatus();
                if (statusInterval) clearInterval(statusInterval);
                statusInterval = setInterval(updateGamepadStatus, 400);
            });
        }

        if (btnBack) {
            btnBack.addEventListener('click', () => {
                cancelListening();
                if (statusInterval) { clearInterval(statusInterval); statusInterval = null; }
                document.getElementById('controls-screen').classList.remove('active');
                document.getElementById('options-screen').classList.add('active');
                currentState = 'options';
            });
        }

        if (btnReset) {
            btnReset.addEventListener('click', () => {
                window.controlBindings = cloneDefaults();
                saveBindings();
                window.updatePcControlsGuide();
                cancelListening();
            });
        }

        if (tbody) {
            tbody.addEventListener('click', (e) => {
                const btn = e.target.closest('.ctrl-bind-btn');
                if (!btn) return;
                const dev = btn.getAttribute('data-dev');
                const act = btn.getAttribute('data-act');
                cancelListening();
                listenState = { device: dev, action: act };
                window.isRemappingControl = true;
                renderBindingsTable();
                if (dev === 'gp') startGpListening(act);
            });
        }
    });

    window.addEventListener('keydown', (e) => {
        if (!listenState) return;
        e.preventDefault();
        e.stopPropagation();
        if (e.code === 'Escape') {
            cancelListening();
            return;
        }
        if (listenState.device === 'kb') {
            Object.keys(window.controlBindings.kb).forEach(k => {
                if (k !== listenState.action && window.controlBindings.kb[k] === e.code) {
                    window.controlBindings.kb[k] = null;
                }
            });
            window.controlBindings.kb[listenState.action] = e.code;
            saveBindings();
            window.updatePcControlsGuide();
            cancelListening();
        }
    }, true);

    window.addEventListener('gamepadconnected', updateGamepadStatus);
    window.addEventListener('gamepaddisconnected', updateGamepadStatus);
})();

document.getElementById('btn-hub-back').addEventListener('click', () => {
    if (selectedGameMode === 'championship') {
        const modal = document.getElementById('abandon-champ-modal');
        const title = document.getElementById('abandon-champ-title');
        const btnYes = document.getElementById('btn-abandon-champ-yes');
        const btnNo = document.getElementById('btn-abandon-champ-no');
        const isEs = (userLang === 'es');

        if (title) title.innerText = isEs ? '¿ABANDONAR EL CAMPEONATO?' : 'ABANDON CHAMPIONSHIP?';
        if (btnYes) btnYes.innerText = isEs ? 'SÍ (ABANDONAR)' : 'YES (ABANDON)';
        if (btnNo) btnNo.innerText = isEs ? 'NO (CANCELAR)' : 'NO (CANCEL)';
        if (modal) modal.style.display = 'flex';
    } else {
        document.getElementById('gp-hub-screen').classList.remove('active');
        document.getElementById('track-screen').classList.add('active'); 
        currentState = 'tracks';
    }
});

const btnAbandonChampYes = document.getElementById('btn-abandon-champ-yes');
const btnAbandonChampNo = document.getElementById('btn-abandon-champ-no');

if (btnAbandonChampNo) {
    btnAbandonChampNo.addEventListener('click', () => {
        const modal = document.getElementById('abandon-champ-modal');
        if (modal) modal.style.display = 'none';
    });
}

if (btnAbandonChampYes) {
    btnAbandonChampYes.addEventListener('click', () => {
        const modal = document.getElementById('abandon-champ-modal');
        if (modal) modal.style.display = 'none';
        document.getElementById('gp-hub-screen').classList.remove('active');
        document.getElementById('main-menu').classList.add('active');
        currentState = 'menu';
        window.currentGameMode = '';
        window.championshipPoints = {};
        delete window.playerQualyPos;
        reproducirMusicaPrincipal();
    });
}

document.getElementById('btn-hub-setup').addEventListener('click', abrirMenuSetup);

function abrirMenuSetup() {
    if (document.getElementById('track-screen').classList.contains('active')) {
        document.getElementById('track-screen').classList.remove('active');
    }
    if (document.getElementById('gp-hub-screen') && document.getElementById('gp-hub-screen').classList.contains('active')) {
        document.getElementById('gp-hub-screen').classList.remove('active');
    }
    
    document.getElementById('setup-screen').classList.add('active');
    currentState = 'setup';
    document.getElementById('setup-car-img').src = f1Teams1991[currentCarIndex].img;

    let btnSetupStart = document.getElementById('btn-setup-start');
    if (btnSetupStart) {
        btnSetupStart.style.display = (selectedGameMode === 'free_practise') ? 'block' : 'none';
    }
}

document.getElementById('btn-setup-back').addEventListener('click', () => {
    document.getElementById('setup-screen').classList.remove('active');
    
    if (selectedGameMode === 'free_practise') {
        document.getElementById('track-screen').classList.add('active');
        currentState = 'tracks';
    } else {
        document.getElementById('gp-hub-screen').classList.add('active');
        currentState = 'hub';
    }
});

document.querySelectorAll('.setup-list li').forEach(item => {
    item.addEventListener('click', (e) => {
        if (e.target.classList.contains('mobile-disabled')) return;
        let tipo = e.target.parentElement.getAttribute('data-type');
        let valor = e.target.getAttribute('data-val');
        playerSetup[tipo] = valor;
        if (tipo === 'units') window.speedUnit = valor;
        else if (tipo === 'difficulty') window.raceDifficulty = valor;
        else if (tipo === 'laps') window.totalLaps = parseInt(valor, 10) || 5;
        const lista = document.querySelector(`.setup-list[data-type="${tipo}"]`);
        lista.querySelectorAll('li').forEach(li => li.classList.remove('active'));
        e.target.classList.add('active');
    });
});

// ==========================================
// SONIDOS DE CLICK EN MENÚS (WEB AUDIO API)
// ==========================================
(function() {
    function getUiAudioCtx() {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) return null;
        if (!window._uiAudioCtx) {
            window._uiAudioCtx = new AC();
        }
        return window._uiAudioCtx;
    }

    function ensureRunning(ctx, cb) {
        if (!ctx) return;
        if (ctx.state !== 'running') {
            ctx.resume().then(() => cb(ctx)).catch(() => cb(ctx));
        } else {
            cb(ctx);
        }
    }

    function getUiNoiseBuffer(ctx) {
        if (!window._uiNoiseBuf || window._uiNoiseBuf.sampleRate !== ctx.sampleRate) {
            const len = Math.floor(ctx.sampleRate * 0.025);
            const buf = ctx.createBuffer(1, len, ctx.sampleRate);
            const data = buf.getChannelData(0);
            for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
            window._uiNoiseBuf = buf;
        }
        return window._uiNoiseBuf;
    }

    function playMechTick(ctx, buf, startTime, freq, q, dur, vol) {
        const src = ctx.createBufferSource();
        src.buffer = buf;
        const filter = ctx.createBiquadFilter();
        filter.type = 'bandpass';
        filter.frequency.setValueAtTime(freq, startTime);
        filter.Q.setValueAtTime(q, startTime);
        const gain = ctx.createGain();
        gain.gain.setValueAtTime(vol, startTime);
        gain.gain.exponentialRampToValueAtTime(0.001, startTime + dur);
        src.connect(filter);
        filter.connect(gain);
        gain.connect(ctx.destination);
        src.start(startTime);
        src.stop(startTime + dur + 0.002);
    }

    function synthesizeClick(ctx, type) {
        const now = ctx.currentTime + 0.004;
        const buf = getUiNoiseBuffer(ctx);

                if (type === 'confirm') {
            playMechTick(ctx, buf, now, 1900, 0.9, 0.012, 1.6);
            playMechTick(ctx, buf, now + 0.018, 3100, 0.9, 0.013, 1.6);
        } else if (type === 'back') {
            playMechTick(ctx, buf, now, 1100, 0.9, 0.014, 1.6);
        } else {
            playMechTick(ctx, buf, now, 2400, 0.9, 0.012, 1.6);
        }
    }

    window.playUiClick = function(type = 'click') {
        try {
            const ctx = getUiAudioCtx();
            if (!ctx) return;
            ensureRunning(ctx, (activeCtx) => synthesizeClick(activeCtx, type));
        } catch (err) {}
    };

    document.addEventListener('pointerdown', function() {
        const ctx = getUiAudioCtx();
        if (ctx && ctx.state === 'suspended') {
            ctx.resume().catch(() => {});
        }
    }, { passive: true, capture: true });

    document.addEventListener('click', function(e) {
        const target = e.target.closest('button, .lang-option, #btn-about, #menu-list li, .setup-list li');
        if (!target) return;
        if (!target.closest('#game-ui, #coronation-screen')) return;
        if (target.disabled || target.classList.contains('disabled') || target.classList.contains('mobile-disabled')) return;

        const id = (target.id || '').toLowerCase();
        const mode = (target.getAttribute('data-mode') || '').toLowerCase();

        if (id.includes('back') || id.includes('close') || id === 'btn-quit-no' || mode === 'back') {
            window.playUiClick('back');
        } else if (
            id === 'btn-track-select' ||
            id === 'btn-hub-qualy' ||
            id === 'btn-hub-race' ||
            id === 'btn-setup-start' ||
            id === 'btn-quit-yes' ||
            target.classList.contains('driver-btn')
        ) {
            window.playUiClick('confirm');
        } else {
            window.playUiClick('click');
        }
    }, true);
})();