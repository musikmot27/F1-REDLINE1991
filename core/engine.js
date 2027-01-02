// ==========================================
// MOTOR PRINCIPAL (ENGINE) - V17.9 IA AUTONOMA / TRACCION / PERFORMANCE
// ==========================================

function applySafeScale(zId, cId) {
    const z = document.getElementById(zId); const c = document.getElementById(cId);
    if(!z || !c) return; c.style.transform = 'none'; void c.offsetWidth; 
    const zW = z.clientWidth, zH = z.clientHeight, cW = c.scrollWidth, cH = c.scrollHeight;
    if (cW === 0 || cH === 0 || zW === 0 || zH === 0) return;
    let scale = Math.min(zW / cW, zH / cH, 1.1); c.style.transform = `scale(${scale})`;
}

function updateSafeZones() {
    const isMobile = window.matchMedia("(hover: none) or (pointer: coarse)").matches;
    const isFS = document.body.classList.contains('fs-mode');
    const zL = document.getElementById('zone-left'), zR = document.getElementById('zone-right');
    const cL = document.getElementById('content-left'), cR = document.getElementById('content-right');
    
    const isDesktopHud = window.matchMedia("(hover: hover) and (pointer: fine) and (min-width: 1000px)").matches;
    const lcdEl = document.querySelector('.lcd-panel');
    const pcLcdSlot = document.getElementById('pc-lcd-slot');
    if (lcdEl && pcLcdSlot && cR) {
        if (isDesktopHud) {
            if (lcdEl.parentElement !== pcLcdSlot) pcLcdSlot.appendChild(lcdEl);
        } else {
            if (lcdEl.parentElement !== cR) cR.insertBefore(lcdEl, cR.firstChild);
        }
    }

    const auxRowEl = document.querySelector('.aux-row');
    const pcActionsSlot = document.getElementById('pc-actions-slot');
    const touchLeftCol = document.querySelector('.left-col');
    const touchRightCol = document.querySelector('.right-col');
    const controlsWrap = document.querySelector('.controls-container');
    const minimapSec = document.querySelector('.minimap-section');

           if (auxRowEl && pcActionsSlot && touchLeftCol) {
        if (isDesktopHud) {
            if (auxRowEl.parentElement !== pcActionsSlot) pcActionsSlot.appendChild(auxRowEl);
        } else if (isMobile) {
            const contentRightEl = document.getElementById('content-right');
            if (contentRightEl) {
                const minimapSecEl = contentRightEl.querySelector('.minimap-section');
                if (minimapSecEl) {
                    if (auxRowEl.parentElement !== contentRightEl || auxRowEl.nextElementSibling !== minimapSecEl) {
                        contentRightEl.insertBefore(auxRowEl, minimapSecEl);
                    }
                } else if (touchRightCol && touchRightCol.parentElement === contentRightEl) {
                    if (auxRowEl.parentElement !== contentRightEl || auxRowEl.nextElementSibling !== touchRightCol) {
                        contentRightEl.insertBefore(auxRowEl, touchRightCol);
                    }
                } else if (auxRowEl.parentElement !== contentRightEl) {
                    contentRightEl.appendChild(auxRowEl);
                }
            }
        } else {
            if (auxRowEl.parentElement !== touchLeftCol) touchLeftCol.insertBefore(auxRowEl, touchLeftCol.firstChild);
        }
    }


       const lbEl = document.getElementById('p-leaderboard');

    // Reubicación de módulos para los 2 bastidores laterales en móvil horizontal (sin tocar PC)
    if (isMobile && !isDesktopHud) {
        if (minimapSec && cR && lcdEl) {
            if (minimapSec.parentElement !== cR) {
                if (lcdEl.nextSibling) cR.insertBefore(minimapSec, lcdEl.nextSibling);
                else cR.appendChild(minimapSec);
            }
        }
        if (touchLeftCol && cL && touchLeftCol.parentElement !== cL) {
            cL.appendChild(touchLeftCol);
        }
        if (lbEl && cL && touchLeftCol) {
            if (lbEl.parentElement !== cL || lbEl.nextSibling !== touchLeftCol) {
                cL.insertBefore(lbEl, touchLeftCol);
            }
        }
        if (touchRightCol && cR && touchRightCol.parentElement !== cR) {
            cR.appendChild(touchRightCol);
        }
    } else {
        if (minimapSec && cL && minimapSec.parentElement !== cL) {
            cL.appendChild(minimapSec);
        }
        if (lbEl && cR && lbEl.parentElement !== cR) {
            cR.appendChild(lbEl);
        }
        if (controlsWrap) {
            if (touchLeftCol && touchLeftCol.parentElement !== controlsWrap) controlsWrap.appendChild(touchLeftCol);
            if (touchRightCol && touchRightCol.parentElement !== controlsWrap) controlsWrap.appendChild(touchRightCol);
        }
    }


        // Bloqueo estricto: Si el juego no está activo, apagar paneles y abortar cálculo
    const canvasEl = document.getElementById('canvas');
    const hudChassis = document.getElementById('hud-chassis');
    const fadeOverlay = document.getElementById('hud-fade-overlay');
    if (!canvasEl || canvasEl.style.display !== 'block') {
        if (hudChassis) hudChassis.classList.remove('hud-active');
        if (zL) zL.style.setProperty('display', 'none', 'important');
        if (zR) zR.style.setProperty('display', 'none', 'important');
        window._hudFadeTriggered = false;
        window._hudAudioFadePending = false;
        if (window._hudFadeHideTimer) { clearTimeout(window._hudFadeHideTimer); window._hudFadeHideTimer = null; }
        if (fadeOverlay) {
            fadeOverlay.style.transition = 'none';
            fadeOverlay.style.opacity = '0';
            fadeOverlay.style.display = 'none';
        }
        return;
    }
    if (hudChassis) hudChassis.classList.add('hud-active');
    if (zL) zL.style.removeProperty('display');
    if (zR) zR.style.removeProperty('display');

    if (!window._hudFadeTriggered) {
        window._hudFadeTriggered = true;
        window._hudAudioFadePending = true;
        if (fadeOverlay) {
            if (window._hudFadeHideTimer) { clearTimeout(window._hudFadeHideTimer); window._hudFadeHideTimer = null; }
            fadeOverlay.style.transition = 'none';
            fadeOverlay.style.opacity = '1';
            fadeOverlay.style.display = 'block';
            void fadeOverlay.offsetWidth;
            requestAnimationFrame(() => {
                requestAnimationFrame(() => {
                    if (!window._hudFadeTriggered) return;
                                        fadeOverlay.style.transition = 'opacity 1s ease-out';
                    fadeOverlay.style.opacity = '0';
                });
            });
            window._hudFadeHideTimer = setTimeout(() => {
                fadeOverlay.style.display = 'none';
                window._hudFadeHideTimer = null;
            }, 1060);

        }
    }


    // En escritorio y en los bastidores móviles horizontales, CSS Flexbox gobierna el layout sin transformaciones invasivas
    zL.style = ''; zR.style = '';
    cL.style.transform = 'none'; cR.style.transform = 'none';

    if (typeof resizeHD === 'function') resizeHD();
}

function triggerSafeZonesUpdate() { updateSafeZones(); setTimeout(updateSafeZones, 100); setTimeout(updateSafeZones, 500); }
window.addEventListener('resize', triggerSafeZonesUpdate); document.addEventListener('fullscreenchange', triggerSafeZonesUpdate);

const vuC = document.getElementById('vu-segments'); 
for(let i=0; i<22; i++) { let s = document.createElement('div'); s.className = 'lcd-seg'; vuC.appendChild(s); }
const vSegs = document.querySelectorAll('.lcd-seg');

let audioCtx, masterGain, engOsc1, engOsc2, engOsc3, engGain, engFilter, osc1Gain, osc2Gain, osc3Gain, noiseBuffer, aeroSource, aeroFilter, aeroGain, grassSource, grassFilter, grassGain, tireSource, tireFilter, tireGain;
let tireScreechOsc, tireScreechModFilter, tireScreechModGain, tireScreechOutFilter, tireScreechMaster;
let audioInitialized = false, lastAudioGear = 1, isEngineOn = false, isPaused = false, wasPaused = false; 
let osc1Hp1, osc1Hp2, osc1Hp3, osc3Filter;
let v8Osc1, v8Osc2, v8Osc1Scale, v8Osc2Scale, v8Osc1Gain, v8Osc2Gain, v8Osc2Delay, v8Filter, v8Gain;
let engFreqMaster, osc1FreqScale, osc2FreqScale, osc3FreqScale;

function initAudio() {
    if (audioInitialized) return; const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return;
    audioCtx = new AC(); masterGain = audioCtx.createGain(); masterGain.gain.value = window._hudAudioFadePending ? 0.0001 : 0.6; masterGain.connect(audioCtx.destination);
    engOsc1 = audioCtx.createOscillator(); engOsc2 = audioCtx.createOscillator(); engOsc3 = audioCtx.createOscillator(); engOsc1.type = engOsc2.type = engOsc3.type = 'sawtooth';
    engOsc1.frequency.value = 0; engOsc2.frequency.value = 0; engOsc3.frequency.value = 0;
        engFreqMaster = audioCtx.createConstantSource(); engFreqMaster.offset.value = 3000 / 58;
    const initCar = (typeof cCar !== 'undefined') ? cCar : null;
    const initTeam = (initCar && initCar.team) ? String(initCar.team) : '';
    const initV10 = initTeam.includes('V10');
    const initV12 = initTeam.includes('V12');
    const initV12Pitch = initV12 ? 0.8909 : 1.0;
    const initK1 = ((initCar && initCar.dropOctave) ? 0.5 : 1.0) * initV12Pitch;
    const initK2 = (initCar ? initCar.harmonicRatio : 1.5) * initV12Pitch;
    const initK3 = initV10 ? (initK1 * 0.5) : (initK1 * 2.0);
    osc1FreqScale = audioCtx.createGain(); osc1FreqScale.gain.value = initK1;
    osc2FreqScale = audioCtx.createGain(); osc2FreqScale.gain.value = initK2;
    osc3FreqScale = audioCtx.createGain(); osc3FreqScale.gain.value = initK3;
    engFreqMaster.connect(osc1FreqScale); osc1FreqScale.connect(engOsc1.frequency);
    engFreqMaster.connect(osc2FreqScale); osc2FreqScale.connect(engOsc2.frequency);
    engFreqMaster.connect(osc3FreqScale); osc3FreqScale.connect(engOsc3.frequency);
    osc1Gain = audioCtx.createGain(); osc2Gain = audioCtx.createGain(); osc3Gain = audioCtx.createGain(); osc1Gain.gain.value = osc2Gain.gain.value = osc3Gain.gain.value = 0;
    engFilter = audioCtx.createBiquadFilter(); engFilter.type = 'lowpass'; engGain = audioCtx.createGain(); engGain.gain.value = 0;
    
    osc1Hp1 = audioCtx.createBiquadFilter(); osc1Hp1.type = 'highpass'; osc1Hp1.frequency.value = 10;
    osc1Hp2 = audioCtx.createBiquadFilter(); osc1Hp2.type = 'highpass'; osc1Hp2.frequency.value = 10;
    osc1Hp3 = audioCtx.createBiquadFilter(); osc1Hp3.type = 'highpass'; osc1Hp3.frequency.value = 10;
    engOsc1.connect(osc1Gain); osc1Gain.connect(osc1Hp1); osc1Hp1.connect(osc1Hp2); osc1Hp2.connect(osc1Hp3); osc1Hp3.connect(engGain); 
    
    osc3Filter = audioCtx.createBiquadFilter(); osc3Filter.type = 'lowpass'; osc3Filter.frequency.value = audioCtx.sampleRate * 0.5;
    engOsc2.connect(osc2Gain); osc2Gain.connect(engGain); 
    engOsc3.connect(osc3Gain); osc3Gain.connect(osc3Filter); osc3Filter.connect(engGain); 
    engGain.connect(engFilter); engFilter.connect(masterGain);
    v8Gain = audioCtx.createGain(); v8Gain.gain.value = 0.0001;
    v8Filter = audioCtx.createBiquadFilter(); v8Filter.type = 'lowpass'; v8Filter.frequency.value = 3500;
    v8Osc1 = audioCtx.createOscillator(); v8Osc2 = audioCtx.createOscillator();
    v8Osc1.type = v8Osc2.type = 'sawtooth';
    v8Osc1.frequency.value = 0; v8Osc2.frequency.value = 0;
    v8Osc1Scale = audioCtx.createGain(); v8Osc1Scale.gain.value = 0.5;
    v8Osc2Scale = audioCtx.createGain(); v8Osc2Scale.gain.value = 2.0;
    v8Osc1Gain = audioCtx.createGain(); v8Osc1Gain.gain.value = 1.0;
    v8Osc2Gain = audioCtx.createGain(); v8Osc2Gain.gain.value = 1.0;
    engFreqMaster.connect(v8Osc1Scale); v8Osc1Scale.connect(v8Osc1.frequency);
    engFreqMaster.connect(v8Osc2Scale); v8Osc2Scale.connect(v8Osc2.frequency);
    v8Osc1.connect(v8Osc1Gain); v8Osc1Gain.connect(v8Gain);
    v8Osc2Delay = audioCtx.createDelay(0.05);
    v8Osc2Delay.delayTime.value = 0.001;
    v8Osc2.connect(v8Osc2Delay); v8Osc2Delay.connect(v8Osc2Gain); v8Osc2Gain.connect(v8Gain);
    v8Gain.connect(v8Filter); v8Filter.connect(masterGain);

    
    let bS = audioCtx.sampleRate * 2; noiseBuffer = audioCtx.createBuffer(1, bS, audioCtx.sampleRate); let output = noiseBuffer.getChannelData(0); for (let i = 0; i < bS; i++) { output[i] = Math.random() * 2 - 1; }
    
    aeroSource = audioCtx.createBufferSource(); aeroSource.buffer = noiseBuffer; aeroSource.loop = true; aeroFilter = audioCtx.createBiquadFilter(); aeroFilter.type = 'highpass'; aeroGain = audioCtx.createGain(); aeroGain.gain.value = 0; aeroSource.connect(aeroFilter); aeroFilter.connect(aeroGain); aeroGain.connect(masterGain);
    grassSource = audioCtx.createBufferSource(); grassSource.buffer = noiseBuffer; grassSource.loop = true; grassFilter = audioCtx.createBiquadFilter(); grassFilter.type = 'lowpass'; grassFilter.frequency.value = 400; grassGain = audioCtx.createGain(); grassGain.gain.value = 0; grassSource.connect(grassFilter); grassFilter.connect(grassGain); grassGain.connect(masterGain);
    tireSource = audioCtx.createBufferSource(); tireSource.buffer = noiseBuffer; tireSource.loop = true; tireFilter = audioCtx.createBiquadFilter(); tireFilter.type = 'bandpass'; tireFilter.frequency.value = 1000; tireFilter.Q.value = 1.5; tireGain = audioCtx.createGain(); tireGain.gain.value = 0; tireSource.connect(tireFilter); tireFilter.connect(tireGain); tireGain.connect(masterGain);

        tireScreechOsc = audioCtx.createOscillator(); tireScreechOsc.type = 'triangle'; tireScreechOsc.frequency.value = 1150;
    tireScreechModFilter = audioCtx.createBiquadFilter(); tireScreechModFilter.type = 'lowpass'; tireScreechModFilter.frequency.value = 280; tireScreechModFilter.Q.value = 1.0;
    tireScreechModGain = audioCtx.createGain(); tireScreechModGain.gain.value = 420;
    tireScreechOutFilter = audioCtx.createBiquadFilter(); tireScreechOutFilter.type = 'bandpass'; tireScreechOutFilter.frequency.value = 1350; tireScreechOutFilter.Q.value = 1.4;
    tireScreechMaster = audioCtx.createGain(); tireScreechMaster.gain.value = 0;
    tireSource.connect(tireScreechModFilter); tireScreechModFilter.connect(tireScreechModGain); tireScreechModGain.connect(tireScreechOsc.frequency);
    tireScreechOsc.connect(tireScreechOutFilter); tireScreechOutFilter.connect(tireScreechMaster); tireScreechMaster.connect(masterGain);
    tireScreechOsc.start();

    
       const t0 = audioCtx.currentTime + 0.02;
    engFreqMaster.start(t0);
    engOsc1.start(t0); engOsc2.start(t0); engOsc3.start(t0);
    v8Osc1.start(t0); v8Osc2.start(t0);
    aeroSource.start(t0); grassSource.start(t0); tireSource.start(t0);
    lastAudioGear = gear; audioInitialized = true;
}

function triggerPop(d, v, c) {
    if (!audioCtx || !isEngineOn) return; 
    let pS = audioCtx.createBufferSource(); pS.buffer = noiseBuffer; 
    let pF = audioCtx.createBiquadFilter(); pF.type = 'lowpass'; pF.frequency.value = c || 600; 
    let pG = audioCtx.createGain(); 
    pG.gain.setValueAtTime(v, audioCtx.currentTime); 
    pG.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + d);
    pS.connect(pF); pF.connect(pG); pG.connect(audioCtx.destination); 
    pS.start(); pS.stop(audioCtx.currentTime + d);
    
    let pulso = audioCtx.createOscillator(); pulso.type = 'sine'; pulso.frequency.value = 90; 
    let pulsoGain = audioCtx.createGain(); pulsoGain.gain.setValueAtTime(v * 0.12, audioCtx.currentTime); 
    pulsoGain.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + d);
    pulso.connect(pulsoGain); pulsoGain.connect(audioCtx.destination); 
    pulso.start(); pulso.stop(audioCtx.currentTime + d);
}

function triggerImpactSound(intensity = 0.8) {
    if (!audioInitialized || !audioCtx || !noiseBuffer) return;
    const now = audioCtx.currentTime;
    const lvl = Math.max(0.4, Math.min(1.0, intensity));

    // 1. Ruido filtrado seco directo a salida (corta sobre el volumen del motor)
    let nSrc = audioCtx.createBufferSource();
    nSrc.buffer = noiseBuffer;
    let nFilter = audioCtx.createBiquadFilter();
    nFilter.type = 'lowpass';
    nFilter.frequency.setValueAtTime(650 + lvl * 200, now);
    nFilter.Q.value = 1.0;
    let nGain = audioCtx.createGain();
    nGain.gain.setValueAtTime(1.0 * lvl, now);
    nGain.gain.exponentialRampToValueAtTime(0.01, now + 0.14);
    nSrc.connect(nFilter); nFilter.connect(nGain); nGain.connect(audioCtx.destination);
    nSrc.start(now); nSrc.stop(now + 0.15);

    // 2. Golpe grave seco (masa del chasis)
    let thud = audioCtx.createOscillator();
    thud.type = 'triangle';
    thud.frequency.setValueAtTime(125, now);
    thud.frequency.exponentialRampToValueAtTime(32, now + 0.11);
    let tFilter = audioCtx.createBiquadFilter();
    tFilter.type = 'lowpass';
    tFilter.frequency.value = 300;
    let tGain = audioCtx.createGain();
    tGain.gain.setValueAtTime(0.80 * lvl, now);
    tGain.gain.exponentialRampToValueAtTime(0.01, now + 0.12);
    thud.connect(tFilter); tFilter.connect(tGain); tGain.connect(audioCtx.destination);
    thud.start(now); thud.stop(now + 0.13);
}

let _audioCarInit = false;
let _audioCarRef = null;
let _audioCarParams = { harmonicRatio: 1.5, dropOctave: false, esV10: false };
let _audioEngState = -1;
let _audioLastGrass = -1;
let _audioLastTire = -1;
let _v8AudioInit = false;
let _v8EngState = -1;
let _audioLastScreech = -1;
let _audioScreechDrift = 0;
let _audioScreechNextDrift = 0;

let _audioFmStart = 0;
let _audioFmEnd = 0;
let _audioRampT0 = 0;
let _audioIdleTarget = 0;
let _audioIdleStumble = 0;
let _audioIdleStumbleEnd = 0;
let _audioIdleNextStep = 0;
let _audioIdleNextStumble = 0;
let _audioWasIdling = false;
let _audioPrevThr = 0;
let _audioLastDownshiftTime = -10;
let _audioLiftPopCooldownUntil = 0;
let _audioNextMobileCutPop = 0;
let _audioNextPcCutPop = 0;
const _isTouchMobileAudio = window.matchMedia && window.matchMedia("(hover: none) or (pointer: coarse)").matches;


