
function activarFullscreenPC() {
    const isPC = window.matchMedia && window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (!isPC) return;
    if (!document.fullscreenElement && !document.webkitFullscreenElement) {
        const el = document.documentElement;
        const req = el.requestFullscreen || el.webkitRequestFullscreen;
        if (req) {
            try {
                const p = req.call(el);
                if (p && typeof p.catch === 'function') p.catch(() => {});
            } catch (e) {}
        }
    }
}

// ==========================================
// CARGADOR DINÁMICO DE PISTAS Y FONDOS
// ==========================================
function cargarPistaYFondo(index, callback) {
    let baseName = tracks1991[index].image.split('/').pop().split('.')[0];
    
    if (typeof bgParallax !== 'undefined') {
        bgParallax.src = `pistas/fondos/fondo_${baseName}.webp`;
    }
    
    let oldScript = document.getElementById('track-script-dinamico');
    if (oldScript) oldScript.remove();
    
    let script = document.createElement('script');
    script.id = 'track-script-dinamico';
    script.src = `pistas/tracksdata/${baseName}.js`;
    
    script.onload = () => {
        if (typeof initMM === 'function') initMM();
        
        // Purga la caché de la GPU para obligar a dibujar el mapa nuevo
        if (typeof mmCaches !== 'undefined') {
            for (let key in mmCaches) delete mmCaches[key];
        }

        // NUEVO: calcular el mapa de velocidades y la aerodinámica de IA
        if (typeof window.bakeTrackPhysics === 'function') {
            window.bakeTrackPhysics();
        }
        
        if (callback) callback();
    };
    
    document.body.appendChild(script);
}


// ==========================================
// SINCRONIZACIÓN DE MENÚ Y MOTOR 3D
// ==========================================
function aplicarAutoElegido() {
    if (typeof f1Teams1991 === 'undefined' || typeof currentCarIndex === 'undefined' || typeof grid === 'undefined') return;
    
    let teamId = f1Teams1991[currentCarIndex].id;
    let autoFinal = grid[0]; 
    
    if (teamId === 'williams') autoFinal = grid[1];
    else if (teamId === 'benetton') autoFinal = grid[2];
    else if (teamId === 'ferrari') autoFinal = grid[3];
    else if (teamId === 'jordan') autoFinal = grid[4];
    else if (teamId === 'tyrrell') autoFinal = grid[5];
    else if (teamId === 'minardi') autoFinal = grid[6];
    else if (teamId === 'lotus') autoFinal = grid[7];
    else if (teamId === 'ligier') autoFinal = grid[8];
    else if (teamId === 'leyton') autoFinal = grid[9];
    else if (teamId === 'dallara') autoFinal = grid[10];
    else if (teamId === 'brabham') autoFinal = grid[11];
    else if (teamId === 'footwork') autoFinal = grid[12];
    
    cCar = autoFinal;
    sUp = 14800;
    maxR = 15100;
    
    if (typeof genSp === 'function') {
        genSp(); 
    }
}

function arrancarEnGrilla(isQualy = true) {
    if (typeof initAudio === 'function' && !audioInitialized) initAudio();
    if (typeof audioCtx !== 'undefined' && audioCtx && audioCtx.state === 'suspended') audioCtx.resume();
    
    // BUGFIX: Restaurar el volumen maestro si fue atenuado al finalizar la carrera anterior
    if (typeof masterGain !== 'undefined' && masterGain && audioCtx) {
        masterGain.gain.cancelScheduledValues(audioCtx.currentTime);
        masterGain.gain.setValueAtTime(0.6, audioCtx.currentTime);
    }
    
    let btnPause = document.getElementById('btn-pause');
        if (btnPause) {
            const isEsP = (typeof userLang !== 'undefined' && userLang === 'es');
            btnPause.innerText = isEsP ? "❚❚ PAUSA" : "❚❚ PAUSE";
            btnPause.classList.remove('active');
        }

        let controlsContainer = document.querySelector('.controls-container');
        if (controlsContainer) controlsContainer.style.removeProperty('display');
        
        let pcControls = document.querySelector('.pc-controls-panel');
        if (pcControls) pcControls.style.removeProperty('display');

        let zl = document.getElementById('zone-left');
        if (zl) zl.style.removeProperty('display');
        
        let zr = document.getElementById('zone-right');
        if (zr) zr.style.removeProperty('display');

        isEngineOn = true;
    rpm = 3000;
    speed = 0;
    
    let totalCars = typeof drivers1991 !== 'undefined' ? drivers1991.length : 26;
    let posSalida = 6 ;    
    trackPos = (totalCars - posSalida) * 9; 
    playerX = (posSalida % 2 === 0) ? -110 : 110;
    
    wheelSteer = 0;
    cameraYaw = 0;
    gear = 1;
    slideFactor = 0.0;
    gripRecoveryTimer = 0;
    if (typeof shiftTimer !== 'undefined') shiftTimer = 0;
    
    if (typeof initAI === 'function') initAI(posSalida, isQualy); 
    
    window.startSeqState = isQualy ? 6 : 0;
    window.startSeqTimer = 0;
    window.raceTime = 0;
    isPaused = false;
    if (typeof wasPaused !== 'undefined') wasPaused = false;
}

window.addEventListener('DOMContentLoaded', () => {
    // Estado inicial: Forzar ocultamiento de paneles al abrir el juego
    let initZl = document.getElementById('zone-left');
    if (initZl) initZl.style.setProperty('display', 'none', 'important');
    
    let initZr = document.getElementById('zone-right');
    if (initZr) initZr.style.setProperty('display', 'none', 'important');
    
    let initPc = document.querySelector('.pc-controls-panel');
    if (initPc) initPc.style.setProperty('display', 'none', 'important');
    
    let initCtrl = document.querySelector('.controls-container');
    if (initCtrl) initCtrl.style.setProperty('display', 'none', 'important');

    let btnTrackSelect = document.getElementById('btn-track-select');
    if (btnTrackSelect) {
        btnTrackSelect.addEventListener('click', () => {
            let btnQualy = document.getElementById('btn-hub-qualy');
            if (btnQualy) btnQualy.classList.remove('disabled');
        });
    }

    let btnRace = document.getElementById('btn-setup-start');
    if (btnRace) {
        btnRace.addEventListener('click', () => {
            activarFullscreenPC();
            cargarPistaYFondo(currentIndex, () => {
                window.isFreePractice = true;
                window.currentGameMode = 'free_practise';
                
                document.querySelectorAll('.screen').forEach(s => {
                    s.classList.remove('active');
                    s.style.display = ''; 
                });
                
                let bgLayer = document.getElementById('background-layer');
                if (bgLayer) bgLayer.style.display = 'none';

                let controlsContainer = document.querySelector('.controls-container');
                if (controlsContainer) {
                    controlsContainer.style.zIndex = '9999';
                    controlsContainer.style.pointerEvents = 'auto';
                }
                
                let pnlLive = document.getElementById('live-tuning-panel');
                if(pnlLive) pnlLive.style.display = 'flex';

                document.querySelectorAll('audio').forEach(audio => { 
                    audio.pause(); 
                    audio.currentTime = 0; 
                });

                aplicarAutoElegido();
                if (typeof applyCarSetup === 'function') applyCarSetup();
                arrancarEnGrilla(false);

                isQualifyingMode = false;
                currentLap = 1;
                totalLaps = 999;
                bestTime = 999999;
                lapTime = 0;
                isRaceFinished = false;
                qualifyingResultsShown = false;
                
                let cvs = document.getElementById('canvas');
                if (cvs) {
                    cvs.width = 720;
                    cvs.height = 420;
                    cvs.style.display = 'block';
                }

                if (typeof isRun !== 'undefined') {
                    isRun = true;
                    if (typeof lTime !== 'undefined') lTime = performance.now();
                    if (typeof loopActive !== 'undefined' && !loopActive) {
                        loopActive = true;
                        requestAnimationFrame(loop);
                    }
                }
                
                setTimeout(() => {
                    if (typeof triggerSafeZonesUpdate === 'function') triggerSafeZonesUpdate();
                    window.dispatchEvent(new Event('resize'));
                    if (cvs) cvs.focus();
                }, 50);
            });
        });
    }

    // Registrar modo de juego desde el menú principal
    let menuGp = document.getElementById('menu-gp');
    if (menuGp) {
        menuGp.addEventListener('click', () => { 
            window.currentGameMode = 'grand_prix'; 
            delete window.playerQualyPos; 
        });
    }
    // Inicializar estado del bonus track de forma segura ante navegadores restrictivos
    if (typeof window.bonusTrackUnlocked === 'undefined') {
        let unlocked = false;
        try {
            unlocked = localStorage.getItem('f1_1991_bonus_track_unlocked') === 'true';
        } catch (err) {
            unlocked = false;
        }
        window.bonusTrackUnlocked = unlocked;
    }

    window.setBonusTrackUnlocked = function(val) {
        window.bonusTrackUnlocked = !!val;
        try {
            localStorage.setItem('f1_1991_bonus_track_unlocked', window.bonusTrackUnlocked ? 'true' : 'false');
        } catch (err) {}
    };

    let menuCh = document.getElementById('menu-ch');
    if (menuCh) {
        menuCh.addEventListener('click', () => {
            window.currentGameMode = 'championship';
            delete window.playerQualyPos;
        });
    }

    let btnNewChamp = document.getElementById('btn-new-championship');
    if (btnNewChamp) {
        btnNewChamp.addEventListener('click', () => {
            window.currentGameMode = 'championship';
            delete window.playerQualyPos;
            currentIndex = 0;
            window.championshipPoints = {};
            if (typeof updateCarousel === 'function') updateCarousel(currentIndex);
            let champModeScr = document.getElementById('champ-mode-screen');
            if (champModeScr) champModeScr.classList.remove('active');
            if (typeof abrirCarrusel === 'function') abrirCarrusel('championship');
        });
    }

    let btnChampBack = document.getElementById('btn-champ-mode-back');
    if (btnChampBack) {
        btnChampBack.addEventListener('click', () => {
            let champModeScr = document.getElementById('champ-mode-screen');
            let mainMenu = document.getElementById('main-menu');
            if (champModeScr) champModeScr.classList.remove('active');
            if (mainMenu) mainMenu.classList.add('active');
            if (typeof currentState !== 'undefined') currentState = 'menu';
            if (typeof reproducirMusicaPrincipal === 'function') reproducirMusicaPrincipal();
        });
    }

    let fileInput = document.getElementById('champ-save-file-input');
    let btnContChamp = document.getElementById('btn-continue-championship');
    if (btnContChamp && fileInput) {
        btnContChamp.addEventListener('click', () => {
            fileInput.value = '';
            fileInput.click();
        });

        fileInput.addEventListener('change', (e) => {
            const file = e.target.files && e.target.files[0];
            if (!file) return;
            const reader = new FileReader();
            reader.onload = function(ev) {
                try {
                    const data = JSON.parse(String(ev.target.result || '{}'));
                    if (!data || typeof data !== 'object' || typeof data.currentIndex !== 'number') {
                        alert((typeof userLang !== 'undefined' && userLang === 'es')
                            ? 'Archivo de campeonato no válido.'
                            : 'Invalid championship save file.');
                        return;
                    }

                    window.currentGameMode = 'championship';
                    delete window.playerQualyPos;
                    currentIndex = Math.max(0, Math.min(CHAMPIONSHIP_ROUNDS - 1, Math.floor(data.currentIndex)));
                    window.championshipPoints = (data.championshipPoints && typeof data.championshipPoints === 'object')
                        ? data.championshipPoints
                        : {};

                    if (typeof data.carIndex === 'number' && typeof f1Teams1991 !== 'undefined') {
                        const safeCarIdx = Math.max(0, Math.min(f1Teams1991.length - 1, Math.floor(data.carIndex)));
                        if (typeof currentCarIndex !== 'undefined') currentCarIndex = safeCarIdx;
                        if (typeof lastSelectedCarIndex !== 'undefined') lastSelectedCarIndex = safeCarIdx;
                        if (typeof actualizarCarruselVisual === 'function') actualizarCarruselVisual();
                    }

                    if (data.selectedDriver) {
                        window.selectedDriver = data.selectedDriver;
                    }

                    if (data.settings) {
                        if (data.settings.difficulty) {
                            window.raceDifficulty = data.settings.difficulty;
                            const dLi = document.querySelector(`.setup-list[data-type="difficulty"] li[data-val="${data.settings.difficulty}"]`);
                            if (dLi) {
                                document.querySelectorAll('.setup-list[data-type="difficulty"] li').forEach(x => x.classList.remove('active'));
                                dLi.classList.add('active');
                            }
                        }
                        if (data.settings.laps) {
                            window.totalLaps = parseInt(data.settings.laps, 10) || 5;
                            const lLi = document.querySelector(`.setup-list[data-type="laps"] li[data-val="${window.totalLaps}"]`);
                            if (lLi) {
                                document.querySelectorAll('.setup-list[data-type="laps"] li').forEach(x => x.classList.remove('active'));
                                lLi.classList.add('active');
                            }
                        }
                        if (data.settings.units) {
                            window.speedUnit = data.settings.units;
                            const uLi = document.querySelector(`.setup-list[data-type="units"] li[data-val="${data.settings.units}"]`);
                            if (uLi) {
                                document.querySelectorAll('.setup-list[data-type="units"] li').forEach(x => x.classList.remove('active'));
                                uLi.classList.add('active');
                            }
                        }
                    }

                    if (data.bonusTrackUnlocked) {
                        window.setBonusTrackUnlocked(true);
                    }

                    if (typeof updateCarousel === 'function') updateCarousel(currentIndex);

                    let champModeScr = document.getElementById('champ-mode-screen');
                    if (champModeScr) champModeScr.classList.remove('active');

                    let trackScr = document.getElementById('track-screen');
                    if (trackScr) trackScr.classList.add('active');
                    if (typeof currentState !== 'undefined') currentState = 'tracks';

                    const flechaIzq = document.getElementById('btn-prev');
                    const flechaDer = document.getElementById('btn-next');
                    const btnSeleccionar = document.getElementById('btn-track-select');
                    if (flechaIzq) flechaIzq.style.display = 'none';
                    if (flechaDer) flechaDer.style.display = 'none';
                    if (btnSeleccionar) btnSeleccionar.innerText = (typeof userLang !== 'undefined' && userLang === 'es') ? 'CONTINUAR' : 'CONTINUE';
                } catch (err) {
                    alert((typeof userLang !== 'undefined' && userLang === 'es')
                        ? 'No se pudo leer el archivo de guardado.'
                        : 'Could not read the save file.');
                }
            };
            reader.readAsText(file);
        });
    }
});

