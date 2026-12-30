/* ==========================================================================
   TERMOPRÁXIS RPG — MOTOR GRÁFICO PROCEDURAL 16-BIT (rpg-sprites.js)
   Expõe: window.RPG_SPRITES (sem ES Modules — compatível com GitHub Pages e file://)
   Zero imagens externas: tiles, props, sprites animados, retratos, chefes e finais.
   ========================================================================== */
(function (global) {
    'use strict';

    const TILE_SIZE = 16;
    const SCALE = 3;

    // Paleta unificada (Stardew Valley + TermoPráxis)
    const PALETTE = {
        ink: '#0d1412',
        shadow: 'rgba(6, 20, 16, 0.32)',
        grass1: '#4d9a52',
        grass2: '#5cb25f',
        grass3: '#3b7c42',
        serraGrass1: '#3f8a57',
        serraGrass2: '#52a367',
        serraRock: '#64748b',
        serraRockDark: '#475569',
        dirt1: '#b88958',
        dirt2: '#9c6f44',
        wood1: '#b97a45',
        wood2: '#985f32',
        wood3: '#d19760',
        floorLight: '#d8cfb8',
        floorLine: '#bfb49a',
        concrete1: '#9aa4a0',
        concrete2: '#85908c',
        concreteLight: '#b8c2be',
        asphalt1: '#2b3137',
        asphalt2: '#373e46',
        asphaltLine: '#e2c044',
        sidewalk1: '#c7cbc8',
        sidewalk2: '#adb3af',
        plaza1: '#d4cab4',
        plaza2: '#bdb197',
        waterDeep: '#0e6ba8',
        waterMid: '#1d9bf0',
        waterLight: '#7dd3fc',
        waterDry: '#8f7d63',
        waterShallow: '#5a94a8',
        roofDark1: '#4a4f57',
        roofDark2: '#343940',
        roofWhite1: '#eef4f7',
        roofWhite2: '#cfdbe2',
        wallSchool: '#e8dfc5',
        wallSchoolTrim: '#2d6a4f',
        wallPosto: '#f1f5f9',
        wallPostoTrim: '#0ea5e9',
        wallChamber: '#e2d7c3',
        wallChamberCol: '#f8f5ee',
        metal1: '#94a3b8',
        metal2: '#cbd5e1',
        metalDark: '#475569',
        leafDark: '#1f5f3b',
        leafMid: '#2e8b57',
        leafLight: '#52b788',
        trunk: '#6f4518',
        trunkLight: '#8b5a2b',
        heat1: '#f97316',
        heat2: '#ef4444',
        solar: '#facc15',
        ir: '#fb7185',
        cyan: '#38bdf8',
        emerald: '#34d399',
        amber: '#fbbf24',
        purple: '#a855f7',
        smoke: '#64748b',
        vapor: '#bae6fd',
        skinLight: '#f1c29b',
        skinMed: '#d59568',
        skinDark: '#8d5524',
        skinWarm: '#c68652'
    };

    const TILE_IDS = {
        // Fase 1 — Escola & Pátio
        SCHOOL_FLOOR: 'school_floor',
        SCHOOL_FLOOR_SUN: 'school_floor_sun',
        SCHOOL_WALL: 'school_wall',
        SCHOOL_WINDOW: 'school_window',
        COURTYARD: 'courtyard',
        GRASS: 'grass',
        ROOF_DARK: 'roof_dark',
        ROOF_WHITE: 'roof_white',

        // Fase 2 — Bairro, Asfalto & Posto
        ASPHALT: 'asphalt',
        ASPHALT_HOT: 'asphalt_hot',
        ASPHALT_LINE: 'asphalt_line',
        SIDEWALK: 'sidewalk',
        PARK_GRASS: 'park_grass',
        DIRT_LOT: 'dirt_lot',
        BURNT_GROUND: 'burnt_ground',
        POSTO_WALL: 'posto_wall',
        SHOP_WALL: 'shop_wall',

        // Fase 3 — Serra, Rios & Observatório
        SERRA_GRASS: 'serra_grass',
        SERRA_PATH: 'serra_path',
        SERRA_CLIFF: 'serra_cliff',
        RIPARIAN_GRASS: 'riparian_grass',
        RIVER_LOW: 'river_low',
        RIVER_FULL: 'river_full',
        BRIDGE: 'bridge',
        OBS_FLOOR: 'obs_floor',

        // Fase 4 — Câmara Municipal & Usina
        PLAZA_TILE: 'plaza_tile',
        CHAMBER_FLOOR: 'chamber_floor',
        CHAMBER_CARPET: 'chamber_carpet',
        CHAMBER_WALL: 'chamber_wall',
        PLANT_FLOOR: 'plant_floor',
        PLANT_WALL: 'plant_wall',
        PORTAL_NEXT: 'portal_next',
        PORTAL_PREV: 'portal_prev'
    };

    const PROP_IDS = {
        // Fase 1
        DESK: 'desk',
        BLACKBOARD: 'blackboard',
        FAN: 'fan',
        BENCH_METAL_WOOD: 'bench_metal_wood',
        CAR_CLOSED: 'car_closed',
        TREE_YOUNG: 'tree_young',
        TREE_ADULT: 'tree_adult',
        SCHOOL_SIGN: 'school_sign',
        WATER_FOUNTAIN: 'water_fountain',

        // Fase 2
        BUS_STOP_HOT: 'bus_stop_hot',
        BUS_STOP_SHADED: 'bus_stop_shaded',
        POSTO_SIGN: 'posto_sign',
        SHOP_AWNING: 'shop_awning',
        DIESEL_GEN: 'diesel_gen',
        TRASH_FIRE: 'trash_fire',
        TRASH_CLEAN: 'trash_clean',
        BENCH_PARK: 'bench_park',
        SOLAR_DRINKER: 'solar_drinker',

        // Fase 3
        WEATHER_STATION: 'weather_station',
        SOLAR_PANEL: 'solar_panel',
        OBSERVATORY_DOME: 'observatory_dome',
        FLYING_RIVER_TREE: 'flying_river_tree',
        RADIO_TOWER: 'radio_tower',
        RURAL_TRUCK: 'rural_truck',
        SMOKE_PIT: 'smoke_pit',

        // Fase 4
        CHAMBER_PODIUM: 'chamber_podium',
        CHAMBER_PILLAR: 'chamber_pillar',
        CHAMBER_SEAT_ALLY: 'chamber_seat_ally',
        CHAMBER_SEAT_HOSTILE: 'chamber_seat_hostile',
        SUBSTATION: 'substation',
        POWER_TOWER: 'power_tower',
        WIND_TURBINE: 'wind_turbine',
        THERMAL_CHIMNEY: 'thermal_chimney',
        SPONGE_GARDEN: 'sponge_garden'
    };

    const PORTRAIT_IDS = [
        'lia', 'caua', 'taina', 'beto',
        'davi', 'maya', 'rosa', 'jorge', 'elena', 'marcos',
        'diretor', 'locutor', 'prof_gabriel',
        'boss_fibrocimento', 'boss_mormaco', 'boss_nevoa', 'boss_colosso'
    ];

    // Perfis visuais dos personagens (protagonistas + NPCs)
    const CHAR_SPECS = {
        lia: {
            skin: PALETTE.skinLight,
            hair: '#241914',
            hairStyle: 'ponytail',
            shirt: '#0284c7',
            accent: '#38bdf8',
            pants: '#1e293b',
            glasses: true,
            tool: 'ir',
            badge: '#06b6d4'
        },
        caua: {
            skin: PALETTE.skinDark,
            hair: '#14110f',
            hairStyle: 'afro',
            shirt: '#059669',
            accent: '#34d399',
            pants: '#292524',
            glasses: false,
            tool: 'book',
            badge: '#10b981'
        },
        taina: {
            skin: PALETTE.skinMed,
            hair: '#1c1410',
            hairStyle: 'braids',
            shirt: '#d97706',
            accent: '#fbbf24',
            pants: '#334155',
            bandana: '#f59e0b',
            goggles: true,
            tool: 'wrench',
            badge: '#f59e0b'
        },
        beto: {
            skin: PALETTE.skinWarm,
            hair: '#271e1a',
            hairStyle: 'neat',
            shirt: '#6d28d9',
            accent: '#c084fc',
            pants: '#1e1b4b',
            glasses: true,
            tie: '#e9d5ff',
            tool: 'board',
            badge: '#a855f7'
        },
        davi: {
            skin: PALETTE.skinMed,
            hair: '#475569',
            hairStyle: 'cap',
            capColor: '#1d4ed8',
            shirt: '#0f766e',
            accent: '#5eead4',
            pants: '#1e293b',
            mustache: true
        },
        maya: {
            skin: PALETTE.skinWarm,
            hair: '#3b1d12',
            hairStyle: 'bob',
            hairClip: '#fbbf24',
            shirt: '#e11d48',
            accent: '#fda4af',
            pants: '#1e293b'
        },
        rosa: {
            skin: PALETTE.skinDark,
            hair: '#1a1412',
            hairStyle: 'bun',
            shirt: '#f8fafc',
            accent: '#10b981',
            pants: '#0f766e',
            crossBadge: true
        },
        jorge: {
            skin: PALETTE.skinLight,
            hair: '#64748b',
            hairStyle: 'neat',
            shirt: '#b45309',
            accent: '#fef3c7',
            pants: '#334155',
            apron: '#f8fafc',
            beard: true
        },
        elena: {
            skin: PALETTE.skinLight,
            hair: '#94a3b8',
            hairStyle: 'bun',
            shirt: '#f1f5f9',
            accent: '#0891b2',
            pants: '#1e293b',
            glasses: true,
            scarf: '#06b6d4'
        },
        marcos: {
            skin: PALETTE.skinMed,
            hair: '#1e293b',
            hairStyle: 'slick',
            shirt: '#334155',
            accent: '#f59e0b',
            pants: '#0f172a',
            tie: '#dc2626'
        },
        diretor: {
            skin: PALETTE.skinWarm,
            hair: '#334155',
            hairStyle: 'neat',
            shirt: '#475569',
            accent: '#cbd5e1',
            pants: '#1e293b',
            glasses: true,
            tie: '#0284c7'
        },
        locutor: {
            skin: PALETTE.skinMed,
            hair: '#1f2937',
            hairStyle: 'headphones',
            shirt: '#991b1b',
            accent: '#fca5a5',
            pants: '#1f2937'
        },
        prof_gabriel: {
            skin: PALETTE.skinLight,
            hair: '#1c1917',
            hairStyle: 'wavy',
            shirt: '#0f3830',
            accent: '#34d399',
            pants: '#1e293b'
        }
    };

    // Caches em canvas offscreen
    const cache = {
        initialized: false,
        tiles: {},
        props: {},
        chars: {}
    };

    function createCanvas(w, h) {
        const c = document.createElement('canvas');
        c.width = w;
        c.height = h;
        const ctx = c.getContext('2d');
        ctx.imageSmoothingEnabled = false;
        return { canvas: c, ctx: ctx };
    }

    function px(ctx, x, y, w, h, color) {
        ctx.fillStyle = color;
        ctx.fillRect(Math.floor(x), Math.floor(y), Math.floor(w), Math.floor(h));
    }

    // =========================================================================
    // 1. RENDERIZADORES DE TILES (16x16 EM CACHE OFFSCREEN + ANIMAÇÕES LEVES)
    // =========================================================================
    function buildTileCanvas(tileId, variant) {
        const { canvas, ctx } = createCanvas(16, 16);
        const v = variant || 0;

        switch (tileId) {
            case TILE_IDS.SCHOOL_FLOOR:
                px(ctx, 0, 0, 16, 16, PALETTE.floorLight);
                px(ctx, 0, 0, 16, 1, PALETTE.floorLine);
                px(ctx, 0, 8, 16, 1, PALETTE.floorLine);
                px(ctx, 8, 0, 1, 8, PALETTE.floorLine);
                px(ctx, 0, 8, 1, 8, PALETTE.floorLine);
                px(ctx, 3, 3, 2, 1, '#e6dec9');
                px(ctx, 11, 11, 2, 1, '#e6dec9');
                break;

            case TILE_IDS.SCHOOL_FLOOR_SUN:
                px(ctx, 0, 0, 16, 16, '#efe2b0');
                px(ctx, 0, 0, 16, 1, '#d8c588');
                px(ctx, 0, 8, 16, 1, '#d8c588');
                px(ctx, 8, 0, 1, 8, '#d8c588');
                px(ctx, 2, 0, 10, 16, 'rgba(254, 240, 138, 0.42)');
                px(ctx, 5, 2, 5, 12, 'rgba(255, 251, 235, 0.35)');
                break;

            case TILE_IDS.SCHOOL_WALL:
                px(ctx, 0, 0, 16, 16, PALETTE.wallSchool);
                px(ctx, 0, 11, 16, 5, PALETTE.wallSchoolTrim);
                px(ctx, 0, 10, 16, 1, '#1b4332');
                px(ctx, 0, 0, 16, 2, '#d5c9ab');
                break;

            case TILE_IDS.SCHOOL_WINDOW:
                px(ctx, 0, 0, 16, 16, PALETTE.wallSchool);
                px(ctx, 0, 12, 16, 4, PALETTE.wallSchoolTrim);
                px(ctx, 2, 2, 12, 9, '#334155');
                px(ctx, 3, 3, 10, 7, '#7dd3fc');
                px(ctx, 4, 3, 4, 7, '#fef08a');
                px(ctx, 7, 3, 2, 7, '#475569');
                px(ctx, 3, 6, 10, 1, '#475569');
                break;

            case TILE_IDS.COURTYARD:
                px(ctx, 0, 0, 16, 16, PALETTE.concrete1);
                px(ctx, 0, 0, 16, 1, PALETTE.concrete2);
                px(ctx, 0, 0, 1, 16, PALETTE.concrete2);
                px(ctx, 3, 4, 2, 1, PALETTE.concreteLight);
                px(ctx, 10, 11, 3, 1, PALETTE.concrete2);
                px(ctx, 12, 3, 1, 1, PALETTE.concreteLight);
                break;

            case TILE_IDS.GRASS:
                px(ctx, 0, 0, 16, 16, PALETTE.grass1);
                px(ctx, 2, 3, 1, 2, PALETTE.grass3);
                px(ctx, 3, 2, 1, 2, PALETTE.grass2);
                px(ctx, 11, 6, 1, 2, PALETTE.grass3);
                px(ctx, 12, 5, 1, 2, PALETTE.grass2);
                px(ctx, 6, 12, 1, 2, PALETTE.grass3);
                px(ctx, 7, 11, 1, 2, PALETTE.grass2);
                if (v === 1) {
                    px(ctx, 10, 12, 2, 2, '#fde047');
                    px(ctx, 4, 8, 1, 1, '#f8fafc');
                }
                break;

            case TILE_IDS.ROOF_DARK:
                px(ctx, 0, 0, 16, 16, PALETTE.roofDark1);
                for (let ry = 0; ry < 16; ry += 4) {
                    px(ctx, 0, ry, 16, 2, PALETTE.roofDark2);
                    px(ctx, 0, ry + 2, 16, 1, '#5b626c');
                }
                break;

            case TILE_IDS.ROOF_WHITE:
                px(ctx, 0, 0, 16, 16, PALETTE.roofWhite1);
                for (let ry = 0; ry < 16; ry += 4) {
                    px(ctx, 0, ry, 16, 1, PALETTE.roofWhite2);
                    px(ctx, 2, ry + 1, 12, 1, '#ffffff');
                }
                px(ctx, 11, 2, 2, 2, '#bae6fd');
                break;

            case TILE_IDS.ASPHALT:
            case TILE_IDS.ASPHALT_HOT:
                px(ctx, 0, 0, 16, 16, PALETTE.asphalt1);
                px(ctx, 2, 3, 2, 1, PALETTE.asphalt2);
                px(ctx, 9, 7, 2, 1, PALETTE.asphalt2);
                px(ctx, 4, 13, 2, 1, PALETTE.asphalt2);
                px(ctx, 13, 12, 1, 1, '#475569');
                if (tileId === TILE_IDS.ASPHALT_HOT) {
                    px(ctx, 0, 0, 16, 16, 'rgba(239, 68, 68, 0.14)');
                }
                break;

            case TILE_IDS.ASPHALT_LINE:
                px(ctx, 0, 0, 16, 16, PALETTE.asphalt1);
                px(ctx, 2, 7, 12, 2, PALETTE.asphaltLine);
                px(ctx, 3, 2, 2, 1, PALETTE.asphalt2);
                px(ctx, 11, 12, 2, 1, PALETTE.asphalt2);
                break;

            case TILE_IDS.SIDEWALK:
                px(ctx, 0, 0, 16, 16, PALETTE.sidewalk1);
                px(ctx, 0, 15, 16, 1, '#64748b');
                px(ctx, 7, 0, 1, 15, PALETTE.sidewalk2);
                px(ctx, 0, 7, 16, 1, PALETTE.sidewalk2);
                px(ctx, 2, 2, 3, 1, '#dce0de');
                break;

            case TILE_IDS.PARK_GRASS:
                px(ctx, 0, 0, 16, 16, '#439c58');
                px(ctx, 3, 4, 2, 2, '#5cc472');
                px(ctx, 10, 10, 2, 2, '#2d7a42');
                px(ctx, 12, 3, 2, 2, '#f472b6');
                px(ctx, 4, 12, 1, 1, '#fef08a');
                break;

            case TILE_IDS.DIRT_LOT:
                px(ctx, 0, 0, 16, 16, PALETTE.dirt1);
                px(ctx, 2, 5, 3, 2, PALETTE.dirt2);
                px(ctx, 10, 11, 3, 2, PALETTE.dirt2);
                px(ctx, 11, 3, 2, 1, '#cfa16d');
                break;

            case TILE_IDS.BURNT_GROUND:
                px(ctx, 0, 0, 16, 16, '#3a322d');
                px(ctx, 2, 3, 4, 3, '#26211e');
                px(ctx, 9, 10, 5, 3, '#26211e');
                px(ctx, 6, 7, 2, 2, '#574a42');
                px(ctx, 11, 4, 1, 1, '#ea580c');
                break;

            case TILE_IDS.POSTO_WALL:
                px(ctx, 0, 0, 16, 16, PALETTE.wallPosto);
                px(ctx, 0, 11, 16, 5, PALETTE.wallPostoTrim);
                px(ctx, 6, 3, 4, 4, '#ef4444');
                px(ctx, 7, 2, 2, 6, '#ef4444');
                px(ctx, 5, 4, 6, 2, '#ef4444');
                break;

            case TILE_IDS.SHOP_WALL:
                px(ctx, 0, 0, 16, 16, '#e7c697');
                px(ctx, 0, 11, 16, 5, '#b45309');
                px(ctx, 2, 3, 12, 6, '#78350f');
                px(ctx, 3, 4, 10, 4, '#fde68a');
                break;

            case TILE_IDS.SERRA_GRASS:
                px(ctx, 0, 0, 16, 16, PALETTE.serraGrass1);
                px(ctx, 1, 4, 2, 2, PALETTE.serraGrass2);
                px(ctx, 9, 2, 2, 2, '#2d6a4f');
                px(ctx, 6, 11, 3, 2, PALETTE.serraGrass2);
                px(ctx, 13, 12, 2, 2, '#2d6a4f');
                break;

            case TILE_IDS.SERRA_PATH:
                px(ctx, 0, 0, 16, 16, '#c29563');
                px(ctx, 2, 2, 3, 2, '#a87a4a');
                px(ctx, 10, 8, 4, 2, '#a87a4a');
                px(ctx, 4, 12, 2, 2, '#d9b082');
                break;

            case TILE_IDS.SERRA_CLIFF:
                px(ctx, 0, 0, 16, 16, PALETTE.serraRock);
                px(ctx, 0, 0, 16, 3, '#3b7c42');
                px(ctx, 0, 3, 16, 2, PALETTE.serraRockDark);
                px(ctx, 3, 7, 5, 3, '#94a3b8');
                px(ctx, 10, 10, 4, 4, PALETTE.serraRockDark);
                break;

            case TILE_IDS.RIPARIAN_GRASS:
                px(ctx, 0, 0, 16, 16, '#2d8a56');
                px(ctx, 2, 2, 2, 3, '#40a86d');
                px(ctx, 10, 6, 2, 4, '#1e663d');
                px(ctx, 5, 11, 3, 2, '#52c482');
                break;

            case TILE_IDS.RIVER_LOW:
                px(ctx, 0, 0, 16, 16, PALETTE.waterDry);
                px(ctx, 2, 3, 12, 10, PALETTE.waterShallow);
                px(ctx, 4 + (v * 2), 6, 4, 1, '#bae6fd');
                px(ctx, 3, 11, 3, 2, '#786851');
                break;

            case TILE_IDS.RIVER_FULL:
                px(ctx, 0, 0, 16, 16, PALETTE.waterDeep);
                px(ctx, 0, 2, 16, 12, PALETTE.waterMid);
                px(ctx, (2 + v * 4) % 12, 5, 5, 1, PALETTE.waterLight);
                px(ctx, (8 + v * 4) % 11, 11, 4, 1, PALETTE.waterLight);
                break;

            case TILE_IDS.BRIDGE:
                px(ctx, 0, 0, 16, 16, PALETTE.waterDeep);
                px(ctx, 0, 1, 16, 14, PALETTE.wood1);
                for (let bx = 0; bx < 16; bx += 4) {
                    px(ctx, bx, 1, 1, 14, PALETTE.wood2);
                }
                px(ctx, 0, 1, 16, 2, PALETTE.wood3);
                px(ctx, 0, 13, 16, 2, PALETTE.wood2);
                break;

            case TILE_IDS.OBS_FLOOR:
                px(ctx, 0, 0, 16, 16, '#cbd5e1');
                px(ctx, 0, 0, 16, 1, '#94a3b8');
                px(ctx, 0, 0, 1, 16, '#94a3b8');
                px(ctx, 8, 8, 7, 7, '#dbe4ee');
                break;

            case TILE_IDS.PLAZA_TILE:
                px(ctx, 0, 0, 16, 16, PALETTE.plaza1);
                px(ctx, 0, 0, 8, 8, PALETTE.plaza2);
                px(ctx, 8, 8, 8, 8, PALETTE.plaza2);
                px(ctx, 0, 0, 16, 1, '#9e927a');
                px(ctx, 0, 0, 1, 16, '#9e927a');
                break;

            case TILE_IDS.CHAMBER_FLOOR:
                px(ctx, 0, 0, 16, 16, '#d6c8b0');
                px(ctx, 0, 8, 16, 1, '#bfa98a');
                px(ctx, 8, 0, 1, 16, '#bfa98a');
                px(ctx, 2, 2, 4, 4, '#e4d8c3');
                break;

            case TILE_IDS.CHAMBER_CARPET:
                px(ctx, 0, 0, 16, 16, '#14532d');
                px(ctx, 0, 0, 2, 16, '#eab308');
                px(ctx, 14, 0, 2, 16, '#eab308');
                px(ctx, 5, 4, 6, 8, '#166534');
                break;

            case TILE_IDS.CHAMBER_WALL:
                px(ctx, 0, 0, 16, 16, PALETTE.wallChamber);
                px(ctx, 0, 0, 16, 3, '#b8a990');
                px(ctx, 2, 4, 3, 12, PALETTE.wallChamberCol);
                px(ctx, 11, 4, 3, 12, PALETTE.wallChamberCol);
                px(ctx, 0, 14, 16, 2, '#96876f');
                break;

            case TILE_IDS.PLANT_FLOOR:
                px(ctx, 0, 0, 16, 16, '#475569');
                px(ctx, 0, 0, 16, 1, '#334155');
                px(ctx, 0, 0, 1, 16, '#334155');
                px(ctx, 3, 3, 2, 2, '#64748b');
                px(ctx, 11, 11, 2, 2, '#64748b');
                break;

            case TILE_IDS.PLANT_WALL:
                px(ctx, 0, 0, 16, 16, '#334155');
                px(ctx, 0, 12, 16, 4, '#eab308');
                for (let sx = 0; sx < 16; sx += 4) {
                    px(ctx, sx, 12, 2, 4, '#1e293b');
                }
                px(ctx, 2, 3, 12, 6, '#1e293b');
                px(ctx, 4, 5, 8, 2, '#475569');
                break;

            case TILE_IDS.PORTAL_NEXT:
            case TILE_IDS.PORTAL_PREV:
                px(ctx, 0, 0, 16, 16, '#0f3830');
                px(ctx, 2, 2, 12, 12, tileId === TILE_IDS.PORTAL_NEXT ? '#10b981' : '#0284c7');
                px(ctx, 4, 4, 8, 8, tileId === TILE_IDS.PORTAL_NEXT ? '#6ee7b7' : '#7dd3fc');
                if (tileId === TILE_IDS.PORTAL_NEXT) {
                    px(ctx, 6, 7, 4, 2, '#061c18');
                    px(ctx, 8, 5, 2, 6, '#061c18');
                    px(ctx, 10, 6, 2, 4, '#061c18');
                } else {
                    px(ctx, 6, 7, 4, 2, '#061c18');
                    px(ctx, 6, 5, 2, 6, '#061c18');
                    px(ctx, 4, 6, 2, 4, '#061c18');
                }
                break;

            default:
                px(ctx, 0, 0, 16, 16, PALETTE.grass1);
                break;
        }
        return canvas;
    }

    // =========================================================================
    // 2. RENDERIZADORES DE PROPS / OBJETOS INTERATIVOS
    // =========================================================================
    function drawPropUncached(ctx, propId, x, y, tick, flags) {
        const f = flags || {};
        const t = Math.floor((tick || 0) / 8);

        switch (propId) {
            case PROP_IDS.DESK:
                px(ctx, x + 2, y + 12, 12, 3, PALETTE.shadow);
                px(ctx, x + 2, y + 5, 12, 7, PALETTE.wood1);
                px(ctx, x + 2, y + 5, 12, 2, PALETTE.wood3);
                px(ctx, x + 3, y + 12, 2, 3, PALETTE.metalDark);
                px(ctx, x + 11, y + 12, 2, 3, PALETTE.metalDark);
                px(ctx, x + 4, y + 7, 4, 3, '#f8fafc');
                px(ctx, x + 9, y + 8, 2, 1, '#0284c7');
                break;

            case PROP_IDS.BLACKBOARD:
                px(ctx, x + 1, y + 2, 14, 10, PALETTE.wood2);
                px(ctx, x + 2, y + 3, 12, 8, '#14532d');
                px(ctx, x + 3, y + 5, 5, 1, '#e2e8f0');
                px(ctx, x + 3, y + 7, 8, 1, '#fde047');
                px(ctx, x + 3, y + 9, 4, 1, '#7dd3fc');
                break;

            case PROP_IDS.FAN:
                px(ctx, x + 6, y + 11, 4, 4, '#334155');
                px(ctx, x + 4, y + 14, 8, 2, '#1e293b');
                px(ctx, x + 3, y + 2, 10, 10, '#475569');
                px(ctx, x + 4, y + 3, 8, 8, '#0f172a');
                if (t % 2 === 0) {
                    px(ctx, x + 7, y + 3, 2, 8, '#38bdf8');
                    px(ctx, x + 4, y + 6, 8, 2, '#38bdf8');
                } else {
                    px(ctx, x + 5, y + 4, 2, 2, '#7dd3fc');
                    px(ctx, x + 9, y + 4, 2, 2, '#7dd3fc');
                    px(ctx, x + 5, y + 8, 2, 2, '#7dd3fc');
                    px(ctx, x + 9, y + 8, 2, 2, '#7dd3fc');
                }
                px(ctx, x + 7, y + 6, 2, 2, '#e2e8f0');
                break;

            case PROP_IDS.BENCH_METAL_WOOD:
                px(ctx, x + 1, y + 12, 14, 3, PALETTE.shadow);
                px(ctx, x + 1, y + 6, 14, 6, '#334155');
                px(ctx, x + 2, y + 4, 5, 5, PALETTE.wood1);
                px(ctx, x + 2, y + 4, 5, 1, PALETTE.wood3);
                px(ctx, x + 9, y + 4, 5, 5, PALETTE.metal1);
                px(ctx, x + 9, y + 4, 5, 1, PALETTE.metal2);
                px(ctx, x + 11, y + 6, 2, 1, '#f8fafc');
                break;

            case PROP_IDS.CAR_CLOSED:
                px(ctx, x + 1, y + 12, 14, 3, PALETTE.shadow);
                px(ctx, x + 1, y + 6, 14, 6, '#b91c1c');
                px(ctx, x + 3, y + 3, 10, 4, '#dc2626');
                px(ctx, x + 4, y + 4, 8, 3, '#bae6fd');
                px(ctx, x + 2, y + 11, 3, 3, '#0f172a');
                px(ctx, x + 11, y + 11, 3, 3, '#0f172a');
                if (t % 2 === 0) {
                    px(ctx, x + 5, y + 1, 1, 2, '#f97316');
                    px(ctx, x + 10, y + 0, 1, 2, '#ef4444');
                } else {
                    px(ctx, x + 6, y + 0, 1, 2, '#f97316');
                    px(ctx, x + 9, y + 1, 1, 2, '#ef4444');
                }
                break;

            case PROP_IDS.TREE_YOUNG:
                px(ctx, x + 5, y + 13, 6, 2, PALETTE.shadow);
                px(ctx, x + 7, y + 9, 2, 5, PALETTE.trunk);
                px(ctx, x + 5, y + 5, 6, 5, PALETTE.leafMid);
                px(ctx, x + 6, y + 4, 4, 3, PALETTE.leafLight);
                break;

            case PROP_IDS.TREE_ADULT:
                px(ctx, x + 2, y + 13, 12, 3, PALETTE.shadow);
                px(ctx, x + 6, y + 9, 4, 6, PALETTE.trunk);
                px(ctx, x + 7, y + 10, 1, 5, PALETTE.trunkLight);
                px(ctx, x + 2, y + 3, 12, 8, PALETTE.leafDark);
                px(ctx, x + 3, y + 2, 10, 7, PALETTE.leafMid);
                px(ctx, x + 4, y + 1, 6, 4, PALETTE.leafLight);
                break;

            case PROP_IDS.SCHOOL_SIGN:
            case PROP_IDS.POSTO_SIGN:
                px(ctx, x + 7, y + 10, 2, 5, '#475569');
                px(ctx, x + 2, y + 3, 12, 8, propId === PROP_IDS.POSTO_SIGN ? '#f8fafc' : '#14532d');
                px(ctx, x + 3, y + 4, 10, 6, propId === PROP_IDS.POSTO_SIGN ? '#0ea5e9' : '#10b981');
                px(ctx, x + 4, y + 6, 8, 2, '#ffffff');
                break;

            case PROP_IDS.WATER_FOUNTAIN:
            case PROP_IDS.SOLAR_DRINKER:
                px(ctx, x + 4, y + 6, 8, 9, '#cbd5e1');
                px(ctx, x + 5, y + 7, 6, 3, '#0284c7');
                px(ctx, x + 7, y + 5, 2, 2, '#38bdf8');
                if (propId === PROP_IDS.SOLAR_DRINKER) {
                    px(ctx, x + 2, y + 1, 12, 3, '#1e3a8a');
                    px(ctx, x + 3, y + 2, 10, 1, '#38bdf8');
                }
                break;

            case PROP_IDS.BUS_STOP_HOT:
                px(ctx, x + 2, y + 4, 1, 11, '#475569');
                px(ctx, x + 13, y + 4, 1, 11, '#475569');
                px(ctx, x + 1, y + 2, 14, 3, '#64748b');
                px(ctx, x + 4, y + 11, 8, 3, '#94a3b8');
                if (t % 2 === 0) px(ctx, x + 6, y + 0, 4, 1, '#ef4444');
                break;

            case PROP_IDS.BUS_STOP_SHADED:
                px(ctx, x + 2, y + 4, 1, 11, '#334155');
                px(ctx, x + 13, y + 4, 1, 11, '#334155');
                px(ctx, x + 1, y + 2, 14, 3, '#eef4f7');
                px(ctx, x + 2, y + 1, 12, 2, '#2e8b57');
                px(ctx, x + 4, y + 11, 8, 3, PALETTE.wood1);
                px(ctx, x + 3, y + 14, 10, 2, PALETTE.shadow);
                break;

            case PROP_IDS.SHOP_AWNING:
                px(ctx, x + 1, y + 3, 14, 6, '#dc2626');
                px(ctx, x + 3, y + 3, 2, 6, '#ffffff');
                px(ctx, x + 7, y + 3, 2, 6, '#ffffff');
                px(ctx, x + 11, y + 3, 2, 6, '#ffffff');
                px(ctx, x + 2, y + 9, 12, 5, '#78350f');
                break;

            case PROP_IDS.DIESEL_GEN:
                px(ctx, x + 2, y + 6, 12, 8, '#64748b');
                px(ctx, x + 3, y + 7, 10, 6, '#b45309');
                px(ctx, x + 4, y + 9, 4, 2, '#1e293b');
                px(ctx, x + 11, y + 3, 2, 4, '#334155');
                px(ctx, x + 10 + (t % 2), y + 0, 4, 3, 'rgba(100, 116, 139, 0.85)');
                break;

            case PROP_IDS.TRASH_FIRE:
                px(ctx, x + 2, y + 10, 12, 5, '#475569');
                px(ctx, x + 4, y + 9, 8, 4, '#78350f');
                px(ctx, x + 5, y + 6 - (t % 2), 6, 5, '#f97316');
                px(ctx, x + 6, y + 7 - (t % 2), 4, 3, '#fde047');
                px(ctx, x + 4 + (t % 3), y + 1, 5, 3, 'rgba(100, 116, 139, 0.78)');
                break;

            case PROP_IDS.TRASH_CLEAN:
                px(ctx, x + 2, y + 7, 4, 7, '#059669');
                px(ctx, x + 6, y + 7, 4, 7, '#0284c7');
                px(ctx, x + 10, y + 7, 4, 7, '#eab308');
                px(ctx, x + 2, y + 6, 12, 1, '#f8fafc');
                break;

            case PROP_IDS.BENCH_PARK:
                px(ctx, x + 2, y + 6, 12, 3, PALETTE.wood1);
                px(ctx, x + 2, y + 10, 12, 2, PALETTE.wood3);
                px(ctx, x + 3, y + 12, 2, 3, '#334155');
                px(ctx, x + 11, y + 12, 2, 3, '#334155');
                break;

            case PROP_IDS.WEATHER_STATION:
                px(ctx, x + 7, y + 5, 2, 10, '#cbd5e1');
                px(ctx, x + 4, y + 14, 8, 2, '#64748b');
                px(ctx, x + 4, y + 4, 8, 4, '#f8fafc');
                px(ctx, x + 5, y + 5, 6, 2, '#0ea5e9');
                px(ctx, x + 4 + (t % 2), y + 1, 8, 1, '#94a3b8');
                px(ctx, x + 3 + (t % 2), y + 1, 2, 2, '#ef4444');
                px(ctx, x + 11 - (t % 2), y + 1, 2, 2, '#ef4444');
                break;

            case PROP_IDS.SOLAR_PANEL:
                px(ctx, x + 6, y + 11, 4, 4, '#475569');
                px(ctx, x + 1, y + 3, 14, 9, '#0f172a');
                px(ctx, x + 2, y + 4, 12, 7, '#1d4ed8');
                px(ctx, x + 6, y + 4, 1, 7, '#60a5fa');
                px(ctx, x + 10, y + 4, 1, 7, '#60a5fa');
                px(ctx, x + 2, y + 7, 12, 1, '#60a5fa');
                if (t % 4 === 0) px(ctx, x + 3, y + 5, 2, 1, '#e0f2fe');
                break;

            case PROP_IDS.OBSERVATORY_DOME:
                px(ctx, x + 1, y + 9, 14, 6, '#e2e8f0');
                px(ctx, x + 2, y + 4, 12, 6, '#f8fafc');
                px(ctx, x + 4, y + 2, 8, 3, '#cbd5e1');
                px(ctx, x + 7, y + 3, 2, 7, '#0f172a');
                px(ctx, x + 6, y + 11, 4, 4, '#0284c7');
                break;

            case PROP_IDS.FLYING_RIVER_TREE:
                px(ctx, x + 2, y + 13, 12, 3, PALETTE.shadow);
                px(ctx, x + 6, y + 9, 4, 6, PALETTE.trunk);
                px(ctx, x + 1, y + 2, 14, 8, '#14532d');
                px(ctx, x + 2, y + 1, 12, 7, '#15803d');
                px(ctx, x + 4, y + 1, 7, 4, '#4ade80');
                px(ctx, x + 5, y - 1 - (t % 3), 2, 2, 'rgba(186, 230, 253, 0.85)');
                px(ctx, x + 10, y - 2 - ((t + 1) % 3), 2, 2, 'rgba(186, 230, 253, 0.75)');
                break;

            case PROP_IDS.RADIO_TOWER:
                px(ctx, x + 7, y + 2, 2, 13, '#94a3b8');
                px(ctx, x + 4, y + 11, 8, 2, '#64748b');
                px(ctx, x + 5, y + 7, 6, 1, '#64748b');
                px(ctx, x + 7, y + 1, 2, 2, t % 2 === 0 ? '#ef4444' : '#fca5a5');
                if (t % 2 === 0) {
                    px(ctx, x + 3, y + 2, 2, 1, '#f59e0b');
                    px(ctx, x + 11, y + 2, 2, 1, '#f59e0b');
                }
                break;

            case PROP_IDS.RURAL_TRUCK:
                px(ctx, x + 1, y + 6, 9, 6, '#059669');
                px(ctx, x + 10, y + 7, 5, 5, '#e2e8f0');
                px(ctx, x + 11, y + 8, 3, 2, '#38bdf8');
                px(ctx, x + 3, y + 12, 3, 3, '#0f172a');
                px(ctx, x + 11, y + 12, 3, 3, '#0f172a');
                break;

            case PROP_IDS.SMOKE_PIT:
                px(ctx, x + 2, y + 10, 12, 5, '#292524');
                px(ctx, x + 4, y + 9, 8, 3, '#ea580c');
                px(ctx, x + 3 + (t % 3), y + 3, 5, 4, 'rgba(100, 116, 139, 0.85)');
                px(ctx, x + 8 - (t % 2), y + 0, 5, 4, 'rgba(71, 85, 105, 0.72)');
                break;

            case PROP_IDS.CHAMBER_PODIUM:
                px(ctx, x + 2, y + 4, 12, 10, PALETTE.wood2);
                px(ctx, x + 3, y + 5, 10, 3, PALETTE.wood3);
                px(ctx, x + 7, y + 2, 2, 3, '#94a3b8');
                px(ctx, x + 6, y + 9, 4, 3, '#eab308');
                break;

            case PROP_IDS.CHAMBER_PILLAR:
                px(ctx, x + 4, y + 1, 8, 14, '#f8fafc');
                px(ctx, x + 3, y + 1, 10, 2, '#cbd5e1');
                px(ctx, x + 3, y + 13, 10, 2, '#cbd5e1');
                px(ctx, x + 6, y + 3, 1, 10, '#cbd5e1');
                px(ctx, x + 9, y + 3, 1, 10, '#cbd5e1');
                break;

            case PROP_IDS.CHAMBER_SEAT_ALLY:
                px(ctx, x + 2, y + 6, 12, 7, '#065f46');
                px(ctx, x + 3, y + 7, 10, 4, '#10b981');
                break;

            case PROP_IDS.CHAMBER_SEAT_HOSTILE:
                px(ctx, x + 2, y + 6, 12, 7, '#7f1d1d');
                px(ctx, x + 3, y + 7, 10, 4, '#ef4444');
                break;

            case PROP_IDS.SUBSTATION:
                px(ctx, x + 2, y + 4, 12, 10, '#475569');
                px(ctx, x + 3, y + 5, 10, 8, '#334155');
                px(ctx, x + 4, y + 6, 3, 5, '#64748b');
                px(ctx, x + 9, y + 6, 3, 5, '#64748b');
                if (!f.f4_solar_grid_built && t % 2 === 0) {
                    px(ctx, x + 7, y + 1, 2, 3, '#facc15');
                    px(ctx, x + 6, y + 2, 4, 1, '#f97316');
                }
                break;

            case PROP_IDS.POWER_TOWER:
                px(ctx, x + 7, y + 1, 2, 14, '#94a3b8');
                px(ctx, x + 2, y + 4, 12, 1, '#cbd5e1');
                px(ctx, x + 4, y + 8, 8, 1, '#cbd5e1');
                px(ctx, x + 4, y + 14, 8, 1, '#475569');
                break;

            case PROP_IDS.WIND_TURBINE:
                px(ctx, x + 7, y + 6, 2, 9, '#f1f5f9');
                px(ctx, x + 5, y + 14, 6, 2, '#94a3b8');
                px(ctx, x + 7, y + 5, 2, 2, '#38bdf8');
                if (t % 2 === 0) {
                    px(ctx, x + 7, y + 0, 2, 5, '#ffffff');
                    px(ctx, x + 2, y + 6, 5, 2, '#ffffff');
                    px(ctx, x + 9, y + 7, 5, 2, '#e2e8f0');
                } else {
                    px(ctx, x + 3, y + 2, 4, 2, '#ffffff');
                    px(ctx, x + 9, y + 2, 4, 2, '#ffffff');
                    px(ctx, x + 7, y + 7, 2, 5, '#e2e8f0');
                }
                break;

            case PROP_IDS.THERMAL_CHIMNEY:
                px(ctx, x + 4, y + 4, 8, 11, '#64748b');
                px(ctx, x + 4, y + 6, 8, 2, '#dc2626');
                px(ctx, x + 4, y + 10, 8, 2, '#dc2626');
                px(ctx, x + 3, y + 3, 10, 2, '#334155');
                if (!f.f4_solar_grid_built) {
                    px(ctx, x + 5 + (t % 3), y + 0, 6, 3, 'rgba(71, 85, 105, 0.88)');
                }
                break;

            case PROP_IDS.SPONGE_GARDEN:
                px(ctx, x + 1, y + 4, 14, 10, '#059669');
                px(ctx, x + 3, y + 6, 10, 6, '#0ea5e9');
                px(ctx, x + 5, y + 7, 6, 3, '#7dd3fc');
                px(ctx, x + 2, y + 3, 3, 3, '#34d399');
                px(ctx, x + 11, y + 3, 3, 3, '#34d399');
                break;

            default:
                px(ctx, x + 3, y + 3, 10, 10, '#10b981');
                break;
        }
    }

    // =========================================================================
    // 3. SPRITES ANIMADOS DOS PERSONAGENS (16x16 EM 4 DIREÇÕES + 4 FRAMES)
    // =========================================================================
    function buildCharacterFrame(spriteId, dir, frameIdx) {
        const { canvas, ctx } = createCanvas(16, 16);
        const s = CHAR_SPECS[spriteId] || CHAR_SPECS.lia;
        const step = frameIdx % 4;
        const bob = (step === 1 || step === 3) ? -1 : 0;
        const leftLegOff = step === 1 ? -1 : (step === 3 ? 1 : 0);
        const rightLegOff = step === 1 ? 1 : (step === 3 ? -1 : 0);

        px(ctx, 4, 14, 8, 2, PALETTE.shadow);

        px(ctx, 5, 12 + Math.max(0, leftLegOff), 2, 3, s.pants);
        px(ctx, 9, 12 + Math.max(0, rightLegOff), 2, 3, s.pants);
        px(ctx, 5, 14 + Math.min(0, leftLegOff), 2, 1, PALETTE.ink);
        px(ctx, 9, 14 + Math.min(0, rightLegOff), 2, 1, PALETTE.ink);

        px(ctx, 4, 8 + bob, 8, 5, s.shirt);
        px(ctx, 5, 9 + bob, 6, 3, s.accent);
        if (s.apron) px(ctx, 5, 9 + bob, 6, 4, s.apron);
        if (s.tie && dir !== 'up') px(ctx, 7, 9 + bob, 2, 3, s.tie);
        if (s.scarf) px(ctx, 5, 8 + bob, 6, 2, s.scarf);
        if (s.crossBadge && dir !== 'up') px(ctx, 7, 9 + bob, 2, 2, '#ef4444');

        const armSwing = step === 1 ? 1 : (step === 3 ? -1 : 0);
        px(ctx, 3, 8 + bob + Math.max(0, armSwing), 1, 4, s.shirt);
        px(ctx, 12, 8 + bob + Math.max(0, -armSwing), 1, 4, s.shirt);
        px(ctx, 3, 11 + bob + Math.max(0, armSwing), 1, 1, s.skin);
        px(ctx, 12, 11 + bob + Math.max(0, -armSwing), 1, 1, s.skin);

        px(ctx, 4, 2 + bob, 8, 6, s.skin);
        px(ctx, 4, 2 + bob, 8, 2, s.hair);

        if (s.hairStyle === 'afro') {
            px(ctx, 3, 1 + bob, 10, 3, s.hair);
            px(ctx, 3, 3 + bob, 1, 2, s.hair);
            px(ctx, 12, 3 + bob, 1, 2, s.hair);
        } else if (s.hairStyle === 'ponytail') {
            px(ctx, 3, 2 + bob, 10, 2, s.hair);
            if (dir !== 'down') {
                px(ctx, dir === 'left' ? 12 : 2, 4 + bob, 2, 3, s.hair);
            } else {
                px(ctx, 12, 4 + bob, 1, 3, s.hair);
            }
        } else if (s.hairStyle === 'braids') {
            px(ctx, 3, 2 + bob, 1, 5, s.hair);
            px(ctx, 12, 2 + bob, 1, 5, s.hair);
            if (s.bandana) px(ctx, 4, 2 + bob, 8, 1, s.bandana);
        } else if (s.hairStyle === 'bob') {
            px(ctx, 3, 2 + bob, 1, 5, s.hair);
            px(ctx, 12, 2 + bob, 1, 5, s.hair);
            if (s.hairClip && dir !== 'up') px(ctx, 10, 3 + bob, 2, 1, s.hairClip);
        } else if (s.hairStyle === 'bun') {
            px(ctx, 6, 0 + bob, 4, 2, s.hair);
        } else if (s.hairStyle === 'cap') {
            px(ctx, 3, 1 + bob, 10, 2, s.capColor || '#1d4ed8');
            if (dir === 'right') px(ctx, 11, 2 + bob, 3, 1, s.capColor || '#1d4ed8');
            if (dir === 'left') px(ctx, 2, 2 + bob, 3, 1, s.capColor || '#1d4ed8');
        } else if (s.hairStyle === 'headphones') {
            px(ctx, 3, 3 + bob, 1, 3, '#ef4444');
            px(ctx, 12, 3 + bob, 1, 3, '#ef4444');
            px(ctx, 4, 1 + bob, 8, 1, '#334155');
        } else if (s.hairStyle === 'wavy') {
            px(ctx, 4, 1 + bob, 8, 2, s.hair);
            px(ctx, 3, 2 + bob, 1, 2, s.hair);
            px(ctx, 12, 2 + bob, 1, 2, s.hair);
        }

        if (dir === 'up') {
            px(ctx, 4, 2 + bob, 8, 5, s.hair);
            if (s.hairStyle === 'cap') px(ctx, 4, 1 + bob, 8, 3, s.capColor || '#1d4ed8');
        } else if (dir === 'left') {
            px(ctx, 5, 4 + bob, 1, 2, PALETTE.ink);
            if (s.glasses) px(ctx, 4, 4 + bob, 3, 2, 'rgba(186,230,253,0.65)');
            if (s.mustache) px(ctx, 4, 6 + bob, 3, 1, s.hair);
        } else if (dir === 'right') {
            px(ctx, 10, 4 + bob, 1, 2, PALETTE.ink);
            if (s.glasses) px(ctx, 9, 4 + bob, 3, 2, 'rgba(186,230,253,0.65)');
            if (s.mustache) px(ctx, 9, 6 + bob, 3, 1, s.hair);
        } else {
            px(ctx, 5, 4 + bob, 2, 2, '#ffffff');
            px(ctx, 9, 4 + bob, 2, 2, '#ffffff');
            px(ctx, 6, 4 + bob, 1, 2, PALETTE.ink);
            px(ctx, 10, 4 + bob, 1, 2, PALETTE.ink);
            if (s.glasses) {
                px(ctx, 4, 4 + bob, 4, 1, '#38bdf8');
                px(ctx, 8, 4 + bob, 4, 1, '#38bdf8');
            }
            if (s.goggles) {
                px(ctx, 5, 2 + bob, 2, 1, '#bae6fd');
                px(ctx, 9, 2 + bob, 2, 1, '#bae6fd');
            }
            if (s.mustache || s.beard) {
                px(ctx, 6, 6 + bob, 4, 1, s.hair);
            }
        }

        if (s.tool === 'ir' && dir !== 'up') {
            px(ctx, 12, 9 + bob, 2, 2, '#fbbf24');
            px(ctx, 14, 9 + bob, 1, 1, '#ef4444');
        } else if (s.tool === 'wrench' && dir !== 'up') {
            px(ctx, 12, 9 + bob, 2, 3, '#cbd5e1');
        } else if (s.tool === 'board' && dir !== 'up') {
            px(ctx, 12, 9 + bob, 2, 3, '#d97706');
            px(ctx, 12, 10 + bob, 1, 1, '#ffffff');
        }

        return canvas;
    }

    // =========================================================================
    // 4. RETRATOS DETALHADOS EM PIXEL ART (BASE 32x32 COM EXPRESSÕES)
    // =========================================================================
    function drawPortrait(canvasEl, spriteId, mood) {
        if (!canvasEl) return;
        const { canvas: buf, ctx } = createCanvas(32, 32);
        const m = mood || 'neutral';

        if (spriteId && spriteId.indexOf('boss_') === 0) {
            drawBossPortrait32(ctx, spriteId);
        } else {
            const s = CHAR_SPECS[spriteId] || CHAR_SPECS.lia;

            px(ctx, 0, 0, 32, 32, '#0a1f1b');
            px(ctx, 1, 1, 30, 30, '#102e28');
            px(ctx, 2, 2, 28, 12, '#163c34');

            px(ctx, 5, 22, 22, 10, s.shirt);
            px(ctx, 8, 23, 16, 9, s.accent);
            if (s.apron) px(ctx, 9, 23, 14, 9, s.apron);
            if (s.tie) px(ctx, 14, 23, 4, 9, s.tie);
            if (s.scarf) px(ctx, 8, 21, 16, 4, s.scarf);
            if (s.crossBadge) {
                px(ctx, 20, 25, 4, 2, '#ef4444');
                px(ctx, 21, 24, 2, 4, '#ef4444');
            }

            px(ctx, 13, 19, 6, 4, s.skin);
            px(ctx, 13, 19, 6, 1, 'rgba(0,0,0,0.2)');

            if (s.hairStyle === 'ponytail') {
                px(ctx, 22, 10, 5, 9, s.hair);
                px(ctx, 21, 11, 2, 2, '#38bdf8');
            } else if (s.hairStyle === 'braids') {
                px(ctx, 6, 10, 3, 13, s.hair);
                px(ctx, 23, 10, 3, 13, s.hair);
            } else if (s.hairStyle === 'bob') {
                px(ctx, 6, 8, 20, 13, s.hair);
            } else if (s.hairStyle === 'afro') {
                px(ctx, 5, 2, 22, 13, s.hair);
            } else if (s.hairStyle === 'bun') {
                px(ctx, 11, 1, 10, 5, s.hair);
            }

            px(ctx, 9, 7, 14, 13, s.skin);
            px(ctx, 8, 11, 1, 4, s.skin);
            px(ctx, 23, 11, 1, 4, s.skin);

            px(ctx, 8, 5, 16, 4, s.hair);
            px(ctx, 8, 8, 2, 3, s.hair);
            px(ctx, 22, 8, 2, 3, s.hair);

            if (s.hairStyle === 'cap') {
                px(ctx, 7, 3, 18, 5, s.capColor || '#1d4ed8');
                px(ctx, 6, 7, 20, 2, '#1e3a8a');
            } else if (s.hairStyle === 'headphones') {
                px(ctx, 6, 10, 3, 6, '#dc2626');
                px(ctx, 23, 10, 3, 6, '#dc2626');
                px(ctx, 8, 3, 16, 2, '#334155');
            } else if (s.hairStyle === 'wavy') {
                px(ctx, 9, 4, 14, 3, s.hair);
                px(ctx, 11, 7, 4, 2, s.hair);
            }
            if (s.bandana) px(ctx, 8, 6, 16, 2, s.bandana);
            if (s.goggles) {
                px(ctx, 10, 4, 5, 3, '#334155');
                px(ctx, 17, 4, 5, 3, '#334155');
                px(ctx, 11, 5, 3, 1, '#bae6fd');
                px(ctx, 18, 5, 3, 1, '#bae6fd');
            }
            if (s.hairClip) px(ctx, 19, 7, 3, 2, s.hairClip);

            px(ctx, 11, 12, 3, 3, '#ffffff');
            px(ctx, 18, 12, 3, 3, '#ffffff');
            px(ctx, 12, 13, 2, 2, PALETTE.ink);
            px(ctx, 19, 13, 2, 2, PALETTE.ink);

            if (m === 'angry' || m === 'tense') {
                px(ctx, 11, 10, 3, 1, PALETTE.ink);
                px(ctx, 13, 11, 1, 1, PALETTE.ink);
                px(ctx, 18, 10, 3, 1, PALETTE.ink);
                px(ctx, 18, 11, 1, 1, PALETTE.ink);
            } else if (m === 'surprised') {
                px(ctx, 11, 10, 3, 1, PALETTE.ink);
                px(ctx, 18, 10, 3, 1, PALETTE.ink);
            } else {
                px(ctx, 11, 11, 3, 1, s.hair);
                px(ctx, 18, 11, 3, 1, s.hair);
            }

            if (s.glasses) {
                px(ctx, 10, 11, 5, 1, '#38bdf8');
                px(ctx, 10, 15, 5, 1, '#38bdf8');
                px(ctx, 17, 11, 5, 1, '#38bdf8');
                px(ctx, 17, 15, 5, 1, '#38bdf8');
                px(ctx, 15, 13, 2, 1, '#38bdf8');
            }

            if (s.mustache) px(ctx, 12, 16, 8, 2, s.hair);
            if (s.beard) px(ctx, 10, 17, 12, 3, s.hair);

            if (m === 'happy' || m === 'convinced') {
                px(ctx, 13, 17, 6, 1, '#7f1d1d');
                px(ctx, 14, 18, 4, 1, '#ffffff');
            } else if (m === 'angry') {
                px(ctx, 13, 18, 6, 1, '#7f1d1d');
                px(ctx, 14, 17, 4, 1, '#7f1d1d');
            } else if (m === 'tense') {
                px(ctx, 13, 17, 6, 1, '#451a03');
                px(ctx, 21, 10, 1, 2, '#38bdf8');
            } else if (m === 'surprised') {
                px(ctx, 15, 17, 2, 2, '#7f1d1d');
            } else {
                px(ctx, 14, 17, 4, 1, '#7c2d12');
            }

            if (s.tool === 'ir') {
                px(ctx, 24, 24, 5, 3, '#fbbf24');
                px(ctx, 29, 25, 2, 1, '#ef4444');
            } else if (s.tool === 'book') {
                px(ctx, 24, 24, 5, 6, '#34d399');
                px(ctx, 25, 25, 3, 4, '#ecfdf5');
            } else if (s.tool === 'wrench') {
                px(ctx, 24, 23, 2, 7, '#cbd5e1');
                px(ctx, 23, 22, 4, 2, '#94a3b8');
            } else if (s.tool === 'board') {
                px(ctx, 24, 23, 6, 7, '#b45309');
                px(ctx, 25, 24, 4, 5, '#f8fafc');
            }
        }

        const outCtx = canvasEl.getContext('2d');
        outCtx.imageSmoothingEnabled = false;
        outCtx.clearRect(0, 0, canvasEl.width, canvasEl.height);
        outCtx.drawImage(buf, 0, 0, canvasEl.width, canvasEl.height);
    }

    function drawBossPortrait32(ctx, bossId) {
        px(ctx, 0, 0, 32, 32, '#130b0d');
        if (bossId === 'boss_fibrocimento') {
            px(ctx, 3, 8, 26, 16, '#475569');
            for (let x = 5; x < 28; x += 4) px(ctx, x, 8, 2, 16, '#334155');
            px(ctx, 5, 16, 22, 8, '#ea580c');
            px(ctx, 9, 13, 4, 3, '#fef08a');
            px(ctx, 19, 13, 4, 3, '#fef08a');
            px(ctx, 11, 19, 10, 2, '#fde047');
        } else if (bossId === 'boss_mormaco') {
            px(ctx, 4, 6, 24, 18, '#6b21a8');
            px(ctx, 6, 10, 20, 14, '#c2410c');
            px(ctx, 9, 13, 4, 3, '#fde047');
            px(ctx, 19, 13, 4, 3, '#fde047');
            px(ctx, 10, 23, 12, 5, '#2b3137');
        } else if (bossId === 'boss_nevoa') {
            px(ctx, 4, 5, 24, 18, '#475569');
            px(ctx, 14, 12, 4, 16, '#94a3b8');
            px(ctx, 9, 10, 5, 4, '#f59e0b');
            px(ctx, 18, 10, 5, 4, '#ef4444');
        } else {
            px(ctx, 4, 4, 24, 24, '#1e293b');
            px(ctx, 8, 6, 6, 16, '#dc2626');
            px(ctx, 18, 6, 6, 16, '#dc2626');
            px(ctx, 11, 15, 10, 7, '#f97316');
            px(ctx, 12, 17, 3, 2, '#fef08a');
            px(ctx, 17, 17, 3, 2, '#fef08a');
        }
    }

    // =========================================================================
    // 5. CHEFES / ENCONTROS ANIMADOS ESTILO UNDERTALE (240x128)
    // =========================================================================
    function drawEncounterEnemy(canvasEl, enemyId, tick, stability, tension) {
        if (!canvasEl) return;
        const ctx = canvasEl.getContext('2d');
        ctx.imageSmoothingEnabled = false;
        const w = canvasEl.width;
        const h = canvasEl.height;
        const t = tick || 0;
        const stab = Math.max(0, Math.min(100, stability || 0));
        const bob = Math.round(Math.sin(t * 0.08) * 3);

        ctx.clearRect(0, 0, w, h);

        const calmRatio = stab / 100;
        px(ctx, 0, 0, w, h, calmRatio > 0.65 ? '#0a2420' : '#140c0f');
        for (let gx = 0; gx < w; gx += 16) px(ctx, gx, 0, 1, h, 'rgba(52, 211, 153, 0.08)');
        for (let gy = 0; gy < h; gy += 16) px(ctx, 0, gy, w, 1, 'rgba(52, 211, 153, 0.08)');

        const cx = Math.floor(w / 2);

        if (enemyId === 'boss_fibrocimento') {
            const roofMain = calmRatio > 0.65 ? '#cbd5e1' : '#475569';
            const roofShade = calmRatio > 0.65 ? '#94a3b8' : '#334155';
            const coreCol = calmRatio > 0.65 ? '#38bdf8' : '#f97316';

            for (let i = -2; i <= 2; i++) {
                const rx = cx + i * 28 + ((t % 12) - 6);
                px(ctx, rx, 6, 4, 18, '#facc15');
            }

            px(ctx, cx - 64, 30 + bob, 128, 34, roofMain);
            for (let ox = cx - 60; ox < cx + 60; ox += 12) px(ctx, ox, 30 + bob, 5, 34, roofShade);
            px(ctx, cx - 50, 64 + bob, 100, 42, '#1e293b');
            px(ctx, cx - 44, 70 + bob, 88, 30, coreCol);
            px(ctx, cx - 28, 76 + bob, 14, 10, '#0f172a');
            px(ctx, cx + 14, 76 + bob, 14, 10, '#0f172a');
            px(ctx, cx - 24, 79 + bob, 6, 5, calmRatio > 0.65 ? '#7dd3fc' : '#fef08a');
            px(ctx, cx + 18, 79 + bob, 6, 5, calmRatio > 0.65 ? '#7dd3fc' : '#fef08a');
            px(ctx, cx - 18, 92 + bob, 36, 4, '#0f172a');
            if (calmRatio <= 0.7) {
                for (let k = 0; k < 4; k++) {
                    const hy = 112 - ((t + k * 9) % 24);
                    px(ctx, cx - 40 + k * 26, hy, 4, 6, '#fb7185');
                }
            }
        } else if (enemyId === 'boss_mormaco') {
            px(ctx, 20, 102, w - 40, 20, calmRatio > 0.65 ? '#166534' : '#2b3137');
            px(ctx, 40, 110, w - 80, 3, calmRatio > 0.65 ? '#4ade80' : '#eab308');

            const c1 = calmRatio > 0.65 ? '#0ea5e9' : '#7e22ce';
            const c2 = calmRatio > 0.65 ? '#34d399' : '#ea580c';
            px(ctx, cx - 52, 26 + bob, 104, 54, c1);
            px(ctx, cx - 64, 38 + bob, 128, 36, c2);
            px(ctx, cx - 36, 16 + bob, 72, 22, c1);

            px(ctx, cx - 26, 42 + bob, 14, 12, '#0f172a');
            px(ctx, cx + 12, 42 + bob, 14, 12, '#0f172a');
            px(ctx, cx - 22, 46 + bob, 6, 6, '#fef08a');
            px(ctx, cx + 16, 46 + bob, 6, 6, '#fef08a');

            for (let d = 0; d < 5; d++) {
                const dx = cx - 60 + d * 30;
                const dy = 78 + ((t + d * 7) % 20);
                px(ctx, dx, dy, 4, 6, '#7dd3fc');
            }
        } else if (enemyId === 'boss_nevoa') {
            px(ctx, cx - 6, 36, 12, 84, '#94a3b8');
            px(ctx, cx - 28, 92, 56, 6, '#64748b');
            px(ctx, cx - 18, 66, 36, 5, '#64748b');
            px(ctx, cx - 4, 24, 8, 10, (t % 16) < 8 ? '#ef4444' : '#fca5a5');

            const cloudCol = calmRatio > 0.65 ? '#e0f2fe' : '#475569';
            px(ctx, cx - 72, 28 + bob, 56, 32, cloudCol);
            px(ctx, cx + 16, 28 - bob, 56, 32, cloudCol);
            px(ctx, cx - 48, 36 + bob, 96, 34, calmRatio > 0.65 ? '#38bdf8' : '#334155');

            px(ctx, cx - 26, 46 + bob, 14, 10, '#0f172a');
            px(ctx, cx + 12, 46 + bob, 14, 10, '#0f172a');
            px(ctx, cx - 22, 49 + bob, 6, 4, calmRatio > 0.65 ? '#34d399' : '#f59e0b');
            px(ctx, cx + 16, 49 + bob, 6, 4, calmRatio > 0.65 ? '#34d399' : '#ef4444');

            const waveOff = (t % 16);
            px(ctx, cx - 80 - waveOff, 42, 4, 14, '#fbbf24');
            px(ctx, cx + 76 + waveOff, 42, 4, 14, '#fbbf24');
        } else {
            px(ctx, 18, 22, 16, 98, '#cbd5e1');
            px(ctx, w - 34, 22, 16, 98, '#cbd5e1');

            px(ctx, cx - 54, 44 + bob, 108, 68, '#1e293b');
            px(ctx, cx - 48, 16 + bob, 20, 32, '#64748b');
            px(ctx, cx + 28, 16 + bob, 20, 32, '#64748b');
            px(ctx, cx - 48, 22 + bob, 20, 6, calmRatio > 0.65 ? '#10b981' : '#dc2626');
            px(ctx, cx + 28, 22 + bob, 20, 6, calmRatio > 0.65 ? '#10b981' : '#dc2626');

            const puffCol = calmRatio > 0.65 ? 'rgba(125,211,252,0.75)' : 'rgba(100,116,139,0.85)';
            px(ctx, cx - 44 + (t % 10), 4, 18, 10, puffCol);
            px(ctx, cx + 26 - (t % 10), 4, 18, 10, puffCol);

            px(ctx, cx - 34, 58 + bob, 68, 38, '#0f172a');
            px(ctx, cx - 28, 64 + bob, 56, 26, calmRatio > 0.65 ? '#10b981' : '#f97316');

            px(ctx, cx - 22, 70 + bob, 14, 10, '#0f172a');
            px(ctx, cx + 8, 70 + bob, 14, 10, '#0f172a');
            px(ctx, cx - 18, 73 + bob, 6, 4, calmRatio > 0.65 ? '#a7f3d0' : '#fef08a');
            px(ctx, cx + 12, 73 + bob, 6, 4, calmRatio > 0.65 ? '#a7f3d0' : '#fef08a');

            if (calmRatio <= 0.7 && (t % 10) < 5) {
                px(ctx, cx - 68, 62, 12, 4, '#facc15');
                px(ctx, cx + 56, 76, 12, 4, '#facc15');
            }
        }
    }

    // =========================================================================
    // 6. PROJÉTEIS DA ARENA UNDERTALE & ÍCONES DE EFEITO FÍSICO
    // =========================================================================
    function drawProjectile(ctx, projType, x, y, tick) {
        const t = Math.floor((tick || 0) / 5);
        const cx = Math.floor(x);
        const cy = Math.floor(y);

        switch (projType) {
            case 'heart':
                px(ctx, cx - 4, cy - 3, 3, 3, '#ef4444');
                px(ctx, cx + 1, cy - 3, 3, 3, '#ef4444');
                px(ctx, cx - 5, cy - 1, 10, 3, '#ef4444');
                px(ctx, cx - 4, cy + 2, 8, 2, '#ef4444');
                px(ctx, cx - 2, cy + 4, 4, 2, '#ef4444');
                px(ctx, cx - 3, cy - 2, 2, 1, '#fecdd3');
                break;

            case 'heat_wave':
                px(ctx, cx - 6, cy - 3, 12, 6, '#f97316');
                px(ctx, cx - 4, cy - 2, 8, 4, '#fde047');
                px(ctx, cx - 2, cy - 1, 4, 2, '#ffffff');
                break;

            case 'ir_photon':
                px(ctx, cx - 4, cy - 4, 8, 8, '#be123c');
                px(ctx, cx - 3, cy - 3, 6, 6, '#fb7185');
                px(ctx, cx - 1, cy - 1, 2, 2, '#fff1f2');
                break;

            case 'solar_photon':
                px(ctx, cx - 4, cy - 4, 8, 8, '#eab308');
                px(ctx, cx - 2, cy - 2, 4, 4, '#fef9c3');
                break;

            case 'rumor':
                px(ctx, cx - 6, cy - 4, 12, 8, '#64748b');
                px(ctx, cx - 5, cy - 3, 10, 6, '#e2e8f0');
                px(ctx, cx - 3, cy - 1, 6, 2, '#0f172a');
                break;

            case 'smoke':
                px(ctx, cx - 5, cy - 5, 10, 10, '#475569');
                px(ctx, cx - 3 + (t % 2), cy - 3, 6, 6, '#64748b');
                break;

            case 'joule_spark':
                px(ctx, cx - 1, cy - 6, 3, 5, '#facc15');
                px(ctx, cx - 4, cy - 1, 8, 3, '#fef08a');
                px(ctx, cx - 1, cy + 1, 3, 5, '#f97316');
                break;

            case 'humidity':
                px(ctx, cx - 6, cy - 4, 12, 8, '#7e22ce');
                px(ctx, cx - 4, cy - 2, 8, 4, '#c084fc');
                break;

            case 'water_drop':
                px(ctx, cx - 1, cy - 5, 2, 2, '#bae6fd');
                px(ctx, cx - 3, cy - 3, 6, 4, '#38bdf8');
                px(ctx, cx - 4, cy + 1, 8, 3, '#0284c7');
                px(ctx, cx - 2, cy + 4, 4, 1, '#0284c7');
                px(ctx, cx - 2, cy - 1, 2, 2, '#e0f2fe');
                break;

            case 'albedo_shield':
                px(ctx, cx - 5, cy - 5, 10, 10, '#34d399');
                px(ctx, cx - 3, cy - 3, 6, 6, '#f8fafc');
                break;

            default:
                px(ctx, cx - 3, cy - 3, 6, 6, '#fb7185');
                break;
        }
    }

    function drawIcon(ctx, iconId, x, y, tick) {
        drawProjectile(ctx, iconId, x + 8, y + 8, tick);
    }

    // =========================================================================
    // 7. ATMOSFERA DINÂMICA SOBRE O MAPA
    // =========================================================================
    function drawAtmosphere(ctx, w, h, state, mapId, tick) {
        if (!state || !state.metrics) return;
        const m = state.metrics;
        const f = state.flags || {};
        const t = tick || 0;

        if (mapId === 'fase1_escola' && !f.f1_roof_white) {
            ctx.fillStyle = 'rgba(251, 146, 60, 0.11)';
            ctx.fillRect(0, 0, w, h);
        }

        if (mapId === 'fase2_bairro' && !f.f2_trees_planted) {
            ctx.fillStyle = 'rgba(239, 68, 68, 0.12)';
            ctx.fillRect(0, 0, w, h);
            for (let i = 0; i < 8; i++) {
                const hx = ((i * 67 + t) % w);
                const hy = ((i * 43 + Math.floor(t * 0.5)) % h);
                px(ctx, hx, hy, 10, 2, 'rgba(251, 146, 60, 0.25)');
            }
        }

        const smoky = (mapId === 'fase3_serra' && !f.f3_river_restored) ||
                      (mapId === 'fase2_bairro' && f.f2_diesel_cooling) ||
                      (mapId === 'fase4_camara' && f.f4_fossil_expansion) ||
                      m.co2 >= 445;

        if (smoky) {
            const alpha = Math.min(0.32, 0.12 + Math.max(0, (m.co2 - 420) * 0.004));
            ctx.fillStyle = `rgba(100, 116, 139, ${alpha.toFixed(2)})`;
            ctx.fillRect(0, 0, w, h);
            for (let s = 0; s < 10; s++) {
                const sx = ((s * 59 + Math.floor(t * 0.6)) % (w + 30)) - 15;
                const sy = ((s * 37) % h);
                px(ctx, sx, sy, 18, 6, 'rgba(148, 163, 184, 0.22)');
            }
        }

        if ((mapId === 'fase3_serra' && f.f3_river_restored) ||
            (mapId === 'fase2_bairro' && f.f2_trees_planted)) {
            for (let v = 0; v < 9; v++) {
                const vx = (v * 61 + Math.floor(t * 0.4)) % w;
                const vy = h - ((v * 33 + Math.floor(t * 0.7)) % h);
                px(ctx, vx, vy, 3, 3, 'rgba(186, 230, 253, 0.45)');
            }
        }

        if (m.tempBody >= 37.4 || m.tempGlobal >= 16.0) {
            const pulse = 0.10 + Math.abs(Math.sin(t * 0.08)) * 0.12;
            ctx.strokeStyle = `rgba(244, 63, 94, ${pulse.toFixed(2)})`;
            ctx.lineWidth = 10;
            ctx.strokeRect(0, 0, w, h);
        }
    }

    // =========================================================================
    // 8. ILUSTRAÇÕES EM PIXEL ART DOS 6 FINAIS (BASE 160x74)
    // =========================================================================
    function drawEndingScene(canvasEl, endingId, charId, state) {
        if (!canvasEl) return;
        const { canvas: buf, ctx } = createCanvas(160, 74);
        const id = (endingId || 'end_praxis_plena').replace('á', 'a');

        if (id === 'end_praxis_plena') {
            px(ctx, 0, 0, 160, 42, '#0284c7');
            px(ctx, 0, 22, 160, 20, '#38bdf8');
            px(ctx, 130, 7, 14, 14, '#fef08a');
            px(ctx, 132, 9, 10, 10, '#facc15');
            px(ctx, 0, 32, 160, 14, '#15803d');
            px(ctx, 20, 26, 48, 12, '#166534');
            px(ctx, 90, 24, 56, 14, '#166534');
            [36, 118].forEach(tx => {
                px(ctx, tx, 16, 2, 14, '#f8fafc');
                px(ctx, tx - 4, 15, 10, 2, '#ffffff');
                px(ctx, tx, 11, 2, 5, '#ffffff');
            });
            px(ctx, 0, 44, 160, 30, '#22c55e');
            px(ctx, 0, 56, 160, 10, '#0ea5e9');
            px(ctx, 18, 59, 26, 2, '#bae6fd');
            px(ctx, 92, 61, 30, 2, '#bae6fd');
            px(ctx, 12, 34, 38, 16, '#e8dfc5');
            px(ctx, 10, 28, 42, 7, '#f8fafc');
            px(ctx, 18, 29, 10, 4, '#1d4ed8');
            px(ctx, 32, 29, 10, 4, '#1d4ed8');
            px(ctx, 102, 32, 42, 18, '#e2d7c3');
            px(ctx, 100, 28, 46, 5, '#f8fafc');
            px(ctx, 64, 36, 12, 10, '#15803d');
            px(ctx, 69, 44, 3, 6, '#78350f');
        } else if (id === 'end_transicao_tensa') {
            px(ctx, 0, 0, 160, 42, '#475569');
            px(ctx, 0, 24, 160, 18, '#d97706');
            px(ctx, 0, 42, 160, 32, '#334155');
            px(ctx, 14, 32, 40, 16, '#cbd5e1');
            px(ctx, 12, 27, 44, 6, '#f8fafc');
            px(ctx, 20, 28, 12, 4, '#2563eb');
            px(ctx, 96, 26, 48, 22, '#cbd5e1');
            px(ctx, 64, 46, 14, 6, '#ef4444');
            px(ctx, 82, 48, 14, 6, '#f59e0b');
        } else if (id === 'end_pacto_comunitario') {
            px(ctx, 0, 0, 160, 38, '#0e7490');
            px(ctx, 90, 0, 70, 38, '#475569');
            px(ctx, 120, 18, 8, 20, '#334155');
            px(ctx, 134, 18, 8, 20, '#334155');
            px(ctx, 114, 6, 36, 10, '#64748b');
            px(ctx, 0, 38, 160, 36, '#15803d');
            [16, 42, 68].forEach(tx => {
                px(ctx, tx, 28, 14, 12, '#22c55e');
                px(ctx, tx + 5, 38, 4, 8, '#78350f');
            });
            px(ctx, 22, 52, 54, 10, '#e8dfc5');
        } else if (id === 'end_equilibrio_paliativo') {
            px(ctx, 0, 0, 160, 42, '#78350f');
            px(ctx, 0, 22, 160, 20, '#f59e0b');
            px(ctx, 0, 42, 160, 32, '#475569');
            px(ctx, 16, 26, 44, 22, '#94a3b8');
            px(ctx, 14, 22, 48, 5, '#334155');
            px(ctx, 88, 30, 52, 18, '#64748b');
            px(ctx, 0, 54, 160, 14, '#2b3137');
            px(ctx, 20, 60, 30, 2, '#eab308');
            px(ctx, 80, 60, 30, 2, '#eab308');
        } else if (id === 'end_colapso_termico') {
            px(ctx, 0, 0, 160, 44, '#7f1d1d');
            px(ctx, 0, 22, 160, 22, '#dc2626');
            px(ctx, 120, 6, 20, 20, '#f97316');
            px(ctx, 124, 10, 12, 12, '#fef08a');
            px(ctx, 0, 44, 160, 30, '#451a03');
            px(ctx, 0, 55, 160, 12, '#786851');
            px(ctx, 24, 58, 18, 2, '#292524');
            px(ctx, 76, 61, 24, 2, '#292524');
            px(ctx, 24, 22, 10, 24, '#334155');
            px(ctx, 16, 8, 34, 12, '#475569');
            px(ctx, 96, 32, 3, 14, '#292524');
            px(ctx, 92, 35, 11, 2, '#292524');
        } else {
            px(ctx, 0, 0, 160, 42, '#1e293b');
            px(ctx, 0, 24, 160, 18, '#334155');
            px(ctx, 0, 42, 160, 32, '#475569');
            px(ctx, 42, 18, 76, 30, '#94a3b8');
            px(ctx, 38, 14, 84, 5, '#64748b');
            for (let c = 48; c <= 108; c += 12) px(ctx, c, 20, 5, 28, '#cbd5e1');
            px(ctx, 38, 46, 84, 4, '#eab308');
            for (let sx = 40; sx < 120; sx += 8) px(ctx, sx, 46, 4, 4, '#0f172a');
        }

        const heroCanvas = getCharacterCanvas(charId || 'lia', 'down', 0);
        ctx.drawImage(heroCanvas, 72, 48, 16, 16);

        const allies = (state && Array.isArray(state.allies)) ? state.allies : [];
        const allyOffsets = [50, 94, 32, 112];
        allies.slice(0, 4).forEach((allyId, idx) => {
            const sp = getCharacterCanvas(allyId, 'down', 0);
            ctx.drawImage(sp, allyOffsets[idx], 50, 16, 16);
        });

        const outCtx = canvasEl.getContext('2d');
        outCtx.imageSmoothingEnabled = false;
        outCtx.clearRect(0, 0, canvasEl.width, canvasEl.height);
        outCtx.drawImage(buf, 0, 0, canvasEl.width, canvasEl.height);
    }

    // =========================================================================
    // 9. INICIALIZAÇÃO DE CACHE E MÉTODOS PÚBLICOS DO CONTRATO
    // =========================================================================
    function getCharacterCanvas(spriteId, dir, frame) {
        const key = `${spriteId}_${dir}_${frame % 4}`;
        if (!cache.chars[key]) {
            cache.chars[key] = buildCharacterFrame(spriteId, dir, frame % 4);
        }
        return cache.chars[key];
    }

    function init() {
        if (cache.initialized) return;

        Object.keys(TILE_IDS).forEach(k => {
            const id = TILE_IDS[k];
            cache.tiles[`${id}_0`] = buildTileCanvas(id, 0);
            if (id === TILE_IDS.GRASS || id === TILE_IDS.RIVER_FULL || id === TILE_IDS.RIVER_LOW) {
                cache.tiles[`${id}_1`] = buildTileCanvas(id, 1);
                cache.tiles[`${id}_2`] = buildTileCanvas(id, 2);
            }
        });

        ['lia', 'caua', 'taina', 'beto'].forEach(id => {
            ['down', 'up', 'left', 'right'].forEach(dir => {
                for (let f = 0; f < 4; f++) {
                    getCharacterCanvas(id, dir, f);
                }
            });
        });

        cache.initialized = true;
    }

    function drawTile(ctx, tileId, x, y, tick, flags) {
        if (!cache.initialized) init();
        const t = tick || 0;
        let variant = 0;

        if (tileId === TILE_IDS.RIVER_FULL || tileId === TILE_IDS.RIVER_LOW) {
            variant = Math.floor(t / 14) % 3;
        } else if (tileId === TILE_IDS.GRASS) {
            variant = ((Math.floor(x / TILE_SIZE) + Math.floor(y / TILE_SIZE)) % 5 === 0) ? 1 : 0;
        }

        const key = `${tileId}_${variant}`;
        let img = cache.tiles[key];
        if (!img) {
            img = buildTileCanvas(tileId, variant);
            cache.tiles[key] = img;
        }
        ctx.drawImage(img, Math.floor(x), Math.floor(y), TILE_SIZE, TILE_SIZE);

        if (tileId === TILE_IDS.ASPHALT_HOT && ((t + Math.floor(x)) % 36) < 10) {
            px(ctx, x + 3, y + 6, 10, 1, 'rgba(251, 146, 60, 0.35)');
        }
    }

    function drawProp(ctx, propId, x, y, tick, flags) {
        if (!cache.initialized) init();
        drawPropUncached(ctx, propId, Math.floor(x), Math.floor(y), tick || 0, flags || {});
    }

    function drawCharacter(ctx, spriteId, dir, frame, x, y) {
        if (!cache.initialized) init();
        const sprite = getCharacterCanvas(spriteId || 'lia', dir || 'down', frame || 0);
        ctx.drawImage(sprite, Math.floor(x), Math.floor(y), TILE_SIZE, TILE_SIZE);
    }

    global.RPG_SPRITES = {
        TILE_SIZE: TILE_SIZE,
        SCALE: SCALE,
        PALETTE: PALETTE,
        TILE_IDS: TILE_IDS,
        PROP_IDS: PROP_IDS,
        PORTRAIT_IDS: PORTRAIT_IDS,
        init: init,
        drawTile: drawTile,
        drawProp: drawProp,
        drawCharacter: drawCharacter,
        drawPortrait: drawPortrait,
        drawEncounterEnemy: drawEncounterEnemy,
        drawProjectile: drawProjectile,
        drawIcon: drawIcon,
        drawAtmosphere: drawAtmosphere,
        drawEndingScene: drawEndingScene
    };
})(window);