function updateAudio(thr, hld, k, off, sld, spd, cg) {
    if (!audioInitialized || !audioCtx) return;
    const now = audioCtx.currentTime;
    if (window._hudAudioFadePending && isEngineOn && masterGain) {
        window._hudAudioFadePending = false;
        masterGain.gain.cancelScheduledValues(now);
        masterGain.gain.setValueAtTime(0.0001, now);
        masterGain.gain.linearRampToValueAtTime(0.6, now + 1.0);
    }
    const carRef = (typeof cCar !== 'undefined') ? cCar : null;


       if (!_audioCarInit || _audioCarRef !== carRef) {
        const carChanged = _audioCarInit && (_audioCarRef !== carRef);
        _audioCarInit = true;
        _audioCarRef = carRef;
        const teamStr = (carRef && carRef.team) ? String(carRef.team) : '';
        const esV10 = teamStr.includes('V10');
        const esV12 = teamStr.includes('V12');
        _audioCarParams.harmonicRatio = carRef ? carRef.harmonicRatio : 1.5;
        _audioCarParams.dropOctave = !!(carRef && carRef.dropOctave);
        _audioCarParams.esV10 = esV10;

        const v12Pitch = esV12 ? 0.8909 : 1.0;
        const k1 = (_audioCarParams.dropOctave ? 0.5 : 1.0) * v12Pitch;
        const k2 = _audioCarParams.harmonicRatio * v12Pitch;
        const k3 = _audioCarParams.esV10 ? (k1 * 0.5) : (k1 * 2.0);
        if (osc1FreqScale) osc1FreqScale.gain.setValueAtTime(k1, now);
        if (osc2FreqScale) osc2FreqScale.gain.setValueAtTime(k2, now);
        if (osc3FreqScale) osc3FreqScale.gain.setValueAtTime(k3, now);

                const esV8 = !esV10 && !esV12;
        if (esV8) {
            if (!_v8AudioInit && v8Osc1Scale && v8Osc2Scale && v8Osc1Gain && v8Osc2Gain) {
                _v8AudioInit = true;
                const v8K1 = (carRef && carRef.dropOctave) ? 0.5 : 1.0;
                const v8K2 = (carRef && typeof carRef.harmonicRatio === 'number') ? carRef.harmonicRatio : 2.0;
                const v8O1 = (carRef && typeof carRef.osc1Vol === 'number') ? carRef.osc1Vol : 1.0;
                const v8O2 = (carRef && typeof carRef.osc2Vol === 'number') ? carRef.osc2Vol : 1.0;
                const v8Tot = (v8O1 + v8O2) || 1;
                v8Osc1Scale.gain.setValueAtTime(v8K1, now);
                v8Osc2Scale.gain.setValueAtTime(v8K2, now);
                v8Osc1Gain.gain.setValueAtTime((v8O1 / v8Tot) * 2.0, now);
                v8Osc2Gain.gain.setValueAtTime((v8O2 / v8Tot) * 2.0, now);
            }
        } else if (carChanged && osc1FreqScale && osc2FreqScale && osc3FreqScale) {
            const tSync = now + 0.02;
            try { engOsc1.stop(); engOsc1.disconnect(); } catch (e) {}
            try { engOsc2.stop(); engOsc2.disconnect(); } catch (e) {}
            try { engOsc3.stop(); engOsc3.disconnect(); } catch (e) {}
            osc1FreqScale.disconnect();
            osc2FreqScale.disconnect();
            osc3FreqScale.disconnect();

            engOsc1 = audioCtx.createOscillator();
            engOsc2 = audioCtx.createOscillator();
            engOsc3 = audioCtx.createOscillator();
            engOsc1.type = engOsc2.type = engOsc3.type = 'sawtooth';
            engOsc1.frequency.value = 0;
            engOsc2.frequency.value = 0;
            engOsc3.frequency.value = 0;

            osc1FreqScale.connect(engOsc1.frequency);
            osc2FreqScale.connect(engOsc2.frequency);
            osc3FreqScale.connect(engOsc3.frequency);
            engOsc1.connect(osc1Gain);
            engOsc2.connect(osc2Gain);
            engOsc3.connect(osc3Gain);

            engOsc1.start(tSync);
            engOsc2.start(tSync);
            engOsc3.start(tSync);
        }


        const nyq = audioCtx.sampleRate * 0.5;
        if (osc3Filter) {
            osc3Filter.frequency.cancelScheduledValues(now);
            osc3Filter.frequency.setValueAtTime(esV10 ? 800 : nyq, now);
        }

        const o1V = carRef ? carRef.osc1Vol : 1.0;
        const o2V = carRef ? carRef.osc2Vol : 1.0;
        const o3V = carRef ? carRef.osc3Vol : 1.0;
        const tot = (o1V + o2V + o3V) || 1;
        osc1Gain.gain.cancelScheduledValues(now);
        osc2Gain.gain.cancelScheduledValues(now);
        osc3Gain.gain.cancelScheduledValues(now);
                        osc1Gain.gain.setValueAtTime((o1V / tot) * 2.0, now);
    osc2Gain.gain.setValueAtTime((o2V / tot) * 2.0, now);
    osc3Gain.gain.setValueAtTime((o3V / tot) * 2.0, now);

        const hpF = esV12 ? 140 : 10;
        osc1Hp1.frequency.cancelScheduledValues(now);
        osc1Hp2.frequency.cancelScheduledValues(now);
        osc1Hp3.frequency.cancelScheduledValues(now);
        osc1Hp1.frequency.setValueAtTime(hpF, now);
        osc1Hp2.frequency.setValueAtTime(hpF, now);
        osc1Hp3.frequency.setValueAtTime(hpF, now);
    }


    const carAudioMaxRpm = (carRef && carRef.maxRpm) ? carRef.maxRpm : 15100;
    const physMaxRpm = (typeof maxR !== 'undefined' && maxR > 3000) ? maxR : 15100;
    let mRpm = rpm <= 3000 ? rpm : (3000 + (rpm - 3000) * ((carAudioMaxRpm - 3000) / (physMaxRpm - 3000)));

        
        // Ralentí natural no periódico (deriva aleatoria amortiguada + micro-tropiezos irregulares, sin LFO)
    let idleWeight = (isEngineOn && mRpm < 3550) ? Math.max(0, Math.min(1, (3550 - mRpm) / 400)) : 0;
    let aRpm = mRpm;
    let idleOffsetNorm = 0;
    if (idleWeight > 0.01) {
        if (now >= _audioIdleNextStep) {
            _audioIdleTarget = Math.max(-85, Math.min(85, _audioIdleTarget * 0.45 + (Math.random() - 0.5) * 125));
            const rStep = Math.random();
            _audioIdleNextStep = now + 0.025 + (rStep * rStep) * 0.090;
        }
        if (_audioIdleNextStumble === 0) {
            _audioIdleNextStumble = now + 0.60 + Math.random() * 1.40;
        } else if (now >= _audioIdleNextStumble) {
            _audioIdleStumble = -(55 + Math.random() * 80);
            _audioIdleStumbleEnd = now + 0.045 + Math.random() * 0.045;
            _audioIdleNextStumble = now + 0.60 + Math.random() * 1.85;
        }
        if (now >= _audioIdleStumbleEnd) {
            _audioIdleStumble = 0;
        }
        const totalIdleDelta = (_audioIdleTarget + _audioIdleStumble) * idleWeight;
        aRpm = Math.max(1800, mRpm + totalIdleDelta);
        idleOffsetNorm = Math.max(-1, Math.min(1, totalIdleDelta / 140));
    } else {
        _audioIdleTarget = 0;
        _audioIdleStumble = 0;
        _audioIdleNextStumble = 0;
    }

       let fM = Math.max(0.1, aRpm / 58);
    if (engFreqMaster) {
        const freqTau = (typeof revCutActive !== 'undefined' && revCutActive) ? 0.012 : (idleWeight > 0.05 ? 0.028 : 0.05);
        engFreqMaster.offset.setTargetAtTime(fM, now, freqTau);
    }

       const activeTeam = (_audioCarRef && _audioCarRef.team) ? String(_audioCarRef.team) : '';
    const activeIsV8 = !activeTeam.includes('V10') && !activeTeam.includes('V12');
    let engState = !isEngineOn ? 0 : ((thr > 0 && !hld) || hld ? 1 : ((typeof revCutActive !== 'undefined' && revCutActive) ? 3 : 2));
    if (engState !== _audioEngState || activeIsV8 !== (_v8EngState !== -1)) {
        _audioEngState = engState;
        _v8EngState = activeIsV8 ? engState : -1;
        const targetGainNode = activeIsV8 ? v8Gain : engGain;
        const targetFilterNode = activeIsV8 ? v8Filter : engFilter;
        const standbyGainNode = activeIsV8 ? engGain : v8Gain;
        if (standbyGainNode) standbyGainNode.gain.setTargetAtTime(0.0001, now, 0.02);

        if (engState === 0) {
            targetGainNode.gain.setTargetAtTime(0.0001, now, 0.3);
        } else if (engState === 1) {
            targetGainNode.gain.setTargetAtTime(0.5, now, 0.001);
            targetFilterNode.frequency.setTargetAtTime(5500, now, 0.001);
            aeroFilter.frequency.setTargetAtTime(4000, now, 0.1);
        } else if (engState === 3) {
            targetGainNode.gain.setTargetAtTime(0.42, now, 0.001);
            targetFilterNode.frequency.setTargetAtTime(1800, now, 0.001);
            aeroFilter.frequency.setTargetAtTime(1000, now, 0.1);
        } else {
            targetGainNode.gain.setTargetAtTime(0.35, now, 0.001);
            targetFilterNode.frequency.setTargetAtTime(3500, now, 0.001);
            aeroFilter.frequency.setTargetAtTime(1000, now, 0.1);
        }
    }


    if (engState === 2 && idleWeight > 0.05) {
        _audioWasIdling = true;
        const idleGainMod = 0.35 * (1 + idleOffsetNorm * 0.08);
        const idleFiltMod = 3500 - (300 * idleWeight) + (idleOffsetNorm * 240);
        const activeGain = activeIsV8 ? v8Gain : engGain;
        const activeFilter = activeIsV8 ? v8Filter : engFilter;
        activeGain.gain.setTargetAtTime(Math.max(0.24, idleGainMod), now, 0.028);
        activeFilter.frequency.setTargetAtTime(Math.max(2400, idleFiltMod), now, 0.028);
    } else if (_audioWasIdling) {
        _audioWasIdling = false;
        if (engState === 2) {
            const activeGain = activeIsV8 ? v8Gain : engGain;
            const activeFilter = activeIsV8 ? v8Filter : engFilter;
            activeGain.gain.setTargetAtTime(0.35, now, 0.03);
            activeFilter.frequency.setTargetAtTime(3500, now, 0.03);
        }
    }



    const targetAero = (engState === 1) ? (0.05 + (k / 350) * 0.1) : ((k / 350) * 0.03);
    aeroGain.gain.setTargetAtTime(targetAero, now, 0.1);

    const targetGrass = (k > 10) ? off * 2.45 : 0;
    if (Math.abs(targetGrass - _audioLastGrass) > 0.005) {
        grassGain.gain.setTargetAtTime(targetGrass, now, 0.15);
        _audioLastGrass = targetGrass;
    }

            const targetTire = (k > 15) ? Math.min(0.76, sld * 1.89) : 0;
    if (Math.abs(targetTire - _audioLastTire) > 0.005) {
        tireGain.gain.setTargetAtTime(targetTire, now, 0.1);
        _audioLastTire = targetTire;
    }

    const asphaltFactor = Math.max(0, 1 - off * 3.3);
    const targetScreech = (k > 15) ? Math.min(0.112, sld * 0.28) * asphaltFactor : 0;
    if (Math.abs(targetScreech - _audioLastScreech) > 0.002) {
        tireScreechMaster.gain.setTargetAtTime(targetScreech, now, 0.06);
        _audioLastScreech = targetScreech;
    }
    if (targetScreech > 0.003) {
        if (now >= _audioScreechNextDrift) {
            _audioScreechDrift = Math.max(-45, Math.min(45, _audioScreechDrift * 0.5 + (Math.random() - 0.5) * 70));
            _audioScreechNextDrift = now + 0.03 + Math.random() * 0.05;
        }
        const lowSpdNorm = Math.max(0, Math.min(1, (k - 15) / 35));
        const baseScreechF = 780 + lowSpdNorm * 370;
        const f1 = baseScreechF + _audioScreechDrift;
        tireScreechOsc.frequency.setTargetAtTime(f1, now, 0.03);
        tireScreechOutFilter.frequency.setTargetAtTime(f1 * 1.18, now, 0.04);
    }


        if (cg !== lastAudioGear && isEngineOn) {
        if (cg > lastAudioGear) {
            masterGain.gain.setValueAtTime(0, now);
            masterGain.gain.linearRampToValueAtTime(0.6, now + 0.04);
            triggerPop(0.08, 3.0, 600);
        } else {
            _audioLastDownshiftTime = now;
            triggerPop(0.08, 3.0, 600);
            let pC = 2 + Math.floor(Math.random() * 2);
            for (let i = 0; i < pC; i++) {
                setTimeout(() => { if (!isEngineOn || isPaused || !audioCtx || audioCtx.state !== 'running') return; triggerPop(0.03 + Math.random() * 0.03, 1.0 + Math.random() * 1.0, 900 + Math.random() * 200); }, (0.05 + Math.random() * 0.20) * 1000);
            }
        }
        lastAudioGear = cg;
    }

                                // Detonaciones secas tipo cambio ascendente en el corte en vacío
    if (isEngineOn && !hld && typeof revCutActive !== 'undefined' && revCutActive) {
        if (_isTouchMobileAudio) {
            if (thr > 0 && now >= _audioNextMobileCutPop) {
                triggerPop(0.045 + Math.random() * 0.015, 2.2 + Math.random() * 0.7, 600 + Math.random() * 150);
                _audioNextMobileCutPop = now + 0.075 + Math.random() * 0.040;
            }
        } else if (thr > 0 && now >= _audioNextPcCutPop) {
            triggerPop(0.045 + Math.random() * 0.015, 2.2 + Math.random() * 0.7, 600 + Math.random() * 150);
            _audioNextPcCutPop = now + (1 / 12);
            if (Math.random() < 0.45 && typeof canvas !== 'undefined' && typeof BH !== 'undefined' && typeof spawnFl === 'function') {
                let cS = canvas.height / BH;
                let flCount = 2 + (Math.random() < 0.5 ? 1 : 0);
                for (let i = 0; i < flCount; i++) {
                    spawnFl((canvas.width / 2) + (Math.random() > 0.5 ? 11 * cS : -11 * cS), (330 * cS) + (30 * cS), (Math.random() - 0.5) * cS, (1 + Math.random() * 2) * cS, (4.8 + Math.random() * 4.2) * cS, 9 + Math.random() * 4);
                }
            }
        }
    } else {
        _audioNextMobileCutPop = 0;
        _audioNextPcCutPop = 0;
    }



    // Detonación esporádica (sonido + fuego de escape) al soltar acelerador, activa en grilla y pista
    if (isEngineOn && !hld && _audioPrevThr > 0 && thr === 0 && rpm > 6500 && (now - _audioLastDownshiftTime) > 0.20 && now >= _audioLiftPopCooldownUntil) {

        const rpmNorm = Math.max(0, Math.min(1, (rpm - 6500) / 6000));
        const popProb = 0.45 + rpmNorm * 0.40;
        if (Math.random() < popProb) {
            _audioLiftPopCooldownUntil = now + 0.45 + Math.random() * 0.40;
            const delayMs = 20 + Math.random() * 50;
            setTimeout(() => {
                if (!isEngineOn || isPaused || (audioCtx && audioCtx.state !== 'running')) return;
                if (audioCtx && (audioCtx.currentTime - _audioLastDownshiftTime) < 0.20) return;
                triggerPop(0.075, 2.7, 760);
                if (typeof canvas !== 'undefined' && typeof BH !== 'undefined' && typeof spawnFl === 'function') {
                    let cS = canvas.height / BH;
                    let flCount = 3 + (Math.random() < 0.5 ? 1 : 0);
                    for (let i = 0; i < flCount; i++) {
                        spawnFl((canvas.width / 2) + (Math.random() > 0.5 ? 11 * cS : -11 * cS), (330 * cS) + (30 * cS), (Math.random() - 0.5) * cS, (1 + Math.random() * 2) * cS, (5.6 + Math.random() * 4.9) * cS, 11 + Math.random() * 5);

                    }
                }
            }, delayMs);
        }
    }
    _audioPrevThr = thr;

}


const canvas = document.getElementById('canvas'); const ctx = canvas.getContext('2d', { alpha: false }); canvas.focus();
const mmExt = document.getElementById('minimap-ext'); const mCtxExt = mmExt.getContext('2d');
const BW = 720, BH = 420;

const MAX_AI = 25;
const aiOpponents = [];

const TEAM_SPRITES = {
    'Benetton':     { r: 0, c: 0 },
    'Tyrrell':      { r: 0, c: 1 },
    'Footwork':     { r: 0, c: 2 }, 
    'Ferrari':      { r: 0, c: 3 },
    'Williams':     { r: 0, c: 4 },
    'Jordan':       { r: 1, c: 0 },
    'Leyton House': { r: 1, c: 1 },
    'Ligier':       { r: 1, c: 2 },
    'Lotus':        { r: 1, c: 3 },
    'McLaren':      { r: 1, c: 4 }, 
    'Minardi':      { r: 2, c: 1 },
    'BMS Dallara':  { r: 2, c: 2 },
    'Brabham':      { r: 2, c: 3 }
};

const TEAM_HP = {
    'McLaren': 720,
    'Williams': 710,
    'Ferrari': 710,
    'Minardi': 704,
    'Tyrrell': 700,
    'Leyton House': 700,
    'Benetton': 692,
    'Jordan': 692,
    'Ligier': 692,
    'BMS Dallara': 692,
    'Brabham': 692,
    'Lotus': 688,
    'Footwork': 676
};

const TEAM_CHASSIS_FACTOR = {
    'McLaren': 0.998,
    'Williams': 1.000,
    'Ferrari': 0.986,
    'Benetton': 0.982,
    'Jordan': 0.968,
    'Tyrrell': 0.965,
    'BMS Dallara': 0.962,
    'Minardi': 0.960,
    'Lotus': 0.958,
    'Brabham': 0.956,
    'Leyton House': 0.954,
    'Ligier': 0.951,
    'Footwork': 0.946
};

const AI_MECHANICAL_BASE = {
    gearRatios: [0, 3.50, 2.50, 1.90, 1.52, 1.32, 1.19],
    finalDrive: 4.75,	
    shiftUp: 14800,
    maxRPM: 15100,
    idleRPM: 3000,
    wheelRadius: 0.33,
    mass: 600,
    baseGrip: 1.75,
    tireWearRate: 18.0
};

window.getActiveTrackKey = function() {
    if (typeof tracks1991 !== 'undefined' && typeof currentIndex !== 'undefined' && tracks1991[currentIndex] && tracks1991[currentIndex].image) {
        return tracks1991[currentIndex].image.split('/').pop().split('.')[0].toLowerCase();
    }
    return '';
};

window.getActiveTrackAIProfile = function() {
    const key = window.getActiveTrackKey();
    if (key && window.TRACK_AI_PROFILES && window.TRACK_AI_PROFILES[key]) {
        return window.TRACK_AI_PROFILES[key];
    }
    return {};
};

const TIRE_COMPOUNDS = {
    soft: { grip: 1.85, wear: 26.0 },
    mid:  { grip: 1.75, wear: 18.0 },
    hard: { grip: 1.63, wear: 9.0 }
};

const PIT_NO_LIMIT_SPEED = 999;
const PIT_LANE_TARGET_X = 380;
const PIT_STALL_COUNT = 14;
const PIT_STALL_START_OFFSET = -86;
const PIT_STALL_STEP = 19;

const TEAM_PIT_STALL = {
    'McLaren': 0,
    'Tyrrell': 1,
    'Williams': 2,
    'Benetton': 3,
    'Ferrari': 4,
    'Jordan': 5,
    'Ligier': 6,
    'Lotus': 7,
    'Minardi': 8,
    'BMS Dallara': 9,
    'Leyton House': 10,
    'Footwork': 11,
    'Brabham': 12
};

function getPitStallZ(stallIdx, trackLength) {
    const L = (typeof trackLength === 'number' && trackLength > 0) ? trackLength : 15000;
    let z = (PIT_STALL_START_OFFSET + stallIdx * PIT_STALL_STEP) % L;
    if (z < 0) z += L;
    return z;
}

function pitForwardDelta(fromZ, toZ, trackLength) {
    const L = (typeof trackLength === 'number' && trackLength > 0) ? trackLength : 15000;
    let d = toZ - fromZ;
    if (d < -L * 0.5) d += L;
    else if (d > L * 0.5) d -= L;
    return d;
}

function findFreePitStallZ(preferredIdx, currentZ, trackLength, excludeAiId = -1) {
    const L = (typeof trackLength === 'number' && trackLength > 0) ? trackLength : 15000;
    const order = [];
    for (let k = 0; k < PIT_STALL_COUNT; k++) {
        order.push((preferredIdx + k) % PIT_STALL_COUNT);
    }
    for (let k = 0; k < order.length; k++) {
        const candZ = getPitStallZ(order[k], L);
        if (pitForwardDelta(currentZ, candZ, L) < -4) continue;
        let occupied = false;
                if (excludeAiId !== -999 && window.playerPitState && window.playerPitState !== 'none' && typeof window.playerPitBoxZ === 'number') {
            if (Math.abs(pitForwardDelta(window.playerPitBoxZ, candZ, L)) < 16) occupied = true;
        }
        if (!occupied && Array.isArray(aiOpponents)) {
            for (let j = 0; j < aiOpponents.length; j++) {
                const other = aiOpponents[j];
                if (!other || other.id === excludeAiId || !other.isPitting) continue;
                const otherZ = (typeof other.pitBoxZ === 'number') ? other.pitBoxZ : other.trackPos;
                if (Math.abs(pitForwardDelta(otherZ, candZ, L)) < 16) {
                    occupied = true;
                    break;
                }
            }
        }

        if (!occupied) return candZ;
    }
    for (let k = 0; k < PIT_STALL_COUNT; k++) {
        const candZ = getPitStallZ(k, L);
        if (pitForwardDelta(currentZ, candZ, L) >= -4) return candZ;
    }
    return getPitStallZ(PIT_STALL_COUNT - 1, L);
}

function stepPitStopController(carZ, carSpeed, state, boxZ, tireHp, trackLength, isPlayer = false) {
    const L = (typeof trackLength === 'number' && trackLength > 0) ? trackLength : 15000;
    let pitW = 0;
    if (carZ > L - 300 && carZ <= L - 250) pitW = (carZ - (L - 300)) / 50;
    else if (carZ > L - 250 || carZ < 250) pitW = 1.0;
    else if (carZ >= 250 && carZ < 300) pitW = 1.0 - (carZ - 250) / 50;

    let targetX = Math.min(PIT_LANE_TARGET_X, (220 + pitW * 280) - 70);
    let targetSpeed = PIT_NO_LIMIT_SPEED;

           if (state === 'entry') {
        const distToBox = pitForwardDelta(carZ, boxZ, L);
        if (distToBox <= 2.0 && carSpeed < 0.3) {
            state = 'service';
            targetSpeed = 0;
        } else if (distToBox <= 2.0) {
            targetSpeed = 0;
        } else {
            targetSpeed = Math.sqrt(18.0 * Math.max(0, distToBox));
        }
    } else if (state === 'service') {
        targetX = PIT_LANE_TARGET_X;
        targetSpeed = 0;
        if (carSpeed < 0.3) {
            tireHp += dt * 10.0;
            if (tireHp >= 100) {
                tireHp = 100;
                state = 'exit';
                targetSpeed = PIT_NO_LIMIT_SPEED;
            }
        }
    }

 else if (state === 'exit') {
        targetSpeed = PIT_NO_LIMIT_SPEED;
        if (carZ >= 180 && carZ < L * 0.5) {
            state = isPlayer ? 'merge' : 'none';
        }
    }

    return { state, targetX, targetSpeed, tireHealth: tireHp };
}


function getTrackTireWearMult() {
    return 1.0;
}

function computePlannedPitLaps(raceLaps, wearPerLap, maxUsable = 90.0) {
    const laps = Math.max(1, Math.floor(Number(raceLaps) || 5));
    const wpl = Math.max(0.1, Number(wearPerLap) || 10.0);
    const maxStint = Math.max(1, Math.floor(maxUsable / wpl));
    const stops = Math.max(0, Math.ceil(laps / maxStint) - 1);
    if (stops <= 0) return [];
    const list = [];
    for (let k = 1; k <= stops; k++) {
        const pitLap = Math.min(laps - 1, Math.max(1, Math.round((laps * k) / (stops + 1))));
        if (!list.includes(pitLap)) list.push(pitLap);
    }
    return list;
}

function computeStaggeredPitLaps(raceLaps, wearPerLap, driverIdx = 0) {
    const base = computePlannedPitLaps(raceLaps, wearPerLap, 90.0);
    if (base.length === 0) return base;
    const laps = Math.max(1, Math.floor(Number(raceLaps) || 5));
    const wpl = Math.max(0.1, Number(wearPerLap) || 10.0);
    const maxSafeStint = Math.min(
        Math.max(1, Math.floor(90.0 / wpl)),
        Math.max(1, Math.floor((100.0 - 18.0) / wpl))
    );

    if (base.length === 1) {
        const minPit = Math.max(1, laps - maxSafeStint);
        const maxPit = Math.min(laps - 1, maxSafeStint);
        if (maxPit <= minPit) return base;
        const span = maxPit - minPit + 1;
        return [minPit + (Math.abs(driverIdx) % span)];
    }

    const validPlans = [];
    for (let shift = -1; shift <= 1; shift++) {
        const cand = base.map(p => p + shift);
        if (cand[0] < 1 || cand[cand.length - 1] > laps - 1) continue;
        let ok = true;
        let prev = 0;
        for (let k = 0; k < cand.length; k++) {
            if ((cand[k] - prev) > maxSafeStint) { ok = false; break; }
            prev = cand[k];
        }
        if (ok && (laps - prev) <= maxSafeStint) validPlans.push(cand);
    }
    if (validPlans.length === 0) return base;
    return validPlans[Math.abs(driverIdx) % validPlans.length];
}


function getTireGripMultiplier(health) {
    const h = Math.max(0, Math.min(100, health));
    if (h >= 15) return 0.75 + 0.25 * ((h - 15) / 85);
    return 0.35 + 0.40 * (h / 15);
}

const AI_MAX_BRAKE_DECEL = 22.0;
const AI_CORNER_GRIP_FACTOR = 0.88;

window.aiTrackProfile = null;
window.aiTrackSource = null;
window.idealSpeedMap = []; 
window.aiBaseAero = { cDown: 3.0, cDrag: 1.20 };

window.bakeTrackPhysics = function() {
    if (typeof track === 'undefined' || !Array.isArray(track) || track.length === 0 ||
        typeof segL !== 'number' || segL <= 0) return null;

    const n = track.length;
    let curveCount = 0, tightCount = 0, heavyCount = 0, mediumCount = 0;
    let sumAbsCurve = 0, maxAbsCurve = 0;
    let longestStraightSegments = 0, straightRun = 0;

    for (let i = 0; i < n; i++) {
        const c = Math.abs(Number(track[i] && track[i].c) || 0);
        sumAbsCurve += c;
        if (c > maxAbsCurve) maxAbsCurve = c;
        if (c >= 0.05) {
            curveCount++;
            straightRun = 0;
            if (c >= 0.50) tightCount++;
            else mediumCount++;
            if (c >= 1.20) heavyCount++;
        } else {
            straightRun++;
            if (straightRun > longestStraightSegments) longestStraightSegments = straightRun;
        }
    }
    if (n > 1 && Math.abs(Number(track[0] && track[0].c) || 0) < 0.05 &&
        Math.abs(Number(track[n - 1] && track[n - 1].c) || 0) < 0.05) {
        let prefix = 0, suffix = 0;
        while (prefix < n && Math.abs(Number(track[prefix] && track[prefix].c) || 0) < 0.05) prefix++;
        while (suffix < n && Math.abs(Number(track[n - 1 - suffix] && track[n - 1 - suffix].c) || 0) < 0.05) suffix++;
        longestStraightSegments = Math.max(longestStraightSegments, prefix + suffix);
    }

    const curveRatio = curveCount / n;
    const tightRatio = tightCount / n;
    const heavyRatio = heavyCount / n;
    const meanAbsCurve = sumAbsCurve / n;
    const longestStraight = longestStraightSegments * segL;
    const straightRatio = 1 - curveRatio;

    const prof = window.getActiveTrackAIProfile ? window.getActiveTrackAIProfile() : {};
    const longStraightDemand = Math.max(0, Math.min(1, (longestStraight - 600) / 1000));
    const aeroScore = Math.max(0, Math.min(1,
        (meanAbsCurve - 0.45) * 1.45 + (heavyRatio - 0.18) * 2.50 + (tightRatio - 0.30) * 0.55 - longStraightDemand * 0.25));
    const autoCDown = 2.45 + aeroScore * 0.40;
    const cDown = (typeof prof.cDown === 'number') ? prof.cDown : autoCDown;
    const autoCDrag = cDown <= 2.65
        ? (1.00 + ((cDown - 2.45) / 0.20) * (1.28 - 1.00))
        : (1.28 + ((cDown - 2.65) / 0.20) * (1.68 - 1.28));
    const cDrag = (typeof prof.cDrag === 'number') ? prof.cDrag : autoCDrag;
    const aeroTier = cDown >= 2.75 ? 'high' : (cDown <= 2.50 ? 'low' : 'mid');

    const profile = {
        segmentCount: n,
        segmentLength: segL,
        curveRatio,
        tightRatio,
        mediumRatio: mediumCount / n,
        straightRatio,
        meanAbsCurve,
        maxAbsCurve,
        longestStraight,
        aeroTier,
        cDown,
        cDrag
    };

    const CORNER_TH = 0.72;
    const rawRacingLine = new Array(n).fill(0);
    const nextCornerSign = new Array(n).fill(0);
    for (let i = 0; i < n; i++) {
        let ns = 0;
        for (let k = 1; k <= 30; k++) {
            const ck = Number(track[(i + k) % n] && track[(i + k) % n].c) || 0;
            if (Math.abs(ck) >= CORNER_TH) { ns = ck > 0 ? 1 : -1; break; }
        }
        nextCornerSign[i] = ns;

        const ci = Number(track[i] && track[i].c) || 0;
        if (Math.abs(ci) >= CORNER_TH) {
            const sign = ci > 0 ? 1 : -1;
            const amp = Math.min(178, 120 + (Math.abs(ci) - CORNER_TH) * 75);
            rawRacingLine[i] = sign * amp;
        } else {
            let dPrev = 0, prevSign = 0;
            for (let k = 1; k < n; k++) {
                const ck = Number(track[(i - k + n) % n] && track[(i - k + n) % n].c) || 0;
                if (Math.abs(ck) >= CORNER_TH) { dPrev = k; prevSign = ck > 0 ? 1 : -1; break; }
            }
            let dNext = 0, nextSign = 0;
            for (let k = 1; k < n; k++) {
                const ck = Number(track[(i + k) % n] && track[(i + k) % n].c) || 0;
                if (Math.abs(ck) >= CORNER_TH) { dNext = k; nextSign = ck > 0 ? 1 : -1; break; }
            }
            if (prevSign !== 0 && nextSign !== 0) {
                const xExit = -prevSign * 172;
                const xEntry = -nextSign * 176;
                const frac = dPrev / (dPrev + dNext);
                rawRacingLine[i] = xExit + (xEntry - xExit) * frac;
            } else if (nextSign !== 0) {
                rawRacingLine[i] = -nextSign * 176;
            } else {
                rawRacingLine[i] = 0;
            }
        }
    }
    const smoothRacingLine = new Array(n).fill(0);
    for (let i = 0; i < n; i++) {
        let sum = 0;
        for (let k = -4; k <= 4; k++) sum += rawRacingLine[(i + k + n) % n];
        smoothRacingLine[i] = sum / 9;
    }

    window.aiTrackProfile = profile;
    window.aiTrackSource = track;
    window.aiBaseAero = { cDown, cDrag };
    window.idealSpeedMap = new Array(n).fill(0);
    window.aiRacingLine = smoothRacingLine;
    window.aiNextCornerSign = nextCornerSign;
    return profile;
};

window.createAISetup = function(teamHp) {
    const p = window.aiTrackProfile || window.bakeTrackPhysics();
    const hp = Number(teamHp) || 660;
    if (!p) {
        return {
            cDown: 3.0, cDrag: 1.19,
            finalDrive: AI_MECHANICAL_BASE.finalDrive,
            gearRatios: AI_MECHANICAL_BASE.gearRatios.slice()
        };
    }

    const torqueAtMaxRPM = Math.max(100, 450 * (hp / 720.0) -
        Math.pow((AI_MECHANICAL_BASE.maxRPM - 11500) / 100, 2) * 0.04);
    const airDensity = 1.2;
    const rollingResistance = 300;
    let lowSpeed = 60, highSpeed = 140;
    for (let solve = 0; solve < 48; solve++) {
        const testSpeed = (lowSpeed + highSpeed) * 0.5;
        const driveForceAtMaxRPM = torqueAtMaxRPM * AI_MECHANICAL_BASE.maxRPM * 0.85 /
            (9.5493 * testSpeed);
        const resistanceAtSpeed = 0.5 * airDensity * p.cDrag * testSpeed * testSpeed + rollingResistance;
        if (driveForceAtMaxRPM > resistanceAtSpeed) lowSpeed = testSpeed;
        else highSpeed = testSpeed;
    }
    const targetTopSpeed = (lowSpeed + highSpeed) * 0.5;
    const prof = window.getActiveTrackAIProfile ? window.getActiveTrackAIProfile() : {};
    const gearRatios = AI_MECHANICAL_BASE.gearRatios.slice();

    const autoFD = p.cDown <= 2.65
        ? (4.35 + ((p.cDown - 2.45) / 0.20) * (4.75 - 4.35))
        : (4.75 + ((p.cDown - 2.65) / 0.20) * (5.15 - 4.75));
    const maxFD = (typeof prof.maxFinalDrive === 'number') ? prof.maxFinalDrive : 5.15;
    const rawFD = (typeof prof.finalDrive === 'number') ? prof.finalDrive : autoFD;
    const finalDrive = Math.max(4.35, Math.min(maxFD, rawFD));
    if (finalDrive <= 4.45) gearRatios[5] = 1.36;

    return {
        cDown: p.cDown,
        cDrag: p.cDrag,
        finalDrive,
        gearRatios,
        targetTopSpeed
    };
};