const tracks1991 = [
  { round: 1, image: "pistas/layout/phoenix.webp", flag: "https://flagcdn.com/w80/us.png", gpName: "Phoenix Grand Prix", gpEvent: "United States 1991", trackName: "Phoenix Street Circuit", location: "Arizona, USA", length: "3.721 km", colors: { grass1: '#bda380', grass2: '#ad926f', kerb1: '#ff0000', kerb2: '#ffffff' } },
  { round: 2, image: "pistas/layout/brasil.webp", flag: "https://flagcdn.com/w80/br.png", gpName: "Brazilian Grand Prix", gpEvent: "Brazil 1991", trackName: "Autódromo José Carlos Pace", location: "São Paulo, Brazil", length: "4.325 km", colors: { grass1: '#2d8a2d', grass2: '#267526', kerb1: '#ffffff', kerb2: '#ffd700' } },
  { round: 3, image: "pistas/layout/imola.webp", flag: "https://flagcdn.com/w80/sm.png", gpName: "San Marino Grand Prix", gpEvent: "San Marino 1991", trackName: "Autodromo Enzo e Dino Ferrari", location: "Imola, Italy", length: "5.040 km", colors: { grass1: '#32a844', grass2: '#2b913a', kerb1: '#ff0000', kerb2: '#ffffff' } },
  { round: 4, image: "pistas/layout/montecarlo.webp", flag: "https://flagcdn.com/w80/mc.png", gpName: "Monaco Grand Prix", gpEvent: "Monaco 1991", trackName: "Circuit de Monaco", location: "Monte Carlo, Monaco", length: "3.328 km", colors: { grass1: '#555555', grass2: '#4a4a4a', kerb1: '#ff0000', kerb2: '#ffffff' } },
  { round: 5, image: "pistas/layout/canada.webp", flag: "https://flagcdn.com/w80/ca.png", gpName: "Canadian Grand Prix", gpEvent: "Canada 1991", trackName: "Circuit Gilles Villeneuve", location: "Montreal, Canada", length: "4.430 km", colors: { grass1: '#2a7531', grass2: '#226128', kerb1: '#ff0000', kerb2: '#ffffff' } },
  { round: 6, image: "pistas/layout/mexico.webp", flag: "https://flagcdn.com/w80/mx.png", gpName: "Mexican Grand Prix", gpEvent: "Mexico 1991", trackName: "Autódromo Hermanos Rodríguez", location: "Mexico City, Mexico", length: "4.421 km", colors: { grass1: '#7b8c38', grass2: '#6c7a31', kerb1: '#ff0000', kerb2: '#ffffff' } },
  { round: 7, image: "pistas/layout/francia.webp", flag: "https://flagcdn.com/w80/fr.png", gpName: "French Grand Prix", gpEvent: "France 1991", trackName: "Circuit de Nevers Magny-Cours", location: "Magny-Cours, France", length: "4.271 km", colors: { grass1: '#389642', grass2: '#2d7a35', kerb1: '#0044cc', kerb2: '#ffffff' } },
  { round: 8, image: "pistas/layout/silverstone.webp", flag: "https://flagcdn.com/w80/gb.png", gpName: "British Grand Prix", gpEvent: "Great Britain 1991", trackName: "Silverstone Circuit", location: "Silverstone, UK", length: "5.226 km", colors: { grass1: '#389642', grass2: '#2d7a35', kerb1: '#0044cc', kerb2: '#ffffff' } },
  { round: 9, image: "pistas/layout/hockenheim.webp", flag: "https://flagcdn.com/w80/de.png", gpName: "German Grand Prix", gpEvent: "Germany 1991", trackName: "Hockenheimring", location: "Hockenheim, Germany", length: "6.802 km", colors: { grass1: '#2e8039', grass2: '#256e30', kerb1: '#ff0000', kerb2: '#ffffff' } },
  { round: 10, image: "pistas/layout/hungary.webp", flag: "https://flagcdn.com/w80/hu.png", gpName: "Hungarian Grand Prix", gpEvent: "Hungary 1991", trackName: "Hungaroring", location: "Mogyoród, Hungary", length: "3.968 km", colors: { grass1: '#889c44', grass2: '#798a3b', kerb1: '#ff0000', kerb2: '#ffffff' } },
  { round: 11, image: "pistas/layout/spa.webp", flag: "https://flagcdn.com/w80/be.png", gpName: "Belgian Grand Prix", gpEvent: "Belgium 1991", trackName: "Circuit de Spa-Francorchamps", location: "Stavelot, Belgium", length: "6.940 km", colors: { grass1: '#3b994c', grass2: '#328541', kerb1: '#ff0000', kerb2: '#ffd700' } },
  { round: 12, image: "pistas/layout/monza.webp", flag: "https://flagcdn.com/w80/it.png", gpName: "Italian Grand Prix", gpEvent: "Italy 1991", trackName: "Autodromo Nazionale di Monza", location: "Monza, Italy", length: "5.800 km", colors: { grass1: '#288734', grass2: '#21732b', kerb1: '#ff0000', kerb2: '#ffffff' } },
  { round: 13, image: "pistas/layout/estoril.webp", flag: "https://flagcdn.com/w80/pt.png", gpName: "Portuguese Grand Prix", gpEvent: "Portugal 1991", trackName: "Autódromo do Estoril", location: "Cascais, Portugal", length: "4.350 km", colors: { grass1: '#85ab44', grass2: '#75993b', kerb1: '#0044cc', kerb2: '#ffffff' } },
  { round: 14, image: "pistas/layout/spain.webp", flag: "https://flagcdn.com/w80/es.png", gpName: "Spanish Grand Prix", gpEvent: "Spain 1991", trackName: "Circuit de Barcelona-Catalunya", location: "Montmeló, Spain", length: "4.747 km", colors: { grass1: '#288734', grass2: '#21732b', kerb1: '#0044cc', kerb2: '#ffffff' } },
  { round: 15, image: "pistas/layout/suzuka.webp", flag: "https://flagcdn.com/w80/jp.png", gpName: "Japanese Grand Prix", gpEvent: "Japan 1991", trackName: "Suzuka Circuit", location: "Suzuka, Japan", length: "5.864 km", colors: { grass1: '#3bab46', grass2: '#318f3b', kerb1: '#ff0000', kerb2: '#ffffff' } },
  { round: 16, image: "pistas/layout/adelaide.webp", flag: "https://flagcdn.com/w80/au.png", gpName: "Australian Grand Prix", gpEvent: "Australia 1991", trackName: "Adelaide Street Circuit", location: "Adelaide, Australia", length: "3.780 km", colors: { grass1: '#4ab855', grass2: '#3fa349', kerb1: '#0044cc', kerb2: '#ffffff' } },
  { round: "BONUS", isBonus: true, image: "pistas/layout/buenosaires.webp", flag: "https://flagcdn.com/w80/ar.png", gpName: "Buenos Aires Grand Prix", gpEvent: "Bonus Track · Night Race", trackName: "Autódromo Oscar Alfredo Gálvez (N° 15)", location: "Buenos Aires, Argentina", length: "5.948 km", colors: { sky: '#000c47', grass1: '#0c2614', grass2: '#081c0e', kerb1: '#b81818', kerb2: '#c8ced6', road: '#32363d', line: '#8c96a4', pitRoad: '#262930', pitWall: '#4f5561' } }
];

