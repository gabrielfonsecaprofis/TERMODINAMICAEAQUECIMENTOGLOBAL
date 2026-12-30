/* ==========================================================================
   TERMOPRÁXIS RPG — MOTOR PRINCIPAL DO JOGO (rpg-engine.js)
   Expõe: window.RPG_ENGINE (sem ES Modules — compatível com GitHub Pages e file://)
   Integra: rpg.html, rpg-style.css, RPG_SPRITES, RPG_MAPS, RPG_STORY_1, RPG_STORY_2
   Inclui todas as correções da Auditoria Final (Etapa 7).
   ========================================================================== */
(function (global) {
    'use strict';

    const SAVE_KEY = 'termopraxis_rpg_v1';
    const LOGICAL_W = 240;
    const LOGICAL_H = 160;
    const WORLD_ZOOM = 2;

    const TILE_IR_DEFAULTS = {
        school_floor:     { name: 'Piso da Sala 3º B', temp: '30,6 °C', albedo: '0,42', note: 'Piso interno aquecido pela irradiação que desce do telhado escuro de fibrocimento.' },
        school_floor_sun: { name: 'Piso sob Sol Direto', temp: '38,4 °C', albedo: '0,40', note: 'A radiação solar visível atravessa a janela e aquece diretamente o piso e as carteiras.' },
        school_wall:      { name: 'Parede da Escola', temp: '32,2 °C', albedo: '0,62', note: 'Alvenaria clara reflete boa parte da luz solar, mas transfere calor lentamente por condução.' },
        school_window:    { name: 'Janela da Sala', temp: '35,8 °C', albedo: '0,15 (transmite luz)', note: 'Abrir janelas em lados opostos cria ventilação cruzada (convecção natural).' },
        courtyard:        { name: 'Pátio Cimentado', temp: '43,5 °C', albedo: '0,28', note: 'Cimento exposto ao sol sem árvores acumula calor sensível e irradia infravermelho.' },
        grass:            { name: 'Gramado da Escola', temp: '28,1 °C', albedo: '0,20 + Evaporação', note: 'Solo permeável com vegetação permanece muito mais ameno que concreto ou asfalto.' },
        roof_dark:        { name: 'Telhado de Fibrocimento', temp: '54,8 °C', albedo: '0,25', note: 'Baixo albedo: absorve ~75% da radiação solar e irradia calor para dentro das salas.' },
        roof_white:       { name: 'Telhado Branco Reflexivo', temp: '35,4 °C', albedo: '0,75', note: 'Alto albedo: reflete ~75% da luz solar, derrubando a temperatura superficial do telhado!' },
        asphalt:          { name: 'Asfalto Sombreado', temp: '34,6 °C', albedo: '0,08 (protegido)', note: 'Mesmo sendo escuro, o sombreamento das árvores bloqueia a incidência direta de sol.' },
        asphalt_hot:      { name: 'Asfalto Escuro ao Sol', temp: '56,2 °C', albedo: '0,08', note: 'Ilha de Calor: absorve ~92% da energia solar e continua irradiando infravermelho até à noite!' },
        asphalt_line:     { name: 'Faixa no Asfalto', temp: '48,0 °C', albedo: '0,35 (faixa)', note: 'A tinta amarela reflete mais luz que o asfalto preto logo ao lado.' },
        sidewalk:         { name: 'Calçada da Avenida', temp: '46,8 °C', albedo: '0,30', note: 'Calçadas sem árvores e impermeáveis elevam a sensação térmica dos pedestres.' },
        park_grass:       { name: 'Praça Arborizada', temp: '27,6 °C', albedo: '0,16 + Evapotransp.', note: 'Vegetação direciona energia solar para calor latente (Q = m · Lᵥ), refrescando o ar.' },
        dirt_lot:         { name: 'Terreno Exposto', temp: '45,1 °C', albedo: '0,22', note: 'Solo seco e sem cobertura vegetal aquece rápido sob radiação solar direta.' },
        burnt_ground:     { name: 'Solo Queimado (Fuligem)', temp: '52,9 °C', albedo: '0,06', note: 'A fuligem escura derruba o albedo e acelera ainda mais o aquecimento local.' },
        serra_grass:      { name: 'Vegetação da Serra', temp: '24,9 °C', albedo: '0,18', note: 'Altitude e cobertura vegetal preservada mantêm o microclima mais fresco.' },
        serra_path:       { name: 'Trilha da Serra', temp: '33,4 °C', albedo: '0,26', note: 'Trilha de terra batida entre o Observatório e o rio.' },
        riparian_grass:   { name: 'Mata Ciliar', temp: '23,8 °C', albedo: '0,15 + Umidade', note: 'Protege as nascentes, infiltra chuva e alimenta os Rios Voadores.' },
        river_low:        { name: 'Leito de Rio Baixo', temp: '26,4 °C', albedo: '0,14', note: 'Nível reduzido por seca e perda de mata ciliar; água mais quente retém menos gases (Lei de Henry).' },
        river_full:       { name: 'Rio Recuperado', temp: '21,5 °C', albedo: '0,06 (água)', note: 'Alto calor específico da água (c = 4.186 J/kg·K) ajuda a estabilizar a temperatura da serra.' },
        bridge:           { name: 'Ponte de Madeira', temp: '31,0 °C', albedo: '0,34', note: 'Madeira tem baixa condutividade térmica comparada a estruturas metálicas.' },
        obs_floor:        { name: 'Pátio do Observatório', temp: '28,8 °C', albedo: '0,52', note: 'Piso claro escolhido para reduzir interferência térmica nos sensores meteorológicos.' },
        plaza_tile:       { name: 'Praça da Câmara', temp: '41,2 °C', albedo: '0,36', note: 'Espaço cívico central onde ciência e decisões políticas se encontram.' },
        chamber_floor:    { name: 'Plenário da Câmara', temp: '28,4 °C', albedo: '0,45', note: 'Ambiente da Audiência Pública sobre Clima, Energia e Orçamento Municipal.' },
        chamber_carpet:   { name: 'Tapete do Plenário', temp: '28,0 °C', albedo: '0,22', note: 'Corredor central que leva à tribuna do Vereador Marcos.' },
        plant_floor:      { name: 'Pátio da Usina', temp: '49,5 °C', albedo: '0,18', note: 'Calor residual da usina e dos transformadores eleva a temperatura de todo o pátio.' }
    };

    const DECISION_REQUIRED_REFLECTION = {
        dlg_f1_decision: 'ref_f1_school_intervention',
        dlg_f2_decision: 'ref_f2_mitigation_adapt',
        dlg_f3_decision: 'ref_f3_ozone_vs_ghg',
        dlg_f4_decision: 'ref_f4_civic_policy'
    };

    const CLEARED_BOSS_REPLIES = {
        dlg_f1_diretor_boss: {
            flag: 'f1_boss_cleared',
            reply: {
                speaker: 'Direção da Escola',
                spriteId: 'diretor',
                mood: 'neutral',
                text: 'A decisão da escola já foi encaminhada! Siga pelo portão leste (seta verde à direita do pátio) para avançar à Fase 2.'
            }
        },
        dlg_f3_locutor_boss: {
            flag: 'f3_boss_cleared',
            reply: {
                speaker: 'Locutor do Rádio',
                spriteId: 'locutor',
                mood: 'neutral',
                text: 'O debate na rádio comunitária já foi encerrado e o destino da Serra definido. Siga pela trilha sudeste rumo à Câmara Municipal!'
            }
        },
        dlg_f4_marcos_boss: {
            flag: 'f4_boss_cleared',
            reply: {
                speaker: 'Vereador Marcos',
                spriteId: 'marcos',
                mood: 'neutral',
                text: 'A votação da Audiência Pública já foi concluída.'
            }
        }
    };

    // =========================================================================
    // 1. SINTETIZADOR DE ÁUDIO 8-BIT LEVE (WEB AUDIO API)
    // =========================================================================
    const SFX = {
        enabled: true,
        ctx: null,
        lastStepAt: 0,
        lastBlipAt: 0,

        ensureCtx: function () {
            if (!this.enabled) return null;
            try {
                if (!this.ctx) {
                    const AC = global.AudioContext || global.webkitAudioContext;
                    if (!AC) return null;
                    this.ctx = new AC();
                }
                if (this.ctx.state === 'suspended') {
                    this.ctx.resume().catch(function () {});
                }
                return this.ctx;
            } catch (e) {
                return null;
            }
        },

        tone: function (freq, duration, type, volume, slideTo) {
            const ctx = this.ensureCtx();
            if (!ctx) return;
            try {
                const now = ctx.currentTime;
                const osc = ctx.createOscillator();
                const gain = ctx.createGain();
                osc.type = type || 'square';
                osc.frequency.setValueAtTime(freq, now);
                if (slideTo) {
                    osc.frequency.exponentialRampToValueAtTime(Math.max(40, slideTo), now + duration);
                }
                gain.gain.setValueAtTime(volume || 0.05, now);
                gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
                osc.connect(gain);
                gain.connect(ctx.destination);
                osc.start(now);
                osc.stop(now + duration + 0.02);
            } catch (e) {}
        },

        play: function (kind) {
            if (!this.enabled) return;
            const nowMs = performance.now();
            switch (kind) {
                case 'step':
                    if (nowMs - this.lastStepAt < 210) return;
                    this.lastStepAt = nowMs;
                    this.tone(135, 0.04, 'triangle', 0.03, 95);
                    break;
                case 'blip':
                    if (nowMs - this.lastBlipAt < 45) return;
                    this.lastBlipAt = nowMs;
                    this.tone(520 + Math.random() * 90, 0.03, 'square', 0.022);
                    break;
                case 'select':
                    this.tone(620, 0.06, 'square', 0.045, 780);
                    break;
                case 'scan':
                    this.tone(880, 0.14, 'sine', 0.05, 1320);
                    break;
                case 'success':
                    this.tone(523, 0.09, 'square', 0.05);
                    setTimeout(() => this.tone(659, 0.09, 'square', 0.05), 85);
                    setTimeout(() => this.tone(784, 0.14, 'square', 0.05), 170);
                    break;
                case 'warn':
                    this.tone(240, 0.12, 'sawtooth', 0.05, 170);
                    break;
                case 'hit':
                    this.tone(160, 0.13, 'sawtooth', 0.065, 75);
                    break;
                case 'pickup':
                    this.tone(740, 0.07, 'triangle', 0.05, 1040);
                    break;
                case 'portal':
                    this.tone(330, 0.10, 'triangle', 0.05, 660);
                    setTimeout(() => this.tone(660, 0.14, 'triangle', 0.05, 990), 90);
                    break;
                case 'victory':
                    [523, 659, 784, 1046].forEach((f, i) => {
                        setTimeout(() => this.tone(f, 0.14, 'square', 0.05), i * 110);
                    });
                    break;
                default:
                    break;
            }
        }
    };

    // =========================================================================
    // 2. ESTADO CENTRAL DA PARTIDA E VARIÁVEIS DE RUNTIME
    // =========================================================================
    let state = null;
    let selectedTitleChar = 'lia';

    const runtime = {
        tick: 0,
        rafId: null,
        lastTime: 0,
        keys: {},
        touchDir: null,
        arenaTouchDir: null,
        camX: 0,
        camY: 0,
        nearbyTarget: null,
        portalCooldown: 0,
        irBeamTimer: 0,
        irBeamTarget: null,
        irHudTimeout: null,
        cachedMapId: null,
        cachedMutations: null,
        dialogue: {
            active: false,
            obj: null,
            lines: [],
            lineIdx: 0,
            charIdx: 0,
            typing: false,
            showingChoices: false,
            showingReply: false,
            pendingReply: null,
            pendingOnEnd: null,
            lastTypeAt: 0
        },
        reflection: {
            active: false,
            obj: null,
            selectedOption: null,
            callback: null
        },
        encounter: {
            active: false,
            obj: null,
            stability: 15,
            tension: 60,
            turnCount: 0,
            forceCount: 0,
            arenaSpeedMult: 1.0,
            arenaCalmFactor: 1.0,
            inArena: false,
            arenaTimeLeft: 0,
            arenaSpawnAcc: 0,
            arenaInvuln: 0,
            arenaHits: 0,
            arenaPickups: 0,
            heart: { x: 110, y: 80 },
            projectiles: [],
            usedAllyQuoteIdx: 0,
            busy: false
        }
    };

    function createFreshState(charId, studentName, studentClass) {
        const ch = global.RPG_STORY_1.getCharacter(charId);
        const startMap = global.RPG_MAPS.getMap('fase1_escola');
        const m = Object.assign({}, ch.initialMetrics);

        return {
            version: 1,
            studentName: (studentName || '').trim() || 'Estudante / Equipe',
            studentClass: (studentClass || '').trim() || 'Ensino Médio',
            characterId: ch.id,
            mapId: 'fase1_escola',
            mode: 'explore',
            player: {
                x: startMap.spawn.x,
                y: startMap.spawn.y,
                px: startMap.spawn.x * 16,
                py: startMap.spawn.y * 16,
                dir: startMap.spawn.dir || 'up',
                frame: 0,
                animAcc: 0,
                moving: false
            },
            metrics: m,
            route: {
                praxis: 0,
                paliative: 0,
                hardline: 0
            },
            npcStatus: {
                davi: 'neutral',
                maya: 'neutral',
                rosa: 'neutral',
                jorge: 'neutral',
                elena: 'neutral',
                marcos: 'neutral'
            },
            flags: {},
            allies: [],
            travessias: {
                albedo: [],
                calor_latente: [],
                equilibrio_radiativo: [],
                justica_climatica: []
            },
            misconceptionsSolved: [],
            scannedTargets: [],
            irScansCount: 0,
            decisionLog: [],
            studentReflection: '',
            endingData: null,
            savedAt: new Date().toLocaleString('pt-BR')
        };
    }

    function $(id) {
        return document.getElementById(id);
    }

    function escapeHTML(str) {
        return String(str || '')
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#39;');
    }

    function fmtNum(val, dec) {
        return Number(val).toFixed(dec).replace('.', ',');
    }

    function showToast(msg, variant) {
        const box = $('toast-container');
        if (!box) return;
        const el = document.createElement('div');
        el.className = 'toast-item' + (variant ? ' ' + variant : '');
        el.textContent = msg;
        box.appendChild(el);
        setTimeout(() => {
            el.style.opacity = '0';
            el.style.transition = 'opacity 0.25s ease';
            setTimeout(() => el.remove(), 260);
        }, 3000);
    }

    function showScreen(screenId) {
        ['screen-title', 'screen-game', 'screen-encounter', 'screen-ending'].forEach(id => {
            const el = $(id);
            if (el) el.classList.toggle('active', id === screenId);
        });
    }

    function getDialogueById(id) {
        return global.RPG_STORY_1.getDialogue(id) || global.RPG_STORY_2.getDialogue(id) || null;
    }

    function getReflectionById(id) {
        return global.RPG_STORY_1.getReflection(id) || global.RPG_STORY_2.getReflection(id) || null;
    }

    function getEncounterById(id) {
        return global.RPG_STORY_1.getEncounter(id) || global.RPG_STORY_2.getEncounter(id) || null;
    }

    function getPhaseMeta(mapId) {
        return (global.RPG_STORY_1.PHASES && global.RPG_STORY_1.PHASES[mapId]) ||
               (global.RPG_STORY_2.PHASES && global.RPG_STORY_2.PHASES[mapId]) || null;
    }

    // =========================================================================
    // 4. SALVAMENTO EM LOCALSTORAGE
    // =========================================================================
    function saveGame(silent) {
        if (!state) return;
        try {
            state.savedAt = new Date().toLocaleString('pt-BR');
            localStorage.setItem(SAVE_KEY, JSON.stringify(state));
            if (!silent) {
                SFX.play('select');
                showToast('Progresso salvo no navegador!');
            }
        } catch (e) {
            if (!silent) showToast('Não foi possível gravar o save local.', 'warn');
        }
    }

    function readRawSave() {
        try {
            const raw = localStorage.getItem(SAVE_KEY);
            if (!raw) return null;
            const parsed = JSON.parse(raw);
            if (parsed && parsed.characterId && parsed.metrics && parsed.mapId) {
                return parsed;
            }
        } catch (e) {
            return null;
        }
        return null;
    }

    function loadSave() {
        const saved = readRawSave();
        if (!saved) {
            showToast('Nenhuma partida salva encontrada.', 'warn');
            return false;
        }
        state = saved;
        if (!state.route) state.route = { praxis: 0, paliative: 0, hardline: 0 };
        if (!state.npcStatus) state.npcStatus = {};
        if (!state.scannedTargets) state.scannedTargets = [];
        if (!state.misconceptionsSolved) state.misconceptionsSolved = [];
        if (!state.decisionLog) state.decisionLog = [];
        if (state.mode === 'ending' && state.endingData) {
            openDossier();
            return true;
        }
        state.mode = 'explore';
        enterExploreMode();
        SFX.play('portal');
        showToast(`Partida de ${state.studentName} retomada!`);
        return true;
    }

    function resetGame() {
        try {
            localStorage.removeItem(SAVE_KEY);
        } catch (e) {}
        state = null;
        closeJournalModal();
        refreshTitleSaveBanner();
        showScreen('screen-title');
        showToast('Save apagado. Pronto para iniciar nova jornada!', 'warn');
    }

    function refreshTitleSaveBanner() {
        const saved = readRawSave();
        const box = $('continue-save-box');
        const meta = $('save-meta-info');
        if (!box || !meta) return;
        if (saved) {
            const ch = global.RPG_STORY_1.getCharacter(saved.characterId);
            const map = global.RPG_MAPS.getMap(saved.mapId);
            meta.textContent = `${saved.studentName} • ${ch.name} • ${map ? map.name : 'Em curso'}`;
            box.classList.remove('hidden');
        } else {
            box.classList.add('hidden');
        }
    }

    // =========================================================================
    // 5. MOTOR FÍSICO ACOPLADO, FLAGS, ALIADOS E TRAVESSIAS TFC
    // =========================================================================
    function setFlag(key, val) {
        if (!state) return;
        const nextVal = (val === undefined) ? true : val;
        state.flags[key] = nextVal;

        if (key.indexOf('ally_') === 0 && nextVal) {
            const allyId = key.replace('ally_', '');
            if (state.allies.indexOf(allyId) === -1) {
                state.allies.push(allyId);
                const ally = global.RPG_STORY_2.getAlly(allyId);
                if (ally) {
                    showToast(`🤝 Aliado recrutado: ${ally.name}!`);
                }
            }
            if (state.characterId === 'caua' && state.allies.length >= 4) {
                state.flags.caua_full_coalition = true;
            }
        }

        if (state.characterId === 'taina' && state.flags.f1_roof_white && state.flags.f2_trees_planted && state.flags.f4_solar_grid_built) {
            state.flags.taina_eco_upgrades = true;
        }

        refreshMapMutations();
        updateHUD();
    }

    function hasFlag(key) {
        return !!(state && state.flags && state.flags[key]);
    }

    function applyNpcStatusMap(statusObj) {
        if (!state || !statusObj) return;
        Object.keys(statusObj).forEach(npcId => {
            const st = statusObj[npcId];
            state.npcStatus[npcId] = st;
            if (st === 'ally') {
                setFlag('ally_' + npcId, true);
            } else if (st === 'resentful') {
                state.flags['ally_' + npcId] = false;
                const idx = state.allies.indexOf(npcId);
                if (idx !== -1) state.allies.splice(idx, 1);
            }
        });
    }

    function recordTravessia(conceptId, miniCaseId) {
        if (!state || !conceptId || !miniCaseId) return;
        if (!state.travessias[conceptId]) state.travessias[conceptId] = [];
        if (state.travessias[conceptId].indexOf(miniCaseId) === -1) {
            state.travessias[conceptId].push(miniCaseId);
            const tDef = global.RPG_STORY_1.TRAVESSIAS[conceptId];
            if (tDef && state.travessias[conceptId].length >= tDef.miniCases.length) {
                state.flags[tDef.flagComplete] = true;
                showToast(`🧭 Travessia TFC concluída: ${tDef.title}!`);
                SFX.play('success');
            }
        }
    }

    function recordDecision(entry) {
        if (!state) return;
        const map = global.RPG_MAPS.getMap(state.mapId);
        state.decisionLog.push({
            phase: map ? map.phase : 1,
            phaseName: map ? map.name : 'Território',
            title: entry.title || 'Decisão registrada',
            choice: entry.choice || '',
            route: entry.route || 'praxis',
            note: entry.note || '',
            metricsSnapshot: `Clima ${fmtNum(state.metrics.tempGlobal, 1)}°C | Corpo ${fmtNum(state.metrics.tempBody, 1)}°C | Água ${Math.round(state.metrics.reserve)}% | Caixa R$${Math.round(state.metrics.budget)}B | Coesão ${Math.round(state.metrics.cohesion)}%`
        });
    }

    function applyMetrics(deltas, label, options) {
        if (!state || !deltas) return;
        const opts = options || {};
        const ch = global.RPG_STORY_1.getCharacter(state.characterId);
        const mod = ch.modifiers || {};
        const m = state.metrics;

        if (typeof deltas.budget === 'number') {
            let bDelta = deltas.budget;
            if (bDelta < 0 && opts.isStructuralBuild) {
                bDelta = Math.round(bDelta * (mod.buildCostMult || 1.0));
            }
            m.budget = +(m.budget + bDelta).toFixed(1);
        }

        if (typeof deltas.cohesion === 'number') {
            let cDelta = deltas.cohesion;
            if (cDelta < 0) {
                let mult = mod.cohesionLossMult || 1.0;
                if (state.mapId === 'fase4_camara' || opts.isPolitical) {
                    mult *= (mod.politicalWearMult || 1.0);
                }
                if (opts.skippedDialog) {
                    mult *= (mod.skipDialogPenalty || 1.0);
                }
                cDelta = Math.round(cDelta * mult);
            }
            m.cohesion = Math.round(m.cohesion + cDelta);
        }

        if (typeof deltas.tempGlobal === 'number') {
            m.tempGlobal = +(m.tempGlobal + deltas.tempGlobal).toFixed(2);
        }
        if (typeof deltas.albedo === 'number') {
            m.albedo = +(m.albedo + deltas.albedo).toFixed(2);
        }
        if (typeof deltas.co2 === 'number') {
            m.co2 = Math.round(m.co2 + deltas.co2);
        }
        if (typeof deltas.reserve === 'number') {
            m.reserve = Math.round(m.reserve + deltas.reserve);
        }
        if (typeof deltas.tempBody === 'number') {
            m.tempBody = +(m.tempBody + deltas.tempBody).toFixed(2);
        }

        applyCoupledPhysics();
        updateHUD();
        updateEncounterHUD();
    }

    function applyCoupledPhysics() {
        if (!state) return;
        const m = state.metrics;

        if (m.co2 > 445) {
            m.tempGlobal = +(m.tempGlobal + Math.min(0.08, (m.co2 - 445) * 0.0025)).toFixed(2);
        }
        if (m.albedo < 0.27) {
            m.tempGlobal = +(m.tempGlobal + 0.03).toFixed(2);
        }

        let couplingActive = false;
        if (m.tempGlobal > 16.1) {
            couplingActive = true;
            const stress = +Math.min(0.16, (m.tempGlobal - 16.1) * 0.26 + 0.04).toFixed(2);
            m.tempBody = +(m.tempBody + stress).toFixed(2);
            m.reserve = Math.round(m.reserve - 4);
        } else if (m.reserve < 45) {
            couplingActive = true;
            m.tempBody = +(m.tempBody + 0.06).toFixed(2);
        } else if (m.tempGlobal <= 15.6 && m.reserve >= 68 && m.tempBody > 36.82) {
            m.tempBody = +Math.max(36.80, m.tempBody - 0.04).toFixed(2);
        }

        m.tempGlobal = Math.max(14.2, Math.min(17.5, m.tempGlobal));
        m.albedo = Math.max(0.18, Math.min(0.42, m.albedo));
        m.co2 = Math.max(360, Math.min(540, m.co2));
        m.tempBody = Math.max(36.6, Math.min(39.0, m.tempBody));
        m.reserve = Math.max(10, Math.min(100, m.reserve));
        m.cohesion = Math.max(5, Math.min(100, m.cohesion));
        m.budget = Math.max(-35, Math.min(180, m.budget));

        const alertEl = $('hud-coupling-alert');
        if (alertEl) {
            alertEl.classList.toggle('hidden', !couplingActive && m.tempBody < 37.3);
        }
    }

    function checkEarlyCollapse() {
        if (!state || state.mode === 'ending') return false;
        const m = state.metrics;
        const map = global.RPG_MAPS.getMap(state.mapId);
        if ((map && map.phase >= 2 && (m.tempGlobal >= 16.6 || m.tempBody >= 38.2 || m.reserve <= 18)) ||
            m.budget <= -22 || m.cohesion <= 10) {
            openDossier();
            return true;
        }
        return false;
    }

    // =========================================================================
    // 6. ATUALIZAÇÃO DE HUD E MUTAÇÕES DO MAPA
    // =========================================================================
    function refreshMapMutations() {
        if (!state) return;
        runtime.cachedMapId = state.mapId;
        runtime.cachedMutations = global.RPG_MAPS.applyWorldMutations(state.mapId, state.flags);
    }

    function setPillAlert(selector, level) {
        const el = document.querySelector(selector);
        if (!el) return;
        el.classList.remove('alert-warn', 'alert-danger');
        if (level === 'warn') el.classList.add('alert-warn');
        if (level === 'danger') el.classList.add('alert-danger');
    }

    function updateHUD() {
        if (!state) return;
        const ch = global.RPG_STORY_1.getCharacter(state.characterId);
        const map = global.RPG_MAPS.getMap(state.mapId);
        const m = state.metrics;

        if ($('hud-char-badge')) {
            $('hud-char-badge').textContent = ch.name;
            $('hud-char-badge').style.borderColor = ch.color;
        }
        if ($('hud-phase-name') && map) $('hud-phase-name').textContent = map.name;
        if ($('hud-phase-tag') && map) $('hud-phase-tag').textContent = map.caseTitle;
        if ($('touch-phase-mini') && map) $('touch-phase-mini').textContent = `Fase ${map.phase} / 4`;
        if ($('btn-touch-b-label')) $('btn-touch-b-label').textContent = ch.toolShort || 'Laser IR';

        if ($('hud-temp-global')) $('hud-temp-global').textContent = `${fmtNum(m.tempGlobal, 1)}°C`;
        if ($('hud-albedo')) $('hud-albedo').textContent = fmtNum(m.albedo, 2);
        if ($('hud-co2')) $('hud-co2').textContent = `${Math.round(m.co2)} ppm`;
        if ($('hud-temp-body')) $('hud-temp-body').textContent = `${fmtNum(m.tempBody, 1)}°C`;
        if ($('hud-reserve')) $('hud-reserve').textContent = `${Math.round(m.reserve)}%`;
        if ($('hud-budget')) $('hud-budget').textContent = `R$ ${Math.round(m.budget)}B`;
        if ($('hud-cohesion')) $('hud-cohesion').textContent = `${Math.round(m.cohesion)}%`;

        setPillAlert('.metric-climate', m.tempGlobal >= 16.0 ? 'danger' : (m.tempGlobal >= 15.6 ? 'warn' : null));
        setPillAlert('.metric-body', m.tempBody >= 37.5 ? 'danger' : (m.tempBody >= 37.2 ? 'warn' : null));
        setPillAlert('.metric-water', m.reserve <= 40 ? 'danger' : (m.reserve <= 58 ? 'warn' : null));
        setPillAlert('.metric-budget', m.budget <= 10 ? 'danger' : (m.budget <= 25 ? 'warn' : null));
        setPillAlert('.metric-cohesion', m.cohesion <= 30 ? 'danger' : (m.cohesion <= 45 ? 'warn' : null));

        const phaseMeta = getPhaseMeta(state.mapId);
        let objText = map ? map.objectiveDefault : '';
        if (phaseMeta && Array.isArray(phaseMeta.objectives)) {
            for (let i = 0; i < phaseMeta.objectives.length; i++) {
                const o = phaseMeta.objectives[i];
                if (!o.flag || !state.flags[o.flag]) {
                    objText = o.text;
                    break;
                }
            }
        }
        if ($('objective-label')) $('objective-label').textContent = objText;
    }

    // =========================================================================
    // 7. EXPLORAÇÃO 2D, MOVIMENTAÇÃO, CÂMERA SUAVE E FERRAMENTA / LASER IR
    // =========================================================================
    function enterExploreMode() {
        state.mode = 'explore';
        showScreen('screen-game');
        refreshMapMutations();
        updateHUD();
        snapCameraToPlayer();
        startMainLoop();
    }

    function snapCameraToPlayer() {
        if (!state) return;
        const map = global.RPG_MAPS.getMap(state.mapId);
        if (!map) return;
        const maxX = Math.max(0, map.width * 16 - LOGICAL_W);
        const maxY = Math.max(0, map.height * 16 - LOGICAL_H);
        runtime.camX = Math.max(0, Math.min(maxX, state.player.px + 8 - LOGICAL_W / 2));
        runtime.camY = Math.max(0, Math.min(maxY, state.player.py + 8 - LOGICAL_H / 2));
    }

    function canOccupyPixelPos(pxPos, pyPos) {
        const left = pxPos + 3;
        const right = pxPos + 12;
        const top = pyPos + 8;
        const bottom = pyPos + 14;
        const corners = [
            [Math.floor(left / 16), Math.floor(top / 16)],
            [Math.floor(right / 16), Math.floor(top / 16)],
            [Math.floor(left / 16), Math.floor(bottom / 16)],
            [Math.floor(right / 16), Math.floor(bottom / 16)]
        ];
        for (let i = 0; i < corners.length; i++) {
            if (global.RPG_MAPS.isSolid(state.mapId, corners[i][0], corners[i][1], state.flags)) {
                return false;
            }
        }
        return true;
    }

    function getMovementVector() {
        let dx = 0;
        let dy = 0;
        const k = runtime.keys;
        if (k.ArrowUp || k.KeyW || runtime.touchDir === 'up') dy -= 1;
        if (k.ArrowDown || k.KeyS || runtime.touchDir === 'down') dy += 1;
        if (k.ArrowLeft || k.KeyA || runtime.touchDir === 'left') dx -= 1;
        if (k.ArrowRight || k.KeyD || runtime.touchDir === 'right') dx += 1;
        return { dx: dx, dy: dy };
    }

    function updateExplore(dt) {
        const p = state.player;
        const vec = getMovementVector();
        const speed = 64;

        if (runtime.portalCooldown > 0) runtime.portalCooldown = Math.max(0, runtime.portalCooldown - dt);
        if (runtime.irBeamTimer > 0) runtime.irBeamTimer = Math.max(0, runtime.irBeamTimer - dt);

        if (vec.dx !== 0 || vec.dy !== 0) {
            if (Math.abs(vec.dx) >= Math.abs(vec.dy)) {
                p.dir = vec.dx < 0 ? 'left' : 'right';
            } else {
                p.dir = vec.dy < 0 ? 'up' : 'down';
            }

            const len = Math.hypot(vec.dx, vec.dy);
            const stepX = (vec.dx / len) * speed * dt;
            const stepY = (vec.dy / len) * speed * dt;

            let moved = false;
            if (stepX !== 0 && canOccupyPixelPos(p.px + stepX, p.py)) {
                p.px += stepX;
                moved = true;
            }
            if (stepY !== 0 && canOccupyPixelPos(p.px, p.py + stepY)) {
                p.py += stepY;
                moved = true;
            }

            p.moving = moved;
            if (moved) {
                p.x = Math.floor((p.px + 8) / 16);
                p.y = Math.floor((p.py + 10) / 16);
                p.animAcc += dt * 8.5;
                p.frame = Math.floor(p.animAcc) % 4;
                SFX.play('step');
            }
        } else {
            p.moving = false;
            p.frame = 0;
        }

        const map = global.RPG_MAPS.getMap(state.mapId);
        if (map) {
            const maxX = Math.max(0, map.width * 16 - LOGICAL_W);
            const maxY = Math.max(0, map.height * 16 - LOGICAL_H);
            const targetX = Math.max(0, Math.min(maxX, p.px + 8 - LOGICAL_W / 2));
            const targetY = Math.max(0, Math.min(maxY, p.py + 8 - LOGICAL_H / 2));
            const lerp = Math.min(1, dt * 9);
            runtime.camX += (targetX - runtime.camX) * lerp;
            runtime.camY += (targetY - runtime.camY) * lerp;
        }

        if (runtime.portalCooldown <= 0) {
            const tr = global.RPG_MAPS.getTransitionAt(state.mapId, p.x, p.y, state.flags);
            if (tr) {
                if (tr.requiredFlag && !state.flags[tr.requiredFlag]) {
                    runtime.portalCooldown = 1.6;
                    SFX.play('warn');
                    showToast(tr.lockedMessage || 'Resolva o desafio desta fase antes de avançar!', 'warn');
                } else {
                    transitionToMap(tr.targetMap, tr.entryKey);
                    return;
                }
            }
        }

        updateNearbyInteractable();
    }

    function transitionToMap(targetMapId, entryKey) {
        const targetMap = global.RPG_MAPS.getMap(targetMapId);
        if (!targetMap) return;
        const spawn = (targetMap.entrySpawns && targetMap.entrySpawns[entryKey]) || targetMap.spawn;
        state.mapId = targetMapId;
        state.player.x = spawn.x;
        state.player.y = spawn.y;
        state.player.px = spawn.x * 16;
        state.player.py = spawn.y * 16;
        state.player.dir = spawn.dir || 'right';
        state.player.frame = 0;
        runtime.portalCooldown = 1.0;
        refreshMapMutations();
        snapCameraToPlayer();
        updateHUD();
        saveGame(true);
        SFX.play('portal');
        showToast(`Entrando em ${targetMap.name}`);
    }

    function getFacingTileCoords() {
        const p = state.player;
        const cx = Math.floor((p.px + 8) / 16);
        const cy = Math.floor((p.py + 10) / 16);
        let fx = cx;
        let fy = cy;
        if (p.dir === 'up') fy -= 1;
        else if (p.dir === 'down') fy += 1;
        else if (p.dir === 'left') fx -= 1;
        else if (p.dir === 'right') fx += 1;
        return { cx: cx, cy: cy, fx: fx, fy: fy };
    }

    function updateNearbyInteractable() {
        const c = getFacingTileCoords();
        let obj = global.RPG_MAPS.getInteractableAt(state.mapId, c.fx, c.fy, state.flags);
        if (!obj) obj = global.RPG_MAPS.getInteractableAt(state.mapId, c.cx, c.cy, state.flags);
        if (!obj) {
            const dirs = [[0, -1], [0, 1], [-1, 0], [1, 0]];
            for (let i = 0; i < dirs.length; i++) {
                obj = global.RPG_MAPS.getInteractableAt(state.mapId, c.cx + dirs[i][0], c.cy + dirs[i][1], state.flags);
                if (obj) break;
            }
        }

        runtime.nearbyTarget = obj;
        const prompt = $('interact-prompt');
        const label = $('interact-prompt-label');
        if (prompt && label) {
            if (obj && state.mode === 'explore') {
                label.textContent = obj.label;
                prompt.classList.remove('hidden');
            } else {
                prompt.classList.add('hidden');
            }
        }
    }

    function interactWithNearby() {
        if (!state || state.mode !== 'explore') return;
        const obj = runtime.nearbyTarget;
        if (!obj) {
            showToast('Aproxime-se de uma pessoa ou objeto para interagir.', 'warn');
            return;
        }
        SFX.play('select');
        if (obj.interactId) {
            startDialogue(obj.interactId);
        } else if (obj.encounterId) {
            startEncounter(obj.encounterId);
        }
    }

    function triggerIRScan() {
        if (!state || state.mode !== 'explore') return;
        const ch = global.RPG_STORY_1.getCharacter(state.characterId);
        const isLia = state.characterId === 'lia';
        const c = getFacingTileCoords();
        const obj = runtime.nearbyTarget;

        let targetName = '';
        let tempText = '';
        let albedoText = '';
        let noteText = '';
        let scanKey = '';

        if (obj && obj.irData) {
            targetName = obj.label.toUpperCase();
            tempText = obj.irData.surfaceTemp;
            albedoText = `α: ${obj.irData.albedo}`;
            noteText = isLia
                ? `[LASER IR • LIA] ${obj.irData.material}. ${obj.irData.note}`
                : `[${ch.toolShort.toUpperCase()}] ${obj.irData.note}`;
            scanKey = obj.id;
            runtime.irBeamTarget = { x: obj.x * 16 + 8, y: obj.y * 16 + 8 };
        } else {
            const tileId = global.RPG_MAPS.getActiveTile(state.mapId, c.fx, c.fy, state.flags);
            const info = TILE_IR_DEFAULTS[tileId] || {
                name: 'Superfície Local',
                temp: `${fmtNum(28 + (state.metrics.tempGlobal - 15) * 4, 1)} °C`,
                albedo: fmtNum(state.metrics.albedo, 2),
                note: 'Observe como cor, umidade e sombra alteram o balanço térmico do local.'
            };
            targetName = info.name.toUpperCase();
            tempText = info.temp;
            albedoText = `α = ${info.albedo}`;
            noteText = isLia
                ? `[LASER IR • LIA] Leitura de alta precisão confirmada. ${info.note}`
                : `[${ch.toolShort.toUpperCase()}] ${info.note}`;
            scanKey = `${state.mapId}_${tileId}`;
            runtime.irBeamTarget = { x: c.fx * 16 + 8, y: c.fy * 16 + 8 };
        }

        runtime.irBeamTimer = 0.65;
        SFX.play('scan');

        if (state.scannedTargets.indexOf(scanKey) === -1) {
            state.scannedTargets.push(scanKey);
            state.irScansCount = state.scannedTargets.length;
            if (isLia && state.irScansCount >= 4 && !state.flags.lia_ir_mastery) {
                setFlag('lia_ir_mastery', true);
                showToast('🔬 Maestria de Lia alcançada: Mapeamento Térmico IR!');
            }
        }

        const hud = $('ir-scan-hud');
        if (hud) {
            $('ir-target-name').textContent = targetName;
            $('ir-temp-val').textContent = tempText;
            $('ir-albedo-val').textContent = albedoText;
            $('ir-note-text').textContent = noteText;
            hud.classList.remove('hidden');

            if (runtime.irHudTimeout) clearTimeout(runtime.irHudTimeout);
            runtime.irHudTimeout = setTimeout(() => {
                hud.classList.add('hidden');
            }, 5200);
        }
    }

    // =========================================================================
    // 8. RENDERIZAÇÃO DO MUNDO 2D (60 FPS PIXEL-PERFECT)
    // =========================================================================
    function renderWorld() {
        const canvas = $('world-canvas');
        if (!canvas || !state) return;
        const ctx = canvas.getContext('2d');
        ctx.imageSmoothingEnabled = false;

        const map = global.RPG_MAPS.getMap(state.mapId);
        if (!map) return;
        if (runtime.cachedMapId !== state.mapId || !runtime.cachedMutations) {
            refreshMapMutations();
        }

        const mut = runtime.cachedMutations;
        const tick = runtime.tick;

        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.save();
        ctx.scale(WORLD_ZOOM, WORLD_ZOOM);
        ctx.translate(-Math.floor(runtime.camX), -Math.floor(runtime.camY));

        const startCol = Math.max(0, Math.floor(runtime.camX / 16) - 1);
        const endCol = Math.min(map.width - 1, Math.ceil((runtime.camX + LOGICAL_W) / 16) + 1);
        const startRow = Math.max(0, Math.floor(runtime.camY / 16) - 1);
        const endRow = Math.min(map.height - 1, Math.ceil((runtime.camY + LOGICAL_H) / 16) + 1);

        for (let y = startRow; y <= endRow; y++) {
            for (let x = startCol; x <= endCol; x++) {
                global.RPG_SPRITES.drawTile(ctx, mut.ground[y][x], x * 16, y * 16, tick, state.flags);
                if (mut.decorations[y][x]) {
                    global.RPG_SPRITES.drawProp(ctx, mut.decorations[y][x], x * 16, y * 16, tick, state.flags);
                }
            }
        }

        const entities = [];
        mut.objects.forEach(o => {
            entities.push({ kind: 'obj', y: o.y * 16, data: o });
        });
        entities.push({ kind: 'player', y: state.player.py, data: state.player });
        entities.sort((a, b) => a.y - b.y);

        entities.forEach(ent => {
            if (ent.kind === 'player') {
                const p = ent.data;
                global.RPG_SPRITES.drawCharacter(ctx, state.characterId, p.dir, p.frame, p.px, p.py);
            } else {
                const o = ent.data;
                const ox = o.x * 16;
                const oy = o.y * 16;
                if (o.spriteId) {
                    global.RPG_SPRITES.drawCharacter(ctx, o.spriteId, o.dir || 'down', 0, ox, oy);
                } else if (o.propId) {
                    global.RPG_SPRITES.drawProp(ctx, o.propId, ox, oy, tick, state.flags);
                } else if (o.iconId) {
                    global.RPG_SPRITES.drawIcon(ctx, o.iconId, ox, oy, tick);
                }

                if (o.type === 'encounter_trigger' && !state.flags['f' + map.phase + '_boss_cleared']) {
                    const bob = Math.round(Math.sin(tick * 0.12) * 2);
                    ctx.fillStyle = '#ef4444';
                    ctx.fillRect(ox + 6, oy - 7 + bob, 4, 5);
                    ctx.fillStyle = '#fef08a';
                    ctx.fillRect(ox + 7, oy - 6 + bob, 2, 2);
                    ctx.fillRect(ox + 7, oy - 3 + bob, 2, 1);
                } else if (o.type === 'enigma_trigger') {
                    const bob = Math.round(Math.sin(tick * 0.1) * 1.5);
                    ctx.fillStyle = '#38bdf8';
                    ctx.fillRect(ox + 6, oy - 5 + bob, 4, 3);
                    ctx.fillStyle = '#ffffff';
                    ctx.fillRect(ox + 7, oy - 4 + bob, 2, 1);
                }
            }
        });

        if (runtime.irBeamTimer > 0 && runtime.irBeamTarget) {
            ctx.strokeStyle = state.characterId === 'lia' ? '#ef4444' : '#38bdf8';
            ctx.lineWidth = 1.5;
            ctx.beginPath();
            ctx.moveTo(state.player.px + 8, state.player.py + 8);
            ctx.lineTo(runtime.irBeamTarget.x, runtime.irBeamTarget.y);
            ctx.stroke();

            ctx.fillStyle = '#fef08a';
            ctx.fillRect(runtime.irBeamTarget.x - 2, runtime.irBeamTarget.y - 2, 4, 4);
        }

        ctx.restore();
        global.RPG_SPRITES.drawAtmosphere(ctx, canvas.width, canvas.height, state, state.mapId, tick);
    }

    // =========================================================================
    // 9. SISTEMA DE DIÁLOGO ESTILO UNDERTALE (COM PATCHES DA AUDITORIA FINAL)
    // =========================================================================
    function startDialogue(id) {
        if (!state) return;

        // Trava anti-repetição para chefes já superados
        const clearedInfo = CLEARED_BOSS_REPLIES[id];
        if (clearedInfo && state.flags[clearedInfo.flag]) {
            startSingleReplyDialogue(clearedInfo.reply);
            return;
        }

        // Garante Pausa Reflexiva obrigatória antes das 4 grandes decisões ramificadoras
        const reqRefId = DECISION_REQUIRED_REFLECTION[id];
        if (reqRefId && !state.flags['done_' + reqRefId]) {
            openReflection(reqRefId, function () {
                startDialogue(id);
            });
            return;
        }

        const dlg = getDialogueById(id);
        if (!dlg) return;

        const visibleLines = (dlg.lines || []).filter(ln => {
            if (ln.showIfFlag && !state.flags[ln.showIfFlag]) return false;
            if (ln.hideIfFlag && state.flags[ln.hideIfFlag]) return false;
            return true;
        });

        if (visibleLines.length === 0) return;

        state.mode = 'dialogue';
        runtime.keys = {};
        runtime.touchDir = null;

        const d = runtime.dialogue;
        d.active = true;
        d.obj = dlg;
        d.lines = visibleLines;
        d.lineIdx = 0;
        d.charIdx = 0;
        d.typing = true;
        d.showingChoices = false;
        d.showingReply = false;
        d.pendingReply = null;
        d.pendingOnEnd = dlg.onEnd || null;

        $('interact-prompt').classList.add('hidden');
        $('dialogue-overlay').classList.remove('hidden');
        $('dialogue-choices').classList.add('hidden');
        $('dialogue-choices').innerHTML = '';

        renderCurrentDialogueLine();
    }

    function renderCurrentDialogueLine() {
        const d = runtime.dialogue;
        const ln = d.showingReply ? d.pendingReply : d.lines[d.lineIdx];
        if (!ln) return;

        const moodLabels = {
            neutral: 'Sereno',
            happy: 'Motivado',
            tense: 'Preocupado',
            angry: 'Indignado',
            surprised: 'Surpreso',
            convinced: 'Convencido'
        };

        $('dialogue-speaker').textContent = ln.speaker || 'Narrador';
        $('dialogue-mood-tag').textContent = moodLabels[ln.mood] || 'Atento';
        $('dialogue-text').textContent = '';
        $('dialogue-next-hint').classList.remove('hidden');
        global.RPG_SPRITES.drawPortrait($('dialogue-portrait'), ln.spriteId || state.characterId, ln.mood || 'neutral');

        d.charIdx = 0;
        d.typing = true;
        d.lastTypeAt = performance.now();
    }

    function updateDialogueTyping(nowMs) {
        const d = runtime.dialogue;
        if (!d.active || !d.typing) return;
        const ln = d.showingReply ? d.pendingReply : d.lines[d.lineIdx];
        if (!ln) return;

        if (nowMs - d.lastTypeAt >= 18) {
            d.lastTypeAt = nowMs;
            d.charIdx = Math.min(ln.text.length, d.charIdx + 2);
            $('dialogue-text').textContent = ln.text.slice(0, d.charIdx);
            if (d.charIdx % 6 === 0) SFX.play('blip');

            if (d.charIdx >= ln.text.length) {
                d.typing = false;
                if (!d.showingReply && d.lineIdx === d.lines.length - 1 && d.obj.choices && d.obj.choices.length > 0) {
                    showDialogueChoices();
                }
            }
        }
    }

    function showDialogueChoices() {
        const d = runtime.dialogue;
        const container = $('dialogue-choices');
        if (!container || !d.obj || !d.obj.choices) return;

        const ch = global.RPG_STORY_1.getCharacter(state.characterId);
        const buildMult = (ch.modifiers && ch.modifiers.buildCostMult) || 1.0;

        const choices = d.obj.choices.filter(c => {
            if (c.onlyFor && c.onlyFor !== state.characterId) return false;
            if (c.showIfFlag && !state.flags[c.showIfFlag]) return false;
            if (c.hideIfFlag && state.flags[c.hideIfFlag]) return false;
            return true;
        });

        container.innerHTML = '';
        choices.forEach(c => {
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'choice-btn' +
                (c.onlyFor ? ' is-exclusive' : '') +
                (c.isHardline ? ' is-hardline' : '');

            let labelText = c.label;
            if (c.costBudget && buildMult < 1.0 && !c.onlyFor) {
                const discounted = Math.round(c.costBudget * buildMult);
                labelText += ` [Desconto ${ch.name}: -R$${discounted}B]`;
            }

            const spanText = document.createElement('span');
            spanText.textContent = labelText;
            btn.appendChild(spanText);

            if (c.badge) {
                const b = document.createElement('span');
                b.className = 'choice-badge' + (c.isHardline ? ' badge-hard' : '');
                b.textContent = c.badge;
                btn.appendChild(b);
            }

            btn.addEventListener('click', () => handleDialogueChoice(c));
            container.appendChild(btn);
        });

        d.showingChoices = true;
        $('dialogue-next-hint').classList.add('hidden');
        container.classList.remove('hidden');
    }

    function handleDialogueChoice(choice) {
        SFX.play('select');
        const d = runtime.dialogue;
        const dlgId = d.obj ? d.obj.id : 'dlg';
        const alreadyRewarded = !!state.flags['rewarded_' + dlgId];
        d.showingChoices = false;
        $('dialogue-choices').classList.add('hidden');

        if (!alreadyRewarded) {
            state.flags['rewarded_' + dlgId] = true;

            if (choice.route && state.route[choice.route] !== undefined) {
                state.route[choice.route]++;
            }

            const combinedDeltas = Object.assign({}, choice.deltas || {});
            if (choice.costBudget) {
                combinedDeltas.budget = (combinedDeltas.budget || 0) - choice.costBudget;
            }

            const skippedJorge = (dlgId === 'dlg_f2_decision' && !state.flags.f2_jorge_talked);
            if (Object.keys(combinedDeltas).length > 0) {
                applyMetrics(combinedDeltas, choice.label, {
                    isStructuralBuild: !!choice.costBudget && choice.route === 'praxis',
                    isPolitical: state.mapId === 'fase4_camara',
                    skippedDialog: skippedJorge
                });
            }

            if (choice.setFlags) {
                Object.keys(choice.setFlags).forEach(k => setFlag(k, choice.setFlags[k]));
            }
            if (choice.npcStatus) {
                applyNpcStatusMap(choice.npcStatus);
            }
            if (choice.recordTravessia) {
                recordTravessia(choice.recordTravessia.concept, choice.recordTravessia.miniCase);
            }

            if (choice.route || choice.costBudget || choice.triggerEnding) {
                recordDecision({
                    title: dlgId.replace('dlg_', '').toUpperCase(),
                    choice: choice.label,
                    route: choice.route || 'praxis'
                });
            }
        }

        saveGame(true);

        if (choice.triggerEnding) {
            closeDialogueBox();
            openDossier();
            return;
        }

        if (choice.startEncounter) {
            closeDialogueBox();
            startEncounter(choice.startEncounter);
            return;
        }

        if (choice.openReflection && !state.flags['done_' + choice.openReflection]) {
            closeDialogueBox();
            openReflection(choice.openReflection, function () {
                if (choice.reply) {
                    startSingleReplyDialogue(choice.reply);
                } else {
                    finishDialogueAction();
                }
            });
            return;
        }

        if (choice.reply) {
            d.showingReply = true;
            d.pendingReply = choice.reply;
            d.pendingOnEnd = null;
            renderCurrentDialogueLine();
        } else {
            finishDialogueAction();
        }
    }

    function startSingleReplyDialogue(replyLine) {
        state.mode = 'dialogue';
        const d = runtime.dialogue;
        d.active = true;
        d.obj = { id: 'reply_temp', lines: [replyLine] };
        d.lines = [replyLine];
        d.lineIdx = 0;
        d.showingChoices = false;
        d.showingReply = true;
        d.pendingReply = replyLine;
        d.pendingOnEnd = null;
        $('dialogue-overlay').classList.remove('hidden');
        $('dialogue-choices').classList.add('hidden');
        renderCurrentDialogueLine();
    }

    function advanceDialogue() {
        const d = runtime.dialogue;
        if (!d.active || d.showingChoices) return;
        const ln = d.showingReply ? d.pendingReply : d.lines[d.lineIdx];
        if (!ln) return;

        if (d.typing) {
            d.typing = false;
            d.charIdx = ln.text.length;
            $('dialogue-text').textContent = ln.text;
            if (!d.showingReply && d.lineIdx === d.lines.length - 1 && d.obj.choices && d.obj.choices.length > 0) {
                showDialogueChoices();
            }
            return;
        }

        SFX.play('select');
        if (d.showingReply) {
            finishDialogueAction();
            return;
        }

        if (d.lineIdx + 1 < d.lines.length) {
            d.lineIdx++;
            renderCurrentDialogueLine();
        } else {
            finishDialogueAction();
        }
    }

    function closeDialogueBox() {
        runtime.dialogue.active = false;
        runtime.dialogue.showingChoices = false;
        $('dialogue-overlay').classList.add('hidden');
        $('dialogue-choices').classList.add('hidden');
    }

    function finishDialogueAction() {
        const d = runtime.dialogue;
        const dlgId = d.obj ? d.obj.id : '';
        const onEnd = d.pendingOnEnd;
        const alreadyRewarded = dlgId ? !!state.flags['rewarded_end_' + dlgId] : false;
        closeDialogueBox();

        if (onEnd) {
            if (!alreadyRewarded) {
                if (dlgId) state.flags['rewarded_end_' + dlgId] = true;
                if (onEnd.deltas) applyMetrics(onEnd.deltas, 'interacao');
                if (onEnd.setFlags) {
                    Object.keys(onEnd.setFlags).forEach(k => setFlag(k, onEnd.setFlags[k]));
                }
                if (onEnd.recordTravessia) {
                    recordTravessia(onEnd.recordTravessia.concept, onEnd.recordTravessia.miniCase);
                }
            }
            if (onEnd.openReflection && !state.flags['done_' + onEnd.openReflection]) {
                openReflection(onEnd.openReflection, function () {
                    state.mode = 'explore';
                    saveGame(true);
                    checkEarlyCollapse();
                });
                return;
            }
        }

        state.mode = 'explore';
        refreshMapMutations();
        updateHUD();
        saveGame(true);
        checkEarlyCollapse();
    }

    // =========================================================================
    // 10. MODAL DE ENIGMA FÍSICO & PAUSA REFLEXIVA
    // =========================================================================
    function openReflection(refId, callback) {
        const ref = getReflectionById(refId);
        if (!ref) {
            if (typeof callback === 'function') callback({ isScientific: true });
            return;
        }

        const prevMode = state.mode;
        state.mode = 'reflection';
        runtime.keys = {};
        runtime.touchDir = null;

        const r = runtime.reflection;
        r.active = true;
        r.obj = ref;
        r.selectedOption = null;
        r.callback = function (result) {
            state.mode = prevMode === 'encounter' ? 'encounter' : 'explore';
            if (typeof callback === 'function') callback(result);
        };

        const ch = global.RPG_STORY_1.getCharacter(state.characterId);
        const showTechHint = !!(ch.modifiers && ch.modifiers.techHintUnlocked);

        $('ref-badge').textContent = `PAUSA REFLEXIVA • FASE ${ref.phase}`;
        $('ref-title').textContent = ref.title;
        $('ref-concept-tag').textContent = ref.conceptTag;
        $('ref-context').textContent = ref.context;
        $('ref-prompt').textContent = ref.prompt;

        const dataBox = $('ref-data-strip');
        const points = (ref.dataPoints || []).slice();
        if (showTechHint && ref.techHint) {
            points.push(`★ ${ch.name}: ${ref.techHint}`);
        }
        if (points.length > 0) {
            dataBox.innerHTML = points.map(p => `<span>• ${escapeHTML(p)}</span>`).join('');
            dataBox.classList.remove('hidden');
        } else {
            dataBox.classList.add('hidden');
        }

        $('ref-student-note').value = '';
        $('ref-feedback-box').classList.add('hidden');
        $('btn-ref-continue').classList.add('hidden');

        const shuffled = ref.options.slice().sort(() => Math.random() - 0.5);
        const optContainer = $('ref-options');
        optContainer.innerHTML = '';

        shuffled.forEach(opt => {
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'ref-option-btn';
            btn.textContent = opt.text;
            btn.addEventListener('click', () => selectReflectionOption(opt, btn));
            optContainer.appendChild(btn);
        });

        $('modal-reflection').classList.remove('hidden');
    }

    function selectReflectionOption(opt, btnEl) {
        const r = runtime.reflection;
        if (r.selectedOption) return;
        r.selectedOption = opt;

        document.querySelectorAll('#ref-options .ref-option-btn').forEach(b => {
            b.disabled = true;
        });

        const fbBox = $('ref-feedback-box');
        const fbTitle = $('ref-feedback-title');
        const fbText = $('ref-feedback-text');

        if (opt.isScientific) {
            btnEl.classList.add('opt-scientific');
            fbBox.classList.remove('is-warn');
            fbTitle.textContent = '✓ Explicação Fisicamente Consistente!';
            SFX.play('success');
            if (r.obj.misconceptionLabel && state.misconceptionsSolved.indexOf(r.obj.misconceptionLabel) === -1) {
                state.misconceptionsSolved.push(r.obj.misconceptionLabel);
            }
        } else {
            btnEl.classList.add('opt-misconception');
            fbBox.classList.add('is-warn');
            fbTitle.textContent = '⚠ Atenção ao Modelo Físico (Análise Formativa)';
            SFX.play('warn');
        }

        fbText.textContent = opt.feedback;
        fbBox.classList.remove('hidden');
        $('btn-ref-continue').classList.remove('hidden');

        if (opt.deltas) {
            applyMetrics(opt.deltas, 'pausa_reflexiva');
        }
    }

    function confirmReflection() {
        const r = runtime.reflection;
        if (!r.active || !r.selectedOption) return;

        const note = ($('ref-student-note').value || '').trim();
        const opt = r.selectedOption;
        const refObj = r.obj;
        const cb = r.callback;

        setFlag('done_' + refObj.id, true);
        recordDecision({
            title: `Pausa Reflexiva: ${refObj.title}`,
            choice: `${opt.isScientific ? '[Modelo Científico]' : '[Concepção Alternativa]'} ${opt.text}`,
            route: opt.isScientific ? 'praxis' : 'paliative',
            note: note
        });

        r.active = false;
        $('modal-reflection').classList.add('hidden');
        saveGame(true);

        if (typeof cb === 'function') {
            cb({ isScientific: opt.isScientific, option: opt, note: note });
        }
    }

    // =========================================================================
    // 11. COMBATE / ENCONTRO ESTILO UNDERTALE + MINI-ARENA INTERATIVA
    // =========================================================================
    function startEncounter(encId) {
        const enc = getEncounterById(encId);
        if (!enc) return;

        state.mode = 'encounter';
        runtime.keys = {};
        runtime.touchDir = null;
        runtime.arenaTouchDir = null;

        const e = runtime.encounter;
        e.active = true;
        e.obj = enc;
        e.turnCount = 0;
        e.forceCount = 0;
        e.inArena = false;
        e.busy = false;
        e.usedAllyQuoteIdx = 0;
        e.arenaCalmFactor = 1.0;

        if (typeof enc.dynamicSetup === 'function') {
            const dyn = enc.dynamicSetup(state);
            e.stability = dyn.initialStability;
            e.tension = dyn.initialTension;
            e.arenaSpeedMult = dyn.arenaSpeedMult;
        } else {
            e.stability = enc.initialStability || 15;
            e.tension = enc.initialTension || 60;
            e.arenaSpeedMult = 1.0;
        }

        $('enc-moment-badge').textContent = enc.moment3MP || 'ENCONTRO';
        $('enc-enemy-name').textContent = enc.name;
        $('enc-enemy-sub').textContent = enc.subtitle;

        let intro = enc.introText;
        if (state.characterId === 'lia' && enc.irScanSecret) {
            intro += `\n[Laser IR de Lia]: ${enc.irScanSecret}`;
        }
        $('enc-narrative-text').textContent = intro;
        $('enc-suboptions').classList.add('hidden');
        $('enc-dialog-panel').classList.remove('hidden');
        $('enc-arena-panel').classList.add('hidden');
        $('enc-speech-bubble').classList.add('hidden');

        renderEncounterAlliesStrip();
        updateEncounterHUD();
        setEncounterButtonsEnabled(true);
        showScreen('screen-encounter');
        SFX.play('portal');
    }

    function renderEncounterAlliesStrip() {
        const strip = $('enc-allies-strip');
        if (!strip) return;
        const chips = [];

        state.allies.forEach(allyId => {
            const a = global.RPG_STORY_2.getAlly(allyId);
            if (a) chips.push(`<span class="ally-chip">🤝 ${escapeHTML(a.name)}</span>`);
        });

        Object.keys(state.npcStatus || {}).forEach(npcId => {
            if (state.npcStatus[npcId] === 'resentful') {
                const a = global.RPG_STORY_2.getAlly(npcId);
                if (a) chips.push(`<span class="ally-chip hostile">⚠ ${escapeHTML(a.name)} (Oposição)</span>`);
            }
        });

        if (chips.length > 0) {
            strip.innerHTML = chips.join('');
            strip.classList.remove('hidden');
        } else {
            strip.classList.add('hidden');
        }
    }

    function updateEncounterHUD() {
        if (!state || !runtime.encounter.active) return;
        const m = state.metrics;
        const e = runtime.encounter;

        $('enc-val-tg').textContent = `${fmtNum(m.tempGlobal, 1)}°C`;
        $('enc-val-tb').textContent = `${fmtNum(m.tempBody, 1)}°C`;
        $('enc-val-water').textContent = `${Math.round(m.reserve)}%`;
        $('enc-val-budget').textContent = `R$ ${Math.round(m.budget)}B`;
        $('enc-val-cohesion').textContent = `${Math.round(m.cohesion)}%`;

        e.stability = Math.max(0, Math.min(100, Math.round(e.stability)));
        e.tension = Math.max(0, Math.min(100, Math.round(e.tension)));

        $('enc-stability-val').textContent = `${e.stability} / 100`;
        $('enc-stability-bar').style.width = `${e.stability}%`;
        $('enc-tension-val').textContent = `${e.tension} / 100`;
        $('enc-tension-bar').style.width = `${e.tension}%`;
    }

    function setEncounterButtonsEnabled(enabled) {
        document.querySelectorAll('#enc-action-bar .enc-act-btn').forEach(btn => {
            btn.disabled = !enabled;
        });
    }

    function handleEncounterAction(actionKey) {
        const e = runtime.encounter;
        if (!e.active || e.inArena || e.busy) return;
        const act = e.obj.actions && e.obj.actions[actionKey];
        if (!act) return;

        e.busy = true;
        setEncounterButtonsEnabled(false);
        SFX.play('select');

        if (act.requiresReflectionId) {
            openReflection(act.requiresReflectionId, function (result) {
                const ok = !!(result && result.isScientific);
                const ch = global.RPG_STORY_1.getCharacter(state.characterId);
                const argBonus = ok ? ((ch.modifiers && ch.modifiers.encounterArgBonus) || 0) : 0;

                if (ok) {
                    e.stability += (act.stabilityDelta || 30) + argBonus;
                    e.tension += (act.tensionDelta || -15);
                    e.arenaCalmFactor = act.arenaCalmFactor || 0.72;
                    $('enc-narrative-text').textContent = `* ${act.successText}${argBonus > 0 ? ` (+${argBonus} Estabilidade • ${ch.name})` : ''}`;
                    if (act.setFlags) Object.keys(act.setFlags).forEach(k => setFlag(k, act.setFlags[k]));
                    if (act.deltas) applyMetrics(act.deltas, 'encounter_arg');
                } else {
                    e.stability += (act.failStabilityDelta || 5);
                    e.tension += (act.failTensionDelta || 14);
                    e.arenaCalmFactor = 1.25;
                    $('enc-narrative-text').textContent = `* ${act.failText}`;
                }
                afterEncounterPlayerTurn(actionKey);
            });
            return;
        }

        const charId = state.characterId;
        const ch = global.RPG_STORY_1.getCharacter(charId);
        const mod = ch.modifiers || {};

        let stabGain = act.stabilityDelta || 15;
        let tensDelta = act.tensionDelta || 0;
        let msg = (act.charText && act.charText[charId]) ? act.charText[charId] : act.defaultText;

        if (actionKey === 'DIALOGAR' && mod.encounterDialogBonus) {
            tensDelta -= mod.encounterDialogBonus;
        }
        if (actionKey === 'ADAPTAR' && mod.encounterAdaptBonus) {
            stabGain += mod.encounterAdaptBonus;
        }

        const bonus = act.charBonus && act.charBonus[charId];
        if (bonus) {
            stabGain += (bonus.stabilityDelta || 0);
            tensDelta += (bonus.tensionDelta || 0);
            if (bonus.deltas) applyMetrics(bonus.deltas, 'encounter_char_bonus');
        }

        if (actionKey === 'IMPOR') {
            e.forceCount++;
            state.route.hardline++;
        }

        if (act.deltas) applyMetrics(act.deltas, 'encounter_' + actionKey);
        e.stability += stabGain;
        e.tension += tensDelta;
        e.arenaCalmFactor = act.arenaCalmFactor || 1.0;

        let allyNote = '';
        if (e.obj.isFinalBoss && actionKey !== 'IMPOR' && state.allies.length > 0) {
            const allyId = state.allies[e.usedAllyQuoteIdx % state.allies.length];
            e.usedAllyQuoteIdx++;
            const ally = global.RPG_STORY_2.getAlly(allyId);
            if (ally && ally.bossBonus) {
                e.stability += ally.bossBonus.stabilityDelta || 0;
                e.tension += ally.bossBonus.tensionDelta || 0;
                if (ally.bossBonus.reserveDelta) {
                    applyMetrics({ reserve: ally.bossBonus.reserveDelta }, 'ally_support');
                }
                allyNote = `\n[Apoio de ${ally.name}]: ${ally.bossBonus.quote}`;
            }
        }

        $('enc-narrative-text').textContent = `* ${msg}${allyNote}`;
        afterEncounterPlayerTurn(actionKey);
    }

    function afterEncounterPlayerTurn(actionKey) {
        const e = runtime.encounter;
        e.turnCount++;
        updateEncounterHUD();

        const quotes = e.obj.enemyQuotes || [];
        if (quotes.length > 0) {
            const qIdx = Math.min(quotes.length - 1, Math.floor((e.stability / 100) * quotes.length));
            const bubble = $('enc-speech-bubble');
            bubble.textContent = quotes[qIdx];
            bubble.classList.remove('hidden');
        }

        if (e.stability >= 100 || (e.stability >= 82 && e.tension <= 22)) {
            setTimeout(() => resolveEncounter(true), 1200);
            return;
        }
        if (e.forceCount >= 2 && (e.stability >= 65 || e.tension >= 92)) {
            setTimeout(() => resolveEncounter(false), 1200);
            return;
        }

        setTimeout(() => startEncounterArena(), 1150);
    }

    function startEncounterArena() {
        const e = runtime.encounter;
        if (!e.active) return;

        const pat = e.obj.arenaPattern;
        e.inArena = true;
        e.arenaTimeLeft = pat.durationSec || 6.5;
        e.arenaSpawnAcc = 0;
        e.arenaInvuln = 0;
        e.arenaHits = 0;
        e.arenaPickups = 0;
        e.heart.x = 110;
        e.heart.y = 85;
        e.projectiles = [];

        $('enc-arena-hint').textContent = pat.hintText || 'Desvie dos projéteis e colete gotas azuis!';
        $('enc-dialog-panel').classList.add('hidden');
        $('enc-arena-panel').classList.remove('hidden');
    }

    function updateEncounterArena(dt) {
        const e = runtime.encounter;
        if (!e.active || !e.inArena) return;

        const canvas = $('encounter-arena-canvas');
        const w = canvas ? canvas.width : 220;
        const h = canvas ? canvas.height : 160;
        const pat = e.obj.arenaPattern;

        let dx = 0;
        let dy = 0;
        const k = runtime.keys;
        if (k.ArrowUp || k.KeyW || runtime.arenaTouchDir === 'up') dy -= 1;
        if (k.ArrowDown || k.KeyS || runtime.arenaTouchDir === 'down') dy += 1;
        if (k.ArrowLeft || k.KeyA || runtime.arenaTouchDir === 'left') dx -= 1;
        if (k.ArrowRight || k.KeyD || runtime.arenaTouchDir === 'right') dx += 1;

        const heartSpeed = 115;
        if (dx !== 0 || dy !== 0) {
            const len = Math.hypot(dx, dy);
            e.heart.x = Math.max(10, Math.min(w - 10, e.heart.x + (dx / len) * heartSpeed * dt));
            e.heart.y = Math.max(10, Math.min(h - 10, e.heart.y + (dy / len) * heartSpeed * dt));
        }

        if (e.arenaInvuln > 0) e.arenaInvuln = Math.max(0, e.arenaInvuln - dt);

        const calm = e.arenaCalmFactor || 1.0;
        const spawnInterval = Math.max(0.20, ((pat.spawnRateMs || 420) / 1000) / (e.arenaSpeedMult * calm));
        e.arenaSpawnAcc += dt;

        if (e.arenaSpawnAcc >= spawnInterval) {
            e.arenaSpawnAcc = 0;
            const speed = (pat.speed || 1.75) * 52 * e.arenaSpeedMult * calm;
            const roll = Math.random();

            if (roll < 0.22) {
                e.projectiles.push({
                    type: pat.bonusType || 'water_drop',
                    helpful: true,
                    x: 16 + Math.random() * (w - 32),
                    y: -6,
                    vx: (Math.random() - 0.5) * 24,
                    vy: speed * 0.72,
                    r: 8
                });
            } else {
                const pType = roll < 0.65 ? pat.projectileType : (pat.secondaryType || pat.projectileType);
                const fromSide = Math.random() < 0.42;
                let px0, py0, vx, vy;
                if (fromSide) {
                    const leftSide = Math.random() < 0.5;
                    px0 = leftSide ? -6 : w + 6;
                    py0 = 14 + Math.random() * (h - 28);
                    vx = (leftSide ? 1 : -1) * speed;
                    vy = (Math.random() - 0.5) * 34;
                } else {
                    px0 = 12 + Math.random() * (w - 24);
                    py0 = -6;
                    vx = (Math.random() - 0.5) * 36;
                    vy = speed;
                }
                e.projectiles.push({
                    type: pType,
                    helpful: false,
                    x: px0,
                    y: py0,
                    vx: vx,
                    vy: vy,
                    r: 6
                });
            }
        }

        for (let i = e.projectiles.length - 1; i >= 0; i--) {
            const pr = e.projectiles[i];
            pr.x += pr.vx * dt;
            pr.y += pr.vy * dt;

            const dist = Math.hypot(pr.x - e.heart.x, pr.y - e.heart.y);
            if (dist < pr.r + 5) {
                if (pr.helpful) {
                    e.arenaPickups++;
                    e.stability = Math.min(100, e.stability + 4);
                    applyMetrics({ reserve: 2, tempBody: -0.02 }, 'arena_pickup');
                    SFX.play('pickup');
                    e.projectiles.splice(i, 1);
                    continue;
                } else if (e.arenaInvuln <= 0) {
                    e.arenaHits++;
                    e.arenaInvuln = 0.75;
                    e.tension = Math.min(100, e.tension + 4);
                    applyMetrics({ tempBody: 0.05, reserve: -3 }, 'arena_hit');
                    SFX.play('hit');
                    e.projectiles.splice(i, 1);
                    continue;
                }
            }

            if (pr.x < -20 || pr.x > w + 20 || pr.y < -20 || pr.y > h + 20) {
                e.projectiles.splice(i, 1);
            }
        }

        e.arenaTimeLeft -= dt;
        $('enc-arena-timer').textContent = `${Math.max(0, e.arenaTimeLeft).toFixed(1)}s`;

        if (e.arenaTimeLeft <= 0) {
            endEncounterArena();
        }
    }

    function renderEncounterVisuals() {
        const e = runtime.encounter;
        if (!e.active) return;

        global.RPG_SPRITES.drawEncounterEnemy(
            $('encounter-enemy-canvas'),
            e.obj.spriteId,
            runtime.tick,
            e.stability,
            e.tension
        );

        if (e.inArena) {
            const canvas = $('encounter-arena-canvas');
            if (!canvas) return;
            const ctx = canvas.getContext('2d');
            ctx.imageSmoothingEnabled = false;
            ctx.fillStyle = '#020605';
            ctx.fillRect(0, 0, canvas.width, canvas.height);

            ctx.fillStyle = 'rgba(52, 211, 153, 0.06)';
            for (let gx = 0; gx < canvas.width; gx += 20) ctx.fillRect(gx, 0, 1, canvas.height);
            for (let gy = 0; gy < canvas.height; gy += 20) ctx.fillRect(0, gy, canvas.width, 1);

            e.projectiles.forEach(pr => {
                global.RPG_SPRITES.drawProjectile(ctx, pr.type, pr.x, pr.y, runtime.tick);
            });

            if (e.arenaInvuln <= 0 || Math.floor(runtime.tick / 4) % 2 === 0) {
                global.RPG_SPRITES.drawProjectile(ctx, 'heart', e.heart.x, e.heart.y, runtime.tick);
            }
        }
    }

    function endEncounterArena() {
        const e = runtime.encounter;
        e.inArena = false;
        e.busy = false;
        runtime.arenaTouchDir = null;

        $('enc-arena-panel').classList.add('hidden');
        $('enc-dialog-panel').classList.remove('hidden');

        if (e.arenaHits === 0) {
            e.stability = Math.min(100, e.stability + 6);
            $('enc-narrative-text').textContent = `* Esquiva impecável! Você manteve o equilíbrio térmico (+6 Estabilidade)${e.arenaPickups > 0 ? ` e coletou ${e.arenaPickups} item(ns) de alívio!` : '.'} Qual sua próxima ação?`;
        } else {
            $('enc-narrative-text').textContent = `* Você resistiu à onda (${e.arenaHits} impacto(s) térmico(s)). Use INVESTIGAR, ARGUMENTAR, ADAPTAR ou DIALOGAR para estabilizar o cenário!`;
        }

        updateEncounterHUD();

        if (e.stability >= 100) {
            setTimeout(() => resolveEncounter(true), 850);
            return;
        }
        if (checkEarlyCollapse()) {
            e.active = false;
            return;
        }

        setEncounterButtonsEnabled(true);
    }

    function resolveEncounter(peaceful) {
        const e = runtime.encounter;
        const enc = e.obj;
        const outcome = peaceful ? enc.onStabilize : enc.onForce;

        e.active = false;
        e.inArena = false;
        e.busy = false;
        state.mode = 'explore';
        SFX.play(peaceful ? 'victory' : 'warn');

        if (outcome.setFlags) {
            Object.keys(outcome.setFlags).forEach(k => setFlag(k, outcome.setFlags[k]));
        }
        if (outcome.npcStatus) {
            applyNpcStatusMap(outcome.npcStatus);
        }
        if (outcome.recordTravessia) {
            recordTravessia(outcome.recordTravessia.concept, outcome.recordTravessia.miniCase);
        }
        if (outcome.deltas) {
            applyMetrics(outcome.deltas, 'encounter_outcome');
        }
        if (outcome.route && state.route[outcome.route] !== undefined) {
            state.route[outcome.route]++;
        }

        recordDecision({
            title: `Encontro: ${enc.name}`,
            choice: peaceful ? 'Estabilizado por Ciência & Diálogo' : 'Resolvido por Confronto / Imposição',
            route: peaceful ? 'praxis' : 'hardline'
        });

        showScreen('screen-game');
        refreshMapMutations();
        updateHUD();
        saveGame(true);

        if (outcome.nextDialogue) {
            showToast(outcome.text);
            startDialogue(outcome.nextDialogue);
        } else {
            startSingleReplyDialogue({
                speaker: peaceful ? 'Vitória Termodinâmica' : 'Desfecho por Imposição',
                spriteId: state.characterId,
                mood: peaceful ? 'happy' : 'tense',
                text: outcome.text
            });
        }
    }

    // =========================================================================
    // 12. DIÁRIO DE CAMPO, TRAVESSIAS, ALIADOS E GLOSSÁRIO
    // =========================================================================
    function openJournalModal() {
        if (!state) return;
        runtime.keys = {};
        runtime.touchDir = null;
        renderJournalContent();
        $('modal-journal').classList.remove('hidden');
        SFX.play('select');
    }

    function closeJournalModal() {
        $('modal-journal').classList.add('hidden');
    }

    function renderJournalContent() {
        if (!state) return;

        const tBox = $('journal-travessias-list');
        if (tBox) {
            const tDefs = global.RPG_STORY_1.TRAVESSIAS;
            tBox.innerHTML = Object.keys(tDefs).map(k => {
                const t = tDefs[k];
                const done = state.travessias[k] || [];
                const completed = done.length >= t.miniCases.length;
                return `
                    <div class="journal-card">
                        <strong>${completed ? '✓ ' : '🧭 '}${escapeHTML(t.title)} (${done.length}/${t.miniCases.length})</strong>
                        <p>${escapeHTML(t.description)}</p>
                        <div style="margin-top:6px; font-family: var(--font-mono); font-size:0.7rem; color:#94b8ad;">
                            ${t.miniCases.map(mc => `<div>${done.indexOf(mc.id) !== -1 ? '☑' : '☐'} ${escapeHTML(mc.label)}</div>`).join('')}
                        </div>
                    </div>
                `;
            }).join('');
        }

        const aBox = $('journal-allies-list');
        if (aBox) {
            const allAllies = global.RPG_STORY_2.ALLIES;
            aBox.innerHTML = Object.keys(allAllies).map(id => {
                const a = allAllies[id];
                const st = state.npcStatus[id] || (state.allies.indexOf(id) !== -1 ? 'ally' : 'neutral');
                const tag = st === 'ally'
                    ? '<span style="color:#34d399;">● Aliado Recrutado</span>'
                    : (st === 'resentful' ? '<span style="color:#fb7185;">● Ressentido / Oposição</span>' : '<span style="color:#94a3b8;">○ Neutro</span>');
                return `
                    <div class="journal-card">
                        <strong>${escapeHTML(a.name)} — ${escapeHTML(a.role)}</strong>
                        <div style="margin-bottom:4px; font-size:0.72rem; font-family: var(--font-mono);">${tag}</div>
                        <p>${escapeHTML(a.bio)}</p>
                    </div>
                `;
            }).join('');
        }

        const gBox = document.querySelector('#jtab-glossary .glossary-grid');
        if (gBox && Array.isArray(global.RPG_STORY_2.GLOSSARY)) {
            gBox.innerHTML = global.RPG_STORY_2.GLOSSARY.map(item => `
                <div class="glossary-item">
                    <strong>${escapeHTML(item.title)} (${escapeHTML(item.phase)})</strong>
                    <div style="font-family:var(--font-mono); font-size:0.7rem; color:#fde68a; margin-bottom:4px;">${escapeHTML(item.formula)}</div>
                    <p>${escapeHTML(item.text)}</p>
                </div>
            `).join('');
        }

        const lBox = $('journal-log-list');
        if (lBox) {
            if (state.decisionLog.length === 0) {
                lBox.innerHTML = '<p class="empty-msg">Nenhuma decisão crítica registrada ainda.</p>';
            } else {
                lBox.innerHTML = state.decisionLog.map((d, idx) => `
                    <div class="log-entry route-${escapeHTML(d.route)}">
                        <strong>${idx + 1}. [${escapeHTML(d.phaseName)}] ${escapeHTML(d.title)}</strong>
                        <div>${escapeHTML(d.choice)}</div>
                        ${d.note ? `<div style="color:#7dd3fc; margin-top:3px;">Reflexão: "${escapeHTML(d.note)}"</div>` : ''}
                        <div style="font-family:var(--font-mono); font-size:0.68rem; color:#94b8ad; margin-top:3px;">${escapeHTML(d.metricsSnapshot)}</div>
                    </div>
                `).join('');
            }
        }
    }

    // =========================================================================
    // 13. FINAIS & DOSSIÊ PEDAGÓGICO IMPRIMÍVEL
    // =========================================================================
    function openDossier() {
        if (!state) return;
        state.mode = 'ending';
        runtime.encounter.active = false;
        runtime.dialogue.active = false;

        const ending = global.RPG_STORY_2.evaluateEnding(state);
        state.endingData = ending;
        saveGame(true);

        const ch = global.RPG_STORY_1.getCharacter(state.characterId);
        const m = state.metrics;

        global.RPG_SPRITES.drawEndingScene($('ending-scene-canvas'), ending.sceneId, state.characterId, state);

        $('end-badge').textContent = ending.badge;
        $('end-title').textContent = ending.title;
        $('end-narrative').textContent = ending.narrative;
        $('end-char-epilogue').innerHTML = `<strong>Epílogo de ${escapeHTML(ch.name)} (${escapeHTML(ch.role)}):</strong> ${escapeHTML(ending.charEpilogue)}`;

        $('dos-student').textContent = state.studentName;
        $('dos-class').textContent = state.studentClass;
        $('dos-char').textContent = `${ch.name} (${ch.role})`;
        $('dos-date').textContent = new Date().toLocaleDateString('pt-BR');
        $('dos-route').textContent = ending.routeLabel;
        $('dos-ending-name').textContent = ending.title;

        $('dossier-final-metrics').innerHTML = [
            { lbl: '🌍 Temp. Global', val: `${fmtNum(m.tempGlobal, 2)} °C` },
            { lbl: '☀ Albedo (α)', val: fmtNum(m.albedo, 2) },
            { lbl: '☁ GEE (CO₂ eq.)', val: `${Math.round(m.co2)} ppm` },
            { lbl: '🧍 Temp. Corporal', val: `${fmtNum(m.tempBody, 2)} °C` },
            { lbl: '💧 Reserva Hídrica', val: `${Math.round(m.reserve)}%` },
            { lbl: '💰 Orçamento Final', val: `R$ ${Math.round(m.budget)} Bi` },
            { lbl: '🤝 Coesão Social', val: `${Math.round(m.cohesion)}%` },
            { lbl: '👥 Aliados Recrutados', val: `${state.allies.length} / 6` }
        ].map(item => `
            <div class="dos-metric-box">
                <span>${item.lbl}</span>
                <strong>${item.val}</strong>
            </div>
        `).join('');

        const tDefs = global.RPG_STORY_1.TRAVESSIAS;
        $('dossier-travessias').innerHTML = Object.keys(tDefs).map(k => {
            const t = tDefs[k];
            const done = state.travessias[k] || [];
            return `<div class="dos-list-item"><strong>${done.length >= t.miniCases.length ? '✓' : '•'} ${escapeHTML(t.title)}</strong> (${done.length}/${t.miniCases.length} mini-casos)</div>`;
        }).join('');

        if (state.misconceptionsSolved.length === 0) {
            $('dossier-misconceptions').innerHTML = '<div class="dos-list-item">Continue explorando os enigmas físicos do mapa para registrar concepções superadas.</div>';
        } else {
            $('dossier-misconceptions').innerHTML = state.misconceptionsSolved.map(txt =>
                `<div class="dos-list-item">✓ ${escapeHTML(txt)}</div>`
            ).join('');
        }

        if (state.decisionLog.length === 0) {
            $('dossier-decisions').innerHTML = '<div class="dos-decision-item">Nenhuma decisão registrada nesta partida.</div>';
        } else {
            $('dossier-decisions').innerHTML = state.decisionLog.map((d, i) => `
                <div class="dos-decision-item">
                    <strong>${i + 1}. [${escapeHTML(d.phaseName)}] ${escapeHTML(d.title)}</strong><br>
                    ${escapeHTML(d.choice)}
                    ${d.note ? `<br><em>Justificativa do(a) estudante:</em> "${escapeHTML(d.note)}"` : ''}
                    <br><span style="font-family:var(--font-mono); font-size:0.72rem; color:#475569;">${escapeHTML(d.metricsSnapshot)}</span>
                </div>
            `).join('');
        }

        const ta = $('dossier-reflection-input');
        const pr = $('dossier-reflection-print');
        if (ta) ta.value = state.studentReflection || '';
        if (pr) pr.textContent = state.studentReflection || '(Espaço para registro manuscrito ou digitado pelo estudante)';

        showScreen('screen-ending');
        SFX.play('victory');
    }

    function exportDossierText() {
        if (!state) return '';
        const ch = global.RPG_STORY_1.getCharacter(state.characterId);
        const end = state.endingData || global.RPG_STORY_2.evaluateEnding(state);
        const m = state.metrics;
        const reflection = ($('dossier-reflection-input') ? $('dossier-reflection-input').value.trim() : state.studentReflection) || '(Não preenchida)';

        const lines = [
            '================================================================',
            'DOSSIÊ PEDAGÓGICO — TERMOPRÁXIS RPG (TFC + 3MP)',
            '================================================================',
            `Estudante / Equipe: ${state.studentName}`,
            `Turma: ${state.studentClass}`,
            `Personagem: ${ch.name} (${ch.role})`,
            `Data: ${new Date().toLocaleDateString('pt-BR')}`,
            `Postura Predominante: ${end.routeLabel}`,
            `Desfecho Alcançado: ${end.title}`,
            '',
            '--- 1. ESTADO FINAL DOS SISTEMAS ACOPLADOS ---',
            `Clima: ${fmtNum(m.tempGlobal, 2)} °C | Albedo (α): ${fmtNum(m.albedo, 2)} | GEE: ${Math.round(m.co2)} ppm`,
            `Fisiologia: ${fmtNum(m.tempBody, 2)} °C | Reserva Hídrica: ${Math.round(m.reserve)}%`,
            `Governança: Orçamento R$ ${Math.round(m.budget)} Bi | Coesão Social: ${Math.round(m.cohesion)}% | Aliados: ${state.allies.length}/6`,
            '',
            '--- 2. CONCEPÇÕES ALTERNATIVAS SUPERADAS ---',
            ...(state.misconceptionsSolved.length > 0 ? state.misconceptionsSolved.map(c => `- ${c}`) : ['- Nenhuma registrada']),
            '',
            '--- 3. LINHA DO TEMPO DE DECISÕES E JUSTIFICATIVAS ---',
            ...state.decisionLog.map((d, i) => `${i + 1}. [${d.phaseName}] ${d.title}: ${d.choice}${d.note ? ` | Nota: "${d.note}"` : ''} (${d.metricsSnapshot})`),
            '',
            '--- 4. REFLEXÃO CRÍTICA DO(A) ESTUDANTE ---',
            reflection,
            '================================================================'
        ];
        return lines.join('\n');
    }

    function copyDossierToClipboard() {
        const text = exportDossierText();
        if (!text) return;
        const done = function (ok) {
            showToast(ok ? 'Dossiê copiado! Cole para enviar ao professor.' : 'Não foi possível copiar automaticamente.', ok ? null : 'warn');
        };
        if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(text).then(() => done(true)).catch(() => done(copyFallback(text)));
        } else {
            done(copyFallback(text));
        }
    }

    function copyFallback(text) {
        try {
            const ta = document.createElement('textarea');
            ta.value = text;
            ta.style.position = 'fixed';
            ta.style.left = '-9999px';
            document.body.appendChild(ta);
            ta.select();
            const ok = document.execCommand('copy');
            document.body.removeChild(ta);
            return ok;
        } catch (e) {
            return false;
        }
    }

    function printDossier() {
        const ta = $('dossier-reflection-input');
        const pr = $('dossier-reflection-print');
        if (ta && pr) {
            state.studentReflection = ta.value;
            pr.textContent = ta.value.trim() || '(Espaço para reflexão do estudante)';
            saveGame(true);
        }
        window.print();
    }

    // =========================================================================
    // 14. LOOP PRINCIPAL 60 FPS
    // =========================================================================
    function startMainLoop() {
        if (runtime.rafId) return;
        runtime.lastTime = performance.now();
        function frame(now) {
            const dt = Math.min(0.05, (now - runtime.lastTime) / 1000);
            runtime.lastTime = now;
            runtime.tick++;

            if (state) {
                if (state.mode === 'explore') {
                    updateExplore(dt);
                    renderWorld();
                } else if (state.mode === 'dialogue') {
                    updateDialogueTyping(now);
                    renderWorld();
                } else if (state.mode === 'encounter') {
                    if (runtime.encounter.inArena) {
                        updateEncounterArena(dt);
                    }
                    renderEncounterVisuals();
                }
            }
            runtime.rafId = requestAnimationFrame(frame);
        }
        runtime.rafId = requestAnimationFrame(frame);
    }

    // =========================================================================
    // 15. INICIALIZAÇÃO DE EVENTOS
    // =========================================================================
    function startNewGame(charId, studentName, studentClass) {
        const chosenId = charId || selectedTitleChar || 'lia';
        const name = (studentName !== undefined) ? studentName : ($('input-student-name').value || '');
        const turma = (studentClass !== undefined) ? studentClass : ($('input-student-class').value || '');

        if (!name.trim()) {
            showToast('Digite seu nome ou o nome da equipe antes de começar!', 'warn');
            if ($('input-student-name')) $('input-student-name').focus();
            return;
        }

        state = createFreshState(chosenId, name, turma);
        saveGame(true);
        enterExploreMode();
        SFX.play('success');
        showToast(`Jornada iniciada com ${global.RPG_STORY_1.getCharacter(chosenId).name}!`);
    }

    function bindTouchDirectionButton(btn, isArena) {
        const dir = isArena ? btn.getAttribute('data-arena-dir') : btn.getAttribute('data-dir');
        const start = function (ev) {
            ev.preventDefault();
            btn.classList.add('pressed');
            if (isArena) runtime.arenaTouchDir = dir;
            else runtime.touchDir = dir;
        };
        const stop = function (ev) {
            ev.preventDefault();
            btn.classList.remove('pressed');
            if (isArena && runtime.arenaTouchDir === dir) runtime.arenaTouchDir = null;
            if (!isArena && runtime.touchDir === dir) runtime.touchDir = null;
        };
        btn.addEventListener('pointerdown', start);
        btn.addEventListener('pointerup', stop);
        btn.addEventListener('pointerleave', stop);
        btn.addEventListener('pointercancel', stop);
    }

    function bindAllEvents() {
        document.querySelectorAll('#char-select-grid .char-card').forEach(card => {
            const pick = function () {
                selectedTitleChar = card.getAttribute('data-char-id') || 'lia';
                document.querySelectorAll('#char-select-grid .char-card').forEach(c => {
                    const on = c === card;
                    c.classList.toggle('selected', on);
                    c.setAttribute('aria-checked', String(on));
                });
                const ch = global.RPG_STORY_1.getCharacter(selectedTitleChar);
                if ($('selected-char-btn-name')) $('selected-char-btn-name').textContent = ch.name.toUpperCase();
                SFX.play('select');
            };
            card.addEventListener('click', pick);
            card.addEventListener('keydown', ev => {
                if (ev.key === 'Enter' || ev.key === ' ') {
                    ev.preventDefault();
                    pick();
                }
            });
        });

        if ($('btn-start-game')) $('btn-start-game').addEventListener('click', () => startNewGame());
        if ($('btn-continue-game')) $('btn-continue-game').addEventListener('click', () => loadSave());
        if ($('btn-delete-save')) $('btn-delete-save').addEventListener('click', () => {
            try { localStorage.removeItem(SAVE_KEY); } catch (e) {}
            refreshTitleSaveBanner();
            showToast('Save local removido.', 'warn');
        });

        if ($('btn-open-journal')) $('btn-open-journal').addEventListener('click', openJournalModal);
        if ($('btn-open-menu')) $('btn-open-menu').addEventListener('click', openJournalModal);
        if ($('btn-save-game')) $('btn-save-game').addEventListener('click', () => saveGame(false));
        if ($('btn-toggle-sound')) $('btn-toggle-sound').addEventListener('click', () => {
            SFX.enabled = !SFX.enabled;
            if ($('sound-status-text')) $('sound-status-text').textContent = SFX.enabled ? 'Som' : 'Mudo';
            $('btn-toggle-sound').firstChild.textContent = SFX.enabled ? '🔊 ' : '🔇 ';
            if (SFX.enabled) SFX.play('select');
        });

        if ($('dialogue-overlay')) {
            $('dialogue-overlay').addEventListener('click', ev => {
                if (ev.target.closest('.choice-btn')) return;
                advanceDialogue();
            });
        }

        document.querySelectorAll('.dpad-btn[data-dir]').forEach(b => bindTouchDirectionButton(b, false));
        document.querySelectorAll('.dpad-btn[data-arena-dir]').forEach(b => bindTouchDirectionButton(b, true));

        if ($('btn-touch-a')) $('btn-touch-a').addEventListener('click', () => {
            if (!state) return;
            if (state.mode === 'dialogue') advanceDialogue();
            else if (state.mode === 'explore') interactWithNearby();
        });
        if ($('btn-touch-b')) $('btn-touch-b').addEventListener('click', () => triggerIRScan());
        if ($('btn-touch-menu')) $('btn-touch-menu').addEventListener('click', () => openJournalModal());

        document.querySelectorAll('#enc-action-bar .enc-act-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                handleEncounterAction(btn.getAttribute('data-action'));
            });
        });

        if ($('btn-ref-continue')) $('btn-ref-continue').addEventListener('click', confirmReflection);
        if ($('btn-close-journal')) $('btn-close-journal').addEventListener('click', closeJournalModal);
        document.querySelectorAll('.jtab-btn').forEach(tabBtn => {
            tabBtn.addEventListener('click', () => {
                const target = tabBtn.getAttribute('data-jtab');
                document.querySelectorAll('.jtab-btn').forEach(b => {
                    const on = b === tabBtn;
                    b.classList.toggle('active', on);
                    b.setAttribute('aria-selected', String(on));
                });
                document.querySelectorAll('.jtab-panel').forEach(p => {
                    p.classList.toggle('active', p.id === 'jtab-' + target);
                });
                SFX.play('select');
            });
        });
        if ($('btn-sys-save')) $('btn-sys-save').addEventListener('click', () => saveGame(false));
        if ($('btn-sys-title')) $('btn-sys-title').addEventListener('click', () => {
            saveGame(true);
            closeJournalModal();
            refreshTitleSaveBanner();
            showScreen('screen-title');
        });
        if ($('btn-sys-reset')) $('btn-sys-reset').addEventListener('click', () => resetGame());

        if ($('btn-print-dossier')) $('btn-print-dossier').addEventListener('click', printDossier);
        if ($('btn-copy-dossier')) $('btn-copy-dossier').addEventListener('click', copyDossierToClipboard);
        if ($('btn-replay-game')) $('btn-replay-game').addEventListener('click', () => {
            refreshTitleSaveBanner();
            showScreen('screen-title');
        });
        if ($('dossier-reflection-input')) {
            $('dossier-reflection-input').addEventListener('input', ev => {
                if (state) {
                    state.studentReflection = ev.target.value;
                    if ($('dossier-reflection-print')) $('dossier-reflection-print').textContent = ev.target.value;
                    saveGame(true);
                }
            });
        }

        window.addEventListener('keydown', ev => {
            const tag = ev.target && ev.target.tagName;
            if (tag === 'INPUT' || tag === 'TEXTAREA') return;

            if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Space'].indexOf(ev.code) !== -1) {
                ev.preventDefault();
            }

            runtime.keys[ev.code] = true;

            if (!state) return;
            const journalOpen = !$('modal-journal').classList.contains('hidden');

            if (ev.code === 'Escape' || ev.code === 'KeyM') {
                if (journalOpen) {
                    closeJournalModal();
                } else if (state.mode === 'explore') {
                    openJournalModal();
                }
                return;
            }
            if (journalOpen) return;

            if (state.mode === 'dialogue') {
                if (ev.code === 'KeyZ' || ev.code === 'Enter' || ev.code === 'Space' || ev.code === 'KeyE') {
                    ev.preventDefault();
                    advanceDialogue();
                }
            } else if (state.mode === 'explore') {
                if (ev.code === 'KeyZ' || ev.code === 'Enter' || ev.code === 'Space' || ev.code === 'KeyE') {
                    ev.preventDefault();
                    interactWithNearby();
                } else if (ev.code === 'KeyX' || ev.code === 'KeyI') {
                    ev.preventDefault();
                    triggerIRScan();
                }
            }
        });

        window.addEventListener('keyup', ev => {
            runtime.keys[ev.code] = false;
        });

        window.addEventListener('blur', () => {
            runtime.keys = {};
            runtime.touchDir = null;
            runtime.arenaTouchDir = null;
        });
    }

    function init() {
        if (!global.RPG_SPRITES || !global.RPG_MAPS || !global.RPG_STORY_1 || !global.RPG_STORY_2) {
            console.error('TermoPráxis RPG: módulos dependentes não foram carregados na ordem correta.');
            return;
        }

        global.RPG_SPRITES.init();

        document.querySelectorAll('.char-preview-canvas').forEach(cv => {
            const sp = cv.getAttribute('data-sprite') || 'lia';
            global.RPG_SPRITES.drawPortrait(cv, sp, 'happy');
        });

        refreshTitleSaveBanner();
        bindAllEvents();
        showScreen('screen-title');
    }

    global.RPG_ENGINE = {
        SAVE_KEY: SAVE_KEY,
        get state() { return state; },
        init: init,
        startNewGame: startNewGame,
        loadSave: loadSave,
        saveGame: saveGame,
        resetGame: resetGame,
        applyMetrics: applyMetrics,
        applyCoupledPhysics: applyCoupledPhysics,
        setFlag: setFlag,
        hasFlag: hasFlag,
        recordTravessia: recordTravessia,
        startDialogue: startDialogue,
        openReflection: openReflection,
        startEncounter: startEncounter,
        triggerIRScan: triggerIRScan,
        openDossier: openDossier,
        exportDossierText: exportDossierText,
        printDossier: printDossier
    };

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})(window);