window.buildAISpeedPlan = function(setup, baseGrip, mass, maxRPM) {
    if (!window.aiTrackProfile || typeof track === 'undefined' || !track.length) return [];
    const n = track.length;
    const refGrip = AI_MECHANICAL_BASE.baseGrip;
    const compoundScale = Math.sqrt((Number(baseGrip) || refGrip) / refGrip);
    const topGear = Number(setup && setup.gearRatios && setup.gearRatios[6]) || AI_MECHANICAL_BASE.gearRatios[6];
    const finalDrive = Number(setup && setup.finalDrive) || AI_MECHANICAL_BASE.finalDrive;
    const vmax = (Number(maxRPM) || AI_MECHANICAL_BASE.maxRPM) * AI_MECHANICAL_BASE.wheelRadius /
        (9.5493 * topGear * finalDrive);
    const plan = new Array(n).fill(vmax);

    const prof = window.getActiveTrackAIProfile ? window.getActiveTrackAIProfile() : {};
    const planDownforce = (typeof prof.planDownforce === 'number')
        ? prof.planDownforce
        : Math.max(2.45, Math.min(2.85, setup.cDown));

    const cEff = (absC) => {
        const w = Math.max(0, Math.min(1, (absC - 1.0) / 0.5));
        const acb = 1.007 * Math.pow(Math.max(2.0, planDownforce) / 2.85, 0.24 * w);
        return absC / acb;
    };

    const activeRun = new Array(n).fill(0);
    const activeFwd = new Array(n).fill(0);
    const activeSumC = new Array(n).fill(0);
    const activePeakC = new Array(n).fill(0);
    const activeSamePrev = new Array(n).fill(false);

    for (let i = 0; i < n; i++) {
        const ci = Math.abs(Number(track[i] && track[i].c) || 0);
        if (ci <= 0.90) continue;
        const signI = Math.sign(Number(track[i].c) || 0);
        let runB = 0, runF = 1, sumC = cEff(ci), peakC = ci;
        for (let step = 1; step < Math.min(n, 60); step++) {
            const j = (i - step + n) % n;
            const cj = Number(track[j] && track[j].c) || 0;
            if (Math.abs(cj) <= 0.90 || Math.sign(cj) !== signI) break;
            runB++;
            const ac = Math.abs(cj);
            if (ac > peakC) peakC = ac;
            sumC += cEff(ac);
        }
        for (let step = 1; step < Math.min(n, 60); step++) {
            const j = (i + step) % n;
            const cj = Number(track[j] && track[j].c) || 0;
            if (Math.abs(cj) <= 0.90 || Math.sign(cj) !== signI) break;
            runF++;
            const ac = Math.abs(cj);
            if (ac > peakC) peakC = ac;
            sumC += cEff(ac);
        }
        const startIdx = (i - runB + n) % n;
        let samePrev = false;
        for (let back = 1; back <= 15; back++) {
            const jb = (startIdx - back + n) % n;
            const cb = Number(track[jb] && track[jb].c) || 0;
            if (Math.abs(cb) > 0.90) {
                if (Math.sign(cb) === signI) samePrev = true;
                break;
            }
        }
        activeRun[i] = Math.min(n, runB + runF);
        activeFwd[i] = runF;
        activeSumC[i] = sumC;
        activePeakC[i] = peakC;
        activeSamePrev[i] = samePrev;
    }

    const wTight = (typeof prof.wTight === 'number') ? prof.wTight : 265.0;
    const wOpen = (typeof prof.wOpen === 'number') ? prof.wOpen : 360.0;
    const wSameDir = (typeof prof.wSameDir === 'number') ? prof.wSameDir : 200.0;
    const wFlat = (typeof prof.wFlat === 'number') ? prof.wFlat : 385.0;
    const exitFrac = (typeof prof.exitFrac === 'number') ? prof.exitFrac : 0.35;

    for (let i = 0; i < n; i++) {
        const c = Math.abs(Number(track[i] && track[i].c) || 0);
        if (c <= 0.90) {
            plan[i] = vmax;
            continue;
        }
        const runLen = activeRun[i];
        const fwd = activeFwd[i];
        const sumC = activeSumC[i];
        const pk = activePeakC[i];
        const openFrac = Math.max(0, Math.min(1, (2.00 - pk) / 0.45));
        const baseW = (typeof prof.wSweep === 'number')
            ? prof.wSweep
            : (wTight + (wOpen - wTight) * openFrac);
        const effW = activeSamePrev[i] ? wSameDir : baseW;
        const effWFlat = activeSamePrev[i] ? wSameDir : wFlat;

        // Ley física exacta de barrido lateral del jugador (sFc >= 0.45 arriba de 266.7 km/h)
        const flatDrift = 72.0 * (sumC - 0.90 * runLen);
        let vGeom = vmax;
        if (flatDrift > effWFlat) {
            const denom = sumC - (effW / 72.0);
            vGeom = denom <= 0.15 ? vmax : Math.min(vmax, ((240.0 * runLen) / denom) / 3.6);
        }

        let plannedSpeed = vGeom * compoundScale;
        const exitSegs = runLen >= 20 ? 3 : Math.max(2, Math.min(4, Math.round(runLen * exitFrac)));
        if (fwd <= exitSegs) {
            plannedSpeed = vmax;
        }
        plan[i] = Math.max(22, Math.min(vmax, plannedSpeed));
    }

    if (Array.isArray(prof.sectorOverrides)) {
        for (let r = 0; r < prof.sectorOverrides.length; r++) {
            const ov = prof.sectorOverrides[r];
            if (!ov || typeof ov.from !== 'number' || typeof ov.to !== 'number') continue;
            const sStart = Math.max(0, Math.floor(ov.from));
            const sEnd = Math.min(n - 1, Math.floor(ov.to));
            for (let i = sStart; i <= sEnd; i++) {
                if (ov.mode === 'flat') plan[i] = vmax;
                if (typeof ov.mult === 'number') plan[i] = Math.max(22, Math.min(vmax, plan[i] * ov.mult));
                if (typeof ov.maxKmh === 'number') plan[i] = Math.min(plan[i], (ov.maxKmh / 3.6) * Math.min(1.0, compoundScale));
            }
        }
    }

       const baseExpertBrake = (typeof prof.diffBrake === 'number') ? prof.diffBrake : 24.0;
            let diffBrake = baseExpertBrake * 0.978; // PRO (97.8%)
    if (window.raceDifficulty === 'rookie') diffBrake = baseExpertBrake * 0.895; // ROOKIE (89.5%)
    else if (window.raceDifficulty === 'advanced') diffBrake = baseExpertBrake * 0.941; // ADVANCED (94.1%)
    else if (window.raceDifficulty === 'expert') diffBrake = baseExpertBrake; // EXPERT (100%)

    const planningSegmentDistance = segL * 0.5;
    for (let pass = 0; pass < 3; pass++) {
        for (let i = n - 1; i >= 0; i--) {
            const next = (i + 1) % n;
            const allowed = Math.sqrt(plan[next] * plan[next] +
                2 * diffBrake * planningSegmentDistance);
            if (allowed < plan[i]) plan[i] = allowed;
        }
    }
    return plan;
};

window.estimateTrackLapSeconds = function(difficulty, compound) {
    if (typeof track === 'undefined' || !Array.isArray(track) || track.length === 0 ||
        typeof segL !== 'number' || segL <= 0) return null;
    if (window.aiTrackSource !== track || !window.aiTrackProfile) {
        window.bakeTrackPhysics();
    }
    const prevDiff = window.raceDifficulty;
    window.raceDifficulty = difficulty || prevDiff || 'pro';
    const comp = (compound && TIRE_COMPOUNDS[compound]) ? TIRE_COMPOUNDS[compound] : TIRE_COMPOUNDS.mid;
    const setup = window.createAISetup(720);
    const plan = window.buildAISpeedPlan(setup, comp.grip, AI_MECHANICAL_BASE.mass, AI_MECHANICAL_BASE.maxRPM);
    const n = plan.length;
    const ds = segL * 0.5;
                                const straightCap = (window.raceDifficulty === 'rookie') ? 0.900 : (window.raceDifficulty === 'advanced' ? 0.930 : 1.00);
    const cornerCap = (window.raceDifficulty === 'rookie') ? 0.915 : (window.raceDifficulty === 'advanced' ? 0.954 : (window.raceDifficulty === 'expert' ? 1.00 : 0.982));
    const powerMult = (window.raceDifficulty === 'rookie') ? 0.930 : (window.raceDifficulty === 'advanced' ? 0.968 : 1.00);


    const topSpeed = setup.targetTopSpeed || 90;
    const speeds = new Array(n);
    for (let i = 0; i < n; i++) {
        const planRatio = topSpeed > 0 ? (plan[i] / topSpeed) : 1.0;
        const cornerDemand = Math.max(0, Math.min(1, (0.96 - planRatio) / 0.46));
        const effCap = straightCap - (straightCap - cornerCap) * cornerDemand;
        speeds[i] = Math.max(18, Math.min(topSpeed * straightCap, plan[i] * effCap));
    }

    // Pasada de aceleración física (potencia 720HP - drag - rodadura)
    for (let pass = 0; pass < 2; pass++) {
        for (let i = 0; i < n; i++) {
            const prev = (i - 1 + n) % n;
            const v0 = speeds[prev];
            const dragF = 0.5 * aDen * setup.cDrag * v0 * v0 + 300;
            const powerF = Math.min(11500, (520000 * 0.85 * powerMult) / Math.max(15, v0));

            const netAcc = Math.max(0.2, (powerF - dragF) / AI_MECHANICAL_BASE.mass);
            const vMaxAccel = Math.sqrt(v0 * v0 + 2 * netAcc * ds);
            if (vMaxAccel < speeds[i]) speeds[i] = vMaxAccel;
        }
    }

    let totalSec = 0;
    for (let i = 0; i < n; i++) {
        totalSec += ds / Math.max(15, speeds[i]);
    }
    window.raceDifficulty = prevDiff;
    return totalSec;
};

window.estimateTrackQualyLap = function(difficulty) {
    if (typeof track === 'undefined' || !Array.isArray(track) || track.length === 0 ||
        typeof segL !== 'number' || segL <= 0) return null;
    if (window.aiTrackSource !== track || !window.aiTrackProfile) {
        window.bakeTrackPhysics();
    }
    const diff = difficulty || window.raceDifficulty || 'pro';
    const prevDiff = window.raceDifficulty;
    window.raceDifficulty = diff;
    const setup = window.createAISetup(720);
    const plan = window.buildAISpeedPlan(setup, TIRE_COMPOUNDS.soft.grip, AI_MECHANICAL_BASE.mass, AI_MECHANICAL_BASE.maxRPM);
    window.raceDifficulty = prevDiff;
    if (!plan || plan.length === 0) return null;

    const n = plan.length;
    const segDist = segL * 0.5;
    const vmax = AI_MECHANICAL_BASE.maxRPM * AI_MECHANICAL_BASE.wheelRadius /
        (9.5493 * setup.gearRatios[6] * setup.finalDrive);
                               const sCap = diff === 'rookie' ? 0.900 : (diff === 'advanced' ? 0.930 : 1.00);
    const gripCap = (diff === 'rookie' ? 0.915 : (diff === 'advanced' ? 0.954 : (diff === 'expert' ? 1.00 : 0.982))) * 1.06;
    const pMult = diff === 'rookie' ? 0.930 : (diff === 'advanced' ? 0.968 : 1.00);

    const effPlan = new Array(n);
    for (let i = 0; i < n; i++) {
        const pr = vmax > 0 ? (plan[i] / vmax) : 1.0;
        const cd = Math.max(0, Math.min(1, (0.96 - pr) / 0.46));
        const egc = sCap - (sCap - gripCap) * cd;
        effPlan[i] = Math.min(vmax * sCap, plan[i] * egc);
    }

    for (let pass = 0; pass < 2; pass++) {
        for (let i = 0; i < n; i++) {
            const nxt = (i + 1) % n;
            const v = effPlan[i];
            const aNet = Math.max(1.5, 16.0 * pMult * (1.0 - Math.pow(v / (vmax * 1.06), 1.6)));
            const vReach = Math.sqrt(v * v + 2 * aNet * segDist);
            if (vReach < effPlan[nxt]) effPlan[nxt] = vReach;
        }
    }

    let totalT = 0;
    for (let i = 0; i < n; i++) totalT += segDist / Math.max(15, effPlan[i]);
    return totalT;
};

const AI_COLLISION_CAPACITY = MAX_AI;
const aiCollisionCars = new Array(AI_COLLISION_CAPACITY);
const aiCollisionTotals = new Array(AI_COLLISION_CAPACITY).fill(0);
const aiCollisionXs = new Array(AI_COLLISION_CAPACITY).fill(0);
const aiCollisionSpeeds = new Array(AI_COLLISION_CAPACITY).fill(0);
const aiCollisionFront = new Array(AI_COLLISION_CAPACITY).fill(-1);
const aiCollisionGap = new Array(AI_COLLISION_CAPACITY).fill(Infinity);
const aiCollisionSpeedTargets = new Array(AI_COLLISION_CAPACITY).fill(Infinity);
const aiCollisionLateral = new Array(AI_COLLISION_CAPACITY).fill(0);

function resolveAIOpponentCollisions() {
    if (!Array.isArray(aiOpponents) || aiOpponents.length < 2 ||
        typeof tLen !== 'number' || tLen <= 0) return;

    const count = Math.min(aiOpponents.length, AI_COLLISION_CAPACITY);
    const minLongitudinalGap = 14;
    const lateralOverlap = 116;

    for (let i = 0; i < count; i++) {
        const ai = aiOpponents[i];
        aiCollisionCars[i] = ai;
        aiCollisionTotals[i] = ((Math.max(1, ai.lap || 1) - 1) * tLen) + ai.trackPos;
        aiCollisionXs[i] = ai.playerX;
        aiCollisionSpeeds[i] = ai.speed;
        aiCollisionFront[i] = -1;
        aiCollisionGap[i] = Infinity;
        aiCollisionSpeedTargets[i] = Infinity;
        aiCollisionLateral[i] = 0;
    }

    for (let i = 0; i < count; i++) {
        const a = aiCollisionCars[i];
        if (!a || a.active === false) continue;
        const aInPitZone = (a.isPitting && (a.trackPos > tLen - 520 || a.trackPos < 320)) ||
            ((a.trackPos > tLen - 350 || a.trackPos < 320) && a.playerX > 225);
        for (let j = 0; j < count; j++) {
            if (i === j) continue;
            const b = aiCollisionCars[j];
            if (!b || b.active === false || Math.abs(aiCollisionXs[i] - aiCollisionXs[j]) >= lateralOverlap) continue;
            const bInPitZone = (b.isPitting && (b.trackPos > tLen - 520 || b.trackPos < 320)) ||
                ((b.trackPos > tLen - 350 || b.trackPos < 320) && b.playerX > 225);
            if (aInPitZone || bInPitZone) continue;

            let delta = aiCollisionTotals[j] - aiCollisionTotals[i];
            if (delta > tLen * 0.5) delta -= tLen;
            else if (delta < -tLen * 0.5) delta += tLen;

            let isRear = delta > 0;
            if (Math.abs(delta) < 0.001) isRear = a.id > b.id;
            if (!isRear) continue;

            const gap = Math.abs(delta);
            if (gap >= minLongitudinalGap || gap >= aiCollisionGap[i]) continue;
            aiCollisionFront[i] = j;
            aiCollisionGap[i] = gap;
        }
    }

    for (let i = 0; i < count; i++) {
        const frontIndex = aiCollisionFront[i];
        if (frontIndex < 0) continue;
        const rear = aiCollisionCars[i];
        const gap = aiCollisionGap[i];
        const dx = aiCollisionXs[i] - aiCollisionXs[frontIndex];
        const absDx = Math.abs(dx);

        let isStartCapsule = (typeof window.raceTime !== 'undefined' && window.raceTime < 5.0 && rear.lap === 1);

        if (isStartCapsule) {
            if (gap >= 5.5) {
                aiCollisionSpeedTargets[i] = aiCollisionSpeeds[i];
                continue;
            }
            aiCollisionSpeedTargets[i] = Math.min(aiCollisionSpeeds[i], aiCollisionSpeeds[frontIndex]);
            if (absDx < 70) {
                const direction = absDx < 8
                    ? (aiCollisionXs[frontIndex] >= 0 ? -1 : 1)
                    : Math.sign(dx);
                const blockedByEdge = (direction > 0 && aiCollisionXs[i] >= 265) || (direction < 0 && aiCollisionXs[i] <= -265);
                if (!blockedByEdge) {
                    const pushStart = Math.min(1.5, (70 - absDx) * 0.08);
                    aiCollisionLateral[i] = direction * pushStart;
                }
            }
            if (gap < 4.5) {
                rear.trackPos = Math.max(0, rear.trackPos - (4.5 - gap));
            }
            continue;
        }

        // Recorte longitudinal desacoplado: solo impacto trasero real (3.5 <= gap < 8u y |dx| < 70; rueda a rueda solo separa en X)
        if (gap >= 3.5 && gap < 8.0 && absDx < 70) {
            const contactSpeedAllowance = Math.max(0, (gap - 5.0) * 0.60);
            aiCollisionSpeedTargets[i] = Math.min(aiCollisionSpeeds[i],
                aiCollisionSpeeds[frontIndex] + contactSpeedAllowance);
        }

        if (gap < 9.5 && absDx < 114) {
            const direction = absDx < 8
                ? (aiCollisionXs[frontIndex] >= 0 ? -1 : 1)
                : Math.sign(dx);
            const push = Math.min(2.0, (114 - absDx) * 0.08);
            const blockedByEdge = (direction > 0 && aiCollisionXs[i] >= 185) || (direction < 0 && aiCollisionXs[i] <= -185);
            if (!blockedByEdge) {
                aiCollisionLateral[i] += direction * push * 0.7;
                aiCollisionLateral[frontIndex] -= direction * push * 0.3;
            } else {
                aiCollisionLateral[frontIndex] -= direction * push;
            }
        }

    }

    for (let i = 0; i < count; i++) {
        const ai = aiCollisionCars[i];
        if (!ai || ai.active === false) continue;
        if (aiCollisionSpeedTargets[i] < Infinity)
            ai.speed = Math.min(ai.speed, aiCollisionSpeedTargets[i]);
        if (aiCollisionLateral[i] !== 0)
            ai.playerX = Math.max(-200, Math.min(200, ai.playerX + aiCollisionLateral[i]));
    }

    // Invariante espacial estricto Regla 1: máximo 3 autos IA en franja de 18.5u (convergencia multipasada -> 0.00% 4-wide)
    if (typeof window.raceTime !== 'undefined' && window.raceTime > 5.0) {
        const trackOrder = [];
        for (let i = 0; i < count; i++) {
            const ai = aiCollisionCars[i];
            if (!ai || ai.active === false) continue;
            const inPit = (ai.isPitting && (ai.trackPos > tLen - 520 || ai.trackPos < 320)) ||
                ((ai.trackPos > tLen - 350 || ai.trackPos < 320) && ai.playerX > 225);
            if (inPit) continue;
            trackOrder.push({ idx: i, ai: ai, total: ((Math.max(1, ai.lap || 1) - 1) * tLen) + ai.trackPos });
        }
        for (let pass = 0; pass < 8; pass++) {
            trackOrder.sort((a, b) => b.total - a.total);
            let changed = false;
            for (let k = 3; k < trackOrder.length; k++) {
                const cur = trackOrder[k];
                const thirdAhead = trackOrder[k - 3];
                const gap3 = thirdAhead.total - cur.total;
                if (gap3 < 18.5) {
                    const shift = 18.5 - gap3;
                    cur.total -= shift;
                    cur.ai.trackPos -= shift;
                    if (cur.ai.trackPos < 0) {
                        cur.ai.trackPos += tLen;
                        cur.ai.lap = Math.max(1, (cur.ai.lap || 1) - 1);
                    }
                    if (cur.ai.speed > 60 && cur.ai.speed > thirdAhead.ai.speed + 0.5) {
                        cur.ai.speed = Math.max(cur.ai.speed - 0.08, thirdAhead.ai.speed + 0.5);
                    }
                    changed = true;
                }
            }
            if (!changed) break;
        }
    }

}


function resolvePlayerCollisions() {
    if (!Array.isArray(aiOpponents) || aiOpponents.length === 0 ||
        typeof tLen !== 'number' || tLen <= 0 || isRaceFinished) return;
    if (typeof window.startSeqState !== 'undefined' && window.startSeqState < 6) return;

    if (collisionCooldown > 0) collisionCooldown = Math.max(0, collisionCooldown - dt);

    const playerRearZ = trackPos + COLLISION.rearOffsetZ;
    const halfZone = COLLISION.carLength * 0.45;

        for (let i = 0; i < aiOpponents.length; i++) {
        const ai = aiOpponents[i];
        if (!ai || ai.active === false) continue;
        const playerInPitZone = isInPits || (typeof window.playerPitState !== 'undefined' && window.playerPitState !== 'none');
        const aiInPitZone = (ai.isPitting && (ai.trackPos > tLen - 320 || ai.trackPos < 280)) ||
            ((ai.trackPos > tLen - 320 || ai.trackPos < 280) && ai.playerX > 225);
        if (playerInPitZone || aiInPitZone) continue;

        let delta = ai.trackPos - playerRearZ;

        if (delta > tLen * 0.5) delta -= tLen;
        else if (delta < -tLen * 0.5) delta += tLen;

        if (delta >= COLLISION.carLength || delta <= -COLLISION.rearLength) continue;
        const absDelta = Math.abs(delta);

        const dx = playerX - ai.playerX;
        const absDx = Math.abs(dx);
        if (absDx >= COLLISION.lateral) continue;

                // Corte estricto de visibilidad en tiempo real (incluye contacto lateral hasta ruedas traseras)
        const zReal = delta + COLLISION.rearOffsetZ;
        const offsetBaseX = absDx * (15 / Math.max(0.1, zReal));
        const halfSprBaseW = 900 / Math.max(0.1, zReal);
        const isOnScreen = (offsetBaseX - halfSprBaseW) < 355;
        const isRearSideOverlap = (delta > -COLLISION.sideRearLength) && (absDx >= COLLISION.frontLateral);
        const isVisibleNow = isOnScreen && ((delta > 0.2) || isRearSideOverlap);

        if (!isVisibleNow) {
            // Auto detrás o fuera de pantalla: retener fuera del sprite y desviar sin frenar al jugador
            if (delta <= 0.2) {
                const pushDir = dx === 0 ? (ai.id % 2 === 0 ? 1 : -1) : Math.sign(dx);
                let evasiveLane = playerX - pushDir * 130;
                if (Math.abs(evasiveLane) > 210) evasiveLane = playerX + pushDir * 130;
                evasiveLane = Math.max(-210, Math.min(210, evasiveLane));

                if (absDx < COLLISION.frontLateral) {
                    const penetration = COLLISION.rearLength + delta;
                    ai.trackPos -= penetration;
                    if (ai.trackPos < 0) ai.trackPos += tLen;
                    if (ai.speed > speed) ai.speed = Math.max(0, speed * 0.96);
                    ai.overtakeLane = evasiveLane;
                    ai.overtakeTimer = Math.max(ai.overtakeTimer || 0, 1.2);
                } else {
                    const lateralPen = COLLISION.lateral - absDx;
                    ai.playerX = Math.max(-280, Math.min(280, ai.playerX - pushDir * lateralPen));
                    ai.overtakeLane = evasiveLane;
                    ai.overtakeTimer = Math.max(ai.overtakeTimer || 0, 1.0);
                }
            }
            continue;
        }

        const penZ = (COLLISION.carLength - delta) / COLLISION.carLength;
        const penX = (COLLISION.lateral - absDx) / COLLISION.lateral;

        if (delta > halfZone && absDx < COLLISION.frontLateral && penZ < penX) {
            // Impacto frontal puro con frenado proporcional a la velocidad relativa
            const penetration = COLLISION.carLength - delta;
            trackPos -= penetration;
            if (trackPos < 0) trackPos += tLen;

            const relSpeed = Math.max(0, speed - ai.speed);
            if (speed > ai.speed) {
                const impactRatio = Math.min(1.0, relSpeed / 25);
                const retention = 1.0 - impactRatio * (1.0 - COLLISION.frontSpeedLoss);
                speed = Math.max(0, ai.speed * retention);
                ai.speed = Math.min(ai.maxSpeed || 100, ai.speed + relSpeed * 0.15);
            }
            if (collisionCooldown <= 0 && relSpeed > 1.5) {
                triggerImpactSound(relSpeed / 30);
                collisionCooldown = COLLISION.cooldown;
            }
        } else if (absDx < COLLISION.frontLateral && delta < halfZone) {

            // Impacto trasero -> nunca frena ni suena sobre el jugador
            if (absDx < COLLISION.frontLateral) {
                const penetration = COLLISION.carLength - absDelta;
                ai.trackPos -= penetration;
                if (ai.trackPos < 0) ai.trackPos += tLen;

                if (ai.speed > speed) {
                    ai.speed = Math.max(0, speed * 0.96);
                }
            } else {
                const pushDir = dx === 0 ? (ai.id % 2 === 0 ? 1 : -1) : Math.sign(dx);
                const lateralPen = COLLISION.lateral - absDx;
                ai.playerX = Math.max(-280, Math.min(280, ai.playerX - pushDir * lateralPen));
            }
                } else {
            // Impacto lateral visible (reacción del modelo de respaldo)
            const pushDir = dx === 0 ? (ai.id % 2 === 0 ? 1 : -1) : Math.sign(dx);
            const lateralPen = COLLISION.lateral - absDx;

            playerX = Math.max(-1500, Math.min(1500, playerX + pushDir * (lateralPen * 0.55)));
            ai.playerX = Math.max(-280, Math.min(280, ai.playerX - pushDir * (lateralPen * 0.45)));

            if (collisionCooldown <= 0) {
                lateralKnockback = pushDir * 400;
                ai.overtakeLane = Math.max(-220, Math.min(220, ai.playerX - pushDir * 45));
                ai.overtakeTimer = Math.max(ai.overtakeTimer || 0, 0.45);
                if (delta > COLLISION.carLength * 0.72 && speed > ai.speed) {
                    speed *= COLLISION.sideSpeedLoss;
                }
                triggerImpactSound(0.65);
                collisionCooldown = COLLISION.cooldown;
            }
        }
    }
}

function aiLaneIsFree(ai, lane, playerRelativeDistance, aheadDist = 0) {
    if (Math.abs(lane) > 188) return false;
    const fwdCheck = Math.max(30, aheadDist + 10);
          if (playerRelativeDistance > -14 && playerRelativeDistance < fwdCheck &&
        Math.abs(playerX - lane) < 92) return false;
    let alongsideMe = (Math.abs(playerRelativeDistance) < 18.5) ? 1 : 0;
    let alongsideAhead = (aheadDist > 0 && Math.abs(playerRelativeDistance - aheadDist) < 18.5) ? 1 : 0;
    for (let q = 0; q < aiOpponents.length; q++) {
        const other = aiOpponents[q];
        if (!other || other.active === false || other.id === ai.id) continue;
        let rel = other.trackPos - ai.trackPos;
        if (rel < -tLen / 2) rel += tLen;
        else if (rel > tLen / 2) rel -= tLen;
        if (rel > -14 && rel < fwdCheck && Math.abs(other.playerX - lane) < 92) return false;
        if (Math.abs(rel) < 18.5) alongsideMe++;
        if (aheadDist > 0 && Math.abs(rel - aheadDist) < 18.5) alongsideAhead++;
    }
    if (alongsideMe > 2 || alongsideAhead > 2) return false;
    return true;
}