const CHAMPIONSHIP_ROUNDS = 16;

function getMaxTrackIndex() {
  const mode = (typeof selectedGameMode !== 'undefined' && selectedGameMode) ? selectedGameMode : (window.currentGameMode || '');
  if (mode === 'championship') return CHAMPIONSHIP_ROUNDS - 1;
  return window.bonusTrackUnlocked ? (tracks1991.length - 1) : (CHAMPIONSHIP_ROUNDS - 1);
}

const drivers1991 = [
    { id: 1, name: "A. SENNA", team: "McLaren", skill: 99, rngVar: 0.2 },
    { id: 2, name: "G. BERGER", team: "McLaren", skill: 90, rngVar: 0.8 },
    { id: 5, name: "N. MANSELL", team: "Williams", skill: 97, rngVar: 0.4 },
    { id: 6, name: "R. PATRESE", team: "Williams", skill: 89, rngVar: 0.9 },
    { id: 27, name: "A. PROST", team: "Ferrari", skill: 96, rngVar: 0.3 },
    { id: 28, name: "J. ALESI", team: "Ferrari", skill: 88, rngVar: 1.2 },
    { id: 19, name: "M. SCHUMACHER", team: "Benetton", skill: 92, rngVar: 0.7 },
    { id: 20, name: "N. PIQUET", team: "Benetton", skill: 87, rngVar: 1.0 },
    { id: 32, name: "A. DE CESARIS", team: "Jordan", skill: 82, rngVar: 1.5 },
    { id: 33, name: "B. GACHOT", team: "Jordan", skill: 78, rngVar: 1.8 },
    { id: 4, name: "S. MODENA", team: "Tyrrell", skill: 80, rngVar: 1.4 },
    { id: 3, name: "S. NAKAJIMA", team: "Tyrrell", skill: 75, rngVar: 2.0 },
    { id: 23, name: "P. MARTINI", team: "Minardi", skill: 79, rngVar: 1.4 },
    { id: 24, name: "G. MORBIDELLI", team: "Minardi", skill: 76, rngVar: 1.6 },
    { id: 11, name: "M. HÄKKINEN", team: "Lotus", skill: 85, rngVar: 1.1 },
    { id: 12, name: "J. HERBERT", team: "Lotus", skill: 81, rngVar: 1.3 },
    { id: 25, name: "T. BOUTSEN", team: "Ligier", skill: 83, rngVar: 1.2 },
    { id: 26, name: "E. COMAS", team: "Ligier", skill: 77, rngVar: 1.6 },
    { id: 15, name: "M. GUGELMIN", team: "Leyton House", skill: 79, rngVar: 1.4 },
    { id: 16, name: "I. CAPELLI", team: "Leyton House", skill: 84, rngVar: 1.2 },
    { id: 21, name: "E. PIRRO", team: "BMS Dallara", skill: 78, rngVar: 1.5 },
    { id: 22, name: "J.J. LEHTO", team: "BMS Dallara", skill: 81, rngVar: 1.3 },
    { id: 7, name: "M. BRUNDLE", team: "Brabham", skill: 82, rngVar: 1.2 },
    { id: 8, name: "M. BLUNDELL", team: "Brabham", skill: 79, rngVar: 1.4 },
    { id: 9, name: "M. ALBORETO", team: "Footwork", skill: 83, rngVar: 1.1 },
    { id: 10, name: "A. CAFFI", team: "Footwork", skill: 77, rngVar: 1.5 }
];

let currentIndex = 0;

const trackBg = document.getElementById("track-bg");
const gpName = document.getElementById("gp-name");
const gpEvent = document.getElementById("gp-event");
const gpFlag = document.getElementById("gp-flag");
const trackRound = document.getElementById("track-round");
const trackName = document.getElementById("track-name");
const trackLocation = document.getElementById("track-location");
const trackLength = document.getElementById("track-length");
const btnPrev = document.getElementById("btn-prev");
const btnNext = document.getElementById("btn-next");

function updateCarousel(index) {
  if (!trackBg) return;
  const track = tracks1991[index];
  trackBg.src = track.image;
  gpFlag.src = track.flag;
  gpName.textContent = track.gpName;
  gpEvent.textContent = track.gpEvent;
  trackRound.textContent = track.round;
  trackName.textContent = track.trackName;
  trackLocation.textContent = track.location;
  trackLength.textContent = track.length;

  if (btnPrev) {
    btnPrev.style.opacity = index === 0 ? "0.3" : "1";
    btnPrev.style.pointerEvents = index === 0 ? "none" : "auto";
  }
  const maxIdx = getMaxTrackIndex();
  if (btnNext) {
    btnNext.style.opacity = index >= maxIdx ? "0.3" : "1";
    btnNext.style.pointerEvents = index >= maxIdx ? "none" : "auto";
  }
}

if (btnNext) {
  btnNext.addEventListener("click", () => {
    if (currentIndex < getMaxTrackIndex()) {
      currentIndex++;
      updateCarousel(currentIndex);
    }
  });
}

if (btnPrev) {
  btnPrev.addEventListener("click", () => {
    if (currentIndex > 0) {
      currentIndex--;
      updateCarousel(currentIndex);
    }
  });
}

updateCarousel(currentIndex);

function getTrackReferenceLapTime(index) {
    const idx = (typeof index === 'number') ? index : currentIndex;
    const t = tracks1991[idx];
    if (t && t.image && window.TRACK_AI_PROFILES) {
        const key = t.image.split('/').pop().split('.')[0].toLowerCase();
        const prof = window.TRACK_AI_PROFILES[key];
        if (prof && typeof prof.refLapTime === 'number' && prof.refLapTime > 0) {
            return prof.refLapTime;
        }
    }
    return 95.0;
}

function formatTimeToLapString(totalSeconds) {
    if (totalSeconds >= 99999 || isNaN(totalSeconds)) return "--:--.--";
    let minutes = Math.floor(totalSeconds / 60);
    let seconds = (totalSeconds % 60).toFixed(3);
    return `${minutes}:${seconds.padStart(6, '0')}`;
}

const TEAM_PACE_1991 = {
    'McLaren': 0.00,
    'Williams': 0.00,
    'Ferrari': 0.36,
    'Benetton': 0.52,
    'Jordan': 0.95,
    'Tyrrell': 1.08,
    'BMS Dallara': 1.18,
    'Minardi': 1.25,
    'Lotus': 1.35,
    'Brabham': 1.42,
    'Leyton House': 1.50,
    'Ligier': 1.62,
    'Footwork': 1.85
};

function simulateAIQualifying() {
    let baseTime = getTrackReferenceLapTime(currentIndex);
    let aiResults = [];

    const activeDiffEl = document.querySelector('.setup-list[data-type="difficulty"] .active');
    const domDiff = activeDiffEl ? String(activeDiffEl.getAttribute('data-val') || '').toLowerCase().trim() : '';
    const rawDiff = String(domDiff || window.raceDifficulty || 'rookie').toLowerCase().trim();
    const diff = (rawDiff === 'rookie' || rawDiff === 'advanced' || rawDiff === 'pro' || rawDiff === 'expert') ? rawDiff : 'rookie';
    window.raceDifficulty = diff;

    let diffMult = 1.050; // ROOKIE (+5.0%)
    if (diff === 'advanced') diffMult = 1.0235; // ADVANCED (+2.35%)
    else if (diff === 'pro') diffMult = 1.009; // PRO (+0.9%)
    else if (diff === 'expert') diffMult = 1.00; // EXPERT (0.0%)

    // Compensación física qualy: refLapTime grabado con MID con desgaste vs vuelta lanzada con SOFT 100% (-3.2%)
    const qualySoftFactor = 0.968;
    const refBaseTime = baseTime * qualySoftFactor * diffMult;
    const lapScale = baseTime / 90.0;

    let sDriverFull = (typeof window.selectedDriver !== 'undefined' && window.selectedDriver) ? window.selectedDriver : "";
    let playerDriverObj = null;
        if (typeof window.selectedDriver !== 'undefined' && window.selectedDriver !== null) {
            let n = (typeof window.selectedDriver === 'object' && window.selectedDriver.name) ? String(window.selectedDriver.name) : String(window.selectedDriver);
            n = n.toUpperCase().trim();
            playerDriverObj = typeof drivers1991 !== 'undefined' ? drivers1991.find(d => n.includes(d.name.split(' ').pop().toUpperCase()) || n === d.name.toUpperCase() || n.startsWith(String(d.id) + ".") || n === String(d.id)) : null;
        }
        if (!playerDriverObj && typeof cCar !== 'undefined' && cCar && typeof drivers1991 !== 'undefined') {
            let tD = drivers1991.filter(d => cCar.team.toUpperCase().includes(d.team.toUpperCase()) || d.team.toUpperCase().includes(cCar.team.toUpperCase()));
            if (tD.length > 0) playerDriverObj = tD[0];
        }
    let playerDriverName = playerDriverObj ? playerDriverObj.name : "";

    drivers1991.forEach(driver => {
        if (driver.name === playerDriverName) return;
        const teamPenalty = (typeof TEAM_PACE_1991[driver.team] === 'number') ? TEAM_PACE_1991[driver.team] : 1.60;
        const effSkill = (driver.name === 'M. SCHUMACHER') ? 86 : driver.skill;
        const skillPenalty = (100 - effSkill) * 0.026;
        const weekendForm = (Math.random() - 0.5) * 0.62;
        const humanError = Math.random() * driver.rngVar * 0.16;

        const finalTime = refBaseTime + (teamPenalty + skillPenalty + weekendForm + humanError) * lapScale;

        aiResults.push({
            name: driver.name,
            team: driver.team,
            timeSecs: finalTime,
            timeString: formatTimeToLapString(finalTime)
        });
    });

    aiResults.sort((a, b) => a.timeSecs - b.timeSecs);
    return aiResults;
}