function initAI(posSalida = 15, isQualy = false) {
    aiOpponents.length = 0;
    window.playerPitState = 'none';
    window.playerPitBoxZ = null;

    if (window.isFreePractice === true || isQualy === true) return;

    if (typeof window.bakeTrackPhysics === 'function' &&
        typeof track !== 'undefined' && track.length > 0) {
        window.bakeTrackPhysics();
    } 
    
    let grid = [];
    if (typeof drivers1991 !== 'undefined') {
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
        grid = drivers1991.filter(d => d.name !== playerDriverName);

        if (typeof window.playerQualyPos !== 'undefined' && typeof aiQualyResults !== 'undefined' && aiQualyResults.length > 0) {
            grid.sort((a, b) => {
                let posA = aiQualyResults.findIndex(r => r.name === a.name);
                let posB = aiQualyResults.findIndex(r => r.name === b.name);
                return (posA === -1 ? 99 : posA) - (posB === -1 ? 99 : posB);
            });
        } else {
            for (let pass = 0; pass < 3; pass++) {
                for (let i = 0; i < grid.length - 1; i++) {
                    if (Math.random() > 0.5) {
                        let temp = grid[i];
                        grid[i] = grid[i+1];
                        grid[i+1] = temp;
                        i++; 
                    }
                }
            }
        }
    } else {
        grid = Array.from({length: 26}, (_, i) => ({name: `Piloto ${i+1}`, team: Object.keys(TEAM_SPRITES)[i%13], skill: 80 + Math.random()*15}));
        grid.shift();
    }

    if (grid.length > MAX_AI) grid = grid.slice(0, MAX_AI);
    
    let offset = 0;
    
    let raceLaps = (typeof window.totalLaps !== 'undefined' && window.totalLaps > 0)
        ? window.totalLaps
        : ((typeof totalLaps !== 'undefined' && totalLaps > 0) ? totalLaps : 5);
    const wearMult = getTrackTireWearMult();
    const pitLossSec = 14.5;
    const strategyCache = {};
    const compList = [TIRE_COMPOUNDS.mid, TIRE_COMPOUNDS.hard];

    for (let i = 0; i < grid.length; i++) {
        if (i === (posSalida - 1)) offset = 1; 
        let gridSlot = i + offset + 1; 

        let driverData = grid[i];
        let teamData = TEAM_SPRITES[driverData.team] || { r: 0, c: 2 }; 
        let teamHp = TEAM_HP[driverData.team] || 660; 
        
        let startLane = (gridSlot % 2 === 0) ? -110 : 110;
        let aiSetup = window.createAISetup(teamHp);
        let aiMaxSpeed = AI_MECHANICAL_BASE.maxRPM * AI_MECHANICAL_BASE.wheelRadius /
            (9.5493 * aiSetup.gearRatios[6] * aiSetup.finalDrive);

        if (!strategyCache[teamHp]) {
            const evals = [];
            for (let cIdx = 0; cIdx < compList.length; cIdx++) {
                const comp = compList[cIdx];
                const plan = window.buildAISpeedPlan(aiSetup, comp.grip, AI_MECHANICAL_BASE.mass, AI_MECHANICAL_BASE.maxRPM);
                let lapTimeEst = 75;
                if (plan.length > 0 && typeof segL === 'number' && segL > 0) {
                    let sumT = 0;
                    const segDist = segL * 0.5;
                    for (let s = 0; s < plan.length; s++) sumT += segDist / Math.max(15, plan[s]);
                    lapTimeEst = sumT;
                }
                const wearPerLap = comp.wear * wearMult;
                const pitLapsPlan = computePlannedPitLaps(raceLaps, wearPerLap, 90.0);
                const stops = pitLapsPlan.length;
                const stintWear = (raceLaps / (stops + 1)) * wearPerLap;
                const degFactor = 1.0 + (stintWear * 0.0004);
                const totalTime = (lapTimeEst * raceLaps * degFactor) + (stops * pitLossSec);
                evals.push({ grip: comp.grip, wear: comp.wear, plan, totalTime, stops, pitLaps: pitLapsPlan });
            }
            evals.sort((a, b) => a.totalTime - b.totalTime);
            strategyCache[teamHp] = evals;
        }

        const ranked = strategyCache[teamHp];
        const gapToSecond = ranked[1].totalTime - ranked[0].totalTime;
        let chosen = (raceLaps <= 5)
            ? (ranked.find(e => e.grip === TIRE_COMPOUNDS.mid.grip) || ranked[0])
            : ranked[0];
                const isTopTeam = teamHp >= 710;
        const altStintWear = (raceLaps / (ranked[1].stops + 1)) * (ranked[1].wear * wearMult);
                const altAllowed = isTopTeam
            ? (gapToSecond < 1.2 && altStintWear <= 82)
            : (gapToSecond < 1.5);
        if (raceLaps > 5 && altAllowed && Math.random() < 0.25) {
            chosen = ranked[1];
        }


               let aiGrip = chosen.grip;
        let aiWear = chosen.wear;
        let aiSpeedPlan = chosen.plan;
        let aiPitLaps = (chosen.pitLaps && chosen.pitLaps.length > 0)
            ? computeStaggeredPitLaps(raceLaps, aiWear * wearMult, i)
            : [];

        
        aiOpponents.push({
            id: i,
            name: driverData.name || "IA",
            team: driverData.team || "Team",
            skill: driverData.skill || 80,
            spriteRow: teamData.r !== undefined ? teamData.r : 0,
            spriteCol: teamData.c !== undefined ? teamData.c : 0,
            trackPos: ( (typeof drivers1991 !== 'undefined' ? drivers1991.length : 26) - gridSlot) * 9, 
            startTrackPos: ( (typeof drivers1991 !== 'undefined' ? drivers1991.length : 26) - gridSlot) * 9,
            finishTime: null,
            playerX: startLane, 
            baseLane: startLane,
            straightOffset: ((i % 2 === 0) ? 1 : -1) * (22 + ((i * 17) % 33)),
            speed: 0,
            lap: 1,
            hp: teamHp,
            gearRatios: aiSetup.gearRatios.slice(),
            finalDrive: aiSetup.finalDrive,
            aeroDownforce: aiSetup.cDown,
            aeroDrag: aiSetup.cDrag,
            maxSpeed: aiMaxSpeed,
            speedPlan: aiSpeedPlan,
            shiftUp: AI_MECHANICAL_BASE.shiftUp,
            maxRPM: AI_MECHANICAL_BASE.maxRPM,
            idleRPM: AI_MECHANICAL_BASE.idleRPM,
            wheelRadius: AI_MECHANICAL_BASE.wheelRadius,
            mass: AI_MECHANICAL_BASE.mass,
            baseGrip: aiGrip,
            tireWearRate: aiWear,
            rpm: AI_MECHANICAL_BASE.idleRPM,
            gear: 1,
            tireHealth: 100.0,
            pitLaps: aiPitLaps,
            reactionTime: 0.12 + Math.random() * 0.10 + (100 - (driverData.skill || 80)) * 0.002,
            launchTimer: 0,
            overtakeLane: null,
            overtakeTimer: 0,
            overtakeExtUsed: false,
            latVel: 0,
            aiState: 'RACING_LINE',
            stateTimer: 0,
            stallTimer: 0,
            sideTimer: 0,
            lastTargetRel: 999,
            overtakeTargetId: -1,
            overtakeCooldown: 0,
            slipTargetId: -1,
            slipTimer: 0,
            towCarryover: 0,
            defenseLane: null,
            defenseTimer: 0,
            sparkTimer: 0,
            sparkCooldown: 2 + Math.random() * 5,
            sparks: [],
            flameTimer: 0,
                        isLaunching: true,
            isPitting: false,
            pitPhase: 'none',
            pitBoxZ: null,
            active: true
        });

    }
}

let speed=0, rpm=0, gear=1, playerX=0, trackPos=0, wheelSteer=0, isSliding=false, slideFactor=0.0, cameraYaw=0, frameCount=0, shiftTimer=0, gripRecoveryTimer=0, sparkCooldown=0, sparkBurstDuration=0;
let revCutTimer=0, revCutActive=false, revCutTick=0;
let fuel=100.0, currentLap=1, totalLaps=15, lapTime=0, bestTime=999999, isRaceFinished=false, isInPits=false;

let collisionCooldown = 0;
let lateralKnockback = 0;

const COLLISION = {
    rearOffsetZ: 6.5,     // Distancia cámara -> cola del sprite (unidades de trackPos)
    carLength: 1.8,       // Calibrado exactamente con la trompa visual
    rearLength: 5.0,      // Margen trasero para evitar superposición visual desde atrás
    sideRearLength: 2.5,  // Solapamiento lateral trasero (hasta ruedas traseras del jugador)
    lateral: 96,          // Ancho exterior de contacto lateral en X
    frontLateral: 70,     // Ancho central sólido para impacto frontal puro
    frontSpeedLoss: 0.85, // Retención mínima en choque frontal fuerte
    sideSpeedLoss: 0.94,  // Retención de velocidad en roce lateral
    cooldown: 0.35        // Enfriamiento para audio y rebote lateral
};

let keys = { U: false, D: false, L: false, R: false, GearUp: false, GearDown: false };
let prevGearUp = false, prevGearDown = false;
window.isManualTrans = false;

const mSp=120, spP=[]; for (let i=0; i<mSp; i++) spP.push({ x:0,y:0,vx:0,vy:0,l:0,a:false }); 
function spawnSp(x,y,vx,vy,l) { for (let i=0; i<mSp; i++) { if (!spP[i].a) { let s=spP[i]; s.x=x; s.y=y; s.vx=vx; s.vy=vy; s.l=l; s.a=true; return; } } }
const mFl=30, flP=[]; for (let i=0; i<mFl; i++) flP.push({ x:0,y:0,vx:0,vy:0,r:0,l:0,a:false }); 
function spawnFl(x,y,vx,vy,r,l) { for (let i=0; i<mFl; i++) { if (!flP[i].a) { let f=flP[i]; f.x=x; f.y=y; f.vx=vx; f.vy=vy; f.r=r; f.l=l; f.a=true; return; } } }

const dt=1/60, mass=600, grav=9.81, wRad=0.33, gR=[0, 3.50, 2.50, 1.90, 1.52, 1.32, 1.19], idle=3000, crrAs=300;
let fD=4.5, cDrag=1.35, cDown=2.5, aDen=1.2, muAs=1.7, muGr=0.25;
let baseMuAs=1.75, tireWearRate=TIRE_COMPOUNDS.mid.wear, tireHealth=100.0;

window.applyCarSetup = function() {
    let sTrans = document.querySelector('.setup-list[data-type="trans"] .active');
    let valTrans = sTrans ? sTrans.getAttribute('data-val') : 'auto';
    window.isManualTrans = (valTrans === 'manual');

    let sAero = document.querySelector('.setup-list[data-type="aero"] .active');
    let valAero = sAero ? sAero.getAttribute('data-val') : 'mid';
    let sGears = document.querySelector('.setup-list[data-type="gears"] .active');
    let valGears = sGears ? sGears.getAttribute('data-val') : 'mid';
    let sTires = document.querySelector('.setup-list[data-type="tires"] .active');
    let valTires = sTires ? sTires.getAttribute('data-val') : 'mid';

    if(valAero === 'low') { cDrag=1.00; cDown=2.45; } 
    else if(valAero === 'high') { cDrag=1.68; cDown=2.85; } 
    else { cDrag=1.28; cDown=2.65; } 

    gR[1] = 3.50; gR[2] = 2.50; gR[3] = 1.90; gR[4] = 1.52; gR[5] = 1.32; gR[6] = 1.19;
    if(valGears === 'short') { fD=5.15; gR[5]=1.32; }
    else if(valGears === 'long') { fD=4.35; gR[5]=1.36; }
    else { fD=4.75; gR[5]=1.32; }

    if(valTires === 'soft') { baseMuAs=TIRE_COMPOUNDS.soft.grip; tireWearRate=TIRE_COMPOUNDS.soft.wear; } 
    else if(valTires === 'hard') { baseMuAs=TIRE_COMPOUNDS.hard.grip; tireWearRate=TIRE_COMPOUNDS.hard.wear; } 
    else { baseMuAs=TIRE_COMPOUNDS.mid.grip; tireWearRate=TIRE_COMPOUNDS.mid.wear; } 

    tireHealth = 100.0;
};

function resizeHD() {
    const rect = canvas.getBoundingClientRect();
    if (rect.width < 10 || rect.height < 10) return;

    const isMobile = window.matchMedia("(hover: none) or (pointer: coarse)").matches;
    if (typeof window._isFirefox === 'undefined') {
        window._isFirefox = /firefox/i.test(navigator.userAgent);
    }
    const dpr = isMobile ? Math.min(window.devicePixelRatio || 2, 3) : 1;
    let tW = Math.round(rect.width * dpr);
    let tH = Math.round(rect.height * dpr);

    const MAX_WIDTH = 1500;
    const MAX_HEIGHT = 875;

    if (tW > MAX_WIDTH || tH > MAX_HEIGHT) {
        let scale = Math.min(MAX_WIDTH / tW, MAX_HEIGHT / tH);
        tW = Math.round(tW * scale);
        tH = Math.round(tH * scale);
    }

    if (canvas.width !== tW || canvas.height !== tH) {
        canvas.width = tW;
        canvas.height = tH;
        let context = canvas.getContext('2d');
        if (context) {
            context.imageSmoothingEnabled = false;
        }
        if (isPaused) wasPaused = false;
    }
}

function togFS() {
    let e = document.documentElement;
    if (!document.fullscreenElement && !document.webkitFullscreenElement) {
        const req = e.requestFullscreen || e.webkitRequestFullscreen;
        if (req) {
            try {
                const p = req.call(e);
                if (p && typeof p.then === 'function') {
                    p.then(() => {
                        if (screen.orientation && typeof screen.orientation.lock === 'function') {
                            screen.orientation.lock('landscape').catch(() => {});
                        }
                    }).catch(() => {});
                }
            } catch (err) {}
        }
    } else {
        const ex = document.exitFullscreen || document.webkitExitFullscreen;
        if (ex) { try { ex.call(document); } catch (err) {} }
    }
}
document.addEventListener('fullscreenchange', () => { const b=document.getElementById('btn-fs'); const isEsFS=(typeof userLang!=='undefined'&&userLang==='es'); if(!!document.fullscreenElement){document.body.classList.add('fs-mode');b.innerText=isEsFS?"SALIR FS":"EXIT FS";b.classList.add('active');}else{document.body.classList.remove('fs-mode');b.innerText="⛶ FS";b.classList.remove('active');} if(isPaused) wasPaused = false; setTimeout(resizeHD, 50); triggerSafeZonesUpdate(); });
window.addEventListener('resize', resizeHD);
document.addEventListener('visibilitychange', () => { if (!document.hidden && isPaused) wasPaused = false; });
window.addEventListener('focus', () => { if (isPaused) wasPaused = false; });

function matchKbAction(e, action, defaultPrimary) {
    const kb = (window.controlBindings && window.controlBindings.kb) ? window.controlBindings.kb : null;
    const assigned = kb ? kb[action] : defaultPrimary;
    if (!assigned) return false;
    return e.code === assigned;
}

window.addEventListener('keydown', e => {
    if (window.isRemappingControl) return;
    if (matchKbAction(e, 'U', 'ArrowUp')) { keys.U = true; e.preventDefault(); }
    if (matchKbAction(e, 'D', 'ArrowDown')) { keys.D = true; e.preventDefault(); }
    if (matchKbAction(e, 'L', 'ArrowLeft')) { keys.L = true; e.preventDefault(); }
    if (matchKbAction(e, 'R', 'ArrowRight')) { keys.R = true; e.preventDefault(); }
    if (matchKbAction(e, 'GearUp', 'Numpad0')) { keys.GearUp = true; e.preventDefault(); }
    if (matchKbAction(e, 'GearDown', 'Numpad1')) { keys.GearDown = true; e.preventDefault(); }
    if (matchKbAction(e, 'Pause', 'KeyP')) {
        const cvs = document.getElementById('canvas');
        if (cvs && cvs.style.display === 'block') document.getElementById('btn-pause').click();
        e.preventDefault();
    }
    if (matchKbAction(e, 'Fullscreen', 'KeyF')) { togFS(); e.preventDefault(); }
}, {passive: false});

window.addEventListener('keyup', e => {
    if (window.isRemappingControl) return;
    if (matchKbAction(e, 'U', 'ArrowUp')) keys.U = false;
    if (matchKbAction(e, 'D', 'ArrowDown')) keys.D = false;
    if (matchKbAction(e, 'L', 'ArrowLeft')) keys.L = false;
    if (matchKbAction(e, 'R', 'ArrowRight')) keys.R = false;
    if (matchKbAction(e, 'GearUp', 'Numpad0')) keys.GearUp = false;
    if (matchKbAction(e, 'GearDown', 'Numpad1')) keys.GearDown = false;
});

const prevGpState = { U: false, D: false, L: false, R: false, GearUp: false, GearDown: false, Pause: false, Fullscreen: false };

function evalGpBinding(gp, bind, dpadFallback) {
    if (!gp) return false;
    if (bind) {
        if (bind.type === 'button' && gp.buttons[bind.index]) {
            if (gp.buttons[bind.index].pressed) return true;
        } else if (bind.type === 'axis' && typeof gp.axes[bind.index] === 'number') {
            if (bind.dir < 0 ? (gp.axes[bind.index] < -0.45) : (gp.axes[bind.index] > 0.45)) return true;
        }
    }
    if (typeof dpadFallback === 'number' && gp.buttons[dpadFallback] && gp.buttons[dpadFallback].pressed) {
        return true;
    }
    return false;
}

function pollGamepad() {
    if (window.isRemappingControl || !navigator.getGamepads) return;
    const pads = navigator.getGamepads();
    let gp = null;
    for (let i = 0; i < pads.length; i++) {
        if (pads[i] && pads[i].connected) { gp = pads[i]; break; }
    }
    if (!gp) return;

    const cfg = (window.controlBindings && window.controlBindings.gp) ? window.controlBindings.gp : {
        U: { type: 'button', index: 2 },
        D: { type: 'button', index: 3 },
        L: { type: 'axis', index: 0, dir: -1 },
        R: { type: 'axis', index: 0, dir: 1 },
        GearUp: { type: 'button', index: 1 },
        GearDown: { type: 'button', index: 0 },
        Pause: { type: 'button', index: 9 },
        Fullscreen: null
    };

    const driveActions = [
        ['U', null], ['D', null], ['L', 14], ['R', 15], ['GearUp', null], ['GearDown', null]
    ];
    for (let i = 0; i < driveActions.length; i++) {
        const act = driveActions[i][0];
        const dpadFallback = driveActions[i][1];
        const now = evalGpBinding(gp, cfg[act], dpadFallback);
        if (now !== prevGpState[act]) {
            keys[act] = now;
            prevGpState[act] = now;
        }
    }

    const nowPause = evalGpBinding(gp, cfg.Pause, null);
    if (nowPause && !prevGpState.Pause) {
        const cvs = document.getElementById('canvas');
        if (cvs && cvs.style.display === 'block') document.getElementById('btn-pause').click();
    }
    prevGpState.Pause = nowPause;

    const nowFs = evalGpBinding(gp, cfg.Fullscreen, null);
    if (nowFs && !prevGpState.Fullscreen) togFS();
    prevGpState.Fullscreen = nowFs;
}

function bindB(id, k) { const b=document.getElementById(id); if(!b) return; const p=(e)=>{e.preventDefault();keys[k]=true;b.classList.add('active');}; const r=(e)=>{e.preventDefault();keys[k]=false;b.classList.remove('active');}; b.addEventListener('touchstart',p,{passive:false}); b.addEventListener('touchend',r,{passive:false}); b.addEventListener('touchcancel',r,{passive:false}); b.addEventListener('mousedown',p); b.addEventListener('mouseup',r); b.addEventListener('mouseleave',r); }
bindB('btn-accel-touch', 'U'); bindB('btn-brake-touch', 'D'); bindB('btn-accel', 'U'); bindB('btn-brake', 'D'); bindB('btn-left', 'L'); bindB('btn-right', 'R');
const bH = document.getElementById('btn-hold'); const ph=(e)=>{e.preventDefault();keys.U=true;keys.D=true;bH.classList.add('active');}; const rh=(e)=>{e.preventDefault();keys.U=false;keys.D=false;bH.classList.remove('active');}; if(bH){ bH.addEventListener('touchstart',ph,{passive:false}); bH.addEventListener('touchend',rh,{passive:false}); bH.addEventListener('touchcancel',rh,{passive:false}); bH.addEventListener('mousedown',ph); bH.addEventListener('mouseup',rh); bH.addEventListener('mouseleave',rh); }

document.getElementById('btn-pause').addEventListener('click', (e) => { e.preventDefault(); isPaused=!isPaused; let b=document.getElementById('btn-pause'); const isEsP=(typeof userLang!=='undefined'&&userLang==='es'); if(isPaused){b.innerText=isEsP?"RESUMIR":"RESUME";b.classList.add('active');if(audioCtx&&audioCtx.state==='running')audioCtx.suspend();} else {b.innerText=isEsP?"❚❚ PAUSA":"❚❚ PAUSE";b.classList.remove('active');if(audioCtx&&audioCtx.state==='suspended'&&isEngineOn)audioCtx.resume();wasPaused=false;} });
document.getElementById('btn-fs').addEventListener('click', (e) => { e.preventDefault(); togFS(); });


function fTime(sec) { if(sec>=99999) return "--:--.--"; let m=Math.floor(sec/60), s=Math.floor(sec%60), ms=Math.floor((sec-Math.floor(sec))*100); return `${m}:${s.toString().padStart(2,'0')}.${ms.toString().padStart(2,'0')}`; }

function uPhys() {
    if (typeof track === 'undefined' || track.length === 0 || typeof segL === 'undefined') return;
    frameCount++;
       if (isRaceFinished) {
        finishPlayerZ += finishPlayerSpeed * dt * 2;
        let cS = canvas.height / BH;
        for (let i = 0; i < mSp; i++) { let s = spP[i]; if (s.a) { s.x += s.vx; s.y += s.vy; s.vy += 0.3 * cS; s.l--; if (s.l <= 0) s.a = false; } }
        for (let i = 0; i < mFl; i++) { let f = flP[i]; if (f.a) { f.x += f.vx; f.y += f.vy; f.r *= 0.8; f.l--; if (f.l <= 0) f.a = false; } }
        if (typeof tLen !== 'undefined' && tLen > 0) {
            for (let i = 0; i < aiOpponents.length; i++) {
                let ai = aiOpponents[i];
                if (!ai || ai.active === false) continue;
                ai.trackPos += ai.speed * dt * 2;
                if (ai.trackPos >= tLen) ai.trackPos -= tLen;
                if (ai.trackPos < 0) ai.trackPos += tLen;
                if (ai.flameTimer > 0) ai.flameTimer = Math.max(0, ai.flameTimer - dt);
                if (ai.sparks && ai.sparks.length > 0) {
                    for (let k = ai.sparks.length - 1; k >= 0; k--) {
                        const p = ai.sparks[k];
                        p.rx += p.vx * dt;
                        p.ry += p.vy * dt;
                        p.vy += 8.5 * dt;
                        p.life -= dt;
                        if (p.life <= 0 || p.ry < -1.55 || p.ry > 0.06) ai.sparks.splice(k, 1);
                    }
                }
            }
        }
        return;
    }

    
    if (typeof window.startSeqState === 'undefined') window.startSeqState = 6;
    if (typeof window.startSeqTimer === 'undefined') window.startSeqTimer = 0;
    if (typeof window.raceTime === 'undefined') window.raceTime = 0;
    
    if (window.isFreePractice === true) {
        window.startSeqState = 6;
    }
    
    if (window.startSeqState < 6) {
        window.startSeqTimer += dt;
        if (window.startSeqTimer >= 1.0) {
            window.startSeqTimer = 0;
            window.startSeqState++;
        }
        window.raceTime = 0;
    } else {
        window.raceTime += dt;
    }

    let thr = (keys.U && isEngineOn)?1:0, brk = keys.D?1:0, st = 0; if(keys.L) st=-1; if(keys.R) st=1;

    let pW = 0;
    if (typeof tLen !== 'undefined') {
        if (trackPos > tLen - 300 && trackPos <= tLen - 250) pW = (trackPos - (tLen - 300)) / 50;
        else if (trackPos > tLen - 250 || trackPos < 250) pW = 1.0;
        else if (trackPos >= 250 && trackPos < 300) pW = 1.0 - (trackPos - 250) / 50;
    }
    
    let rightEdge = 220 + (pW * 280); 
    let off = 0;
    if (playerX > 0) off = Math.max(0, Math.min(1, (playerX - rightEdge) / 60));
    else off = Math.max(0, Math.min(1, (-playerX - 220) / 60));
    
    let hld=(thr>0 && brk>0) && (off<0.5) && isEngineOn; let kmh = speed*3.6;
    
       if (typeof window.playerPitState === 'undefined') window.playerPitState = 'none';
    if (window.startSeqState < 6) {
        window.playerPitState = 'none';
        window.playerPitBoxZ = null;
    }

    if (window.playerPitState === 'none' && window.raceTime > 2.0 && !isRaceFinished && pW > 0.25 && playerX > 240 && typeof tLen !== 'undefined') {
        if (trackPos > tLen - 320 || trackPos < 165) {
            window.playerPitState = 'entry';
                        const pTeam = (typeof cCar !== 'undefined' && cCar && cCar.team) ? String(cCar.team).toUpperCase() : '';
            const matchedTeam = pTeam ? Object.keys(TEAM_PIT_STALL).find(k => pTeam.includes(k.toUpperCase()) || k.toUpperCase().includes(pTeam)) : null;
            const pStall = matchedTeam ? TEAM_PIT_STALL[matchedTeam] : 13;

            window.playerPitBoxZ = findFreePitStallZ(pStall, trackPos, tLen, -999);
        } else if (trackPos >= 165 && trackPos < 255) {
            window.playerPitState = 'exit';
            window.playerPitBoxZ = null;
        }
    }

    let playerPitTargetX = null;
    if (window.playerPitState !== 'none') {
        isInPits = true;
        hld = false;
                if (window.playerPitState === 'merge') {
            playerPitTargetX = 160;
            if (playerX <= 210) {
                window.playerPitState = 'none';
                window.playerPitBoxZ = null;
                isInPits = false;
                playerPitTargetX = null;
            }
        } else {
            const pPit = stepPitStopController(trackPos, speed, window.playerPitState, window.playerPitBoxZ || 0, tireHealth, tLen, true);
            window.playerPitState = pPit.state;
            tireHealth = pPit.tireHealth;
            playerPitTargetX = (pPit.state === 'merge') ? 160 : pPit.targetX;

            if (pPit.state === 'merge') {
                window.playerPitBoxZ = null;
            } else {
                const pSpeedErr = pPit.targetSpeed - speed;
                const pCtrlTq = Math.max(100, 450 - Math.pow((rpm - 11500) / 100, 2) * 0.04);
                const pAvailF = (pCtrlTq * gR[gear] * fD / wRad) * 0.85;
                const pEstRes = 0.5 * aDen * cDrag * speed * speed + crrAs;
                const pHoldThr = pAvailF > 1 ? Math.max(0, Math.min(1.0, pEstRes / pAvailF)) : 0;
                thr = isEngineOn ? Math.max(0, Math.min(1, pHoldThr + pSpeedErr / 2.0)) : 0;
                brk = Math.max(0, Math.min(1, (-pSpeedErr - 0.3) / 2.0));
                if (brk > 0) thr = 0;
            }
        }
    } else {
        isInPits = false;
    }

    
    let currentMass = 600; 
    
    const isQualyWarmup = (typeof isQualifyingMode !== 'undefined' && isQualifyingMode && currentLap === 1);
    if(speed > 5 && !isInPits && !isQualyWarmup && typeof tLen !== 'undefined' && tLen > 0) {
        tireHealth -= ((speed * dt * 2) / tLen) * tireWearRate * getTrackTireWearMult();
        if(tireHealth < 0) tireHealth = 0;
    }
    muAs = baseMuAs * getTireGripMultiplier(tireHealth);

    trackPos += speed*dt*2; 
    let qMode = typeof isQualifyingMode !== 'undefined' ? isQualifyingMode : false;
    if(speed>0) { if (!(qMode && currentLap === 1)) { lapTime += dt; } }
    if(trackPos>=tLen) { 
        trackPos-=tLen; 
        if(lapTime>10 || (qMode && currentLap === 1)) { 
            if(!qMode || currentLap === 2) { if(lapTime<bestTime) bestTime=lapTime; }
            currentLap++; lapTime=0; 
                                                if(currentLap>totalLaps) {
                currentLap=totalLaps;
                isRaceFinished=true;
                finishPlayerZ = COLLISION.rearOffsetZ;
                finishPlayerSpeed = Math.max(40, speed);
                window.prevFinishPlayerZ = finishPlayerZ;
                const pPosPerSec = Math.max(1, speed * 2);
                window._playerFinishTime = Math.max(0, window.raceTime - ((trackPos + COLLISION.rearOffsetZ) / pPosPerSec));
            } 
 
        } 
    }
    
    if(isNaN(trackPos)||trackPos<0) trackPos=0;
    let cSeg=Math.floor(trackPos/segL)%track.length, cCur=track[cSeg]?track[cSeg].c:0; cameraYaw += cCur*(speed*0.01);
    if(off>0) gripRecoveryTimer=1.3; else if(gripRecoveryTimer>0) gripRecoveryTimer-=dt;
    let eMu=(gripRecoveryTimer>0) ? muGr+(muAs-muGr)*(1.0-(gripRecoveryTimer/1.3)) : muAs, mu=eMu-off*(eMu-muGr);
    
    let wRS=Math.max(1,speed)/wRad, cTR=gR[gear]*fD, tRpm=0;
    let sUpPlayer = (typeof sUp !== 'undefined' && sUp > 0) ? sUp : 12500;
    let maxRPlayer = (typeof maxR !== 'undefined' && maxR > 0) ? maxR : 13500;
    
    if(isEngineOn) {
        let bRpm=wRS*cTR*(60/(2*Math.PI)); if(isNaN(bRpm)||bRpm<idle) bRpm=idle; tRpm=bRpm; if(shiftTimer>0) shiftTimer-=dt; let dSh=false;
        const gearUpPressed = !!keys.GearUp && !prevGearUp;
        const gearDownPressed = !!keys.GearDown && !prevGearDown;
        prevGearUp = !!keys.GearUp;
        prevGearDown = !!keys.GearDown;
        
        if (window.startSeqState < 6 && thr > 0) {
            if (!revCutActive) {
                tRpm = maxRPlayer;
                if (rpm >= maxRPlayer - 200) {
                    revCutTimer += dt;
                    if (revCutTimer >= 0.1) {
                        revCutActive = true;
                        revCutTick = 0;
                    }
                } else {
                    revCutTimer = 0;
                }
                                    } else {
                tRpm = maxRPlayer;
            }


        } else {
            revCutTimer = 0;
            revCutActive = false;
            revCutTick = 0;
        }


        if (window.isManualTrans) {
            if (window.startSeqState >= 6 && !hld) {
                if (gearUpPressed && gear < 6) {
                    gear++;
                    dSh = true;
                } else if (gearDownPressed && gear > 1) {
                    let exR = wRS * (gR[gear - 1] * fD) * (60 / (2 * Math.PI));
                    if (exR <= maxRPlayer * 1.05) {
                        gear--;
                        let cS = canvas.height / BH;
                        for (let i = 0; i < 4; i++) spawnFl((canvas.width / 2) + (Math.random() > 0.5 ? 11 * cS : -11 * cS), (330 * cS) + (30 * cS), (Math.random() - 0.5) * cS, (1 + Math.random() * 2) * cS, (4.2 + Math.random() * 5.6) * cS, 10 + Math.random() * 5);

                        dSh = true;
                    }
                }
            }
        } else {
            if(bRpm>sUpPlayer && gear<6 && !hld) { gear++; dSh=true; } else if(gear>1 && !hld) { let exR=wRS*(gR[gear-1]*fD)*(60/(2*Math.PI)); if(exR<(sUpPlayer-400) && thr===0) { gear--; let cS=canvas.height/BH; for(let i=0; i<4; i++) spawnFl((canvas.width/2)+(Math.random()>0.5?11*cS:-11*cS), (330*cS)+(30*cS), (Math.random()-0.5)*cS, (1+Math.random()*2)*cS, (4.2 + Math.random() * 5.6) * cS, 10+Math.random() * 5); dSh=true; } }
        }
        gear=Math.max(1, Math.min(6, gear)); if(dSh) { shiftTimer=0.04; cTR=gR[gear]*fD; tRpm=wRS*cTR*(60/(2*Math.PI)); if(isNaN(tRpm)||tRpm<idle) tRpm=idle; }
    } else { prevGearUp = !!keys.GearUp; prevGearDown = !!keys.GearDown; tRpm=0; if(rpm>0) rpm+=(0-rpm)*3*dt; if(rpm<10) rpm=0; }
    
    let isRevLimited = (window.startSeqState >= 6 && tRpm >= maxRPlayer);
    let eTq=0; if(thr>0 && !hld && isEngineOn && !isRevLimited) { eTq=450-Math.pow((rpm-11500)/100,2)*0.04; if(eTq<100) eTq=100; }
    
    if (window.startSeqState < 6) {
        speed = 0;
    }
    
    if(isEngineOn) { if(shiftTimer>0) {rpm=tRpm;} else rpm+=(tRpm-rpm)*8*dt; if(rpm>maxRPlayer) rpm=maxRPlayer; if(rpm<idle) rpm=idle; }
    
       let pDrag = cDrag;
        if(typeof tLen !== 'undefined') {
            const playerZ = trackPos + COLLISION.rearOffsetZ;
            let minSlipDist = 80;
            for(let i=0; i<aiOpponents.length; i++) {
                const ai = aiOpponents[i];
                if (!ai || ai.active === false) continue;
                let d = ai.trackPos - playerZ;
                if (d < -tLen / 2) d += tLen;
                else if (d > tLen / 2) d -= tLen;
                if (d > 0 && d < minSlipDist && Math.abs(ai.playerX - playerX) < 150) {
                    minSlipDist = d;
                }
            }
            if (minSlipDist < 80) {
                // Efecto del jugador: 10% de beneficio aerodinámico máximo sobre el rival más cercano
                let slipFactor = 1.0 - 0.10 * (1.0 - (minSlipDist / 80));
                pDrag *= slipFactor;
            }
        }

    
    let rRes=crrAs+off*((2500+speed*300)-crrAs), drag=0.5*aDen*pDrag*speed*speed, dForce=0.5*aDen*cDown*speed*speed, mxG=Math.max(100, ((currentMass*grav)+dForce)*mu);
    let dFr=(eTq*gR[gear]*fD/wRad)*thr * 0.85, mxT=mxG-off*(mxG*0.4);
    if(gear<=3 && thr>0 && !hld && isEngineOn) { let wSE=(rpm/(gR[gear]*fD*(60/(2*Math.PI))))*wRad, sR=wSE-speed; if(sR>3.0) dFr*=(1.0-Math.min(0.85, (sR-3.0)*0.25)); }
    
    let aDr=dFr; 
    if(dFr>mxT && !hld) { aDr=mxT; if(thr>0 && isEngineOn) tRpm=(off>0.5)?Math.min(tRpm+1500,9500):maxRPlayer; }
    if (window.startSeqState < 6) { aDr = 0; }
    
    // 1. Freno manual puro y límite de fricción real
    let rawBrake = 18000;
    let bFr = brk && !hld ? Math.min(rawBrake, mxG*(1.0-off*0.4)) : 0; 
    if(off>0 && gear===1 && speed<5 && thr>0 && isEngineOn) aDr=Math.max(aDr, 3000);
    
    let eBr = isEngineOn ? (((thr===0 && brk===0 && speed>1) || isRevLimited)?(rpm*0.15):0) : ((speed>1)?600:0);
    let lFr = hld ? 0 : (aDr-bFr-drag-rRes-eBr), acc = isNaN(lFr/currentMass)?0:lFr/currentMass; speed+=acc*dt; if(speed<0||isNaN(speed)) speed=0;
    
    let sFc = Math.max(0.45, 120/Math.max(1, kmh)); if(kmh>150 && brk===0 && Math.abs(cCur)>0.05) { if((cCur>0&&st>0)||(cCur<0&&st<0)) { let aCAssist=Math.abs(cCur), dMRat=(off===0 && aCAssist<0.5)?(1.0-(0.45*(1.0-(aCAssist/0.5)))):1.0; let mxS=((aCAssist*0.5)+0.04)/dMRat; if((cCur>0&&playerX<0)||(cCur<0&&playerX>0)) mxS+=(Math.abs(playerX)/1200*1.5); sFc=Math.min(sFc, mxS); } }

    let tSt = st*sFc; wheelSteer+=(tSt-wheelSteer)*0.15; if(st===0) wheelSteer*=0.8;
    
    // 2. Modelo de Neumático Elíptico de F1:
    // La frenada longitudinal (gUL) ya no destruye el agarre lateral de forma 1 a 1, sino un 65%.
    // Esto permite usar la carga aerodinámica pesada de los 300 km/h para mantener el control direccional.
    let gUL = Math.max(aDr, bFr);
    let gAL = Math.sqrt(Math.max(0.1, mxG*mxG - (gUL*0.65)*(gUL*0.65))); 
    let tLF = (currentMass*(speed*speed)/120*wheelSteer)+(-currentMass*(speed*speed)/250*cCur);
    
    // 3. Bloqueo Mecánico Puro (Criterio Aerodinámico):
    // Solo bloqueas si mantienes el pedal a fondo cuando la aerodinámica (mxG) cae por debajo del poder de la pinza (18000N).
    let isLocked = (brk && !hld && rawBrake > mxG * (1.0-off*0.4));
    
    if((Math.abs(tLF)>gAL || isLocked) && speed>5) slideFactor=Math.min(1.0, slideFactor+dt*0.75); 
    else slideFactor=Math.max(0.0, slideFactor-dt*0.8); 
    if(speed<8.0) slideFactor=0.0;
    
                    if(speed>=0) { let dM=0.24, aC=Math.abs(cCur); if(speed<15.0) dM=0.06+(0.18*(speed/15.0)); if(aC>1.0 && speed<25.0) dM+=(0.22*Math.min(1.0,(aC-1.0))*(1.0-(speed/25.0))); if(off===0 && aC<0.5) dM*=(1.0-(0.45*(1.0-(aC/0.5))));
        let aeroCurveW = Math.max(0, Math.min(1, (aC - 1.0) / 0.5));
        let aeroCornerBonus = 1.007 * Math.pow(Math.max(2.0, cDown) / 2.85, 0.24 * aeroCurveW);
        let softCornerBonus = (baseMuAs > 1.75) ? (1.0 + 0.04 * getTireGripMultiplier(tireHealth)) : 1.0;
        let lSp=wheelSteer*(speed*dM), cP=(-cCur*(speed*0.12))/(aeroCornerBonus * softCornerBonus); if(speed<7.0) cP=0; else if(speed<12.0) cP*=(speed-7.0)/5.0;
                        let sM=Math.max(0.05, 1.0-slideFactor); if(off>0) { let oP=1.0-(off*0.6); if((cCur>0.1&&playerX>0)||(cCur<-0.1&&playerX<0)) oP=1.0-(off*0.85); sM=Math.min(sM, oP); if(gripRecoveryTimer>0) sM=Math.max(0.65, sM); } else { if(thr>0 && speed>5) sM=Math.max(0.35, sM); if(gripRecoveryTimer>0 && ((playerX>0 && wheelSteer<0) || (playerX<0 && wheelSteer>0))) sM=Math.max(0.65, sM); }

        let dxLat = (lSp * sM) + cP;
        if (off > 0 && aC > 0.1) {
            let steerToTrack = (playerX > 0 && wheelSteer < -0.05) || (playerX < 0 && wheelSteer > 0.05);
            let movingToTrack = (playerX > 0 && dxLat < 0) || (playerX < 0 && dxLat > 0);
            if (steerToTrack && movingToTrack) {
                let baseDM = speed < 15.0 ? (0.06 + (0.18 * (speed / 15.0))) : 0.24;
                let straightMag = Math.abs(wheelSteer * (speed * baseDM) * 0.65);
                if (Math.abs(dxLat) > straightMag) {
                    let newMag = Math.abs(dxLat) * (1.0 - off) + straightMag * off;
                    dxLat = playerX > 0 ? -newMag : newMag;
                }
            }
        }
               if (playerPitTargetX !== null) {
            lateralKnockback = 0;
            const pitLatDelta = (playerPitTargetX - playerX) * 6.5 * dt;
            playerX += pitLatDelta;
            wheelSteer = Math.max(-0.45, Math.min(0.45, (playerPitTargetX - playerX) * 0.008));
        } else {
            if (Math.abs(lateralKnockback) > 0.5) {
                playerX += lateralKnockback * dt;
                lateralKnockback *= 0.88;
            } else {
                lateralKnockback = 0;
            }
            playerX += dxLat;
        }
        if(isNaN(playerX)) playerX=0; if(playerX>1500) playerX=1500; else if(playerX<-1500) playerX=-1500;


    }
    
    if(typeof track !== 'undefined' && typeof tLen !== 'undefined') {
        if (window.aiTrackSource !== track || !window.aiTrackProfile ||
            window.aiTrackProfile.segmentLength !== segL ||
            window.aiTrackProfile.segmentCount !== track.length) {
            window.bakeTrackPhysics();
            for (let k = 0; k < aiOpponents.length; k++) {
                const rival = aiOpponents[k];
                const setup = window.createAISetup(rival.hp);
                rival.gearRatios = setup.gearRatios.slice();
                rival.finalDrive = setup.finalDrive;
                rival.aeroDownforce = setup.cDown;
                rival.aeroDrag = setup.cDrag;
                rival.maxSpeed = rival.maxRPM * rival.wheelRadius /
                    (9.5493 * rival.gearRatios[6] * rival.finalDrive);
                rival.speedPlan = window.buildAISpeedPlan(setup, rival.baseGrip, rival.mass, rival.maxRPM);
            }
        }
        for(let i=0; i<aiOpponents.length; i++) {
            let ai = aiOpponents[i];
            
            if(window.startSeqState >= 6) {
                if (ai.reactionTime > 0 && ai.speed < 20) {
                    ai.reactionTime -= dt;
                }
                
                let aiSeg = Math.floor(ai.trackPos/segL)%track.length;
                let currentCurve = track[aiSeg] ? track[aiSeg].c : 0;
                
                let aiDrag = ai.aeroDrag;
                let carAheadFound = false;
                let carAheadSpeed = 0, carAheadX = 0;
                let carAheadDist = 260;
                let carAheadRef = null;
                let minAiSlipDist = 80;
                let slipCandId = -1;
                let slipCandDist = 66;
                let wallCount = 0;
                let wallMinDist = 999;
                const wallCandidates = [];
                let blueFlagBehindX = null;
                let blueFlagBehindDist = 999;
                let defenderTrigger = false;
                let sideAheadCount = 0;
                const startHoldEnd = 2.2 + (ai.id * 0.12);
                let inStartDispersion = false;
                if ((ai.lap || 1) === 1 && window.raceTime < (startHoldEnd + 2.8)) {
                    let t1BrakeNear = false;
                    if (ai.speedPlan && ai.speedPlan.length === track.length) {
                        const nSegD = track.length;
                        if (ai.speedPlan[aiSeg] < ai.maxSpeed * 0.95) {
                            t1BrakeNear = true;
                        } else {
                            for (let kD = 1; kD <= 12; kD++) {
                                if (ai.speedPlan[(aiSeg + kD) % nSegD] < ai.maxSpeed * 0.94) {
                                    t1BrakeNear = true;
                                    break;
                                }
                            }
                        }
                    }
                    inStartDispersion = !t1BrakeNear;
                }

                let dP = (trackPos + COLLISION.rearOffsetZ) - ai.trackPos;
                if (dP < -tLen / 2) dP += tLen;
                else if (dP > tLen / 2) dP -= tLen;
                const absDxP = Math.abs(playerX - ai.playerX);

                if (dP > 0 && dP < minAiSlipDist && absDxP < 150 && !isInPits) {
                    minAiSlipDist = dP;
                }
                if (dP > 12 && dP < slipCandDist && absDxP < 115 && !isInPits && currentLap <= (ai.lap || 1)) {
                    slipCandDist = dP;
                    slipCandId = -999;
                }
                                              if (dP > 0 && dP < carAheadDist && absDxP < 82) {
                    carAheadFound = true;
                    carAheadSpeed = speed;
                    carAheadX = playerX;
                    carAheadDist = dP;
                    carAheadRef = null;
                }


                if (dP > 2 && dP < 36 && !isInPits) {
                    wallCandidates.push(dP);
                }
                if (dP > -100 && dP < 0 && !isInPits && currentLap > (ai.lap || 1)) {
                    if (Math.abs(dP) < blueFlagBehindDist) {
                        blueFlagBehindDist = Math.abs(dP);
                        blueFlagBehindX = playerX;
                    }
                }
                if (dP > -24 && dP < -4 && !isInPits && currentLap === (ai.lap || 1) && speed > ai.speed + 0.3) {
                    defenderTrigger = true;
                }

                for (let j = 0; j < aiOpponents.length; j++) {
                    if (i === j) continue;
                    let other = aiOpponents[j];
                    if (!other || other.active === false) continue;
                    let d = other.trackPos - ai.trackPos;
                    if (d < -tLen / 2) d += tLen;
                    else if (d > tLen / 2) d -= tLen;
                    const adx = Math.abs(other.playerX - ai.playerX);

                    // Estela aerodinámica IA con paridad 1:1 respecto al jugador (0 < d < 80, |dx| < 150)
                    if (d > 0 && d < minAiSlipDist && adx < 150 && !other.isPitting) {
                        minAiSlipDist = d;
                    }
                    // Detector acotado de succión inicial (|dx| < 115, d < 66); evita copiar columnas ajenas
                    if (d > 12 && d < slipCandDist && adx < 115 && !other.isPitting && (other.lap || 1) <= (ai.lap || 1)) {
                        slipCandDist = d;
                        slipCandId = other.id;
                    }
                    if (d > 0 && d < carAheadDist && adx < 82) {
                        carAheadFound = true;
                        carAheadSpeed = other.speed;
                        carAheadX = other.playerX;
                        carAheadDist = d;
                        carAheadRef = other;
                    }
                    if (d > 2 && d < 36 && !other.isPitting) {
                        wallCandidates.push(d);
                    }
                    if (d > -100 && d < 0 && !other.isPitting && (other.lap || 1) > (ai.lap || 1)) {
                        if (Math.abs(d) < blueFlagBehindDist) {
                            blueFlagBehindDist = Math.abs(d);
                            blueFlagBehindX = other.playerX;
                        }
                    }
                    if (d > -24 && d < -4 && !other.isPitting && (other.lap || 1) === (ai.lap || 1) && other.speed > ai.speed + 0.3) {
                        defenderTrigger = true;
                    }
                    // Detección de paralelo a todo lo ancho de pista (acotada a rueda-a-rueda en dispersión dinámica de largada; 18u resto de carrera)
                    const sideDistMax = inStartDispersion ? 10.5 : 18;
                    const sideMinDx = inStartDispersion ? 55 : 0;
                    if (Math.abs(d) < sideDistMax && adx >= sideMinDx && adx < 420 && !other.isPitting) {
                        const outranks = (d > 0.5) || (Math.abs(d) <= 0.5 && (other.skill > ai.skill || (other.skill === ai.skill && other.id < ai.id)));
                        if (outranks) sideAheadCount++;
                    }
                }

                // Filtro de carril Regla 1: detectar 3 autos en franja de 18.5u (omitido en dispersión dinámica de largada para evitar freno en cadena)
                if (!inStartDispersion && wallCandidates.length >= 3) {
                    wallCandidates.sort((a, b) => a - b);
                    for (let w = 0; w <= wallCandidates.length - 3; w++) {
                        if ((wallCandidates[w + 2] - wallCandidates[w]) <= 18.5) {
                            wallCount = 3;
                            wallMinDist = wallCandidates[w];
                            break;
                        }
                    }
                }

                // Estela e inercia en OVERTAKING con paridad 1:1 lineal respecto al jugador (-10% drag máx., 0 < d < 80, |dx| < 150)
                if (ai.aiState === 'OVERTAKING' && ai.towCarryover > 0) {
                    const wPass = Math.min(1.0, ai.towCarryover / 1.2);
                    aiDrag *= (1.0 - 0.10 * wPass);
                } else if (minAiSlipDist < 80) {
                    let slipstreamProgress = 1.0 - (minAiSlipDist / 80);
                    let slipstreamFactor = 1.0 - 0.10 * slipstreamProgress;
                    aiDrag *= slipstreamFactor;
                }
                if (ai.towCarryover > 0) {
                    ai.towCarryover = Math.max(0, ai.towCarryover - dt);
                }
                
                let _tLen = typeof tLen !== 'undefined' ? tLen : 15000;
                let aiPW = 0;
                if (ai.trackPos > _tLen - 300 && ai.trackPos <= _tLen - 250) aiPW = (ai.trackPos - (_tLen - 300)) / 50;
                else if (ai.trackPos > _tLen - 250 || ai.trackPos < 250) aiPW = 1.0;
                else if (ai.trackPos >= 250 && ai.trackPos < 300) aiPW = 1.0 - (ai.trackPos - 250) / 50;

                let aiRightEdge = 220 + (aiPW * 280);
                let aiOff = (ai.playerX > 0)
                    ? Math.max(0, Math.min(1, (ai.playerX - aiRightEdge) / 60))
                    : Math.max(0, Math.min(1, (-ai.playerX - 220) / 60));
                let aiMuAs = ai.baseGrip * getTireGripMultiplier(ai.tireHealth);
                let aiMu = aiMuAs - aiOff*(aiMuAs-muGr);
                
                let skillFactor = Math.max(0, Math.min(1, ai.skill / 100.0));
                let topSpeed = ai.maxSpeed;
                               let topSpeedMult = 1.00;
                let straightCap = 1.00;
                                                let cornerCap = 0.982;   // PRO: 100% punta/potencia, +1.0% sobre Expert
                let aiPowerMult = 1.00;
                if (window.raceDifficulty === 'rookie') {
                    topSpeedMult = 0.900;
                    straightCap = 0.900;
                    cornerCap = 0.915;   // ROOKIE: +6.0% sobre Expert
                    aiPowerMult = 0.930;
                } else if (window.raceDifficulty === 'advanced') {
                    topSpeedMult = 0.930;
                    straightCap = 0.930;
                    cornerCap = 0.954;   // ADVANCED: +3.0% sobre Expert
                    aiPowerMult = 0.968;
                } else if (window.raceDifficulty === 'expert') {
                    topSpeedMult = 1.00;
                    straightCap = 1.00;
                    cornerCap = 1.00;    // EXPERT: techo físico exacto (0%)
                    aiPowerMult = 1.00;
                }


                let tireGripFactor = Math.sqrt(Math.max(0.35, Math.min(1.0, aiMu / ai.baseGrip)));
                let skillSpeedFactor = 0.96 + 0.04 * skillFactor;
                let basePlanSpeed = ai.speedPlan && ai.speedPlan.length === track.length
                    ? ai.speedPlan[aiSeg] : topSpeed;
                let planRatio = topSpeed > 0 ? (basePlanSpeed / topSpeed) : 1.0;
                let cornerDemand = Math.max(0, Math.min(1, (0.96 - planRatio) / 0.46));
                let effectiveGripCap = straightCap - (straightCap - cornerCap) * cornerDemand;
                let tireWearWeight = 0.45 + 0.15 * Math.max(0, Math.min(1, (65 - ai.tireHealth) / 50));
                let tireCornerDemand = Math.max(0, Math.min(1, (0.94 - planRatio) / 0.44)) * tireWearWeight;
                let effectiveTireFactor = 1.0 - (1.0 - tireGripFactor) * tireCornerDemand;
                let targetSpeed = Math.min(topSpeed * topSpeedMult,
                    basePlanSpeed * effectiveGripCap * skillSpeedFactor * effectiveTireFactor);

                let isLaunching = window.raceTime < 4.0 || (ai.speed < 45 && window.raceTime < 8.0);
                let aiThr = 0.0, aiBrk = 0.0;
                let targetX = ai.baseLane; 
                
                // Regla 8: retención escalonada por fila y transición progresiva hacia la línea ideal
                let inStartHold = (ai.lap === 1 && window.raceTime < startHoldEnd);
                const rawIdealX = (window.aiRacingLine && window.aiRacingLine.length === track.length)
                    ? window.aiRacingLine[(aiSeg + 5) % track.length] : ai.baseLane;
                const startBlend = (ai.lap === 1) ? Math.min(1.0, Math.max(0.0, (window.raceTime - startHoldEnd) / 2.2)) : 1.0;
                let idealX = ai.baseLane + (rawIdealX - ai.baseLane) * startBlend;
                targetX = inStartHold ? ai.baseLane : idealX;               
                
                let _totalLaps = (typeof totalLaps !== 'undefined' && totalLaps > 0) ? totalLaps : 5;
                let wearMult = getTrackTireWearMult();
                let wearPerLap = ai.tireWearRate * wearMult;
                let lapsRemaining = (_totalLaps - (ai.lap || 1)) + Math.max(0, (_tLen - ai.trackPos) / _tLen);
                let projectedFinishHealth = ai.tireHealth - (lapsRemaining * wearPerLap);

                                if (!Array.isArray(ai.pitLaps)) {
                    ai.pitLaps = computeStaggeredPitLaps(_totalLaps, wearPerLap, ai.id);
                }
                const curLapNum = ai.lap || 1;
                                               const scheduledPit = curLapNum < _totalLaps && ai.pitLaps.includes(curLapNum) && ai.trackPos > _tLen * 0.50 && ai.trackPos < _tLen - 500;
                const emergencyPit = curLapNum < _totalLaps && projectedFinishHealth < 0 && ai.tireHealth < 8.0 && ai.trackPos > _tLen * 0.50 && ai.trackPos < _tLen - 500;

                if ((scheduledPit || emergencyPit) && !ai.isPitting) {
                    ai.isPitting = true;
                    ai.pitPhase = 'entry';
                    ai.pitBoxZ = null;
                    const pIdx = ai.pitLaps.indexOf(curLapNum);
                    if (pIdx !== -1) ai.pitLaps.splice(pIdx, 1);
                }

                // Alineación en pista a velocidad de carrera; control compartido al abrirse boxes (tLen - 300)
                let inPitPrep = ai.isPitting && (ai.trackPos > _tLen - 500 && ai.trackPos <= _tLen - 300);
                let inPitLane = ai.isPitting && (ai.trackPos > _tLen - 300 || ai.trackPos < 260);
                if (inPitPrep) {
                    targetX = 205;
                } else if (inPitLane) {
                    if (typeof ai.pitBoxZ !== 'number') {
                        const stallIdx = (typeof TEAM_PIT_STALL[ai.team] === 'number') ? TEAM_PIT_STALL[ai.team] : (ai.id % PIT_STALL_COUNT);
                        ai.pitBoxZ = findFreePitStallZ(stallIdx, ai.trackPos, _tLen, ai.id);
                    }
                    const aiPit = stepPitStopController(ai.trackPos, ai.speed, ai.pitPhase || 'entry', ai.pitBoxZ, ai.tireHealth, _tLen, false);
                    ai.pitPhase = aiPit.state;
                    ai.tireHealth = aiPit.tireHealth;
                    targetX = aiPit.targetX;
                    targetSpeed = Math.min(targetSpeed, aiPit.targetSpeed);
                                        if (aiPit.state === 'none') {
                        ai.isPitting = false;
                        ai.pitPhase = 'none';
                        ai.pitBoxZ = null;
                    }
                } else if (!ai.isPitting && ai.playerX > 220) {
                    targetX = 140;
                }


                let aheadIsPitting = false;
                if (carAheadFound) {
                    let dPCheck = (trackPos + COLLISION.rearOffsetZ) - ai.trackPos;
                    if (dPCheck < -_tLen / 2) dPCheck += _tLen;
                    if (dPCheck > _tLen / 2) dPCheck -= _tLen;
                    if (Math.abs(dPCheck - carAheadDist) < 1.0 && Math.abs(playerX - carAheadX) < 1.0 && isInPits) {
                        aheadIsPitting = true;
                    }
                    if (!aheadIsPitting) {
                        for (let j = 0; j < aiOpponents.length; j++) {
                            if (j === i) continue;
                            const other = aiOpponents[j];
                            if (!other || !other.isPitting) continue;
                            let dO = other.trackPos - ai.trackPos;
                            if (dO < -_tLen / 2) dO += _tLen;
                            if (dO > _tLen / 2) dO -= _tLen;
                            if (Math.abs(dO - carAheadDist) < 1.0 && Math.abs(other.playerX - carAheadX) < 1.0) {
                                aheadIsPitting = true;
                                break;
                            }
                        }
                    }
                }
                
                // Arbitraje Jerárquico Exclusivo de 6 Niveles (Niveles 0 -> 5, Reglas 1-10)
                const planTargetSpeed = Math.min(topSpeed * topSpeedMult,
                    basePlanSpeed * effectiveGripCap * skillSpeedFactor * effectiveTireFactor);
                const inCornerBrakeZone = (basePlanSpeed < topSpeed * 0.96) && (ai.speed > planTargetSpeed + 0.5);
                let brakingSoon = false;
                let brakingImminent = false;
                let segRunway = 80;
                const hasPlan = (ai.speedPlan && ai.speedPlan.length === track.length);
                if (hasPlan) {
                    const nSeg = track.length;
                    const planBrakeCut = topSpeed * 0.95;
                    for (let k = 1; k <= 8; k++) {
                        const pSeg = ai.speedPlan[(aiSeg + k) % nSeg];
                        if (pSeg < planBrakeCut) {
                            const effSeg = pSeg * skillSpeedFactor;
                            if (effSeg < ai.speed * 0.96) brakingSoon = true;
                            if (k <= 4 && effSeg < ai.speed * 0.94) brakingImminent = true;
                            if (brakingSoon && brakingImminent) break;
                        }
                    }
                    segRunway = 0;
                    const runwayCut = topSpeed * 0.94;
                    for (let k = 1; k <= 80; k++) {
                        if (ai.speedPlan[(aiSeg + k) % nSeg] < runwayCut) break;
                        segRunway++;
                    }
                }
                const timeToBrake = (segRunway * segL) / Math.max(30, ai.speed * 2.0);
                const inBrakingCorner = inCornerBrakeZone || (Math.abs(currentCurve) > 1.05 && basePlanSpeed < topSpeed * 0.92);
                // Variación natural de carril en recta libre (converge exactamente a idealX al entrar en brakingSoon o curva)
                if (!inStartHold && !inPitPrep && !inPitLane && !(!ai.isPitting && ai.playerX > 220) && Math.abs(currentCurve) < 0.35 && !brakingSoon && !inBrakingCorner) {
                    const drvOff = (typeof ai.straightOffset === 'number') ? ai.straightOffset : (((ai.id % 2 === 0) ? 1 : -1) * (22 + ((ai.id * 17) % 33)));
                    const inwardSign = rawIdealX > 90 ? -1 : (rawIdealX < -90 ? 1 : (drvOff >= 0 ? 1 : -1));
                    const variedStraightX = Math.max(-180, Math.min(180, rawIdealX + Math.abs(drvOff) * inwardSign));
                    idealX = ai.baseLane + (variedStraightX - ai.baseLane) * startBlend;
                    targetX = idealX;
                }
                const planAhead3 = hasPlan ? ai.speedPlan[(aiSeg + 3) % track.length] : topSpeed;
                const planBehind4 = hasPlan ? ai.speedPlan[(aiSeg - 4 + track.length) % track.length] : topSpeed;
                const inCornerExitAccel = ((!inCornerBrakeZone) && (planBehind4 < topSpeed * 0.92 && ai.speed < topSpeed * 0.78)) ||
                    (planAhead3 > basePlanSpeed + 2.0 && ai.speed < planTargetSpeed + 0.5);
                const nextCornerSign = (window.aiNextCornerSign && window.aiNextCornerSign.length === track.length)
                    ? window.aiNextCornerSign[aiSeg] : 0;

                if (ai.overtakeCooldown > 0) {
                    ai.overtakeCooldown = Math.max(0, ai.overtakeCooldown - dt);
                }
                if (ai.defenseTimer > 0) {
                    ai.defenseTimer = Math.max(0, ai.defenseTimer - dt);
                }
                if (!brakingSoon && !inBrakingCorner) {
                    ai.defenseLane = null;
                }
                // Compatibilidad con desvío evasivo inyectado por resolvePlayerCollisions
                if (ai.overtakeTimer > 0) {
                    ai.overtakeTimer = Math.max(0, ai.overtakeTimer - dt);
                    if (ai.overtakeTimer > 0 && ai.overtakeLane !== null && !inPitPrep && !inPitLane && !ai.isPitting) {
                        ai.aiState = 'TRAFFIC_GAP';
                        ai.stateTimer = Math.max(ai.stateTimer || 0, ai.overtakeTimer);
                    }
                }

                const pitActive = inPitPrep || inPitLane || ai.isPitting || (!ai.isPitting && ai.playerX > 220);
                let activeLevel = 5;
                let abortYield = false;
                let parallelYield = false;
                let bothLanesBlocked = false;

                // --- NIVEL 0: BOXES / LARGADA (Regla 8) ---
                if (pitActive) {
                    activeLevel = 0;
                    ai.aiState = 'RACING_LINE';
                    ai.sideTimer = 0;
                    ai.slipTargetId = -1;
                    ai.slipTimer = 0;
                } else if (inStartHold) {
                    activeLevel = 0;
                    targetX = ai.baseLane;
                    ai.aiState = 'RACING_LINE';
                    ai.sideTimer = 0;
                    ai.slipTargetId = -1;
                    ai.slipTimer = 0;
                }

                // --- NIVEL 1: SEGURIDAD / ESQUIVE DE OBSTÁCULO LENTO O BLOQUEO EN SALIDA DE CURVA ---
                if (activeLevel === 5) {
                    if (aheadIsPitting && carAheadFound && carAheadDist < 200) {
                        activeLevel = 1;
                        const evasiveLane = carAheadX > 80 ? -135 : 135;
                        ai.aiState = 'TRAFFIC_GAP';
                        ai.overtakeLane = evasiveLane;
                        ai.stateTimer = Math.max(ai.stateTimer || 0, 1.5);
                        ai.slipTargetId = -1;
                        ai.slipTimer = 0;
                        targetX = evasiveLane;
                    } else if (!brakingSoon && !inBrakingCorner && carAheadFound &&
                        !(carAheadRef === null && timeToBrake < 2.6) &&
                        ((carAheadDist < 75 && (ai.speed - carAheadSpeed) > 6.0) ||
                         (inCornerExitAccel && carAheadDist < 22 && (ai.speed - carAheadSpeed) > 2.5)) &&
                        ai.aiState !== 'OVERTAKING' && ai.aiState !== 'TRAFFIC_GAP') {
                        const prefSlow = carAheadX >= 0 ? -160 : 160;
                        const altSlow = -prefSlow;
                        const slowLane = aiLaneIsFree(ai, prefSlow, dP, carAheadDist) ? prefSlow
                            : (aiLaneIsFree(ai, altSlow, dP, carAheadDist) ? altSlow : null);
                        if (slowLane !== null) {
                            activeLevel = 1;
                            ai.aiState = 'TRAFFIC_GAP';
                            ai.overtakeLane = slowLane;
                            ai.stateTimer = 1.4;
                            ai.slipTargetId = -1;
                            ai.slipTimer = 0;
                            targetX = slowLane;
                        }
                    }
                }

                // --- NIVEL 2: CORTESÍA REGLAMENTARIA (Bandera Azul - Regla 9) ---
                if (activeLevel === 5 && blueFlagBehindX !== null) {
                    activeLevel = 2;
                    ai.aiState = 'BLUE_FLAG';
                    ai.slipTargetId = -1;
                    ai.slipTimer = 0;
                    targetX = nextCornerSign !== 0 ? (-nextCornerSign * 175) : (blueFlagBehindX >= 0 ? -175 : 175);
                } else if (ai.aiState === 'BLUE_FLAG' && blueFlagBehindX === null) {
                    ai.aiState = 'RACING_LINE';
                }

                // --- NIVEL 3: MANIOBRAS COMPROMETIDAS (OVERTAKING / ABORT_OVERTAKE / TRAFFIC_GAP) ---
                if (activeLevel === 5) {
                    if (ai.aiState === 'OVERTAKING') {
                        activeLevel = 3;
                        ai.stateTimer = Math.max(0, (ai.stateTimer || 0) - dt);
                        let relToTarget = 999;
                        if (ai.overtakeTargetId === -999) {
                            relToTarget = dP;
                        } else if (ai.overtakeTargetId >= 0 && ai.overtakeTargetId < aiOpponents.length) {
                            const tCar = aiOpponents[ai.overtakeTargetId];
                            if (tCar && tCar.active !== false) {
                                relToTarget = tCar.trackPos - ai.trackPos;
                                if (relToTarget < -_tLen / 2) relToTarget += _tLen;
                                else if (relToTarget > _tLen / 2) relToTarget -= _tLen;
                            }
                        }

                        if (relToTarget < (ai.lastTargetRel || 999) - 0.005) {
                            ai.stallTimer = 0;
                        } else {
                            ai.stallTimer = (ai.stallTimer || 0) + dt;
                        }
                        ai.lastTargetRel = relToTarget;

                        const isPlayerTarget = (ai.overtakeTargetId === -999);
                        const passClearDist = isPlayerTarget ? ((brakingSoon || inBrakingCorner) ? -20.0 : -14.0) : -5.5;
                        const mustAbortPass = isPlayerTarget
                            ? ((brakingSoon && relToTarget > 4.0) || relToTarget > 14.0 || ai.stallTimer > 2.6 || ai.stateTimer <= 0)
                            : ((brakingImminent && relToTarget > 3.5) || ai.stallTimer > 2.2 || ai.stateTimer <= 0);
                        if (relToTarget < passClearDist) {
                            // Sobrepaso completado
                            ai.aiState = 'RACING_LINE';
                            ai.overtakeLane = null;
                            ai.overtakeTargetId = -1;
                            ai.stallTimer = 0;
                            targetX = idealX;
                        } else if (mustAbortPass) {
                            // Aborto (solo ante frenada inminente lejos de la par, estancamiento o fin de ventana)
                            ai.aiState = 'ABORT_OVERTAKE';
                            ai.stateTimer = 0.85;
                            ai.overtakeCooldown = 1.4;
                            ai.stallTimer = 0;
                            ai.overtakeLane = null;
                            targetX = idealX;
                        } else {
                            targetX = (ai.overtakeLane !== null) ? ai.overtakeLane : idealX;
                        }
                    } else if (ai.aiState === 'ABORT_OVERTAKE') {
                        activeLevel = 3;
                        ai.stateTimer = Math.max(0, (ai.stateTimer || 0) - dt);
                        targetX = idealX;
                        let stillSide = false;
                        let rRel = 999;
                        if (ai.overtakeTargetId === -999) {
                            rRel = dP;
                        } else if (ai.overtakeTargetId >= 0 && ai.overtakeTargetId < aiOpponents.length) {
                            const tCar = aiOpponents[ai.overtakeTargetId];
                            if (tCar && tCar.active !== false) {
                                rRel = tCar.trackPos - ai.trackPos;
                                if (rRel < -_tLen / 2) rRel += _tLen;
                                else if (rRel > _tLen / 2) rRel -= _tLen;
                            }
                        }
                        if (rRel > -9.0 && rRel < 12.0) stillSide = true;
                        if (stillSide && ai.stateTimer > 0) {
                            abortYield = true;
                        } else {
                            ai.aiState = 'RACING_LINE';
                            ai.overtakeTargetId = -1;
                        }
                    } else if (ai.aiState === 'TRAFFIC_GAP') {
                        activeLevel = 3;
                        ai.stateTimer = Math.max(0, (ai.stateTimer || 0) - dt);
                        targetX = (ai.overtakeLane !== null) ? ai.overtakeLane : idealX;
                        if (ai.stateTimer <= 0 || (inBrakingCorner && !aheadIsPitting)) {
                            ai.aiState = 'RACING_LINE';
                            ai.overtakeLane = null;
                        }
                    }
                }

                // --- NIVEL 4: TÁCTICA DE DUELO Y TRÁFICO (DEFENSA / REBUFO / ATAQUE) ---
                if (activeLevel === 5) {
                    targetX = idealX;

                    if (ai.defenseLane !== null && ai.defenseLane !== undefined) {
                        activeLevel = 4;
                        ai.aiState = 'RACING_LINE';
                        targetX = ai.defenseLane;
                    } else if (!carAheadFound && brakingSoon && !inBrakingCorner && defenderTrigger && nextCornerSign !== 0 && (ai.defenseTimer || 0) <= 0) {
                        // Regla 10: defensa del interior solo en duelo real (sin auto adelante y rival a <24u)
                        activeLevel = 4;
                        ai.defenseLane = nextCornerSign * 165;
                        ai.defenseTimer = 3.0;
                        ai.aiState = 'RACING_LINE';
                        targetX = ai.defenseLane;
                    } else if (!brakingSoon && !inBrakingCorner) {
                        // Regla 2: seguimiento activo de rebufo solo si el rival está alineado con idealX o estamos cerrando
                        let lockedX = null, lockedDist = 999, lockedSpd = 0, lockedRef = null, lockedId = -1;
                        const tryLockId = (ai.slipTargetId !== undefined && ai.slipTargetId !== -1) ? ai.slipTargetId : slipCandId;
                        if (tryLockId === -999 && !isInPits && dP > 8 && dP < 70 && currentLap <= (ai.lap || 1)) {
                            lockedX = playerX; lockedDist = dP; lockedSpd = speed; lockedRef = null; lockedId = -999;
                        } else if (tryLockId >= 0 && tryLockId < aiOpponents.length) {
                            const lc = aiOpponents[tryLockId];
                            if (lc && lc.active !== false && !lc.isPitting && (lc.lap || 1) <= (ai.lap || 1)) {
                                let ld = lc.trackPos - ai.trackPos;
                                if (ld < -_tLen / 2) ld += _tLen;
                                else if (ld > _tLen / 2) ld -= _tLen;
                                if (ld > 8 && ld < 70) {
                                    lockedX = lc.playerX; lockedDist = ld; lockedSpd = lc.speed; lockedRef = lc; lockedId = lc.id;
                                }
                            }
                        }
                        if (lockedId === -1 && slipCandId !== -1 && slipCandId !== tryLockId) {
                            if (slipCandId === -999 && !isInPits && dP > 8 && dP < 70) {
                                lockedX = playerX; lockedDist = dP; lockedSpd = speed; lockedRef = null; lockedId = -999;
                            } else if (slipCandId >= 0 && slipCandId < aiOpponents.length) {
                                const lc = aiOpponents[slipCandId];
                                if (lc && lc.active !== false && !lc.isPitting) {
                                    let ld = lc.trackPos - ai.trackPos;
                                    if (ld < -_tLen / 2) ld += _tLen;
                                    else if (ld > _tLen / 2) ld -= _tLen;
                                    if (ld > 8 && ld < 70) {
                                        lockedX = lc.playerX; lockedDist = ld; lockedSpd = lc.speed; lockedRef = lc; lockedId = lc.id;
                                    }
                                }
                            }
                        }
                        if (lockedId !== -1 && (Math.abs(lockedX - idealX) < 105 || (lockedDist < 42 && ai.speed > lockedSpd - 0.5))) {
                            activeLevel = 4;
                            ai.slipTargetId = lockedId;
                            ai.aiState = 'SLIPSTREAM';
                            ai.slipTimer = (ai.slipTimer || 0) + dt;
                            // Búsqueda de hueco / asomo (peek) tras 0.45s detrás (16–38u) hacia el lado abierto
                            if (ai.slipTimer > 0.45 && lockedDist >= 16 && lockedDist <= 38 && (lockedId !== -999 || timeToBrake >= 3.0)) {
                                const peekDir = lockedX < 0 ? 1 : -1;
                                const peekPref = lockedX + peekDir * 105;
                                const peekAlt = lockedX - peekDir * 105;
                                const peekX = aiLaneIsFree(ai, peekPref, dP, lockedDist) ? peekPref
                                    : (aiLaneIsFree(ai, peekAlt, dP, lockedDist) ? peekAlt : lockedX);
                                targetX = Math.max(-185, Math.min(185, peekX));
                            } else {
                                targetX = Math.max(-185, Math.min(185, lockedX));
                            }
                        } else {
                            ai.slipTargetId = -1;
                            ai.slipTimer = 0;
                            ai.aiState = 'RACING_LINE';
                        }

                        // Ataque / apertura tardía desde rebufo con compuerta adaptativa de recta restante (timeToBrake)
                        let attackFound = carAheadFound;
                        let attackDist = carAheadDist;
                        let attackSpd = carAheadSpeed;
                        let attackX = carAheadX;
                        let attackRef = carAheadRef;
                        let attackTargetId = carAheadRef ? carAheadRef.id : -999;
                        if (!attackFound && lockedId !== -1 && lockedDist < 36) {
                            attackFound = true;
                            attackDist = lockedDist;
                            attackSpd = lockedSpd;
                            attackX = lockedX;
                            attackRef = lockedRef;
                            attackTargetId = lockedId;
                        }

                        const aheadLap = attackRef ? (attackRef.lap || 1) : currentLap;
                        const canAttack = attackFound && wallCount < 3 && (ai.overtakeCooldown || 0) <= 0 &&
                            aheadLap <= (ai.lap || 1);

                        if (canAttack) {
                            const closingSpd = ai.speed - attackSpd;
                            const hasPerfAdv = attackRef
                                ? (ai.hp > attackRef.hp + 5 || ai.skill >= attackRef.skill + 3 || (ai.tireHealth - attackRef.tireHealth) >= 15)
                                : (closingSpd > 0.35);
                            const hasRunway = (attackTargetId === -999) ? (timeToBrake >= 2.6) : (timeToBrake >= 2.1);
                            const playerPassViable = (attackTargetId !== -999) || (
                                closingSpd >= 1.5 &&
                                ((attackDist + 4.0) / Math.max(0.5, closingSpd * 2.0)) <= (timeToBrake - 0.35)
                            );
                            const latePullout = hasRunway && playerPassViable && (
                                (attackDist <= 15.5 && closingSpd > 0.15) ||
                                (attackDist <= 26 && closingSpd > 0.95) ||
                                (attackDist <= 18 && hasPerfAdv && closingSpd > 0.08) ||
                                (attackDist <= 16.5 && (ai.slipTimer || 0) > 0.70 && closingSpd > 0.12)
                            );

                            if (latePullout) {
                                let pref = attackX + (nextCornerSign >= 0 ? 115 : -115);
                                if (Math.abs(pref) > 182) pref = attackX >= 0 ? -155 : 155;
                                const alt = pref >= 0 ? -155 : 155;
                                let chosenLane = null;
                                if (aiLaneIsFree(ai, pref, dP, attackDist)) chosenLane = pref;
                                else if (aiLaneIsFree(ai, alt, dP, attackDist)) chosenLane = alt;

                                if (chosenLane !== null) {
                                    activeLevel = 3;
                                    ai.overtakeLane = chosenLane;
                                    targetX = chosenLane;
                                    ai.aiState = 'OVERTAKING';
                                    ai.stateTimer = 4.6;
                                    ai.stallTimer = 0;
                                    ai.towCarryover = (minAiSlipDist < 80 || (ai.slipTimer || 0) > 0.35 || hasPerfAdv) ? 4.0 : 2.6;
                                    ai.slipTargetId = -1;
                                    ai.slipTimer = 0;
                                    ai.lastTargetRel = attackDist;
                                    ai.overtakeTargetId = attackTargetId;
                                } else {
                                    bothLanesBlocked = true;
                                }
                            }
                        }
                    } else {
                        ai.aiState = 'RACING_LINE';
                        ai.slipTargetId = -1;
                        ai.slipTimer = 0;
                    }
                }

                // --- NIVEL 5 / REGLA 5: ESCALONAMIENTO PARALELO (permite 2 a la par limpio; disuelve 3 a la par con firmeza) ---
                if (activeLevel >= 4 && ai.aiState !== 'OVERTAKING' && !isLaunching && !inCornerExitAccel && !brakingSoon && !inBrakingCorner && ai.speed > 52.0 && sideAheadCount > 0) {
                    ai.sideTimer = (ai.sideTimer || 0) + dt;
                    if (sideAheadCount >= 2 && ai.sideTimer > 0.55) {
                        parallelYield = true;
                        targetX = idealX;
                    } else if (sideAheadCount === 1 && ai.sideTimer > 1.1) {
                        parallelYield = true;
                    }
                } else {
                    ai.sideTimer = 0;
                }

                // Desbloqueo suave de 2 a la par en frenada/chicana (evita autos soldados en chicanas consecutivas)
                if (activeLevel >= 4 && ai.aiState !== 'OVERTAKING' && !isLaunching && sideAheadCount > 0 && (brakingSoon || inBrakingCorner)) {
                    targetSpeed *= 0.955;
                }

                // --- ESCUDO LATERAL NIVEL 1 (Regla 7: holgura visual rueda a rueda |rel| < 9.5u, ancho sprite = 120u) ---
                if (activeLevel > 0) {
                                                           const shieldBehindP = (brakingSoon || inBrakingCorner) ? -16.0 : -9.5;
                    if (!isInPits && dP > shieldBehindP && dP < 9.5 && Math.abs(targetX - playerX) < 114) {
                        const safeXP = playerX + ((ai.playerX - playerX) >= 0 ? 118 : -118);
                        targetX = Math.abs(safeXP) <= 198 ? safeXP : ai.playerX;
                    }

                    for (let j = 0; j < aiOpponents.length; j++) {
                        if (j === i) continue;
                        const other = aiOpponents[j];
                        if (!other || other.active === false || other.isPitting) continue;
                        let rel = other.trackPos - ai.trackPos;
                        if (rel < -_tLen / 2) rel += _tLen;
                        else if (rel > _tLen / 2) rel -= _tLen;
                        if (Math.abs(rel) < 9.5 && Math.abs(targetX - other.playerX) < 114) {
                            const safeXO = other.playerX + ((ai.playerX - other.playerX) >= 0 ? 118 : -118);
                            targetX = Math.abs(safeXO) <= 198 ? safeXO : ai.playerX;
                        }
                    }
                }

                // Liberar techo de velocidad en recta durante rebufo / sobrepaso activo (corta en brakingImminent)
                if (!pitActive && !inCornerBrakeZone && !brakingSoon && !brakingImminent && basePlanSpeed >= topSpeed * 0.96 && (minAiSlipDist < 80 || (ai.aiState === 'OVERTAKING' && ai.towCarryover > 0))) {
                    targetSpeed = Math.max(targetSpeed, topSpeed * topSpeedMult);
                }

                const playerBrakingAhead = (carAheadRef === null && carAheadFound && !isInPits && timeToBrake < 2.6 && (brk > 0 || (ai.speed - carAheadSpeed) > 3.5));

                // Seguimiento longitudinal (Regla 6: en recta libre solo <12u para preservar cierre; 24–28u en frenada/muro/bloqueo)
                if (!isLaunching && !pitActive && !aheadIsPitting && activeLevel >= 4 && !inCornerExitAccel && carAheadFound && !(aiPW > 0.5 && ai.playerX > 235)) {
                    const inActivePass = (ai.aiState === 'OVERTAKING' || ai.aiState === 'TRAFFIC_GAP') && Math.abs(ai.playerX - carAheadX) > 45;
                    if (!inActivePass) {
                        const restrictedTraffic = brakingSoon || inBrakingCorner || playerBrakingAhead || wallCount >= 3 || bothLanesBlocked;
                        const maxFollowDist = restrictedTraffic ? ((brakingSoon || inBrakingCorner || playerBrakingAhead) ? 28 : 24) : (inStartDispersion ? 9.5 : 12);
                        if (carAheadDist < maxFollowDist) {
                            let followSpeed;
                            if (restrictedTraffic) {
                                const safeGap = (!brakingSoon && !inBrakingCorner && !playerBrakingAhead)
                                    ? (14 + (1.0 - skillFactor) * 4.0)
                                    : (15 + ai.speed * 0.10 + (1.0 - skillFactor) * 4.0);
                                followSpeed = carAheadSpeed + Math.max(0, carAheadDist - safeGap) * 0.30;
                            } else {
                                followSpeed = carAheadSpeed + Math.max(0, carAheadDist - (inStartDispersion ? 7.5 : 9)) * 0.35;
                            }
                            if (followSpeed < targetSpeed) {
                                targetSpeed = followSpeed;
                            }
                        }
                    }
                }

                                                                                if (ai.isPitting && ai.trackPos >= 260 && ai.trackPos < _tLen * 0.45) {
                    ai.isPitting = false;
                    ai.pitPhase = 'none';
                    ai.pitBoxZ = null;
                }

                                               
                let speedError = targetSpeed - ai.speed;


                let controlTorque = 450 * (ai.hp / 720.0) * aiPowerMult - Math.pow((ai.rpm - 11500) / 100, 2) * 0.04;
                controlTorque = Math.max(100, controlTorque);
                if (ai.rpm > ai.maxRPM * Math.max(1.0, topSpeedMult)) controlTorque = 0;
                let availableDriveForce = (controlTorque * ai.gearRatios[ai.gear] * ai.finalDrive / ai.wheelRadius) * 0.85;
                let estimatedResistance = 0.5 * aDen * aiDrag * ai.speed * ai.speed + crrAs + aiOff * ((2500 + ai.speed * 300) - crrAs);
                let holdThrottle = availableDriveForce > 1 ? Math.max(0, Math.min(1.0, estimatedResistance / availableDriveForce)) : 0;
                
                // Anti-divebomb contra el jugador: si no consolidó la par antes de frenar, respeta posición en todo el ancho
                const playerCommittedPass = (ai.aiState === 'OVERTAKING' && ai.overtakeTargetId === -999 && dP <= 4.0);
                const playerNoDivebomb = (!isLaunching && !pitActive && !isInPits && !playerCommittedPass &&
                    dP > 0 && dP < 34 && absDxP < 280 &&
                    (brakingSoon || inBrakingCorner || (timeToBrake < 2.6 && (brk > 0 || (ai.speed - speed) > 2.5))));
                if (playerNoDivebomb) {
                    const safeGapP = 12 + ai.speed * 0.08;
                    const holdSpdP = speed + Math.max(0, dP - safeGapP) * 0.25;
                    if (holdSpdP < targetSpeed) {
                        targetSpeed = holdSpdP;
                        speedError = targetSpeed - ai.speed;
                    }
                }

                const inBrakeRamp = (basePlanSpeed < topSpeed * 0.96);
                const trafficClosingBrake = ((brakingSoon || inBrakeRamp) && carAheadFound && carAheadDist < 22 && (ai.speed - carAheadSpeed) > 3.5) || (playerBrakingAhead && carAheadDist < 26 && (ai.speed - carAheadSpeed) > 3.0) || (playerNoDivebomb && dP < 24 && (ai.speed - speed) > 2.5);
                aiThr = Math.max(0, Math.min(1, holdThrottle + speedError / 2.0));
                aiBrk = Math.max(0, Math.min(1, (-speedError - 0.3) / 2.0));

                // Cero frenado fuera de rampa real salvo cierre de emergencia por tráfico en aproximación/rampa (evita choques en cadena en T1)
                if (!inCornerBrakeZone && !trafficClosingBrake && !inPitLane && !ai.isPitting) {
                    aiBrk = 0.0;
                    if (!isLaunching && !inStartHold && !aheadIsPitting) {
                        if (!carAheadFound || carAheadDist > 10) {
                            aiThr = Math.max(0.55, aiThr);
                        } else if (inStartDispersion && carAheadDist > 6.5 && (ai.speed - carAheadSpeed) < 3.0) {
                            aiThr = Math.max(Math.min(0.45, holdThrottle * 0.85), aiThr);
                        }
                    }
                }
                if (aiBrk > 0) aiThr = 0;

                // Reducción porcentual en aborto, escalonamiento paralelo o aproximación a grupo 3-wide (nunca holdThrottle * yFactor)
                if (abortYield && aiBrk === 0 && !inCornerBrakeZone && !inPitLane && !ai.isPitting) {
                    aiThr *= 0.90;
                } else if (parallelYield && aiBrk === 0 && !inCornerBrakeZone && !inPitLane && !ai.isPitting) {
                    aiThr *= (sideAheadCount >= 2 ? 0.78 : 0.97);
                } else if (wallCount >= 3 && wallMinDist < 22 && activeLevel >= 4 && !isLaunching && !inCornerExitAccel && aiBrk === 0 && !inCornerBrakeZone && !inPitLane && !ai.isPitting) {
                    aiThr *= 0.86;
                }

                if ((inStartHold || isLaunching) && carAheadFound && !inCornerBrakeZone) {
                    aiBrk = 0.0;
                    if (carAheadDist < 4.5) {
                        aiThr = 0.0;
                    } else if (carAheadDist < 7.5) {
                        aiThr = Math.min(aiThr, 0.6);
                    }
                }

                if (isLaunching) {
                    if (ai.reactionTime > 0) {
                        aiThr = 0;
                    } else {
                        ai.launchTimer += dt;
                        aiThr *= Math.min(1, ai.launchTimer / 0.25);
                    }
                }

                if (inStartHold) {
                    targetX = ai.baseLane;
                }
                
                if (ai.speed > topSpeed * topSpeedMult) aiThr = 0;
                
                let aiShiftUp = ai.shiftUp;
                let aiWRS = Math.max(1, ai.speed) / ai.wheelRadius;
                let aiCTR = ai.gearRatios[ai.gear] * ai.finalDrive;
                let aiRpmTarget = aiWRS * aiCTR * (60/(2*Math.PI));
                
                let holdFirstGear = isLaunching && ai.speed < 20;
                if (holdFirstGear) {
                    aiRpmTarget = Math.max(aiRpmTarget, 11000);
                } else if(isNaN(aiRpmTarget) || aiRpmTarget < ai.idleRPM) {
                    aiRpmTarget = ai.idleRPM;
                }

                if (!holdFirstGear && aiRpmTarget > aiShiftUp && ai.gear < 6) {
                    ai.gear++;
                } else if (ai.gear > 1 && !isLaunching) {
                    let aiExR = aiWRS * (ai.gearRatios[ai.gear - 1] * ai.finalDrive) * (60 / (2 * Math.PI));
                    if (aiExR < (aiShiftUp - 400)) {
                        ai.gear--;
                        if (aiThr === 0) ai.flameTimer = 0.08 + Math.random() * 0.04;
                    }
                }

                                if (ai.flameTimer > 0) ai.flameTimer = Math.max(0, ai.flameTimer - dt);
                if (ai.flameCooldown > 0) ai.flameCooldown = Math.max(0, ai.flameCooldown - dt);
                if (aiThr >= 0.75) {
                    ai._highThr = true;
                } else if (ai._highThr && aiThr === 0) {
                    ai._highThr = false;
                    if (ai.rpm > 6500 && !(ai.flameCooldown > 0)) {
                        ai.flameTimer = 0.07 + Math.random() * 0.05;
                        ai.flameCooldown = 0.8 + Math.random() * 0.4;
                    }
                }


                if (ai.speed * 3.6 > 250) {
                    if (ai.sparkTimer > 0) {
                        ai.sparkTimer -= dt;
                        if (ai.sparks && ai.sparks.length < 32) {
                            const spawnCount = 3 + (Math.random() < 0.5 ? 1 : 0);
                            for (let sp = 0; sp < spawnCount; sp++) {
                                const life = 0.26 + Math.random() * 0.18;
                                ai.sparks.push({
                                    rx: (Math.random() - 0.5) * 0.24,
                                    ry: 0,
                                    vx: (Math.random() - 0.5) * 4.0,
                                    vy: -(6.2 + Math.random() * 3.8),
                                    life: life,
                                    maxLife: life
                                });
                            }
                        }
                        if (ai.sparkTimer <= 0) {
                            ai.sparkTimer = 0;
                            ai.sparkCooldown = 4.0 + Math.random() * 4.0;
                        }
                    } else if (ai.sparkCooldown > 0) {
                        ai.sparkCooldown -= dt;
                    } else if (Math.random() < 0.015) {
                        ai.sparkTimer = 0.12 + Math.random() * 0.14;
                    }
                } else {
                    ai.sparkTimer = 0;
                }

                if (ai.sparks && ai.sparks.length > 0) {
                    for (let i = ai.sparks.length - 1; i >= 0; i--) {
                        const p = ai.sparks[i];
                        p.rx += p.vx * dt;
                        p.ry += p.vy * dt;
                        p.vy += 8.5 * dt;
                        p.life -= dt;
                        if (p.life <= 0 || p.ry < -1.55 || p.ry > 0.06) ai.sparks.splice(i, 1);
                    }
                }

                ai.rpm += (aiRpmTarget - ai.rpm) * 8 * dt;
                
                let aiETq = 0;
                if (aiThr > 0) {
                    let maxTq = 450 * (ai.hp / 720.0) * aiPowerMult;
                    aiETq = maxTq - Math.pow((ai.rpm - 11500)/100, 2) * 0.04;
                    if (aiETq < 100) aiETq = 100;
                    
                    let aiMaxR = ai.maxRPM * Math.max(1.0, topSpeedMult);
                    if (ai.rpm > aiMaxR) aiETq = 0;
                }
                
                let lateralG = (ai.speed * ai.speed * Math.abs(currentCurve)) / 250.0;
                let aiDownforce = 0.5 * aDen * ai.aeroDownforce * ai.speed * ai.speed;
                let maxG = aiMu * (grav + aiDownforce / ai.mass);
                let accelLatG = lateralG * 0.65;
                let availableLongG = accelLatG < maxG
                    ? Math.sqrt(maxG * maxG - accelLatG * accelLatG)
                    : 0.1;

                let baseTractionLimit = ai.mass * availableLongG;
                let aiMxT = baseTractionLimit * (1.0 - aiOff * 0.4);

                if (window.raceTime < 6.0 && ai.speed < 42) {
                    const fdNorm = Math.max(0, Math.min(1, ((ai.finalDrive || 4.75) - 4.35) / (5.15 - 4.35)));
                    const baseLaunchAccel = 9.1 + 3.6 * fdNorm;
                    const launchSpeedWindow = 30.5 - 4.5 * fdNorm;
                    if (ai.speed < launchSpeedWindow) {
                        const launchBlend = Math.pow(Math.max(0, Math.min(1, ai.speed / launchSpeedWindow)), 1.2);
                        const launchAccelLimit = baseLaunchAccel + (availableLongG - baseLaunchAccel) * launchBlend;
                        aiMxT = Math.min(aiMxT, ai.mass * launchAccelLimit);
                    }
                }

                let aiDForce = (aiETq * ai.gearRatios[ai.gear] * ai.finalDrive /
                    ai.wheelRadius) * aiThr * 0.85;
                if (aiDForce > aiMxT) aiDForce = aiMxT;

                let brakeLatG = lateralG * 0.65;
                let availableBrakeG = brakeLatG < maxG
                    ? Math.sqrt(maxG * maxG - brakeLatG * brakeLatG)
                    : maxG * 0.35;
                let maxBrakeLimit = ai.mass * availableBrakeG * (1.0 - aiOff * 0.4);
                let aiBFr = aiBrk > 0 ? Math.min(18000 * aiBrk, maxBrakeLimit) : 0;
                if (aiOff > 0 && ai.gear === 1 && ai.speed < 5 && aiThr > 0) aiDForce = Math.max(aiDForce, 3000);
                
                let aiEBr = (aiThr === 0 && aiBrk === 0 && ai.speed > 1) ? (ai.rpm * 0.15) : 0;
                let aiDragForce = 0.5 * aDen * aiDrag * ai.speed * ai.speed;
                let aiRRes = crrAs + aiOff * ((2500 + ai.speed * 300) - crrAs);
                
                let aiAcc = (aiDForce - aiBFr - aiDragForce - aiRRes - aiEBr) / ai.mass;
                ai.speed += aiAcc * dt;
                if (ai.speed < 0) ai.speed = 0;
                
                if (inPitLane || inPitPrep || (!ai.isPitting && ai.playerX > 220)) {
                    let finalTargetX = Math.max(-280, Math.min(inPitLane ? 440 : 280, targetX));
                    let steeringSpeed = inPitLane ? 6.5 : 6.0;
                    ai.playerX += (finalTargetX - ai.playerX) * steeringSpeed * dt;
                    ai.latVel = 0;
                } else {
                    // Regla 3: movimiento lateral realista (110 u/s recta, 130 u/s sobrepaso, 175 u/s curva)
                    let finalTargetX = Math.max(-200, Math.min(200, targetX));
                    const isOvertakingLat = (ai.aiState === 'OVERTAKING');
                    const inCurveLat = Math.abs(currentCurve) > 0.35;
                    let maxLatSpd = inCurveLat ? 175 : (isOvertakingLat ? 130 : 110);
                    let latGain = inCurveLat ? 2.0 : (isOvertakingLat ? 1.9 : 1.5);
                    let latLag = (inCurveLat || isOvertakingLat) ? 6.5 : 4.8;
                    let desiredLatVel = Math.max(-maxLatSpd, Math.min(maxLatSpd, (finalTargetX - ai.playerX) * latGain));
                    ai.latVel = (ai.latVel || 0) + (desiredLatVel - (ai.latVel || 0)) * Math.min(1.0, latLag * dt);
                    ai.playerX = Math.max(-205, Math.min(205, ai.playerX + ai.latVel * dt));
                }
                
                if (ai.speed > 5 && !(ai.isPitting && aiPW > 0.5 && ai.playerX > 250) && _tLen > 0) {
                    ai.tireHealth -= ((ai.speed * dt * 2) / _tLen) * ai.tireWearRate * wearMult;
                    if (ai.tireHealth < 0) ai.tireHealth = 0;
                }
                
            } else {
                ai.speed = 0;
                ai.gear = 1;
                // FIX ARRANQUE LENTO: Igualar RPM de precarga al torque del jugador
                ai.rpm = 14000;
            }

            ai.trackPos += ai.speed * dt * 2;
            if(ai.trackPos >= tLen) {
                ai.trackPos -= tLen;
                ai.lap = (ai.lap || 1) + 1;
                if (!qMode && ai.lap > totalLaps && ai.finishTime === null) {
                    const aiPosPerSec = Math.max(1, ai.speed * 2);
                    ai.finishTime = Math.max(0, window.raceTime - (ai.trackPos / aiPosPerSec));
                }
            }
            if(ai.trackPos < 0) { ai.trackPos += tLen; ai.lap = (ai.lap || 1) - 1; }
        }
        resolveAIOpponentCollisions();
        resolvePlayerCollisions();

                if (isRaceFinished && !qMode && !window.isFreePractice) {
            const finishLinePos = totalLaps * tLen;
            const playerFinishTime = Math.max(1, window._playerFinishTime || window.raceTime);
            const nowRaceTime = Math.max(playerFinishTime, window.raceTime || playerFinishTime);
            const results = [];

            let pDriverObj = null;
            if (typeof window.selectedDriver !== 'undefined' && window.selectedDriver !== null && typeof drivers1991 !== 'undefined') {
                const n = (typeof window.selectedDriver === 'object' && window.selectedDriver.name)
                    ? String(window.selectedDriver.name).toUpperCase().trim()
                    : String(window.selectedDriver).toUpperCase().trim();
                pDriverObj = drivers1991.find(d => n.includes(d.name.split(' ').pop().toUpperCase()) || n === d.name.toUpperCase() || n.startsWith(String(d.id) + '.') || n === String(d.id));
            }
            if (!pDriverObj && typeof cCar !== 'undefined' && cCar && typeof drivers1991 !== 'undefined') {
                const tD = drivers1991.filter(d => cCar.team.toUpperCase().includes(d.team.toUpperCase()) || d.team.toUpperCase().includes(cCar.team.toUpperCase()));
                if (tD.length > 0) pDriverObj = tD[0];
            }

            results.push({
                name: pDriverObj ? pDriverObj.name : 'JUGADOR',
                team: pDriverObj ? pDriverObj.team : (typeof cCar !== 'undefined' && cCar ? cCar.team : 'F1 Team'),
                timeSecs: playerFinishTime,
                lapsDown: 0,
                isPlayer: true
            });

            for (let k = 0; k < aiOpponents.length; k++) {
                const ai = aiOpponents[k];
                let aiTime;

                if (ai.finishTime !== null) {
                    aiTime = ai.finishTime;
                } else {
                    const aiTotalPos = ((ai.lap || 1) - 1) * tLen + ai.trackPos;
                    const remainingPos = Math.max(0, finishLinePos - aiTotalPos);
                    const distCovered = Math.max(1, aiTotalPos - (ai.startTrackPos || 0));
                    const avgPosPerSec = Math.max(10, distCovered / nowRaceTime);
                    const instPosPerSec = Math.max(avgPosPerSec * 0.5, (ai.speed || 0) * 2);
                    const nearWeight = remainingPos < 500 ? (1 - remainingPos / 500) : 0;
                    const estPosPerSec = avgPosPerSec * (1 - nearWeight) + instPosPerSec * nearWeight;
                    aiTime = nowRaceTime + (remainingPos / Math.max(10, estPosPerSec));
                }

                results.push({
                    name: ai.name || 'IA',
                    team: ai.team || 'F1 Team',
                    timeSecs: aiTime,
                    lapsDown: 0,
                    isPlayer: false
                });
            }

            results.sort((a, b) => a.timeSecs - b.timeSecs);
            if (results.length > 0) {
                const winnerTime = results[0].timeSecs;
                const avgWinnerLap = Math.max(20, winnerTime / Math.max(1, totalLaps));
                for (let k = 1; k < results.length; k++) {
                    const gapSec = Math.max(0, results[k].timeSecs - winnerTime);
                    results[k].lapsDown = gapSec >= avgWinnerLap ? Math.floor(gapSec / avgWinnerLap) : 0;
                }
            }
            window.finalRaceStandings = results;
        }

    }
    
    let cS=canvas.height/BH, sCW=420*0.65*cS;
    if(kmh>250) { if(sparkCooldown>0) sparkCooldown--; else if(sparkBurstDuration>0) { for(let i=0; i<8; i++) spawnSp((canvas.width/2)+(Math.random()-0.5)*(sCW*0.4), (330*cS)+75*cS, (Math.random()-0.5)*6*cS, -(Math.random()*12+10)*cS, 15+Math.random()*15); if(--sparkBurstDuration<=0) sparkCooldown=240+Math.random()*240; } else if(Math.random()<0.015) sparkBurstDuration=3+Math.random()*8; } else { sparkCooldown=0; sparkBurstDuration=0; }
    for(let i=0; i<mSp; i++) { let s=spP[i]; if(s.a) { s.x+=s.vx; s.y+=s.vy; s.vy+=0.3*cS; s.l--; if(s.l<=0) s.a=false; } }
    for(let i=0; i<mFl; i++) { let f=flP[i]; if(f.a) { f.x+=f.vx; f.y+=f.vy; f.r*=0.8; f.l--; if(f.l<=0) f.a=false; } }
    if (!window._frameAudioUI) {
        window._frameAudioUI = { thr: 0, hld: false, kmh: 0, off: 0, sld: 0, spd: 0, gear: 1, dirty: false };
    }
    const stUI = window._frameAudioUI;
    stUI.thr = thr; stUI.hld = hld; stUI.kmh = kmh; stUI.off = off;
    stUI.sld = slideFactor; stUI.spd = speed; stUI.gear = gear; stUI.dirty = true;
}