function simulateAIRace() {
    const baseQualyTime = getTrackReferenceLapTime(currentIndex);
    const laps = (typeof window.totalLaps !== 'undefined' && window.totalLaps > 0) ? window.totalLaps : 5;

    const activeDiffEl = document.querySelector('.setup-list[data-type="difficulty"] .active');
    const domDiff = activeDiffEl ? String(activeDiffEl.getAttribute('data-val') || '').toLowerCase().trim() : '';
    const rawDiff = String(domDiff || window.raceDifficulty || 'rookie').toLowerCase().trim();
    const diff = (rawDiff === 'rookie' || rawDiff === 'advanced' || rawDiff === 'pro' || rawDiff === 'expert') ? rawDiff : 'rookie';
    window.raceDifficulty = diff;

    let diffMult = 1.050; // ROOKIE (+5.0%)
    if (diff === 'advanced') diffMult = 1.0235; // ADVANCED (+2.35%)
    else if (diff === 'pro') diffMult = 1.009; // PRO (+0.9%)
    else if (diff === 'expert') diffMult = 1.00; // EXPERT (0.0%)


    const refQualyTime = baseQualyTime * diffMult;
    const lapScale = baseQualyTime / 90.0;

    // Ritmo promedio de vuelta en carrera (más lento que qualy por carga, neumáticos y tráfico)
    const baseRaceLap = refQualyTime * 1.035;

    let playerDriverObj = null;
    if (typeof window.selectedDriver !== 'undefined' && window.selectedDriver !== null) {
        let n = (typeof window.selectedDriver === 'object' && window.selectedDriver.name) ? String(window.selectedDriver.name) : String(window.selectedDriver);
        n = n.toUpperCase().trim();
        playerDriverObj = typeof drivers1991 !== 'undefined' ? drivers1991.find(d => n.includes(d.name.split(' ').pop().toUpperCase()) || n === d.name.toUpperCase() || n.startsWith(String(d.id) + ".") || n === String(d.id)) : null;
    }
    if (!playerDriverObj && typeof cCar !== 'undefined' && cCar && typeof drivers1991 !== 'undefined') {
        let tD = drivers1991.filter(d => cCar.team.toUpperCase().includes(d.team.toUpperCase()) || d.team.toUpperCase().includes(cCar.team.toUpperCase()));
        if (tD.length > 0) playerDriverObj = tD[0];
    }
    const playerDriverName = playerDriverObj ? playerDriverObj.name : "JUGADOR";
    const playerTeam = playerDriverObj ? playerDriverObj.team : (typeof cCar !== 'undefined' && cCar ? cCar.team : "F1 Team");

    const aiResults = [];
    const trackSwing = (Math.random() - 0.5) * 0.24;

    drivers1991.forEach(driver => {
        if (driver.name === playerDriverName) return;

        let teamPenaltyPerLap = (typeof TEAM_PACE_1991[driver.team] === 'number') ? TEAM_PACE_1991[driver.team] : 1.45;
        if (driver.team === 'McLaren') teamPenaltyPerLap += trackSwing;
        else if (driver.team === 'Williams') teamPenaltyPerLap -= trackSwing;

        const effSkill = (driver.name === 'M. SCHUMACHER') ? 86 : driver.skill;
        const skillPenaltyPerLap = (100 - effSkill) * 0.022;
        const formOffsetPerLap = ((Math.random() + Math.random()) - 1.0) * 0.65;
        const inconsistencyPerLap = Math.random() * driver.rngVar * 0.14;
        let lapVarianceTotal = 0;
        for (let l = 0; l < laps; l++) {
            lapVarianceTotal += (Math.random() - 0.5) * 0.35;
        }
        const trafficOrMistake = (Math.random() < (0.14 + driver.rngVar * 0.06)) ? (2.5 + Math.random() * 7.5) : 0;
        const standingStartPenalty = 0.4 + Math.random() * 1.4;
        const pitStopTime = (laps >= 15) ? (18.0 + Math.random() * 4.0) : ((laps >= 10) ? (14.0 + Math.random() * 3.0) : 0);

        const totalTime = (laps * (baseRaceLap + (teamPenaltyPerLap + skillPenaltyPerLap + formOffsetPerLap + inconsistencyPerLap) * lapScale))
            + lapVarianceTotal + trafficOrMistake + standingStartPenalty + pitStopTime;

        aiResults.push({
            name: driver.name,
            team: driver.team,
            timeSecs: Math.max(laps * 40, totalTime),
            lapsDown: 0,
            isDNF: false,
            isPlayer: false
        });
    });

    aiResults.sort((a, b) => a.timeSecs - b.timeSecs);

    const winnerTime = aiResults.length > 0 ? aiResults[0].timeSecs : (laps * baseRaceLap);
    aiResults.forEach(d => {
        const diff = d.timeSecs - winnerTime;
        d.lapsDown = diff >= baseRaceLap ? Math.floor(diff / baseRaceLap) : 0;
    });

    aiResults.push({
        name: playerDriverName,
        team: playerTeam,
        timeSecs: null,
        lapsDown: 0,
        isDNF: true,
        isPlayer: true
    });

    return aiResults;
}
let aiQualyResults = []; 
let isQualifyingMode = false; 
let qualifyingResultsShown = false;

window.addEventListener('DOMContentLoaded', () => {
    // 1. Botón de Qualy
    let btnQualy = document.getElementById('btn-hub-qualy');
    if (btnQualy) {
        btnQualy.addEventListener('click', () => {
            activarFullscreenPC();
            cargarPistaYFondo(currentIndex, () => {
                window.isFreePractice = false;
                
                document.querySelectorAll('.screen').forEach(s => {
                    s.classList.remove('active');
                    s.style.display = ''; 
                });
                
                let gpHub = document.getElementById('gp-hub-screen');
                if (gpHub) {
                    gpHub.classList.remove('active');
                    gpHub.style.display = ''; 
                }

                let bgLayer = document.getElementById('background-layer');
                if (bgLayer) bgLayer.style.display = 'none';

                let controlsContainer = document.querySelector('.controls-container');
                if (controlsContainer) {
                    controlsContainer.style.zIndex = '9999';
                    controlsContainer.style.pointerEvents = 'auto';
                }
                
                let pnlLive = document.getElementById('live-tuning-panel');
                if(pnlLive) pnlLive.style.display = 'flex';

                document.querySelectorAll('audio').forEach(audio => { 
                    audio.pause(); 
                    audio.currentTime = 0; 
                });

                aplicarAutoElegido();
                if (typeof applyCarSetup === 'function') applyCarSetup();

                let elSpeedQ = document.querySelector('.setup-list[data-type="units"] .active');
                window.speedUnit = elSpeedQ ? elSpeedQ.getAttribute('data-val') : 'kph';

                let elDiffQ = document.querySelector('.setup-list[data-type="difficulty"] .active');
                window.raceDifficulty = elDiffQ ? elDiffQ.getAttribute('data-val') : 'rookie';

                arrancarEnGrilla(true);

                aiQualyResults = simulateAIQualifying();
                
                isQualifyingMode = true;
                currentLap = 1;
                totalLaps = 2;
                bestTime = 999999;
                lapTime = 0;
                isRaceFinished = false;
                isPaused = false;
                qualifyingResultsShown = false;
                
                let cvs = document.getElementById('canvas');
                if (cvs) {
                    cvs.width = 720;
                    cvs.height = 420;
                    cvs.style.display = 'block';
                }

                if (typeof isRun !== 'undefined') {
                    isRun = true;
                    if (typeof lTime !== 'undefined') lTime = performance.now();
                    if (typeof loopActive !== 'undefined' && !loopActive) {
                        loopActive = true;
                        requestAnimationFrame(loop);
                    }
                }
                
                setTimeout(() => {
                    if (typeof triggerSafeZonesUpdate === 'function') triggerSafeZonesUpdate();
                    window.dispatchEvent(new Event('resize'));
                    if (cvs) cvs.focus();
                }, 50);
            });
        });
    }

    // 2. Botón Volver / Cerrar de la Inducción (About) y reseteo de idiomas
    let btnAboutClose = document.getElementById('btn-about-close');
    if (btnAboutClose) {
        btnAboutClose.addEventListener('click', () => {
            let aboutScr = document.getElementById('about-screen');
            let splashScr = document.getElementById('splash-screen');
            if (aboutScr) aboutScr.style.display = 'none';
            if (splashScr) {
                splashScr.style.display = ''; 
                splashScr.classList.add('active'); 
            }
            if (typeof currentState !== 'undefined') {
                currentState = 'language';
            }
            // Asegurar que los botones de idioma sigan respondiendo
            document.querySelectorAll('.lang-option').forEach(item => {
                let newItem = item.cloneNode(true);
                item.parentNode.replaceChild(newItem, item);
                newItem.addEventListener('click', () => {
                    let lang = newItem.getAttribute('data-lang');
                    if (typeof irAlMenu === 'function') irAlMenu(lang);
                });
            });
        });
    }

    // 3. Botón Back in-game (Control de Abandono en Qualy o Carrera)
    let btnIngameBack = document.getElementById('btn-ingame-back');
    let confirmModal = document.getElementById('quit-confirm-screen');
    let quitTitle = document.getElementById('quit-title');
    let btnYes = document.getElementById('btn-quit-yes');
    let btnNo = document.getElementById('btn-quit-no');

    if (btnIngameBack && confirmModal) {
        btnIngameBack.addEventListener('click', (e) => {
            e.preventDefault();
            
            if (window.isFreePractice) {
                salirDeCarreraBase();
                let setupScreen = document.getElementById('setup-screen');
                if (setupScreen) setupScreen.classList.add('active');
                if (typeof currentState !== 'undefined') currentState = 'setup';
                let audio = document.getElementById('menu-bgm');
                if (audio) { audio.src = 'music/musica_secundaria.mp3'; audio.currentTime = 0; audio.play().catch(e => console.log(e)); }
                return;
            }

            const isEsQ = (typeof userLang !== 'undefined' && userLang === 'es');
            if (quitTitle) {
                quitTitle.innerText = isQualifyingMode
                    ? (isEsQ ? "¿ABANDONAR CLASIFICACIÓN?" : "RETIRE FROM QUALIFYING?")
                    : (isEsQ ? "¿ABANDONAR CARRERA?" : "RETIRE FROM RACE?");
            }

            if (!isPaused) {
                isPaused = true;
                let btnPause = document.getElementById('btn-pause');
                if(btnPause) { btnPause.innerText = isEsQ ? "RESUMIR" : "RESUME"; btnPause.classList.add('active'); }
                if (typeof audioCtx !== 'undefined' && audioCtx && audioCtx.state === 'running') audioCtx.suspend();
            }
            
            confirmModal.style.display = 'flex';
            let controlsContainer = document.querySelector('.controls-container');
            if(controlsContainer) controlsContainer.style.zIndex = '0';
        });
    }

    if (btnNo && confirmModal) {
        btnNo.addEventListener('click', () => {
            confirmModal.style.display = 'none';
            let controlsContainer = document.querySelector('.controls-container');
            if(controlsContainer) controlsContainer.style.zIndex = '9999';
            
            isPaused = false;
            let btnPause = document.getElementById('btn-pause');
            if(btnPause) { btnPause.innerText = (typeof userLang !== 'undefined' && userLang === 'es') ? "❚❚ PAUSA" : "❚❚ PAUSE"; btnPause.classList.remove('active'); }
            if (typeof audioCtx !== 'undefined' && audioCtx && audioCtx.state === 'suspended' && isEngineOn) audioCtx.resume();
        });
    }

    if (btnYes && confirmModal) {
        btnYes.addEventListener('click', () => {
            confirmModal.style.display = 'none';
            salirDeCarreraBase();

            if (isQualifyingMode) {
                // Si estás en Qualy y aceptas abandonar, vuelve al Race Hub
                let gpHub = document.getElementById('gp-hub-screen');
                if (gpHub) gpHub.classList.add('active');
                if (typeof currentState !== 'undefined') currentState = 'hub';
                let btnQualyHub = document.getElementById('btn-hub-qualy');
                if (btnQualyHub) btnQualyHub.classList.add('disabled');
                let audio = document.getElementById('menu-bgm');
                if (audio) { audio.src = 'music/musica_secundaria.mp3'; audio.currentTime = 0; audio.play().catch(e => console.log(e)); }
            } else {
                // Si estabas en Carrera (Grand Prix) vuelve al menú principal limpio
                let audio = document.getElementById('menu-bgm');
                if (audio) { 
                    audio.src = 'music/menumusic.mp3'; 
                    audio.currentTime = 0; 
                    audio.play().catch(e=>console.log(e)); 
                }
                let mainMenu = document.getElementById('main-menu');
                if (mainMenu) {
                    mainMenu.classList.add('active');
                    mainMenu.style.display = '';
                }
                if (typeof currentState !== 'undefined') currentState = 'menu';
            }
        });
    }
});

// Función de salida segura base
function salirDeCarreraBase() {
    isEngineOn = false;
    if (typeof audioCtx !== 'undefined' && audioCtx && audioCtx.state === 'running') {
        audioCtx.suspend();
    }
    let cvs = document.getElementById('canvas');
    if (cvs) cvs.style.display = 'none';
    
    let pnlLive = document.getElementById('live-tuning-panel');
    if(pnlLive) pnlLive.style.display = 'none';
    
    if (typeof isRun !== 'undefined') isRun = false;
    isPaused = true;
    if (typeof wasPaused !== 'undefined') wasPaused = false;

    let controlsContainer = document.querySelector('.controls-container');
    if (controlsContainer) {
        controlsContainer.style.pointerEvents = 'auto';
        controlsContainer.style.zIndex = '30';
        controlsContainer.style.setProperty('display', 'none', 'important'); 
    }

    let pcControls = document.querySelector('.pc-controls-panel');
    if (pcControls) {
        pcControls.style.setProperty('display', 'none', 'important');
    }

    let zl = document.getElementById('zone-left');
    if (zl) zl.style.setProperty('display', 'none', 'important');
    
    let zr = document.getElementById('zone-right');
    if (zr) zr.style.setProperty('display', 'none', 'important');

    let gameUI = document.getElementById('game-ui');
    if (gameUI) gameUI.style.display = 'block';
    
    let bgLayer = document.getElementById('background-layer');
    if (bgLayer) bgLayer.style.display = 'block';

    document.querySelectorAll('.screen').forEach(s => {
        s.classList.remove('active');
        s.style.display = '';
    });
}
setInterval(() => {
    if (isQualifyingMode && isRaceFinished && !qualifyingResultsShown) {
        qualifyingResultsShown = true;
        showQualifyingResultsTable();
    }
}, 300);

function resetResultsScreenUI(screenEl, titleText, headersHTML) {
    if (!screenEl) return null;
    const headerTitle = screenEl.querySelector('.results-header h3');
    if (headerTitle) headerTitle.innerText = titleText;

    const theadRow = screenEl.querySelector('thead tr');
    if (theadRow && headersHTML) theadRow.innerHTML = headersHTML;

    const btnContainer = screenEl.querySelector('.results-container');
    if (btnContainer) {
        Array.from(btnContainer.children).forEach(ch => {
            if (!ch.classList.contains('results-header') && !ch.classList.contains('results-table-wrapper')) {
                ch.remove();
            }
        });
    }
    return btnContainer;
}

function showQualifyingResultsTable() {
    isPaused = true; 

       if (typeof audioCtx !== 'undefined' && audioCtx && audioCtx.state === 'running') {
        audioCtx.suspend();
    }
    isEngineOn = false;

    let qualyBgm = document.getElementById('menu-bgm');
    if (qualyBgm) {
        qualyBgm.src = 'music/musica_secundaria.mp3';
        qualyBgm.currentTime = 0;
        qualyBgm.play().catch(err => console.log(err));
    }


    let playerBest = bestTime === 999999 ? getTrackReferenceLapTime(currentIndex) + 5 : bestTime;
    let fullGrid = [...aiQualyResults];
    
    fullGrid = fullGrid.slice(0, 25);
    
    let sDriverFull = (typeof window.selectedDriver !== 'undefined' && window.selectedDriver) ? window.selectedDriver : "";
    let playerDriverObj = null;
        if (typeof window.selectedDriver !== 'undefined' && window.selectedDriver !== null) {
            let n = (typeof window.selectedDriver === 'object' && window.selectedDriver.name) ? String(window.selectedDriver.name) : String(window.selectedDriver);
            n = n.toUpperCase().trim();
            playerDriverObj = typeof drivers1991 !== 'undefined' ? drivers1991.find(d => n.includes(d.name.split(' ').pop().toUpperCase()) || n === d.name.toUpperCase() || n.startsWith(String(d.id) + ".") || n === String(d.id)) : null;
        }
        if (!playerDriverObj && typeof cCar !== 'undefined' && cCar && typeof drivers1991 !== 'undefined') {
            let tD = drivers1991.filter(d => cCar.team.toUpperCase().includes(d.team.toUpperCase()) || d.team.toUpperCase().includes(cCar.team.toUpperCase()));
            if (tD.length > 0) playerDriverObj = tD[0];
        }
    
    let cleanPlayerName = playerDriverObj ? playerDriverObj.name : "JUGADOR";
    let playerTeam = playerDriverObj ? playerDriverObj.team : (typeof cCar !== 'undefined' && cCar ? cCar.team : "F1 Team");

    fullGrid.push({
        name: cleanPlayerName,
        team: playerTeam,
        timeSecs: playerBest,
        timeString: formatTimeToLapString(playerBest),
        isPlayer: true
    });

    fullGrid.sort((a, b) => a.timeSecs - b.timeSecs);
    
    let myPosIndex = fullGrid.findIndex(d => d.isPlayer);
    window.playerQualyPos = myPosIndex !== -1 ? myPosIndex + 1 : 26;

    let tbody = document.getElementById('qualy-tbody');
    if (tbody) {
        tbody.innerHTML = '';
        fullGrid.forEach((driver, idx) => {
            let tr = document.createElement('tr');
            if (driver.isPlayer) {
                tr.classList.add('player-row');
            }
            let gap = idx === 0 ? "POLE" : `+${(driver.timeSecs - fullGrid[0].timeSecs).toFixed(3)}`;
            
            let displayName = driver.isPlayer ? `<strong>${driver.name}</strong>` : driver.name;
            let displayTeam = driver.isPlayer ? `<strong>${driver.team}</strong>` : driver.team;

            tr.innerHTML = `
                <td>${idx + 1}º</td>
                <td>${displayName}</td>
                <td>${displayTeam}</td>
                <td>${driver.timeString}</td>
                <td>${gap}</td>
            `;
            tbody.appendChild(tr);
        });
    }

    let qualyScreen = document.getElementById('qualy-results-screen');
    if (qualyScreen) {
        const isEsQR = (typeof userLang !== 'undefined' && userLang === 'es');
        let btnContainer = resetResultsScreenUI(
            qualyScreen,
            isEsQR ? "RESULTADOS DE CLASIFICACIÓN" : "QUALIFYING RESULTS",
            isEsQR
                ? "<th>POS</th><th>PILOTO</th><th>EQUIPO</th><th>TIEMPO</th><th>DIF.</th>"
                : "<th>POS</th><th>DRIVER</th><th>TEAM</th><th>TIME</th><th>GAP</th>"
        );

        let newBtn = document.createElement('button');
        newBtn.id = 'btn-to-race';
        newBtn.className = 'driver-btn';
        newBtn.style.cssText = 'margin-top: 20px; width: 250px;';
        newBtn.innerText = isEsQR ? "VOLVER AL HUB" : "BACK TO RACE HUB";
        newBtn.onclick = function(e) {
            e.preventDefault();
            if (typeof salirDeCarreraBase === 'function') salirDeCarreraBase();

            isQualifyingMode = false;
            window.isFreePractice = false;
            isRaceFinished = false;
            qualifyingResultsShown = false;

            let gpHub = document.getElementById('gp-hub-screen');
            if (gpHub) gpHub.classList.add('active');
            if (typeof currentState !== 'undefined') currentState = 'hub';

            let btnQualyHub = document.getElementById('btn-hub-qualy');
            if (btnQualyHub) btnQualyHub.classList.add('disabled');

            let audio = document.getElementById('menu-bgm');
            if (audio && (!audio.src.includes('musica_secundaria.mp3') || audio.paused)) {
                if (!audio.src.includes('musica_secundaria.mp3')) {
                    audio.src = 'music/musica_secundaria.mp3';
                    audio.currentTime = 0;
                }
                audio.play().catch(err => console.log(err));
            }
        };

        if (btnContainer) btnContainer.appendChild(newBtn);
        qualyScreen.classList.add('active');
    }
}