function updateUI(kmh) {
    if (!window.uiCache) window.uiCache = {};
    const c = window.uiCache;

    if (!c.elsInit) {
        c.elKmh = document.getElementById('ui-kmh');
        c.lblKmh = c.elKmh ? c.elKmh.previousElementSibling : null;
        c.elGear = document.getElementById('ui-gear');
        c.elFuel = document.getElementById('ui-fuel');
        c.elLap = document.getElementById('ui-lap');
        c.elTime = document.getElementById('ui-time');
        c.elBest = document.getElementById('ui-best');
        c.elsInit = true;
    }

    const isMph = (typeof window.speedUnit !== 'undefined' && window.speedUnit === 'mph');
    if (c.isMph !== isMph) {
        if (c.lblKmh) c.lblKmh.textContent = isMph ? "MPH" : "KM/H";
        c.isMph = isMph;
    }

    const speedInt = Math.floor(isMph ? kmh * 0.621371 : kmh);
    if (c.kmh !== speedInt) {
        if (c.elKmh) c.elKmh.textContent = speedInt < 10 ? ('00' + speedInt) : (speedInt < 100 ? ('0' + speedInt) : String(speedInt));
        c.kmh = speedInt;
    }

    const gearVal = isEngineOn ? gear : 0;
    if (c.gear !== gearVal) {
        if (c.elGear) c.elGear.textContent = gearVal > 0 ? String(gearVal) : 'N';
        c.gear = gearVal;
    }

    const curLangUI = (typeof userLang !== 'undefined' && userLang === 'es') ? 'es' : 'en';
    if (c.lblLang !== curLangUI) {
        let lblF = document.querySelector('.lcd-blk span.lbl');
        if (lblF) lblF.textContent = (curLangUI === 'es') ? 'GOMAS' : 'TIRES';
        let lblM = document.getElementById('lbl-minimap-title');
        if (lblM) lblM.textContent = (curLangUI === 'es') ? 'CIRCUITO' : 'CIRCUIT';
        c.lblLang = curLangUI;
    }

    const isQualyWarmupUI = (typeof isQualifyingMode !== 'undefined' && isQualifyingMode && currentLap === 1);
    const fuelStr = isQualyWarmupUI ? '--' : (Math.floor(tireHealth) + '%');
    if (c.fuel !== fuelStr) {
        if (c.elFuel) c.elFuel.textContent = fuelStr;
        c.fuel = fuelStr;
    }

    const lapKey = (currentLap << 10) | totalLaps;
    if (c.lap !== lapKey) {
        if (c.elLap) c.elLap.textContent = `${currentLap}/${totalLaps}`;
        c.lap = lapKey;
    }

    if (frameCount % 3 === 0 || lapTime === 0) {
        let timeStr = fTime(lapTime);
        if (c.time !== timeStr) {
            if (c.elTime) c.elTime.textContent = timeStr;
            c.time = timeStr;
        }
    }

    if (c.best !== bestTime) {
        if (c.elBest) c.elBest.textContent = fTime(bestTime);
        c.best = bestTime;
    }

    if (frameCount % 15 === 0) { 
        if (typeof window._sPool === 'undefined') {
            window._sPool = Array.from({length: 30}, () => ({name: '', pos: 0, isPlayer: false}));
        }
        
        const selKey = (typeof window.selectedDriver === 'object' && window.selectedDriver && window.selectedDriver.name)
            ? window.selectedDriver.name
            : String(window.selectedDriver || '');
        const carKey = (typeof cCar !== 'undefined' && cCar && cCar.team) ? cCar.team : '';
        const driverCacheKey = selKey + '|' + carKey;

        if (window.uiCache.driverCacheKey !== driverCacheKey) {
            let playerDriverObj = null;
            if (typeof window.selectedDriver !== 'undefined' && window.selectedDriver !== null) {
                let n = selKey.toUpperCase().trim();
                playerDriverObj = typeof drivers1991 !== 'undefined' ? drivers1991.find(d => n.includes(d.name.split(' ').pop().toUpperCase()) || n === d.name.toUpperCase() || n.startsWith(String(d.id) + ".") || n === String(d.id)) : null;
            }
            if (!playerDriverObj && carKey && typeof drivers1991 !== 'undefined') {
                let tD = drivers1991.filter(d => carKey.toUpperCase().includes(d.team.toUpperCase()) || d.team.toUpperCase().includes(carKey.toUpperCase()));
                if (tD.length > 0) playerDriverObj = tD[0];
            }
            window.uiCache.driverName = playerDriverObj ? playerDriverObj.name : "JUGADOR";
            window.uiCache.driverCacheKey = driverCacheKey;
        }
        
                const safeTLenLB = (typeof tLen !== 'undefined' && tLen > 0) ? tLen : 15000;
        const rTimeLB = (typeof window.raceTime === 'number') ? window.raceTime : 0;
        if (!window._lbGapState || window._lbGapState.tLen !== safeTLenLB) {
            const estLapLB = (typeof window.estimateTrackLapSeconds === 'function' ? window.estimateTrackLapSeconds(window.raceDifficulty || 'expert', 'mid') : null) || (safeTLenLB / 135);
            const sectorsPerLapLB = Math.max(3, Math.round(estLapLB / 10));
            window._lbGapState = { tLen: safeTLenLB, sectorLen: safeTLenLB / sectorsPerLapLB, cpTimes: {}, lastCp: {} };
        } else if (rTimeLB < 0.2) {
            window._lbGapState.cpTimes = {};
            window._lbGapState.lastCp = {};
        }
        const gapSt = window._lbGapState;
        const sectorLenLB = gapSt.sectorLen;


                       window._sPool[0].id = 'P';
        window._sPool[0].name = window.uiCache.driverName ? window.uiCache.driverName.split(' ').pop() : "JUGADOR";
        window._sPool[0].pos = (currentLap - 1) * safeTLenLB + trackPos + COLLISION.rearOffsetZ;
        window._sPool[0].spd = speed;
        window._sPool[0].isPlayer = true;

        let aLen = typeof aiOpponents !== 'undefined' ? aiOpponents.length : 0;
        for (let i = 0; i < aLen; i++) {
            let ai = aiOpponents[i];
            window._sPool[i + 1].id = 'A' + ai.id;
            window._sPool[i + 1].name = ai.name ? ai.name.split(' ').pop() : "IA";
            window._sPool[i + 1].pos = ((ai.lap || 1) - 1) * safeTLenLB + ai.trackPos;
            window._sPool[i + 1].spd = ai.speed || 0;
            window._sPool[i + 1].isPlayer = false;
        }

        let activeC = aLen + 1;
        for (let i = 0; i < activeC; i++) {
            let car = window._sPool[i];
            let cp = Math.floor(car.pos / sectorLenLB);
            let prevCp = gapSt.lastCp[car.id] || 0;
            if (rTimeLB >= 0.2 && cp > prevCp) {
                let rate = Math.max(1, (car.spd || 0) * 2);
                let crossT = Math.max(0, rTimeLB - ((car.pos - cp * sectorLenLB) / rate));
                if (!gapSt.cpTimes[cp]) gapSt.cpTimes[cp] = {};
                gapSt.cpTimes[cp][car.id] = crossT;
                gapSt.lastCp[car.id] = cp;
            }
        }

        for (let i = 1; i < activeC; i++) {
            let key = window._sPool[i];
            let j = i - 1;
            while (j >= 0 && window._sPool[j].pos < key.pos) {
                window._sPool[j + 1] = window._sPool[j];
                j = j - 1;
            }
            window._sPool[j + 1] = key;
        }

        if (typeof isRaceFinished === 'undefined' || !isRaceFinished) {
            let playerPosition = 1;
            for (let i = 0; i < activeC; i++) {
                if (window._sPool[i].isPlayer) { playerPosition = i + 1; break; }
            }

            let posStr = playerPosition + 'º';
            if (window.uiCache.pos !== posStr) {
                let posDisplay = document.getElementById('ui-pos');
                if (posDisplay) posDisplay.innerText = posStr;
                window.uiCache.pos = posStr;
            }

                        let lbHTML = '';
            if (_isTouchMobileAudio) {
                const half = Math.ceil(activeC / 2);
                const buildCol = (from, to) => {
                    let h = '';
                    for (let i = from; i < to; i++) {
                        let r = window._sPool[i];
                        let rowClass = r.isPlayer ? 'info-row highlight' : 'info-row';
                        h += `<div class="${rowClass}"><span class="lb-pos">${i+1}.</span><span class="lb-name">${r.name}</span></div>`;
                    }
                    return h;
                };
                lbHTML = `<div class="lb-mob-cols"><div class="lb-mob-col">${buildCol(0, half)}</div><div class="lb-mob-col lb-mob-col-r">${buildCol(half, activeC)}</div></div>`;
            } else {
                const driverColTitle = (curLangUI === 'es') ? 'PILOTO' : 'DRIVER';
                const lbGridStyle = 'display:grid;grid-template-columns:2.1em minmax(0,1fr) 4.4em;column-gap:3px;align-items:center;font-size:12px;line-height:1.65;';
                lbHTML = `<div class="title" style="${lbGridStyle}"><div style="min-width:0;overflow:hidden;white-space:nowrap;">POS</div><div style="min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${driverColTitle}</div><div style="min-width:0;overflow:hidden;white-space:nowrap;text-align:right;">GAP</div></div>`;
                for (let i = 0; i < activeC; i++) {
                    let r = window._sPool[i];
                    let rowClass = r.isPlayer ? 'info-row highlight' : 'info-row';
                    let gapStr = '';
                    if (i > 0) {
                        let prevCar = window._sPool[i - 1];
                        let cp = gapSt.lastCp[r.id] || 0;
                        if (cp > 0 && gapSt.cpTimes[cp] && typeof gapSt.cpTimes[cp][r.id] === 'number' && typeof gapSt.cpTimes[cp][prevCar.id] === 'number') {
                            let diffSec = Math.max(0, gapSt.cpTimes[cp][r.id] - gapSt.cpTimes[cp][prevCar.id]);
                            gapStr = '+' + diffSec.toFixed(3);
                        } else {
                            gapStr = '--';
                        }
                    }
                    lbHTML += `<div class="${rowClass}" style="${lbGridStyle}"><div style="min-width:0;overflow:hidden;white-space:nowrap;color:inherit;">${i+1}.</div><div style="min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:inherit;">${r.name}</div><div style="min-width:0;overflow:hidden;white-space:nowrap;text-align:right;color:inherit;">${gapStr}</div></div>`;
                }
            }


            if (window.uiCache.leaderboard !== lbHTML) {
                let lbEl = document.getElementById('p-leaderboard');
                if (lbEl) lbEl.innerHTML = lbHTML;
                window.uiCache.leaderboard = lbHTML;
            }
            
            if (!window.finalRaceStandings) {
                 window.finalRaceStandings = Array.from({length: activeC}, () => ({name: '', pos: 0, isPlayer: false}));
            }
            for (let i = 0; i < activeC; i++) {
                if (!window.finalRaceStandings[i]) window.finalRaceStandings[i] = {name: '', pos: 0, isPlayer: false};
                window.finalRaceStandings[i].name = window._sPool[i].name;
                window.finalRaceStandings[i].pos = window._sPool[i].pos;
                window.finalRaceStandings[i].isPlayer = window._sPool[i].isPlayer;
            }
        }
    }

    let lC = isEngineOn ? Math.max(0, Math.min(22, Math.floor((Math.max(0, rpm - 3000) / 11000) * 22))) : 0;
    if (window.uiCache.rpmSegs !== lC) {
        for (let i = 0; i < vSegs.length; i++) {
            if (i < lC) vSegs[i].classList.add('on');
            else vSegs[i].classList.remove('on');
        }
        window.uiCache.rpmSegs = lC;
    }

    if (window.uiCache.keyU !== keys.U) {
        if (!window.uiCache.elAccel) window.uiCache.elAccel = document.getElementById('pedal-accel');
        if (window.uiCache.elAccel) window.uiCache.elAccel.classList.toggle('active', !!keys.U);
        window.uiCache.keyU = keys.U;
    }
    if (window.uiCache.keyD !== keys.D) {
        if (!window.uiCache.elBrake) window.uiCache.elBrake = document.getElementById('pedal-brake');
        if (window.uiCache.elBrake) window.uiCache.elBrake.classList.toggle('active', !!keys.D);
        window.uiCache.keyD = keys.D;
    }
}