window.addEventListener('DOMContentLoaded', () => {
    // 1. CORRECCIÓN DEL BOTÓN VOLVER DE LA INDUCCIÓN (ABOUT)
    let btnAboutClose = document.getElementById('btn-about-close');
    if (btnAboutClose) {
        btnAboutClose.addEventListener('click', () => {
            let aboutScr = document.getElementById('about-screen');
            let splashScr = document.getElementById('splash-screen');
            
            if (aboutScr) aboutScr.style.display = 'none';
            if (splashScr) {
                splashScr.style.display = ''; // Limpia el estilo inline
                splashScr.classList.add('active'); // Restaura la clase principal de la pantalla
            }
            
            // Forzamos el estado de idioma para que menu.js lo reconozca
            if (typeof currentState !== 'undefined') {
                currentState = 'language';
            }

            // ASEGURAR QUE CADA BOTÓN DE IDIOMA RECUPERE SU CLIC DIRECTAMENTE
            document.querySelectorAll('.lang-option').forEach(item => {
                // Removemos clones previos para evitar duplicar eventos
                let newItem = item.cloneNode(true);
                item.parentNode.replaceChild(newItem, item);
                
                newItem.addEventListener('click', () => {
                    let lang = newItem.getAttribute('data-lang');
                    if (typeof irAlMenu === 'function') {
                        irAlMenu(lang);
                    }
                });
            });
        });
    }

    // Botón para abrir el About desde la pantalla inicial
    let btnAbout = document.getElementById('btn-about');
    if (btnAbout) {
        btnAbout.addEventListener('click', () => {
            let splashScr = document.getElementById('splash-screen');
            let aboutScr = document.getElementById('about-screen');
            if (splashScr) splashScr.style.display = 'none';
            if (aboutScr) aboutScr.style.display = 'flex';
        });
    }

    let btnTrackSelect = document.getElementById('btn-track-select');
    if (btnTrackSelect) {
        btnTrackSelect.addEventListener('click', () => {
            let btnQualy = document.getElementById('btn-hub-qualy');
            if (btnQualy) btnQualy.classList.remove('disabled');
        });
    }

    

    // 2. CORRECCIÓN DEL BOTÓN RACE DEL HUB
    let btnHubRace = document.getElementById('btn-hub-race');
    if (btnHubRace) {
        btnHubRace.addEventListener('click', () => {
            activarFullscreenPC();
            cargarPistaYFondo(currentIndex, () => {
                window.isFreePractice = false;
                
                document.querySelectorAll('.screen').forEach(s => {
                    s.classList.remove('active');
                    s.style.display = ''; 
                });
                
                let gpHub = document.getElementById('gp-hub-screen');
                if (gpHub) {
                    gpHub.classList.remove('active');
                    gpHub.style.display = '';
                }

                let bgLayer = document.getElementById('background-layer');
                if (bgLayer) bgLayer.style.display = 'none';

                let controlsContainer = document.querySelector('.controls-container');
                if (controlsContainer) {
                    controlsContainer.style.zIndex = '9999';
                    controlsContainer.style.pointerEvents = 'auto';
                }
                
                let pnlLive = document.getElementById('live-tuning-panel');
                if(pnlLive) pnlLive.style.display = 'flex';

                document.querySelectorAll('audio').forEach(audio => { 
                    audio.pause(); 
                    audio.currentTime = 0; 
                });

                aplicarAutoElegido();
                if (typeof applyCarSetup === 'function') applyCarSetup();
                
                let elLaps = document.querySelector('.setup-list[data-type="laps"] .active');
                window.totalLaps = elLaps ? parseInt(elLaps.getAttribute('data-val')) : 5;      
                
                let elSpeed = document.querySelector('.setup-list[data-type="units"] .active');
                window.speedUnit = elSpeed ? elSpeed.getAttribute('data-val') : 'kph';
                
                let elDiff = document.querySelector('.setup-list[data-type="difficulty"] .active');
                window.raceDifficulty = elDiff ? elDiff.getAttribute('data-val') : 'rookie';

                arrancarEnGrilla(false);

                isQualifyingMode = false;
                currentLap = 1;
                totalLaps = window.totalLaps;
                isRaceFinished = false;
                lapTime = 0;
                bestTime = 999999;
                isPaused = false;
                qualifyingResultsShown = false;
                
                let cvs = document.getElementById('canvas');
                if (cvs) {
                    cvs.width = 720;
                    cvs.height = 420;
                    cvs.style.display = 'block';
                }

                if (typeof isRun !== 'undefined') {
                    isRun = true;
                    if (typeof lTime !== 'undefined') lTime = performance.now();
                    if (typeof loopActive !== 'undefined' && !loopActive) {
                        loopActive = true;
                        requestAnimationFrame(loop);
                    }
                }
                
                setTimeout(() => {
                    if (typeof triggerSafeZonesUpdate === 'function') triggerSafeZonesUpdate();
                    window.dispatchEvent(new Event('resize'));
                    if (cvs) cvs.focus();
                }, 50);
            });
        });
    }
});

// ==========================================
// MÓDULO AUXILIAR: BOTÓN BACK, ABANDONO Y ABOUT
// ==========================================
window.addEventListener('DOMContentLoaded', () => {
    // 1. Botón de cierre del About y restauración de idiomas
    let btnAboutClose = document.getElementById('btn-about-close');
    if (btnAboutClose) {
        btnAboutClose.addEventListener('click', () => {
            let aboutScr = document.getElementById('about-screen');
            let splashScr = document.getElementById('splash-screen');
            if (aboutScr) aboutScr.style.display = 'none';
            if (splashScr) {
                splashScr.style.display = ''; 
                splashScr.classList.add('active'); 
            }
            if (typeof currentState !== 'undefined') {
                currentState = 'language';
            }
            document.querySelectorAll('.lang-option').forEach(item => {
                let newItem = item.cloneNode(true);
                item.parentNode.replaceChild(newItem, item);
                newItem.addEventListener('click', () => {
                    let lang = newItem.getAttribute('data-lang');
                    if (typeof irAlMenu === 'function') irAlMenu(lang);
                });
            });
        });
    }

    // 2. Control del botón Back in-game (Qualy o Carrera)
    let btnIngameBack = document.getElementById('btn-ingame-back');
    let confirmModal = document.getElementById('quit-confirm-screen');
    let quitTitle = document.getElementById('quit-title');
    let btnYes = document.getElementById('btn-quit-yes');
    let btnNo = document.getElementById('btn-quit-no');
    let btnToRace = document.getElementById('btn-to-race');

    if (btnIngameBack && confirmModal) {
        btnIngameBack.addEventListener('click', (e) => {
            e.preventDefault();
            
            if (window.isFreePractice) {
                salirDeCarreraBase();
                let setupScreen = document.getElementById('setup-screen');
                if (setupScreen) setupScreen.classList.add('active');
                if (typeof currentState !== 'undefined') currentState = 'setup';
                let audio = document.getElementById('menu-bgm');
                if (audio) { audio.src = 'music/musica_secundaria.mp3'; audio.currentTime = 0; audio.play().catch(e => console.log(e)); }
                return;
            }

            const isEsQ2 = (typeof userLang !== 'undefined' && userLang === 'es');
            if (quitTitle) {
                quitTitle.innerText = (typeof isQualifyingMode !== 'undefined' && isQualifyingMode)
                    ? (isEsQ2 ? "¿ABANDONAR CLASIFICACIÓN?" : "RETIRE FROM QUALIFYING?")
                    : (isEsQ2 ? "¿ABANDONAR CARRERA?" : "RETIRE FROM RACE?");
            }

            if (typeof isPaused !== 'undefined' && !isPaused) {
                isPaused = true;
                let btnPause = document.getElementById('btn-pause');
                if(btnPause) { btnPause.innerText = isEsQ2 ? "RESUMIR" : "RESUME"; btnPause.classList.add('active'); }
                if (typeof audioCtx !== 'undefined' && audioCtx && audioCtx.state === 'running') audioCtx.suspend();
            }
            
            confirmModal.style.display = 'flex';
            let controlsContainer = document.querySelector('.controls-container');
            if(controlsContainer) controlsContainer.style.zIndex = '0';
        });
    }

    if (btnNo && confirmModal) {
        btnNo.addEventListener('click', () => {
            confirmModal.style.display = 'none';
            let controlsContainer = document.querySelector('.controls-container');
            if(controlsContainer) controlsContainer.style.zIndex = '9999';
            
            if (typeof isPaused !== 'undefined') isPaused = false;
            let btnPause = document.getElementById('btn-pause');
            if(btnPause) { btnPause.innerText = (typeof userLang !== 'undefined' && userLang === 'es') ? "❚❚ PAUSA" : "❚❚ PAUSE"; btnPause.classList.remove('active'); }
            if (typeof audioCtx !== 'undefined' && audioCtx && audioCtx.state === 'suspended' && (typeof isEngineOn === 'undefined' || isEngineOn)) audioCtx.resume();
        });
    }

    if (btnYes && confirmModal) {
        // Truco para eliminar eventos duplicados arrastrados previamente en el archivo
        let newBtnYes = btnYes.cloneNode(true);
        btnYes.parentNode.replaceChild(newBtnYes, btnYes);
        btnYes = newBtnYes;

        btnYes.addEventListener('click', () => {
            confirmModal.style.display = 'none';
            salirDeCarreraBase();

            let currentMode = (typeof window.currentGameMode !== 'undefined') ? window.currentGameMode : 'grand_prix';

            if (typeof isQualifyingMode !== 'undefined' && isQualifyingMode) {
                let gpHub = document.getElementById('gp-hub-screen');
                if (gpHub) gpHub.classList.add('active');
                if (typeof currentState !== 'undefined') currentState = 'hub';
                let btnQualyHub = document.getElementById('btn-hub-qualy');
                if (btnQualyHub) btnQualyHub.classList.add('disabled');
                let audio = document.getElementById('menu-bgm');
                if (audio) { audio.src = 'music/musica_secundaria.mp3'; audio.currentTime = 0; let p = audio.play(); if (p !== undefined) p.catch(e => console.log(e)); }
            } else {
                if (currentMode === 'championship') {
                    // ABANDONO EN CARRERA DE CAMPEONATO: SIMULAR RESULTADOS REALISTAS SIN DNF
                    window.finalRaceStandings = (typeof simulateAIRace === 'function') ? simulateAIRace() : [];
                    if (window.finalRaceStandings.length > 0) {
                        window.raceTime = window.finalRaceStandings[0].timeSecs;
                    }
                    
                    let audio = document.getElementById('menu-bgm');
                    if (audio) { 
                        audio.src = 'music/musica_secundaria.mp3'; 
                        audio.currentTime = 0; 
                        let p = audio.play();
                        if (p !== undefined) p.catch(e => console.log(e)); 
                    }
                    
                    // Llama a los resultados de carrera. El código ya sabe enrutar luego a "Standings" y a "Fin de Campeonato"
                    window.showRaceResultsTable();

                } else {
                    // Abandono en modo GP (Carrera simple)
                    let audio = document.getElementById('menu-bgm');
                    if (audio) { 
                        audio.src = 'music/menumusic.mp3'; 
                        audio.currentTime = 0; 
                        let p = audio.play();
                        if (p !== undefined) p.catch(e=>console.log(e)); 
                    }
                    let mainMenu = document.getElementById('main-menu');
                    if (mainMenu) {
                        mainMenu.classList.add('active');
                        mainMenu.style.display = '';
                    }
                    if (typeof currentState !== 'undefined') currentState = 'menu';
                }
            }
        });
    }
});

window.addEventListener('DOMContentLoaded', () => {
    let btnToRace = document.getElementById('btn-to-race');
    if (btnToRace) {
        btnToRace.addEventListener('click', () => {
            if (btnToRace.innerText === "NEXT ROUND" || btnToRace.innerText === "SIGUIENTE FECHA") return; 
            
            if (typeof salirDeCarreraBase === 'function') salirDeCarreraBase();
            
            isQualifyingMode = false;
            window.isFreePractice = false;
            isRaceFinished = false;
            
            let gpHub = document.getElementById('gp-hub-screen');
            if (gpHub) gpHub.classList.add('active');
            if (typeof currentState !== 'undefined') currentState = 'hub';
            
            // Bloquear botón de clasificación tras completarla
            let btnQualyHub = document.getElementById('btn-hub-qualy');
            if (btnQualyHub) btnQualyHub.classList.add('disabled');
            
            let audio = document.getElementById('menu-bgm');
            if (audio) { 
                audio.src = 'music/musica_secundaria.mp3'; 
                audio.currentTime = 0; 
                audio.play().catch(e=>console.log(e)); 
            }
        });
    }
});