const mmCaches = {};
function renMM(c) {
    if(!c || typeof mmPts === 'undefined' || mmPts.length === 0) return;
    let w=c.width, h=c.height, ctxM=c.getContext('2d'); 
    let cid = c.id || "minimap";

    let trackHash = mmPts[0].nX + mmPts[0].nY;

    if (!mmCaches[cid] || mmCaches[cid].width !== w || mmCaches[cid].trackHash !== trackHash) {
        let off = document.createElement('canvas');
        off.width = w; off.height = h;
        let ctxO = off.getContext('2d');
        ctxO.clearRect(0,0,w,h); 
        ctxO.strokeStyle='#444'; ctxO.lineWidth=4; ctxO.beginPath();
        for(let i=0; i<mmPts.length; i++) { 
            let px=mmPts[i].nX*w*0.8+w*0.1, py=mmPts[i].nY*h*0.8+h*0.1; 
            if(i===0) ctxO.moveTo(px,py); else ctxO.lineTo(px,py); 
        }
        ctxO.lineTo(mmPts[0].nX*w*0.8+w*0.1, mmPts[0].nY*h*0.8+h*0.1); 
        ctxO.stroke(); ctxO.strokeStyle='#fff'; ctxO.lineWidth=1.5; ctxO.stroke();
        
        mmCaches[cid] = off;
        mmCaches[cid].trackHash = trackHash; 
    }

    ctxM.clearRect(0,0,w,h);
    ctxM.drawImage(mmCaches[cid], 0, 0);
    
    let safeTLen = typeof tLen !== 'undefined' ? tLen : 1;
    let progress = (trackPos % safeTLen) / safeTLen;
    if (progress < 0) progress = 0;
    if (progress > 1) progress = 1;
    
    if (typeof aiOpponents !== 'undefined' && aiOpponents.length > 0) {
        ctxM.fillStyle = '#FF0000'; 
        let mLen = mmPts.length - 1;
        for (let i = 0; i < aiOpponents.length; i++) {
            let ai = aiOpponents[i];
            if (!ai.active) continue;
            
            let safeAiTrackPos = ai.trackPos % safeTLen;
            if (safeAiTrackPos < 0) safeAiTrackPos += safeTLen;
            
            let aiProg = safeAiTrackPos / safeTLen;
            if (aiProg < 0) aiProg = 0; if (aiProg > 1) aiProg = 1;
            
            let aiI = Math.floor(aiProg * mLen);
            if (aiI >= 0 && aiI <= mLen && mmPts[aiI]) {
                let aPx = mmPts[aiI].nX * w * 0.8 + w * 0.1;
                let aPy = mmPts[aiI].nY * h * 0.8 + h * 0.1;
                ctxM.fillRect(aPx - 1.5, aPy - 1.5, 3, 3);
            }
        }
    }

    let pI = Math.floor(progress * (mmPts.length - 1)); 
    if(!isNaN(pI) && mmPts[pI]) { 
        let px=mmPts[pI].nX*w*0.8+w*0.1, py=mmPts[pI].nY*h*0.8+h*0.1; 
        ctxM.fillStyle='#00FFFF'; 
        ctxM.beginPath(); ctxM.arc(px,py,3,0,Math.PI*2); ctxM.fill(); 
        ctxM.strokeStyle='#fff'; ctxM.lineWidth=1; ctxM.stroke(); 
    }
}
const bgParallax = new Image();