// --- MÓDULO LIVE TUNING DEFINITIVO ---
window.addEventListener('DOMContentLoaded', () => {
    let slGrip = document.getElementById('lt-grip');
    let vGrip = document.getElementById('lt-grip-val');
    if (slGrip && vGrip) {
        slGrip.addEventListener('input', e => { 
            window.liveAiGripCap = parseFloat(e.target.value); 
            vGrip.innerText = Math.round(window.liveAiGripCap * 100) + '%'; 
        });
    }
    
    let slBrk = document.getElementById('lt-brake');
    let vBrk = document.getElementById('lt-brake-val');
    if (slBrk && vBrk) {
        slBrk.addEventListener('input', e => { 
            window.liveAiBrakeForce = parseFloat(e.target.value); 
            vBrk.innerText = window.liveAiBrakeForce; 
        });
    }
    
    // Verificación automática de visibilidad del panel flotante (solo muta si cambia)
    const _ltPnl = document.getElementById('live-tuning-panel');
    const _ltCvs = document.getElementById('canvas');
    if (_ltPnl && _ltCvs) {
        setInterval(() => {
            const targetDisplay = (_ltCvs.style.display === 'block') ? 'flex' : 'none';
            if (_ltPnl.style.display !== targetDisplay) {
                _ltPnl.style.display = targetDisplay;
            }
        }, 300);
    }
});

// --- TABLA DE RESULTADOS DE CARRERA (PARCHE DEFINITIVO + PUNTOS) ---
window.showRaceResultsTable = function() {
    isPaused = true; 
    isEngineOn = false;
    try { if (typeof audioCtx !== 'undefined' && audioCtx && audioCtx.state === 'running') audioCtx.suspend(); } catch(e) {}

    let qualyScreen = document.getElementById('qualy-results-screen');
    if (!qualyScreen) return; 

    const isEsRR = (typeof userLang !== 'undefined' && userLang === 'es');
    let headerTitle = qualyScreen.querySelector('.results-header h3');
    if (headerTitle) headerTitle.innerText = isEsRR ? "RESULTADOS DE CARRERA" : "RACE RESULTS";

    let fullGrid = window.finalRaceStandings || [];
    let tbody = document.getElementById('qualy-tbody') || qualyScreen.querySelector('tbody');
    
    if (!window.championshipPoints) window.championshipPoints = {};
    
    if (tbody) {
        tbody.innerHTML = '';
        let playerIdx = fullGrid.findIndex(d => d.isPlayer);
        let raceTimeSec = typeof window.raceTime !== 'undefined' ? window.raceTime : 0;
        let hasRealTimes = fullGrid.length > 0 && typeof fullGrid[0].timeSecs === 'number' && !isNaN(fullGrid[0].timeSecs);
        let winnerTimeSec = hasRealTimes ? fullGrid[0].timeSecs : Math.max(0, raceTimeSec - (Math.max(0, playerIdx) * 1.5));

        fullGrid.forEach((driver, idx) => {
            let tr = document.createElement('tr');
            if (driver.isPlayer) tr.classList.add('player-row');

            let cleanPlayerName = driver.name || "JUGADOR";
            let teamName = driver.team || "F1 Team";

            if (driver.isPlayer) {
                let sDriverFull = (typeof window.selectedDriver !== 'undefined' && window.selectedDriver) ? window.selectedDriver : "";
                let playerDriverObj = typeof drivers1991 !== 'undefined' ? drivers1991.find(d => sDriverFull && sDriverFull.includes(d.name)) : null;
                if (!playerDriverObj && typeof cCar !== 'undefined' && cCar && typeof drivers1991 !== 'undefined') {
                    let tD = drivers1991.filter(d => cCar.team.toLowerCase().includes(d.team.toLowerCase()) || d.team.toLowerCase().includes(cCar.team.toLowerCase()));
                    if (tD.length > 0) playerDriverObj = tD[0];
                }
                teamName = playerDriverObj ? playerDriverObj.team : (typeof cCar !== 'undefined' && cCar ? cCar.team : teamName);
                cleanPlayerName = playerDriverObj ? playerDriverObj.name : cleanPlayerName;
            } else if (!driver.team) {
                if (typeof aiOpponents !== 'undefined' && aiOpponents.length > 0) {
                    let aiMatch = aiOpponents.find(ai => ai.name && ai.name.includes(driver.name));
                    if (aiMatch && aiMatch.team) teamName = aiMatch.team;
                }
            }

            let dTime = (typeof driver.timeSecs === 'number' && !isNaN(driver.timeSecs))
                ? driver.timeSecs
                : (winnerTimeSec + idx * 1.5);
            let gapSec = Math.max(0, dTime - winnerTimeSec);

            let gap = isEsRR ? "GANADOR" : "WINNER";
            if (driver.isDNF) {
                gap = "--";
            } else if (idx > 0) {
                if (driver.lapsDown && driver.lapsDown > 0) {
                    gap = driver.lapsDown === 1
                        ? (isEsRR ? "+1 VUELTA" : "+1 LAP")
                        : (isEsRR ? `+${driver.lapsDown} VUELTAS` : `+${driver.lapsDown} LAPS`);
                } else {
                    gap = `+${gapSec.toFixed(3)}s`;
                }
            }

            // Acumulación de puntos, victorias y posiciones del campeonato (10-6-4-3-2-1)
            if (window.currentGameMode === 'championship') {
                let dName = driver.isPlayer ? cleanPlayerName : driver.name;
                if (!window.championshipPoints[dName]) {
                    window.championshipPoints[dName] = {
                        team: teamName,
                        points: 0,
                        wins: 0,
                        places: new Array(26).fill(0),
                        isPlayer: driver.isPlayer
                    };
                }
                const entry = window.championshipPoints[dName];
                if (typeof entry.wins !== 'number') entry.wins = 0;
                if (!Array.isArray(entry.places)) entry.places = new Array(26).fill(0);

                if (!driver.isDNF && idx >= 0 && idx < 26) {
                    entry.places[idx] += 1;
                    if (idx === 0) entry.wins += 1;
                    if (idx < 6) {
                        const ptsArray = [10, 6, 4, 3, 2, 1];
                        entry.points += ptsArray[idx];
                    }
                }
            }

            let driverNameStr = driver.isPlayer ? `<strong>${cleanPlayerName}</strong>` : driver.name;
            let driverTeamStr = driver.isPlayer ? `<strong>${teamName}</strong>` : teamName;

            let driverTimeStr = isEsRR ? "FINALIZÓ" : "FINISHED";
            if (driver.isDNF) {
                driverTimeStr = isEsRR ? "ABAND." : "DNF";
            } else if (dTime > 0) {
                let m = Math.floor(dTime / 60);
                let s = (dTime % 60).toFixed(3);
                driverTimeStr = `${m}:${s < 10 ? '0' : ''}${s}`;
            }

            tr.innerHTML = `
                <td>${idx + 1}º</td>
                <td>${driverNameStr}</td>
                <td>${driverTeamStr}</td>
                <td>${driverTimeStr}</td>
                <td>${gap}</td>
            `;
            tbody.appendChild(tr);
        });
    }

    let btnContainer = resetResultsScreenUI(
        qualyScreen,
        isEsRR ? "RESULTADOS DE CARRERA" : "RACE RESULTS",
        isEsRR
            ? "<th>POS</th><th>PILOTO</th><th>EQUIPO</th><th>TIEMPO</th><th>DIF.</th>"
            : "<th>POS</th><th>DRIVER</th><th>TEAM</th><th>TIME</th><th>GAP</th>"
    );
    qualyScreen.classList.add('active');
    
    let isChamp = (window.currentGameMode === 'championship');
    let btnText = isChamp
        ? (isEsRR ? "POSICIONES DEL CAMPEONATO" : "CHAMPIONSHIP STANDINGS")
        : (isEsRR ? "VOLVER AL MENÚ" : "BACK TO MENU");
    
    let newBtn = document.createElement('button');
    newBtn.id = 'btn-to-race';
    newBtn.className = 'driver-btn';
    newBtn.style.cssText = 'margin-top: 20px; width: 250px;';
    newBtn.innerText = btnText;
    
    if (btnContainer) btnContainer.appendChild(newBtn);
    
    newBtn.onclick = function(e) {
        e.preventDefault();
        
        try { if (typeof salirDeCarreraBase === 'function') salirDeCarreraBase(); } catch (err) {}
        
        if (!isChamp) {
            let audio = document.getElementById('menu-bgm');
            if (audio) { 
                audio.src = 'music/menumusic.mp3'; 
                audio.currentTime = 0; 
                let p = audio.play();
                if (p !== undefined) p.catch(err => console.log(err)); 
            }
            let mainMenu = document.getElementById('main-menu');
            if (mainMenu) {
                mainMenu.classList.add('active');
                mainMenu.style.display = '';
            }
            if (typeof currentState !== 'undefined') currentState = 'menu';
            window.currentGameMode = '';
        } else {
            if (qualyScreen) qualyScreen.classList.remove('active');
            
            // Redirigir a la pantalla de puntajes antes del siguiente round
            if (typeof window.showChampionshipStandings === 'function') {
                window.showChampionshipStandings();
            }
        }
    };
};// ==========================================
// ENRUTADOR DE FINAL DE CARRERA (WINNER -> TABLA)
// ==========================================
window.triggerRaceEndFlow = function() {
    // Limpiar sesión de pista y ocultar controles in-game (Pausa, FS, Back) antes de mostrar Winner o resultados
    if (typeof salirDeCarreraBase === 'function') {
        salirDeCarreraBase();
    } else if (typeof window.salirDeCarreraBase === 'function') {
        window.salirDeCarreraBase();
    }

    const controlsCont = document.querySelector('.controls-container');
    if (controlsCont) {
        controlsCont.style.setProperty('display', 'none', 'important');
        controlsCont.style.zIndex = '30';
    }
    const pcControls = document.querySelector('.pc-controls-panel');
    if (pcControls) {
        pcControls.style.setProperty('display', 'none', 'important');
    }

       let isWinner = false;
    if (window.finalRaceStandings && window.finalRaceStandings[0]) {
        isWinner = window.finalRaceStandings[0].isPlayer;
    }

    // Reproducir música de ganador (continúa en tabla y standings hasta menú principal o siguiente fecha) o secundaria
    let audio = document.getElementById('menu-bgm');
    if (audio) {
        audio.src = isWinner ? 'music/winner.mp3' : 'music/musica_secundaria.mp3';
        audio.currentTime = 0;
        let p = audio.play();
        if (p !== undefined) p.catch(e => console.log(e));
    }

    
    if (isWinner) {
        document.getElementById('winner-image-screen').style.display = 'flex';
    } else {
        window.showRaceResultsTable();
    }
};

window.addEventListener('DOMContentLoaded', () => {
    let btnWinnerClose = document.getElementById('btn-winner-close');
    if (btnWinnerClose) {
        btnWinnerClose.addEventListener('click', () => {
            document.getElementById('winner-image-screen').style.display = 'none';
            window.showRaceResultsTable();
        });
    }
});