function bakeTrackKerbs() {
    if (typeof track === 'undefined' || !track.length || window._kerbTrackRef === track) return;
    window._kerbTrackRef = track;
    const n = track.length;
    const TH = 0.50;
    for (let i = 0; i < n; i++) {
        track[i].kerbL = false;
        track[i].kerbR = false;
    }

    let i = 0;
    while (i < n) {
        const c0 = Number(track[i] && track[i].c) || 0;
        if (Math.abs(c0) < TH) { i++; continue; }
        const sign = c0 > 0 ? 1 : -1;
        const start = i;
        while (i < n) {
            const ci = Number(track[i] && track[i].c) || 0;
            if (Math.abs(ci) < TH || (ci > 0 ? 1 : -1) !== sign) break;
            i++;
        }
        const end = i - 1;
        const runLen = end - start + 1;

        // Borde interno (ápice): 2 segmentos de entrada + desarrollo completo de la curva
        for (let k = start - 2; k <= end; k++) {
            const idx = (k + n) % n;
            const ck = Number(track[idx] && track[idx].c) || 0;
            if (k < start && Math.abs(ck) >= TH && (ck > 0 ? 1 : -1) !== sign) continue;
            if (sign > 0) track[idx].kerbR = true;
            else track[idx].kerbL = true;
        }

        // Borde externo (salida): inicia exactamente al finalizar el piano interno (end + 1 hasta end + 6)
        for (let k = end + 1; k <= end + 6; k++) {
            const idx = (k + n) % n;
            const ck = Number(track[idx] && track[idx].c) || 0;
            if (Math.abs(ck) >= TH) break;
            if (sign > 0) track[idx].kerbL = true;
            else track[idx].kerbR = true;
        }
    }
}

function render() {
    if (typeof segL === 'undefined' || typeof track === 'undefined' || track.length === 0) return;
    bakeTrackKerbs();
    
    // 3. Interpolar posiciones de forma aislada (incluyendo el reseteo de la vuelta)
    let alpha = typeof window.renderAlpha !== 'undefined' ? window.renderAlpha : 1.0;
    let safeTLen = typeof tLen !== 'undefined' ? tLen : 15000;
    
    let diffT = trackPos - (window.prevTrackPos || trackPos);
    if (diffT < -safeTLen/2) diffT += safeTLen;
    if (diffT > safeTLen/2) diffT -= safeTLen;
    window.iTrackPos = (window.prevTrackPos || trackPos) + diffT * alpha;
    if (window.iTrackPos >= safeTLen) window.iTrackPos -= safeTLen;
    if (window.iTrackPos < 0) window.iTrackPos += safeTLen;

    window.iPlayerX = (window.prevPlayerX || playerX) + (playerX - (window.prevPlayerX || playerX)) * alpha;
    window.iCameraYaw = (window.prevCameraYaw || cameraYaw) + (cameraYaw - (window.prevCameraYaw || cameraYaw)) * alpha;

    if (ctx.imageSmoothingEnabled) { ctx.imageSmoothingEnabled = false; }
    
    const tColors = (typeof tracks1991 !== 'undefined' && typeof currentIndex !== 'undefined' && tracks1991[currentIndex] && tracks1991[currentIndex].colors) 
        ? tracks1991[currentIndex].colors 
        : { grass1: '#388700', grass2: '#327a00', kerb1: '#d80000', kerb2: '#ffffff' };
    const skyCol = tColors.sky || '#5c94fc';
    const roadCol = tColors.road || '#6b6b6b';
    const lineCol = tColors.line || '#e0e0e0';
    const pitRoadCol = tColors.pitRoad || '#555555';
    const pitWallCol = tColors.pitWall || '#888888';

    const sC=canvas.height/BH, hY=Math.round(160*sC), cY=330*sC, cS=0.65*sC;
    ctx.fillStyle=skyCol; ctx.fillRect(0,0,canvas.width,hY);
    
    if (typeof bgParallax !== 'undefined' && bgParallax.complete && bgParallax.naturalWidth > 0) {
        let targetH = 160 * sC;
        let scaleRatio = targetH / 360; 
        let bgW = bgParallax.naturalWidth * scaleRatio;
        let bgH = targetH;
        
        let bO = -(window.iCameraYaw * 6 * sC) % bgW; 
        if(bO > 0) bO -= bgW;
        
        for(let i = -1; i <= Math.ceil(canvas.width / bgW) + 1; i++) {
            ctx.drawImage(bgParallax, bO + i * bgW, hY - bgH, bgW, bgH);
        }
    } else {
        let bS=800*sC, bO=-(window.iCameraYaw*10*sC)%bS; if(bO>0) bO-=bS;
        ctx.fillStyle='#1e3d59'; ctx.beginPath(); for(let i=-1; i<=Math.ceil(canvas.width/bS)+1; i++) { let sx=bO+i*bS; ctx.moveTo(sx,hY); ctx.lineTo(sx+150*sC,hY-40*sC); ctx.lineTo(sx+300*sC,hY-10*sC); ctx.lineTo(sx+450*sC,hY-60*sC); ctx.lineTo(sx+600*sC,hY-20*sC); ctx.lineTo(sx+800*sC,hY); } ctx.fill();
    }
    
    let dx=0, xW=0, pZ=0, lastBoard=-1;
    if (typeof window._bPool === 'undefined') window._bPool = Array.from({length: 20}, () => ({y:0, cx:0, w:0, val:'', dir:0}));
    let bCount = 0;
    let qMode = typeof isQualifyingMode !== 'undefined' ? isQualifyingMode : false;
    
    if (typeof window._aPool === 'undefined') {
        window._aPool = Array.from({length: 30}, () => ({ai: null, dist: 0}));
        window._vPool = Array.from({length: 1000}, () => ({x:0,y:0,w:0,h:0,z:0,id:0,r:0,c:0}));
    }
    let aCount = 0;
    let vCount = 0;
    
    if (typeof tLen !== 'undefined') {
        for (let i = 0; i < aiOpponents.length; i++) {
            let ai = aiOpponents[i];
            
          
            // 4. Interpolar IA individual
            let pAiT = (window.prevAi && window.prevAi[i]) ? window.prevAi[i].t : ai.trackPos;
            let diffAiT = ai.trackPos - pAiT;
            if (diffAiT < -safeTLen/2) diffAiT += safeTLen;
            if (diffAiT > safeTLen/2) diffAiT -= safeTLen;
            ai.iTrackPos = pAiT + diffAiT * alpha;
            if (ai.iTrackPos >= safeTLen) ai.iTrackPos -= safeTLen;
            if (ai.iTrackPos < 0) ai.iTrackPos += safeTLen;
            
            let pAiX = (window.prevAi && window.prevAi[i]) ? window.prevAi[i].x : ai.playerX;
            ai.iPlayerX = pAiX + (ai.playerX - pAiX) * alpha;

            // Distancia visual relativa al jugador interpolado
            let distToPlayer = ai.iTrackPos - window.iTrackPos;
            if (distToPlayer < -tLen/2) distToPlayer += tLen;
            if (distToPlayer > tLen/2) distToPlayer -= tLen;
            if (distToPlayer > 0 && distToPlayer <= 450 && aCount < 30) {
                let slot = window._aPool[aCount++];
                slot.ai = ai; slot.dist = distToPlayer;
            }
        }
    }
    
    for (let i = 1; i < aCount; i++) {
        let key = window._aPool[i];
        let j = i - 1;
        while (j >= 0 && window._aPool[j].dist > key.dist) {
            window._aPool[j + 1] = window._aPool[j];
            j = j - 1;
        }
        window._aPool[j + 1] = key;
    }
       let nextAiIdx = 0;
    let iFinishPlayerZ = (window.prevFinishPlayerZ || finishPlayerZ) + (finishPlayerZ - (window.prevFinishPlayerZ || finishPlayerZ)) * alpha;
    let finishScreenX = canvas.width / 2;
    let finishProjected = false;
    if (typeof window._isFirefox === 'undefined') {
        window._isFirefox = /firefox/i.test(navigator.userAgent);
    }

    for(let y=canvas.height-1; y>=hY; y--) {
        let r=(y-hY+1)/sC, z=1500/r, dz=z-pZ; 
        // 5. Motor de perspectiva 3D alimentado por las coordenadas interpoladas
        let sI=((window.iTrackPos+z)/segL)|0; sI=sI%track.length; let sCurve=track[sI]?track[sI].c:0;
        dx+=sCurve*dz*1.5; xW+=dx*dz; 
        let w=r*2.5*sC, o=(xW*0.00005*(r*2.5)-window.iPlayerX*(r*2.5)*0.004)*sC, cx=(canvas.width/2)+o;

        if (z > 850) {
            ctx.fillStyle = tColors.grass1; 
            ctx.fillRect(0, y, canvas.width, 1);
            ctx.fillStyle = roadCol; 
            ctx.fillRect(cx-w, y, w*2, 1);
        } else {
            // FIX STUTTERING TEXTURAS: Usar posición interpolada para el pasto y los pianos
            let isC=(((window.iTrackPos+z)/2.875)|0)%2===0, isG=(((window.iTrackPos+z)/20)|0)%2===0, isL=(((window.iTrackPos+z)/8)|0)%2===0;
            if (y < canvas.height - 1 && sI !== lastBoard && track[sI] && track[sI].b > 0 && bCount < 20) { 
                lastBoard = sI; 
                let b = window._bPool[bCount++]; b.y = y; b.cx = cx; b.w = w; b.val = track[sI].b; b.dir = track[sI].bDir; 
            }
            
            ctx.fillStyle = isG ? tColors.grass1 : tColors.grass2; 
            ctx.fillRect(0, y, canvas.width, 1);
            
            // FIX STUTTERING META: Usar posición interpolada para la grilla de salida
            let absZ = (window.iTrackPos + z) % tLen;
            if (absZ >= 0 && absZ <= 3) {
                let chkZ = Math.floor(absZ * 2.5);
                let sqW = (w * 2) / 14;
                for(let sq=0; sq<14; sq++) {
                    ctx.fillStyle = (chkZ + sq) % 2 === 0 ? '#ffffff' : '#111111';
                    ctx.fillRect(Math.floor(cx - w + sq * sqW), y, Math.ceil(sqW)+1, 1);
                }
            } else { 
                ctx.fillStyle = roadCol; ctx.fillRect(cx-w,y,w*2,1); 
                if(isL) { ctx.fillStyle = lineCol; ctx.fillRect(cx-(w*0.02),y,w*0.04,1); } 
            }

            const segObj = track[sI];
            const kerbCol = isC ? tColors.kerb2 : tColors.kerb1;
            const edgeW = Math.max(1, w * 0.03);
            if (segObj && segObj.kerbL) {
                ctx.fillStyle = kerbCol;
                ctx.fillRect(cx - w * 1.12, y, w * 0.12 + 1, 1);
            } else {
                ctx.fillStyle = lineCol;
                ctx.fillRect(cx - w - edgeW, y, edgeW, 1);
            }
            if (segObj && segObj.kerbR) {
                ctx.fillStyle = kerbCol;
                ctx.fillRect(cx + w - 1, y, w * 0.12 + 1, 1);
            } else {
                ctx.fillStyle = lineCol;
                ctx.fillRect(cx + w, y, edgeW, 1);
            }
        }
        
        let pWRender = 0;
        if (typeof tLen !== 'undefined') {
            // FIX STUTTERING PITS: Usar posición interpolada para el asfalto de boxes
            let absZ = (window.iTrackPos + z) % tLen;
            if (absZ > tLen - 300 && absZ <= tLen - 250) pWRender = (absZ - (tLen - 300)) / 50;
            else if (absZ > tLen - 250 || absZ < 250) pWRender = 1.0;
            else if (absZ >= 250 && absZ < 300) pWRender = 1.0 - (absZ - 250) / 50;
        }
        
        if (pWRender > 0) {
            let pitWidthPx = w * 1.3 * pWRender;
            ctx.fillStyle = pitRoadCol; ctx.fillRect(cx + w, y, pitWidthPx, 1);
            ctx.fillStyle = lineCol; ctx.fillRect(cx + w, y, w*0.03, 1);
            ctx.fillStyle = pitWallCol; ctx.fillRect(cx + w + pitWidthPx, y, w*0.1, 1);
        }
        
                if (!finishProjected && iFinishPlayerZ <= z) {
            let pSprR = 1500 / Math.max(0.1, iFinishPlayerZ);
            let pSprW = pSprR * 2.5 * sC;
            finishScreenX = cx + (window.iPlayerX * pSprW * 0.004);
            finishProjected = true;
        }

        while (nextAiIdx < aCount && window._aPool[nextAiIdx].dist <= z) {
            let aiDist = window._aPool[nextAiIdx].dist;
            let ai = window._aPool[nextAiIdx].ai;
            
            if (aiDist >= pZ && vCount < 1000) {
                let sprR = 1500 / Math.max(0.1, aiDist); 
            let sprY = hY + sprR * sC;
            let sprW = sprR * 2.5 * sC;
            let aiScreenX = cx + ((ai.iPlayerX || ai.playerX) * sprW * 0.004);
                let aiW = sprW * 0.48; 
                let aiH = aiW * 0.50;  
                
                let slot = window._vPool[vCount++];
                slot.x = aiScreenX - aiW/2; slot.y = sprY - aiH; slot.w = aiW; slot.h = aiH; 
                slot.z = aiDist; slot.id = ai.id; slot.r = ai.spriteRow; slot.c = ai.spriteCol;
            }
            nextAiIdx++;
        }
        pZ=z; 
    }
    
    for (let i = 1; i < vCount; i++) {
        let key = window._vPool[i];
        let j = i - 1;
        while (j >= 0 && window._vPool[j].z < key.z) {
            window._vPool[j + 1] = window._vPool[j];
            j = j - 1;
        }
        window._vPool[j + 1] = key;
    }
    
       const drawAiCar = (v) => {
        if (typeof spOpponent !== 'undefined' && spOpponent.complete && spOpponent.naturalWidth > 0) {
            let frameW = spOpponent.naturalWidth / 5;
            let frameH = spOpponent.naturalHeight / 3;
            
            let sx = (v.c * frameW) + 1.5;
            let sy = (v.r * frameH) + 1.5;
            let sWidth = frameW - 3;
            let sHeight = frameH - 3;
            
            ctx.drawImage(spOpponent, sx, sy, sWidth, sHeight, Math.floor(v.x), Math.floor(v.y), Math.max(1, Math.ceil(v.w)), Math.max(1, Math.ceil(v.h)));

            if (v.z < 180 && v.w >= 28) {
                const aiRef = aiOpponents[v.id];
                if (aiRef) {
                    if (aiRef.flameTimer > 0) {
                        const flProg = Math.min(1, aiRef.flameTimer / 0.12);
                        const flY = v.y + v.h * 0.72;
                        const flOff = v.w * 0.08;
                        const flCx = v.x + v.w * 0.5;
                        for (let side = -1; side <= 1; side += 2) {
                            const flR = v.w * (0.042 + Math.random() * 0.022) * (0.45 + 0.55 * flProg);
                            const fxP = flCx + side * flOff + (Math.random() - 0.5) * (v.w * 0.02);
                            const fyP = flY + (Math.random() - 0.5) * (v.h * 0.03);
                            ctx.fillStyle = '#ff5500';
                            ctx.beginPath();
                            ctx.arc(fxP, fyP, flR, 0, Math.PI * 2);
                            ctx.fill();
                            ctx.fillStyle = '#ffcc00';
                            ctx.beginPath();
                            ctx.arc(fxP, fyP, flR * 0.55, 0, Math.PI * 2);
                            ctx.fill();
                        }
                    }
                    if (aiRef.sparks && aiRef.sparks.length > 0) {
                        const spBaseY = v.y + v.h * 0.96;
                        const spCx = v.x + v.w * 0.5;
                        const spSize = Math.max(1, Math.round(v.w * 0.018));
                        ctx.fillStyle = '#ffea00';
                        for (let sp = 0; sp < aiRef.sparks.length; sp++) {
                            const p = aiRef.sparks[sp];
                            const px = Math.floor(spCx + p.rx * v.w);
                            const py = Math.floor(spBaseY + p.ry * v.h);
                            ctx.fillRect(px, py, spSize, spSize);
                        }
                    }
                }
            }
        } else {
            ctx.fillStyle = '#ff0000';
            ctx.fillRect(v.x, v.y, v.w, v.h);
        }
    };

    const drawPlayerCar = (px, py, pScale) => {
        if (typeof spC === 'undefined' || !spC.complete || typeof spL === 'undefined' || !spL.complete || typeof spR === 'undefined' || !spR.complete) return;
        if (pScale <= 0.015) return;
        ctx.save(); 
        ctx.translate(px, py); 
        ctx.scale(cS * pScale, cS * pScale); 
        let aS=spC; 
        if(wheelSteer<-0.1) aS=spL; else if(wheelSteer>0.1) aS=spR; 
        let drawSpr = aS;
        if (window._isFirefox && aS.complete && aS.naturalWidth > 0) {
            if (aS._bmpSrc !== aS.src) {
                const off = document.createElement('canvas');
                off.width = 1000;
                off.height = 600;
                off.getContext('2d').drawImage(aS, 0, 0, 1000, 600);
                aS._bmp = off;
                aS._bmpSrc = aS.src;
            }
            drawSpr = aS._bmp;
        }
        ctx.drawImage(drawSpr,-210,-126,420,252);
        
        ctx.save(); 
        ctx.scale(420/500,252/300); 
        ctx.translate(-250,-150); 
        let kmh=Math.floor(speed*3.6), strb=kmh<5?0.04:((Math.floor(frameCount/Math.max(2,Math.floor(15-(13*Math.min(1.0,kmh/200)))))%2===0)?0.16:0.04);
        ctx.fillStyle=`rgba(255,255,255,${strb})`; 
        ctx.beginPath(); 
        if(ctx.roundRect){ctx.roundRect(18,130,97,15,[14,14,0,0]); ctx.roundRect(385,130,97,15,[14,14,0,0]);}else{ctx.rect(18,130,97,15); ctx.rect(385,130,97,15);} 
        ctx.fill(); 
        ctx.restore(); 
        
        ctx.restore();
    };

    let isQualy = typeof isQualifyingMode !== 'undefined' ? isQualifyingMode : false;
    if (isRaceFinished && !isQualy) {
        let pScale = COLLISION.rearOffsetZ / Math.max(COLLISION.rearOffsetZ, iFinishPlayerZ);
        let pY = hY + (cY - hY) * pScale;
        for (let i = 0; i < vCount; i++) {
            if (window._vPool[i].z >= iFinishPlayerZ) drawAiCar(window._vPool[i]);
        }
        drawPlayerCar(finishScreenX, pY, pScale);
        for (let i = 0; i < vCount; i++) {
            if (window._vPool[i].z < iFinishPlayerZ) drawAiCar(window._vPool[i]);
        }
    } else {
        for (let i = 0; i < vCount; i++) drawAiCar(window._vPool[i]);
        drawPlayerCar(canvas.width / 2, cY, 1.0);
    }

    if (!window._boardSpriteCache) window._boardSpriteCache = {};
    if (bCount > 0) {
        const prevSmooth = ctx.imageSmoothingEnabled;
        ctx.imageSmoothingEnabled = true;
        ctx.imageSmoothingQuality = 'high';

        for(let i=bCount-1; i>=0; i--) {
            let b = window._bPool[i];
            if (b.y >= canvas.height - 3) continue; 
            
            let key = String(b.val);
            let spr = window._boardSpriteCache[key];
            if (!spr) {
                spr = document.createElement('canvas');
                spr.width = 360;
                spr.height = 200;
                let sCtx = spr.getContext('2d');
                sCtx.fillStyle = '#ffffff';
                sCtx.fillRect(0, 0, 360, 200);
                sCtx.fillStyle = '#000000';
                sCtx.textAlign = 'center';
                sCtx.textBaseline = 'middle';
                sCtx.font = 'bold 120px sans-serif';
                sCtx.fillText(key, 180, 100);
                window._boardSpriteCache[key] = spr;
            }

            let scale = b.w/100, bw = 45*scale, bh = 25*scale, bX = b.dir === -1 ? (b.cx - b.w - bw*1.3) : (b.cx + b.w + bw*0.3);
            ctx.drawImage(spr, Math.floor(bX), Math.floor(b.y - bh), Math.max(1, Math.ceil(bw)), Math.max(1, Math.ceil(bh)));
        }

        ctx.imageSmoothingEnabled = prevSmooth;
    }

    
    if (isInPits) {
        const isEsCv = (typeof userLang !== 'undefined' && userLang === 'es');
        ctx.fillStyle = '#fc0';
        ctx.font = `bold ${Math.round(24*sC)}px monospace`;
        ctx.textAlign = 'center';
        ctx.fillText(`${isEsCv ? 'BOXES' : 'PIT STOP'}: ${Math.floor(tireHealth)}%`, canvas.width/2, 100*sC);
        ctx.textAlign = 'left';
    }

    if (window.startSeqState < 6) {
        let boxW = 160 * sC, boxH = 40 * sC, startX = (canvas.width / 2) - (boxW / 2), startY = 40 * sC;
        ctx.fillStyle = '#111';
        ctx.beginPath();
        if(ctx.roundRect) { ctx.roundRect(startX, startY, boxW, boxH, 5); } else { ctx.rect(startX, startY, boxW, boxH); }
        ctx.fill();
        ctx.strokeStyle = '#333'; ctx.lineWidth = 2; ctx.stroke();
        
        for(let i=0; i<5; i++) {
            ctx.beginPath();
            ctx.arc(startX + 20*sC + i*30*sC, startY + 20*sC, 10*sC, 0, Math.PI*2);
            ctx.fillStyle = (window.startSeqState > i && window.startSeqState <= 5) ? '#ff0000' : '#222';
            ctx.fill();
            ctx.strokeStyle = '#000'; ctx.lineWidth = 2; ctx.stroke();
        }
    }

    for(let i=0; i<mFl; i++) { let f=flP[i]; if(f.a) { ctx.fillStyle=Math.random()>0.5?'#ff5500':'#ffcc00'; ctx.beginPath(); ctx.arc(f.x,f.y,f.r,0,Math.PI*2); ctx.fill(); } }
    for(let i=0; i<mSp; i++) { let s=spP[i]; if(s.a) { ctx.fillStyle='#ffea00'; ctx.fillRect(s.x,s.y,2.5*sC,2.5*sC); } }
    
       ctx.textAlign='center'; ctx.font=`bold ${Math.round(24*sC)}px monospace`;
    if (isRaceFinished && !isQualy) { 
 
        ctx.save();
        let flagW = 120 * sC, flagH = 80 * sC;
        let sX = (canvas.width / 2) - (flagW / 2);
        let sY = 40 * sC;
        
        for (let fy = 0; fy < 4; fy++) {
            for (let fx = 0; fx < 6; fx++) {
                ctx.fillStyle = (fx + fy) % 2 === 0 ? '#ffffff' : '#000000';
                ctx.fillRect(sX + fx * (flagW / 6), sY + fy * (flagH / 4), flagW / 6, flagH / 4);
            }
        }
        ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 2; ctx.strokeRect(sX, sY, flagW, flagH);
        ctx.restore();
        
        let fadeAlpha = Math.min(1.0, raceFinishTimer / 3.0);
        ctx.fillStyle = `rgba(0, 0, 0, ${fadeAlpha})`;
        ctx.fillRect(0, 0, canvas.width, canvas.height);
    } 
    else if (currentLap === totalLaps && !isQualy) { 
        const isEsL = (typeof userLang !== 'undefined' && userLang === 'es');
        ctx.fillStyle=`#fc0`; 
        ctx.fillText(isEsL ? 'ÚLTIMA VUELTA' : 'FINAL LAP', canvas.width/2, 80*sC); 
    }
    else if (isQualy && !isRaceFinished) {
        const isEsL = (typeof userLang !== 'undefined' && userLang === 'es');
        if (currentLap === 1) {
            ctx.fillStyle = '#fc0';
            ctx.fillText(isEsL ? 'VUELTA DE CALENTAMIENTO' : 'WARM UP LAP', canvas.width / 2, 80 * sC);
        } else if (currentLap === 2 && lapTime < 3.0) {
            ctx.fillStyle = '#00ff00';
            ctx.fillText(isEsL ? 'VUELTA DE CLASIFICACIÓN' : 'QUALIFYING LAP', canvas.width / 2, 80 * sC);
        }
    }
    ctx.textAlign='left';
    
    if (frameCount % 3 === 0) {
        renMM(mmExt);
    }
}

const spOpponent = new Image();
spOpponent.src = 'cars/opponents.png';

let isRun=false, lTime=0, acc=0, loopActive=false;
let raceFinishTimer = 0; 
let raceResultsShown = false;
let finishPlayerZ = 6.5;
let finishPlayerSpeed = 0;


function loop(cT) {
    if(!isRun) {
        loopActive = false;
        window._hudFadeTriggered = false;
        window._hudAudioFadePending = false;
        return;
    }

    if (typeof segL === 'undefined' || typeof track === 'undefined' || track.length === 0) { requestAnimationFrame(loop); return; }
    
    if(!lTime) lTime=cT; let fT=(cT-lTime)/1000; lTime=cT;
    pollGamepad();
    if(isPaused) { 
        if(!wasPaused) { 
            render();
            let sC=canvas.height/BH; 
            ctx.fillStyle='rgba(0,0,0,0.6)'; ctx.fillRect(0,0,canvas.width,canvas.height); 
            ctx.fillStyle='#fc0'; ctx.font=`bold ${Math.round(40*sC)}px monospace`; ctx.textAlign='center'; 
            ctx.fillText((typeof userLang !== 'undefined' && userLang === 'es') ? 'PAUSADO' : 'PAUSED',canvas.width/2,canvas.height/2); ctx.textAlign='left'; 
            wasPaused=true; 
        } 
        requestAnimationFrame(loop); return; 
    }
    wasPaused=false; 
    if(fT>0.10) fT=0.10; acc+=fT; 
    
    while(acc>=dt) { 
        // FIX STUTTERING ABSOLUTO: El historial SOLO debe guardarse justo antes de que 
        // la física avance un tick. Si no hay avance, se conserva el margen para interpolar.
               window.prevTrackPos = typeof trackPos !== 'undefined' ? trackPos : 0;
        window.prevPlayerX = typeof playerX !== 'undefined' ? playerX : 0;
        window.prevCameraYaw = typeof cameraYaw !== 'undefined' ? cameraYaw : 0;
        window.prevFinishPlayerZ = finishPlayerZ;
        if (typeof aiOpponents !== 'undefined') {
            if (!window.prevAi) window.prevAi = [];
            for(let i=0; i<aiOpponents.length; i++) {
                if(!window.prevAi[i]) window.prevAi[i] = { t: 0, x: 0 };
                window.prevAi[i].t = aiOpponents[i].trackPos;
                window.prevAi[i].x = aiOpponents[i].playerX;
            }
        }
        
        uPhys(); 
        acc-=dt; 
    } 

    if (window._frameAudioUI && window._frameAudioUI.dirty) {
        const stUI = window._frameAudioUI;
        updateAudio(stUI.thr, stUI.hld, stUI.kmh, stUI.off, stUI.sld, stUI.spd, stUI.gear);
        updateUI(stUI.kmh);
        stUI.dirty = false;
    }

    // 2. Calcular Alpha (fracción de tiempo residual hacia el siguiente cuadro)
    window.renderAlpha = acc / dt;

    let qCheck = typeof isQualifyingMode !== 'undefined' ? isQualifyingMode : false;
    
    if (isRaceFinished && !qCheck && !raceResultsShown) {
        raceFinishTimer += fT;
        
               if (typeof masterGain !== 'undefined' && masterGain && typeof audioCtx !== 'undefined' && audioCtx) {
            masterGain.gain.setTargetAtTime(0, audioCtx.currentTime, 1.0);
        }
        
        if (typeof speed !== 'undefined' && speed > 0) {
            speed -= 150 * fT; 
            if (speed < 0) speed = 0;
        }
        
        if (raceFinishTimer > 2.2) {
            raceResultsShown = true;
            if (typeof window.triggerRaceEndFlow === 'function') {
                window.triggerRaceEndFlow();
            } else if (typeof window.showRaceResultsTable === 'function') {
                window.showRaceResultsTable();
            } else if (typeof salirDeCarreraBase === 'function') {
                salirDeCarreraBase();
            }
        }
    } else if (!isRaceFinished) {
        raceFinishTimer = 0;
        raceResultsShown = false;
    }

    render(); 
    requestAnimationFrame(loop);
}

if(typeof genSp === 'function') genSp(); 
if(typeof spC !== 'undefined' && spC.complete) {
    isRun = true;
    if (!loopActive) { loopActive = true; lTime = performance.now(); requestAnimationFrame(loop); }
} else if (typeof spC !== 'undefined') {
    spC.onload = () => {
        isRun = true;
        if (!loopActive) { loopActive = true; lTime = performance.now(); requestAnimationFrame(loop); }
    };
}
triggerSafeZonesUpdate();