// --- TABLA DE POSICIONES DEL CAMPEONATO ---
window.showChampionshipStandings = function() {
    let champScreen = document.getElementById('qualy-results-screen');
    if (!champScreen) return;
    
    const isEsCS = (typeof userLang !== 'undefined' && userLang === 'es');
    // Reutilizar la pantalla base para mantener jerarquía de capas (z-index)
    let headerTitle = champScreen.querySelector('.results-header h3');
    if (headerTitle) headerTitle.innerText = isEsCS ? "POSICIONES DEL CAMPEONATO" : "CHAMPIONSHIP STANDINGS";
    
    let thead = champScreen.querySelector('thead tr');
    let oldHeaders = "";
    if (thead) {
        oldHeaders = thead.innerHTML; 
        thead.innerHTML = isEsCS
            ? '<th>POS</th><th>PILOTO</th><th>EQUIPO</th><th>PTS</th><th>DIF.</th>'
            : '<th>POS</th><th>DRIVER</th><th>TEAM</th><th>PTS</th><th>GAP</th>';
    }

    let standings = Object.keys(window.championshipPoints || {}).map(key => {
        return { name: key, ...window.championshipPoints[key] };
    });
    standings.sort((a, b) => {
        if (b.points !== a.points) return b.points - a.points;
        const winsDiff = (b.wins || 0) - (a.wins || 0);
        if (winsDiff !== 0) return winsDiff;
        const pA = Array.isArray(a.places) ? a.places : [];
        const pB = Array.isArray(b.places) ? b.places : [];
        const len = Math.max(pA.length, pB.length);
        for (let p = 0; p < len; p++) {
            const diffP = (pB[p] || 0) - (pA[p] || 0);
            if (diffP !== 0) return diffP;
        }
        if (a.isPlayer !== b.isPlayer) return a.isPlayer ? -1 : 1;
        return 0;
    });

    let tbody = document.getElementById('qualy-tbody') || champScreen.querySelector('tbody');
    if (tbody) {
        tbody.innerHTML = '';
        let leaderPts = standings.length > 0 ? standings[0].points : 0;
        standings.forEach((driver, idx) => {
            let tr = document.createElement('tr');
            if (driver.isPlayer) tr.classList.add('player-row');
            
            let gap = idx === 0 ? (isEsCS ? "LÍDER" : "LEADER") : `-${leaderPts - driver.points}`;
            
            tr.innerHTML = `
                <td>${idx + 1}º</td>
                <td>${driver.isPlayer ? `<strong>${driver.name}</strong>` : driver.name}</td>
                <td>${driver.isPlayer ? `<strong>${driver.team}</strong>` : driver.team}</td>
                <td>${driver.points}</td>
                <td>${gap}</td>
            `;
            tbody.appendChild(tr);
        });
    }

    champScreen.classList.add('active');

    // Identificar si es la última ronda del calendario
    let isLastRound = (typeof currentIndex !== 'undefined' && currentIndex >= CHAMPIONSHIP_ROUNDS - 1);
    
    let btnContainer = resetResultsScreenUI(
        champScreen,
        isEsCS ? "POSICIONES DEL CAMPEONATO" : "CHAMPIONSHIP STANDINGS",
        isEsCS
            ? "<th>POS</th><th>PILOTO</th><th>EQUIPO</th><th>PTS</th><th>DIF.</th>"
            : "<th>POS</th><th>DRIVER</th><th>TEAM</th><th>PTS</th><th>GAP</th>"
    );
    let actionRow = document.createElement('div');
    actionRow.id = 'results-actions-row';
    actionRow.style.cssText = 'display: flex; flex-wrap: wrap; gap: 12px; justify-content: center; align-items: center; margin-top: 20px;';

    if (!isLastRound && window.currentGameMode === 'championship') {
        let saveBtn = document.createElement('button');
        saveBtn.id = 'btn-save-championship';
        saveBtn.type = 'button';
        saveBtn.className = 'driver-btn';
        saveBtn.style.cssText = 'width: 220px; margin-top: 0;';
        const langNow = (typeof userLang !== 'undefined' && userLang === 'es') ? 'es' : 'en';
        saveBtn.innerText = (typeof diccionario !== 'undefined' && diccionario[langNow] && diccionario[langNow].save_game)
            ? diccionario[langNow].save_game
            : (langNow === 'es' ? 'GUARDAR JUEGO' : 'SAVE GAME');

        saveBtn.onclick = function(ev) {
            ev.preventDefault();
            const nextIdx = Math.min(CHAMPIONSHIP_ROUNDS - 1, currentIndex + 1);
            const savePayload = {
                version: 1,
                savedAt: new Date().toISOString(),
                currentIndex: nextIdx,
                completedRound: currentIndex + 1,
                carIndex: (typeof lastSelectedCarIndex !== 'undefined') ? lastSelectedCarIndex : ((typeof currentCarIndex !== 'undefined') ? currentCarIndex : 0),
                selectedDriver: window.selectedDriver || '',
                championshipPoints: window.championshipPoints || {},
                bonusTrackUnlocked: !!window.bonusTrackUnlocked,
                settings: {
                    difficulty: window.raceDifficulty || 'rookie',
                    laps: window.totalLaps || 5,
                    units: window.speedUnit || 'kph'
                }
            };
            const blob = new Blob([JSON.stringify(savePayload, null, 2)], { type: 'application/json' });
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = `f1_1991_championship_r${String(nextIdx + 1).padStart(2, '0')}.json`;
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            setTimeout(() => URL.revokeObjectURL(url), 1000);
        };
        actionRow.appendChild(saveBtn);
    }

    let newBtn = document.createElement('button');
    newBtn.id = 'btn-to-race';
    newBtn.className = 'driver-btn';
    newBtn.style.cssText = 'margin-top: 0; width: 250px;';
    newBtn.innerText = isLastRound
        ? (isEsCS ? "FINALIZAR CAMPEONATO" : "FINISH CHAMPIONSHIP")
        : (isEsCS ? "SIGUIENTE FECHA" : "NEXT ROUND");
    actionRow.appendChild(newBtn);

    if (btnContainer) btnContainer.appendChild(actionRow);

    newBtn.onclick = function(e) {
        e.preventDefault();
        champScreen.classList.remove('active');
        
        // Restaurar cabeceras originales para la siguiente carrera
        if (thead && oldHeaders) thead.innerHTML = oldHeaders;
        
        if (!isLastRound) {
            currentIndex++;
            if (typeof updateCarousel === 'function') updateCarousel(currentIndex);
            delete window.playerQualyPos;
            
                       let trackScreen = document.getElementById('track-screen');
            if (trackScreen) trackScreen.classList.add('active');
            if (typeof currentState !== 'undefined') currentState = 'tracks';
            
            let audio = document.getElementById('menu-bgm');
            if (audio) { 
                audio.src = 'music/musica_secundaria.mp3'; 
                audio.currentTime = 0; 
                let p = audio.play();
                if (p !== undefined) p.catch(err => console.log(err)); 
            }

        } else {
            // FIN DEL TORNEO - VALIDACIÓN DEL CAMPEÓN
            let champion = standings.length > 0 ? standings[0] : null;
            
            if (champion && champion.isPlayer) {
                // EL JUGADOR GANÓ EL CAMPEONATO -> DESBLOQUEAR BONUS TRACK
                if (typeof window.setBonusTrackUnlocked === 'function') {
                    window.setBonusTrackUnlocked(true);
                } else {
                    window.bonusTrackUnlocked = true;
                }
                let champCoronation = document.getElementById('coronation-screen');
                if (!champCoronation) {
                    champCoronation = document.createElement('div');
                    champCoronation.id = 'coronation-screen';
                    champCoronation.className = 'screen';
                    champCoronation.style.cssText = 'display: flex; flex-direction: column; justify-content: center; align-items: center; background: rgba(0,0,0,0.95); z-index: 9999; position: absolute; top: 0; left: 0; width: 100%; height: 100%; color: #fc0; text-align: center;';
                    document.body.appendChild(champCoronation);
                }
                
                champCoronation.innerHTML = `
                    <img src="covers/worldchamp.webp" alt="World Champion" style="max-width: 95%; max-height: 60vh; margin-bottom: 15px; object-fit: contain; box-shadow: 0px 5px 20px rgba(0,0,0,0.8);">
                    <h2 style="font-size: 3rem; color: #fff; margin-top: 5px; margin-bottom: 0px; text-shadow: 2px 2px 4px #000;">${champion.name}</h2>
                    <h3 style="font-size: 1.8rem; color: #fc0; margin-top: 5px; margin-bottom: 10px; text-shadow: 1px 1px 3px #000;">${champion.team} - ${champion.points} PTS</h3>
                    <p style="font-size: 1.1rem; color: #7ad7ff; margin: 0 0 15px 0; letter-spacing: 1px; text-shadow: 1px 1px 3px #000;">${(typeof userLang !== 'undefined' && userLang === 'es') ? 'PISTA BONUS DESBLOQUEADA: BUENOS AIRES (NOCTURNA)' : 'BONUS TRACK UNLOCKED: BUENOS AIRES (NIGHT RACE)'}</p>
                    <button id="btn-coronation-close" class="driver-btn" style="margin-top: 10px; width: 250px;">${isEsCS ? 'CONTINUAR' : 'CONTINUE'}</button>
                `;
                
                champCoronation.style.display = 'flex';
                champCoronation.classList.add('active');
                
                let audio = document.getElementById('menu-bgm');
                if (audio) { 
                    audio.src = 'music/champion.mp3'; 
                    audio.currentTime = 0; 
                    let p = audio.play();
                    if (p !== undefined) p.catch(err => console.log(err)); 
                }
                
                document.getElementById('btn-coronation-close').onclick = function() {
                    champCoronation.style.display = 'none';
                    champCoronation.classList.remove('active');
                    
                    let mainMenu = document.getElementById('main-menu');
                    if (mainMenu) {
                        mainMenu.classList.add('active');
                        mainMenu.style.display = '';
                    }
                    if (typeof currentState !== 'undefined') currentState = 'menu';
                    window.currentGameMode = '';
                    window.championshipPoints = {}; 
                    
                    // Restaurar música del menú principal
                    if (audio) { 
                        audio.src = 'music/menumusic.mp3'; 
                        audio.currentTime = 0; 
                        let p = audio.play();
                        if (p !== undefined) p.catch(err => console.log(err)); 
                    }
                };
            } else {
                // LA IA GANÓ EL CAMPEONATO O NO HAY CAMPEÓN: RETORNO DIRECTO AL MENÚ
                let mainMenu = document.getElementById('main-menu');
                if (mainMenu) {
                    mainMenu.classList.add('active');
                    mainMenu.style.display = '';
                }
                if (typeof currentState !== 'undefined') currentState = 'menu';
                window.currentGameMode = '';
                window.championshipPoints = {}; 
                
                let audio = document.getElementById('menu-bgm');
                if (audio) { 
                    audio.src = 'music/menumusic.mp3'; 
                    audio.currentTime = 0; 
                    let p = audio.play();
                    if (p !== undefined) p.catch(err => console.log(err)); 
                }
            }
        }
    };
};