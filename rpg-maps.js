/* ==========================================================================
   TERMOPRÁXIS RPG — MAPAS EXPLORÁVEIS, COLISÕES E MUTAÇÕES (rpg-maps.js)
   Expõe: window.RPG_MAPS (sem ES Modules — compatível com GitHub Pages e file://)
   Usa exatamente os TILE_IDS, PROP_IDS e sprites definidos em rpg-sprites.js.
   ========================================================================== */
(function (global) {
    'use strict';

    const ORDER = [
        'fase1_escola',
        'fase2_bairro',
        'fase3_serra',
        'fase4_camara'
    ];

    const SOLID_TILE_SET = {
        school_wall: true,
        school_window: true,
        roof_dark: true,
        roof_white: true,
        posto_wall: true,
        shop_wall: true,
        serra_cliff: true,
        river_low: true,
        river_full: true,
        chamber_wall: true,
        plant_wall: true
    };

    function buildLayers(rows, legend, decoList) {
        const height = rows.length;
        const width = rows[0].length;
        const ground = [];
        const collisions = [];
        const decorations = [];

        for (let y = 0; y < height; y++) {
            const gRow = [];
            const cRow = [];
            const dRow = [];
            const line = rows[y];

            for (let x = 0; x < width; x++) {
                const ch = line.charAt(x);
                const tileId = legend[ch] || 'grass';
                gRow.push(tileId);

                const isOuterBorder = (x === 0 || x === width - 1 || y === 0 || y === height - 1);
                const solid = isOuterBorder || !!SOLID_TILE_SET[tileId];
                cRow.push(solid ? 1 : 0);
                dRow.push(null);
            }
            ground.push(gRow);
            collisions.push(cRow);
            decorations.push(dRow);
        }

        if (Array.isArray(decoList)) {
            decoList.forEach(item => {
                if (item.y >= 0 && item.y < height && item.x >= 0 && item.x < width) {
                    decorations[item.y][item.x] = item.propId;
                    if (item.solid) {
                        collisions[item.y][item.x] = 1;
                    }
                }
            });
        }

        return { width: width, height: height, ground: ground, decorations: decorations, collisions: collisions };
    }

    function buildDynamicRect(x1, y1, x2, y2, flag, tileWhenTrue, tileWhenFalse, solidWhenTrue, solidWhenFalse) {
        const list = [];
        for (let y = y1; y <= y2; y++) {
            for (let x = x1; x <= x2; x++) {
                list.push({
                    x: x,
                    y: y,
                    flag: flag,
                    tileWhenTrue: tileWhenTrue,
                    tileWhenFalse: tileWhenFalse,
                    solidWhenTrue: solidWhenTrue,
                    solidWhenFalse: solidWhenFalse
                });
            }
        }
        return list;
    }

    // =========================================================================
    // FASE 1: ESCOLA & PÁTIO (CASO 1 — CONFORTO TÉRMICO COTIDIANO)
    // =========================================================================
    const fase1Layers = buildLayers(
        [
            'GRRRRRRRRRRRRGGGGGGGGG',
            'GRRRRRRRRRRRRGGGGGGGGG',
            'GWWIIWWWIIWWWGGGGGGGGG',
            'GWFSSFFFSSFFWGCCCCCCCG',
            'GWFSSFFFSSFFWGCCCCCCCG',
            'GWFSSFFFSSFFWGCCCCCCCG',
            'GWFFFFFFFFFFWGCCCCCCCG',
            'GWFFFFFFFFFFWGCCCCCCCG',
            'GWWWWWFFWWWWWGCCCCCCCG',
            'GCCCCCCCCCCCCCCCCCCCCG',
            'GCCCCCCCCCCCCCCCCCCC>G',
            'GCCCCCCCCCCCCCCCCCCCCG',
            'GCCCCCCCCCCCCCCCCCCCCG',
            'GGGGGGGGGGGGGGGGGGGGGG',
            'GGGGGGGGGGGGGGGGGGGGGG'
        ],
        {
            G: 'grass',
            R: 'roof_dark',
            W: 'school_wall',
            I: 'school_window',
            F: 'school_floor',
            S: 'school_floor_sun',
            C: 'courtyard',
            '>': 'portal_next'
        },
        [
            { x: 3, y: 5, propId: 'desk', solid: true },
            { x: 4, y: 5, propId: 'desk', solid: true },
            { x: 8, y: 5, propId: 'desk', solid: true },
            { x: 9, y: 5, propId: 'desk', solid: true },
            { x: 1, y: 13, propId: 'tree_adult', solid: true },
            { x: 19, y: 13, propId: 'tree_adult', solid: true },
            { x: 14, y: 1, propId: 'tree_adult', solid: true },
            { x: 19, y: 1, propId: 'tree_adult', solid: true }
        ]
    );

    const fase1DynamicTiles = []
        .concat(buildDynamicRect(1, 0, 12, 1, 'f1_roof_white', 'roof_white', 'roof_dark', true, true))
        .concat([
            { x: 3, y: 3, flag: 'f1_roof_white', tileWhenTrue: 'school_floor', tileWhenFalse: 'school_floor_sun', solidWhenTrue: false, solidWhenFalse: false },
            { x: 4, y: 3, flag: 'f1_roof_white', tileWhenTrue: 'school_floor', tileWhenFalse: 'school_floor_sun', solidWhenTrue: false, solidWhenFalse: false },
            { x: 8, y: 3, flag: 'f1_roof_white', tileWhenTrue: 'school_floor', tileWhenFalse: 'school_floor_sun', solidWhenTrue: false, solidWhenFalse: false },
            { x: 9, y: 3, flag: 'f1_roof_white', tileWhenTrue: 'school_floor', tileWhenFalse: 'school_floor_sun', solidWhenTrue: false, solidWhenFalse: false },
            { x: 15, y: 12, flag: 'f1_roof_white', decoWhenTrue: 'tree_young', decoWhenFalse: null, solidWhenTrue: true, solidWhenFalse: false },
            { x: 18, y: 12, flag: 'f1_roof_white', decoWhenTrue: 'tree_young', decoWhenFalse: null, solidWhenTrue: true, solidWhenFalse: false },
            { x: 15, y: 3, flag: 'f1_roof_white', decoWhenTrue: 'tree_young', decoWhenFalse: null, solidWhenTrue: true, solidWhenFalse: false },
            { x: 2, y: 3, flag: 'f1_palliative_fans', decoWhenTrue: 'fan', decoWhenFalse: null, solidWhenTrue: true, solidWhenFalse: false },
            { x: 11, y: 7, flag: 'f1_palliative_fans', decoWhenTrue: 'fan', decoWhenFalse: null, solidWhenTrue: true, solidWhenFalse: false }
        ]);

    const fase1Map = {
        id: 'fase1_escola',
        phase: 1,
        name: 'Fase 1: Escola & Pátio',
        caseTitle: 'Caso 1 • Conforto Térmico Cotidiano',
        momentTag: '1º e 2º Momentos • Escala Micro (Escola)',
        width: fase1Layers.width,
        height: fase1Layers.height,
        ambientTheme: 'school_day',
        objectiveDefault: 'Investigue a bancada metal/madeira, o ventilador da sala, o carro no pátio e converse com Maya, Davi e a Direção.',
        spawn: { x: 6, y: 10, dir: 'up' },
        entrySpawns: {
            default: { x: 6, y: 10, dir: 'up' },
            from_fase2_bairro: { x: 19, y: 10, dir: 'left' }
        },
        ground: fase1Layers.ground,
        decorations: fase1Layers.decorations,
        collisions: fase1Layers.collisions,
        dynamicTiles: fase1DynamicTiles,
        objects: [
            {
                id: 'f1_blackboard',
                type: 'inspectable',
                propId: 'blackboard',
                label: 'Quadro da Sala 3º B',
                x: 6,
                y: 2,
                solid: true,
                interactId: 'dlg_f1_blackboard',
                irData: {
                    surfaceTemp: '30,8 °C',
                    albedo: '0,18 (lousa verde escura)',
                    material: 'Madeira pintada (parede interna)',
                    note: 'Anotações da turma: "Por que a sala fica um forno às 11h30 se o ventilador está no máximo?"'
                }
            },
            {
                id: 'f1_fan',
                type: 'enigma_trigger',
                propId: 'fan',
                label: 'Ventilador da Sala',
                x: 11,
                y: 3,
                solid: true,
                interactId: 'dlg_f1_fan',
                irData: {
                    surfaceTemp: '31,4 °C (ar da sala)',
                    albedo: 'N/A (convecção forçada)',
                    material: 'Fluxo de ar + motor elétrico (38,2 °C)',
                    note: 'O ar soprado pelo ventilador tem a MESMA temperatura da sala (31,4 °C). Ele alivia a sensação acelerando a evaporação do suor — e o motor ainda libera pequeno calor por Efeito Joule.'
                }
            },
            {
                id: 'f1_bench_metal_wood',
                type: 'enigma_trigger',
                propId: 'bench_metal_wood',
                label: 'Bancada: Metal vs. Madeira',
                x: 3,
                y: 10,
                solid: true,
                interactId: 'dlg_f1_metal_wood',
                irData: {
                    surfaceTemp: '25,0 °C (Metal) | 25,0 °C (Madeira)',
                    albedo: 'Metal 0,65 | Madeira 0,35',
                    material: 'Aço inoxidável vs. Madeira (na sombra)',
                    note: 'Equilíbrio térmico! Ambos estão a 25,0 °C. O metal parece mais frio porque sua alta condutividade térmica (Lei de Fourier) retira calor da mão muito mais rápido.'
                }
            },
            {
                id: 'f1_car_closed',
                type: 'enigma_trigger',
                propId: 'car_closed',
                label: 'Carro Fechado ao Sol',
                x: 17,
                y: 5,
                solid: true,
                interactId: 'dlg_f1_car',
                irData: {
                    surfaceTemp: '58,4 °C (painel interno)',
                    albedo: '0,14 (lataria vermelha escura)',
                    material: 'Vidro fechado + interior escuro',
                    note: 'A luz visível entra e aquece o painel, mas o principal motivo do abafamento é que os vidros fechados IMPEDEM a convecção — diferente da atmosfera aberta da Terra!'
                }
            },
            {
                id: 'f1_water_fountain',
                type: 'inspectable',
                propId: 'water_fountain',
                label: 'Bebedouro do Pátio',
                x: 10,
                y: 9,
                solid: true,
                interactId: 'dlg_f1_fountain',
                irData: {
                    surfaceTemp: '19,2 °C (água)',
                    albedo: '0,55 (aço escovado)',
                    material: 'Água líquida (c = 4.186 J/kg·K)',
                    note: 'Hidratar-se repõe a água necessária para a evaporação do suor (calor latente Q = m · Lᵥ ≈ 2.400 J/g).'
                }
            },
            {
                id: 'f1_school_sign',
                type: 'inspectable',
                propId: 'school_sign',
                label: 'Placa do Portão (Saída p/ Bairro)',
                x: 19,
                y: 9,
                solid: true,
                interactId: 'dlg_f1_sign',
                irData: {
                    surfaceTemp: '44,6 °C (sol direto)',
                    albedo: '0,25 (fibrocimento do telhado acima)',
                    material: 'Placa metálica exposta ao sol',
                    note: 'Portão leste leva à Avenida Principal e ao Posto de Saúde da Fase 2.'
                }
            },
            {
                id: 'npc_maya',
                type: 'npc',
                spriteId: 'maya',
                label: 'Maya (Grêmio Estudantil)',
                x: 4,
                y: 11,
                dir: 'right',
                solid: true,
                interactId: 'dlg_f1_maya',
                irData: {
                    surfaceTemp: '36,9 °C (pele 34,2 °C)',
                    albedo: 'N/A',
                    material: 'Organismo humano (homeostase)',
                    note: 'Maya está mobilizando os estudantes sobre o calor extremo nas salas do turno diurno.'
                }
            },
            {
                id: 'npc_davi',
                type: 'npc',
                spriteId: 'davi',
                label: 'Zelador Davi',
                x: 13,
                y: 9,
                dir: 'left',
                solid: true,
                interactId: 'dlg_f1_davi',
                irData: {
                    surfaceTemp: '37,0 °C (telha acima: 54,8 °C)',
                    albedo: '0,24 (telhado escuro)',
                    material: 'Estrutura escolar / fibrocimento',
                    note: 'Davi conhece toda a cobertura da escola e sabe que o telhado escuro esquenta demais a partir das 10h.'
                }
            },
            {
                id: 'npc_prof_gabriel_f1',
                type: 'npc',
                spriteId: 'prof_gabriel',
                label: 'Prof. Gabriel',
                x: 8,
                y: 11,
                dir: 'up',
                solid: true,
                interactId: 'dlg_f1_prof',
                irData: {
                    surfaceTemp: '36,8 °C',
                    albedo: 'N/A',
                    material: 'Mediação Pedagógica (3MP + TFC)',
                    note: 'Mediador da turma: incentiva partir das vivências do cotidiano antes de pular para conclusões.'
                }
            },
            {
                id: 'npc_diretor_boss',
                type: 'encounter_trigger',
                spriteId: 'diretor',
                label: 'Direção (Crise Térmica da Sala)',
                x: 6,
                y: 4,
                dir: 'down',
                solid: true,
                interactId: 'dlg_f1_diretor_boss',
                encounterId: 'enc_f1_fibrocimento',
                irData: {
                    surfaceTemp: '54,8 °C (teto de fibrocimento)',
                    albedo: '0,25 (absorve 75% da luz solar)',
                    material: 'Telha de fibrocimento sem forro',
                    note: 'Ponto crítico da Fase 1! A direção planeja comprar mais ventiladores alegando que a sala "guardou muito calor".'
                }
            }
        ],
        transitions: [
            {
                x: 20,
                y: 10,
                targetMap: 'fase2_bairro',
                entryKey: 'from_fase1_escola',
                requiredFlag: 'f1_boss_cleared',
                lockedMessage: 'Antes de sair para o bairro, resolva a crise térmica dentro da sala de aula com a Direção!',
                label: 'Seguir para a Fase 2: Bairro & Posto de Saúde'
            }
        ]
    };

    // =========================================================================
    // FASE 2: BAIRRO, ASFALTO & POSTO DE SAÚDE (CASO 2 — CORPO & EXTREMOS)
    // =========================================================================
    const fase2Layers = buildLayers(
        [
            'KKKKKKKKKKKKKKKKKKKKKK',
            'KKPPPPPPPKKKMMMMMMMKKK',
            'KKPPPPPPPKKKMMMMMMMKKK',
            'KSSSSSSSSSSSSSSSSSSSSK',
            'K<SSSSSSSSSSSSSSSSSS>K',
            'KHHHHHHHHHHHHHHHHHHHHK',
            'KHHHHHHHHHHHHHHHHHHHHK',
            'KLLLLLLLLLLLLLLLLLLLLK',
            'KHHHHHHHHHHHHHHHHHHHHK',
            'KSSSSSSSSSSSSSSSSSSSSK',
            'KKKKKKKKKKKDDDDDDDDDDK',
            'KKKKKKKKKKKDDDBBBBDDDK',
            'KKKKKKKKKKKDDDBBBBDDDK',
            'KKKKKKKKKKKDDDDDDDDDDK',
            'KKKKKKKKKKKKKKKKKKKKKK'
        ],
        {
            K: 'park_grass',
            P: 'posto_wall',
            M: 'shop_wall',
            S: 'sidewalk',
            H: 'asphalt_hot',
            L: 'asphalt_line',
            D: 'dirt_lot',
            B: 'burnt_ground',
            '<': 'portal_prev',
            '>': 'portal_next'
        },
        [
            { x: 15, y: 2, propId: 'shop_awning', solid: true },
            { x: 2, y: 12, propId: 'tree_adult', solid: true },
            { x: 8, y: 11, propId: 'tree_adult', solid: true }
        ]
    );

    const fase2DynamicTiles = []
        .concat(buildDynamicRect(1, 5, 20, 6, 'f2_trees_planted', 'asphalt', 'asphalt_hot', false, false))
        .concat(buildDynamicRect(1, 8, 20, 8, 'f2_trees_planted', 'asphalt', 'asphalt_hot', false, false))
        .concat(buildDynamicRect(14, 11, 17, 12, 'f2_trees_planted', 'park_grass', 'burnt_ground', false, false))
        .concat(buildDynamicRect(2, 10, 9, 12, 'f2_asphalt_expanded', 'asphalt_hot', 'park_grass', false, false))
        .concat([
            { x: 12, y: 3, flag: 'f2_trees_planted', decoWhenTrue: 'tree_adult', decoWhenFalse: null, solidWhenTrue: true, solidWhenFalse: false },
            { x: 18, y: 3, flag: 'f2_trees_planted', decoWhenTrue: 'tree_adult', decoWhenFalse: null, solidWhenTrue: true, solidWhenFalse: false },
            { x: 4, y: 9, flag: 'f2_trees_planted', decoWhenTrue: 'tree_adult', decoWhenFalse: null, solidWhenTrue: true, solidWhenFalse: false },
            { x: 11, y: 9, flag: 'f2_trees_planted', decoWhenTrue: 'tree_adult', decoWhenFalse: null, solidWhenTrue: true, solidWhenFalse: false },
            { x: 17, y: 9, flag: 'f2_trees_planted', decoWhenTrue: 'tree_adult', decoWhenFalse: null, solidWhenTrue: true, solidWhenFalse: false }
        ]);

    const fase2Map = {
        id: 'fase2_bairro',
        phase: 2,
        name: 'Fase 2: Bairro, Asfalto & Posto',
        caseTitle: 'Caso 2 • Corpo, Ilhas de Calor e Extremos',
        momentTag: '2º e 3º Momentos • Escala Local (Bairro)',
        width: fase2Layers.width,
        height: fase2Layers.height,
        ambientTheme: 'urban_heat',
        objectiveDefault: 'Compare o asfalto quente com a praça arborizada, converse com a Enfermeira Rosa e Seu Jorge e enfrente o Espectro do Mormaço na avenida.',
        spawn: { x: 2, y: 4, dir: 'right' },
        entrySpawns: {
            default: { x: 2, y: 4, dir: 'right' },
            from_fase1_escola: { x: 2, y: 4, dir: 'right' },
            from_fase3_serra: { x: 19, y: 4, dir: 'left' }
        },
        ground: fase2Layers.ground,
        decorations: fase2Layers.decorations,
        collisions: fase2Layers.collisions,
        dynamicTiles: fase2DynamicTiles,
        objects: [
            {
                id: 'f2_posto_sign',
                type: 'inspectable',
                propId: 'posto_sign',
                label: 'Posto de Saúde Municipal',
                x: 3,
                y: 3,
                solid: true,
                interactId: 'dlg_f2_posto_sign',
                irData: {
                    surfaceTemp: '34,5 °C (fachada branca)',
                    albedo: '0,70 (parede clara)',
                    material: 'Alvenaria pintada de branco',
                    note: 'A fila externa aguarda no sol: casos de tontura e exaustão térmica dispararam sob umidade alta.'
                }
            },
            {
                id: 'f2_bus_stop_hot',
                type: 'enigma_trigger',
                propId: 'bus_stop_hot',
                label: 'Ponto de Ônibus (Zinco ao Sol)',
                x: 10,
                y: 3,
                solid: true,
                hideIfFlag: 'f2_trees_planted',
                interactId: 'dlg_f2_bus_stop',
                irData: {
                    surfaceTemp: '56,2 °C (asfalto) | 52,0 °C (zinco)',
                    albedo: '0,08 (asfalto escuro absorve 92%)',
                    material: 'Asfalto escuro + cobertura metálica fina',
                    note: 'Ilha de Calor Urbana! Sem árvores, o asfalto absorve 92% da luz solar e irradia infravermelho o dia e a noite inteiros.'
                }
            },
            {
                id: 'f2_bus_stop_shaded',
                type: 'inspectable',
                propId: 'bus_stop_shaded',
                label: 'Ponto de Ônibus Arborizado',
                x: 10,
                y: 3,
                solid: true,
                showIfFlag: 'f2_trees_planted',
                interactId: 'dlg_f2_bus_stop_cool',
                irData: {
                    surfaceTemp: '31,8 °C (sombra) | 28,4 °C (teto verde)',
                    albedo: '0,75 (teto reflexivo) + Evapotranspiração',
                    material: 'Teto reflexivo/vegetal + sombra de copa',
                    note: 'Queda superior a 20 °C na superfície! A sombra bloqueia radiação direta e as árvores convertem energia em calor latente.'
                }
            },
            {
                id: 'f2_solar_drinker',
                type: 'inspectable',
                propId: 'solar_drinker',
                label: 'Bebedouro Solar Comunitário',
                x: 7,
                y: 3,
                solid: true,
                showIfFlag: 'f2_trees_planted',
                interactId: 'dlg_f2_drinker',
                irData: {
                    surfaceTemp: '16,5 °C (água gelada solar)',
                    albedo: '0,65',
                    material: 'Refrigeração fotovoltaica limpa',
                    note: 'Medida de adaptação térmica imediata: garante reposição hídrica para a sudorese evaporativa da população.'
                }
            },
            {
                id: 'f2_diesel_gen',
                type: 'inspectable',
                propId: 'diesel_gen',
                label: 'Gerador a Diesel do Posto',
                x: 8,
                y: 3,
                solid: true,
                showIfFlag: 'f2_diesel_cooling',
                interactId: 'dlg_f2_diesel',
                irData: {
                    surfaceTemp: '88,0 °C (escapamento)',
                    albedo: '0,20',
                    material: 'Combustão interna a óleo diesel',
                    note: 'Alivia o interior do posto na hora, mas rejeita calor residual e lança CO₂ e material particulado na calçada.'
                }
            },
            {
                id: 'f2_bench_park',
                type: 'enigma_trigger',
                propId: 'bench_park',
                label: 'Banco da Praça Arborizada',
                x: 5,
                y: 11,
                solid: true,
                interactId: 'dlg_f2_park',
                irData: {
                    surfaceTemp: '27,6 °C (solo sombreado)',
                    albedo: '0,16 + Evapotranspiração ativa',
                    material: 'Solo permeável + cobertura vegetal',
                    note: 'Mesmo com albedo moderado, a vegetação refresca o ar porque usa energia solar para evaporar água (Q = m · Lᵥ) em vez de aquecer o chão.'
                }
            },
            {
                id: 'f2_trash_fire',
                type: 'inspectable',
                propId: 'trash_fire',
                label: 'Queima de Lixo no Terreno Baldio',
                x: 15,
                y: 11,
                solid: true,
                hideIfFlag: 'f2_trees_planted',
                interactId: 'dlg_f2_trash_fire',
                irData: {
                    surfaceTemp: '340,0 °C (brasa) | Fumaça densa',
                    albedo: '0,05 (fuligem escura)',
                    material: 'Resíduos sólidos e folhas secas em combustão',
                    note: 'Queimar lixo libera CO₂, fuligem e irritantes respiratórios — agravando doenças pulmonares no Posto de Saúde.'
                }
            },
            {
                id: 'f2_trash_clean',
                type: 'inspectable',
                propId: 'trash_clean',
                label: 'Ponto de Coleta Seletiva',
                x: 15,
                y: 11,
                solid: true,
                showIfFlag: 'f2_trees_planted',
                interactId: 'dlg_f2_trash_clean',
                irData: {
                    surfaceTemp: '29,2 °C',
                    albedo: '0,45',
                    material: 'Coleta organizada sem queima',
                    note: 'Sem queimada de lixo, a qualidade do ar melhora e evita-se o lançamento de metano e fuligem.'
                }
            },
            {
                id: 'npc_rosa',
                type: 'npc',
                spriteId: 'rosa',
                label: 'Enfermeira Rosa',
                x: 5,
                y: 3,
                dir: 'down',
                solid: true,
                interactId: 'dlg_f2_rosa',
                irData: {
                    surfaceTemp: '36,8 °C (pacientes: até 37,9 °C)',
                    albedo: 'N/A',
                    material: 'Saúde Pública / Termorregulação',
                    note: 'Rosa alerta: com umidade acima de 85%, o suor não evapora e o corpo perde sua principal defesa térmica!'
                }
            },
            {
                id: 'npc_jorge',
                type: 'npc',
                spriteId: 'jorge',
                label: 'Seu Jorge (Comerciante)',
                x: 15,
                y: 3,
                dir: 'down',
                solid: true,
                interactId: 'dlg_f2_jorge',
                irData: {
                    surfaceTemp: '37,1 °C (calçada à frente: 51,0 °C)',
                    albedo: '0,10 (estacionamento asfaltado)',
                    material: 'Comércio local da avenida',
                    note: 'Teme que plantar árvores quebre a calçada ou tire vagas de clientes. Precisa de escuta e dados concretos.'
                }
            },
            {
                id: 'npc_maya_f2',
                type: 'npc',
                spriteId: 'maya',
                label: 'Maya (Apoio no Bairro)',
                x: 4,
                y: 4,
                dir: 'right',
                solid: true,
                showIfFlag: 'ally_maya',
                interactId: 'dlg_f2_maya_support',
                irData: {
                    surfaceTemp: '36,8 °C',
                    albedo: 'N/A',
                    material: 'Rede de Aliados (Fase 1 → Fase 2)',
                    note: 'Maya veio ajudar com garrafas d’água e relatar a experiência da escola aos moradores!'
                }
            },
            {
                id: 'f2_mormaco_hotspot',
                type: 'encounter_trigger',
                iconId: 'heat_wave',
                label: 'Espectro do Mormaço (Crise na Avenida)',
                x: 10,
                y: 6,
                solid: false,
                hideIfFlag: 'f2_boss_cleared',
                interactId: 'dlg_f2_mormaco_boss',
                encounterId: 'enc_f2_mormaco',
                irData: {
                    surfaceTemp: '57,1 °C (asfalto) | Bulbo Úmido Crítico',
                    albedo: '0,08',
                    material: 'Ilha de Calor + Ar Saturado de Vapor',
                    note: 'Núcleo da crise da Fase 2! Encontro estilo Undertale sobre calor latente, bulbo úmido e mitigação × adaptação.'
                }
            }
        ],
        transitions: [
            {
                x: 1,
                y: 4,
                targetMap: 'fase1_escola',
                entryKey: 'from_fase2_bairro',
                requiredFlag: null,
                lockedMessage: '',
                label: 'Voltar para a Fase 1: Escola & Pátio'
            },
            {
                x: 20,
                y: 4,
                targetMap: 'fase3_serra',
                entryKey: 'from_fase2_bairro',
                requiredFlag: 'f2_boss_cleared',
                lockedMessage: 'Antes de subir para a Serra, enfrente o Espectro do Mormaço na avenida e defina o plano do bairro!',
                label: 'Seguir para a Fase 3: Serra, Rios & Observatório'
            }
        ]
    };

    // =========================================================================
    // FASE 3: SERRA, RIOS & OBSERVATÓRIO CLIMÁTICO (CASO 3 — BALANÇO RADIATIVO)
    // =========================================================================
    const fase3Layers = buildLayers(
        [
            'CCCCCCCCCCCCCCCCCCCCCC',
            'CCCCCCCCCCCCCCCCCCCCCC',
            'CGGGGGGGGGGGOOOOOOOOOC',
            'CGGGGGGGGGGGOOOOOOOOOC',
            'CGGGGGGGGGGGOOOOOOOOOC',
            'CGGGGGGGGPPPPOOOOOOOOC',
            'C<PPPPPPPPGGGOOOOOOOOC',
            'CGGGGGGGGPGGGGGGGGGGGC',
            'CMMMMMMMMPMMMMMMMMMMMC',
            'CWWWWWWWWBBWWWWWWWWWWC',
            'CWWWWWWWWBBWWWWWWWWWWC',
            'CMQQQQQMMPMMMMMMMMMMMC',
            'CMQQQQQMMPPPPPPPPPPP>C',
            'CGGGGGGGGGGGGGGGGGGGGC',
            'CCCCCCCCCCCCCCCCCCCCCC'
        ],
        {
            C: 'serra_cliff',
            G: 'serra_grass',
            P: 'serra_path',
            O: 'obs_floor',
            M: 'riparian_grass',
            W: 'river_low',
            B: 'bridge',
            Q: 'burnt_ground',
            '<': 'portal_prev',
            '>': 'portal_next'
        },
        [
            { x: 3, y: 3, propId: 'flying_river_tree', solid: true },
            { x: 7, y: 3, propId: 'flying_river_tree', solid: true },
            { x: 2, y: 8, propId: 'tree_adult', solid: true },
            { x: 18, y: 8, propId: 'tree_adult', solid: true }
        ]
    );

    const fase3DynamicTiles = []
        .concat(buildDynamicRect(1, 9, 8, 10, 'f3_river_restored', 'river_full', 'river_low', true, true))
        .concat(buildDynamicRect(11, 9, 20, 10, 'f3_river_restored', 'river_full', 'river_low', true, true))
        .concat(buildDynamicRect(2, 11, 6, 12, 'f3_river_restored', 'riparian_grass', 'burnt_ground', false, false))
        .concat(buildDynamicRect(3, 8, 5, 8, 'f3_smog_persists', 'burnt_ground', 'riparian_grass', false, false))
        .concat([
            { x: 2, y: 11, flag: 'f3_river_restored', decoWhenTrue: 'flying_river_tree', decoWhenFalse: null, solidWhenTrue: true, solidWhenFalse: false },
            { x: 6, y: 11, flag: 'f3_river_restored', decoWhenTrue: 'flying_river_tree', decoWhenFalse: null, solidWhenTrue: true, solidWhenFalse: false }
        ]);

    const fase3Map = {
        id: 'fase3_serra',
        phase: 3,
        name: 'Fase 3: Serra, Rios & Observatório',
        caseTitle: 'Caso 3 • Balanço Radiativo e Clima',
        momentTag: '2º Momento Fractal • Escala Macro (Planeta)',
        width: fase3Layers.width,
        height: fase3Layers.height,
        ambientTheme: 'serra_climate',
        objectiveDefault: 'Visite a Dra. Elena no Observatório (nordeste), analise o rio e as queimadas e enfrente a Névoa da Desinformação na torre de rádio.',
        spawn: { x: 2, y: 6, dir: 'right' },
        entrySpawns: {
            default: { x: 2, y: 6, dir: 'right' },
            from_fase2_bairro: { x: 2, y: 6, dir: 'right' },
            from_fase4_camara: { x: 19, y: 12, dir: 'left' }
        },
        ground: fase3Layers.ground,
        decorations: fase3Layers.decorations,
        collisions: fase3Layers.collisions,
        dynamicTiles: fase3DynamicTiles,
        objects: [
            {
                id: 'f3_observatory_dome',
                type: 'enigma_trigger',
                propId: 'observatory_dome',
                label: 'Cúpula do Observatório (Balanço Radiativo)',
                x: 16,
                y: 3,
                solid: true,
                interactId: 'dlg_f3_observatory',
                irData: {
                    surfaceTemp: '288 K (+15 °C) com GEE | 255 K (−18 °C) sem GEE',
                    albedo: '0,30 (média planetária)',
                    material: 'Espectrômetro Infravermelho (Stefan-Boltzmann)',
                    note: 'Fluxo solar médio S₀/4 = 340,25 W/m². Com α=0,30 absorve 238,2 W/m². O efeito estufa natural (ε≈0,78) garante +33 °C vitais.'
                }
            },
            {
                id: 'f3_weather_station',
                type: 'enigma_trigger',
                propId: 'weather_station',
                label: 'Estação Meteorológica (Séries Históricas)',
                x: 13,
                y: 3,
                solid: true,
                interactId: 'dlg_f3_station',
                irData: {
                    surfaceTemp: '26,4 °C hoje | Tendência 30 anos: +1,4 °C',
                    albedo: '0,75 (abrigo meteorológico branco)',
                    material: 'Sensores de série histórica (INMET/OMM)',
                    note: 'Um único dia frio ou chuvoso é TEMPO meteorológico; CLIMA é definido pela média e tendência ao longo de décadas.'
                }
            },
            {
                id: 'f3_solar_panel',
                type: 'inspectable',
                propId: 'solar_panel',
                label: 'Painel Solar do Observatório',
                x: 19,
                y: 3,
                solid: true,
                interactId: 'dlg_f3_solar',
                irData: {
                    surfaceTemp: '41,0 °C (célula fotovoltaica)',
                    albedo: '0,10 (absorção para efeito fotoelétrico)',
                    material: 'Silício fotovoltaico',
                    note: 'Alimenta o observatório inteiro sem queimar combustíveis fósseis nem emitir CO₂.'
                }
            },
            {
                id: 'f3_flying_tree',
                type: 'inspectable',
                propId: 'flying_river_tree',
                label: 'Árvore dos Rios Voadores',
                x: 5,
                y: 7,
                solid: true,
                interactId: 'dlg_f3_flying_tree',
                irData: {
                    surfaceTemp: '23,8 °C (copa úmida)',
                    albedo: '0,15 + Evapotranspiração (Q = m · Lᵥ)',
                    material: 'Biomassa florestal / bomba biótica',
                    note: 'Árvores bombeiam centenas de litros de vapor d’água por dia, alimentando nuvens e chuvas regionais.'
                }
            },
            {
                id: 'f3_river_gauge',
                type: 'inspectable',
                propId: 'weather_station',
                label: 'Régua Fluviométrica do Rio',
                x: 12,
                y: 8,
                solid: true,
                interactId: 'dlg_f3_river',
                irData: {
                    surfaceTemp: '24,5 °C (água rasa) | c = 4.186 J/kg·K',
                    albedo: '0,06 (água) vs. 0,25 (leito seco)',
                    material: 'Corpo hídrico / bacia local',
                    note: 'Sem mata ciliar e sob ondas de calor, a evaporação do solo exposto e a falta de recarga rebaixam o nível do rio.'
                }
            },
            {
                id: 'f3_smoke_pit_1',
                type: 'inspectable',
                propId: 'smoke_pit',
                label: 'Foco de Queimada Rural',
                x: 3,
                y: 12,
                solid: true,
                hideIfFlag: 'f3_river_restored',
                interactId: 'dlg_f3_smoke',
                irData: {
                    surfaceTemp: '410,0 °C (foco ativo)',
                    albedo: '0,05 (fuligem / Black Carbon)',
                    material: 'Queima de mato e lixo rural',
                    note: 'A fuligem escurece superfícies (reduz albedo α) e libera CO₂ estocado na vegetação. Moradores relatam falta de caminhão de lixo.'
                }
            },
            {
                id: 'f3_smoke_pit_2',
                type: 'inspectable',
                propId: 'smoke_pit',
                label: 'Foco de Fumaça na Encosta',
                x: 5,
                y: 12,
                solid: true,
                hideIfFlag: 'f3_river_restored',
                interactId: 'dlg_f3_smoke',
                irData: {
                    surfaceTemp: '385,0 °C',
                    albedo: '0,06 (cinza escura)',
                    material: 'Combustão de biomassa seca',
                    note: 'Além de aumentar GEE, a fumaça agrava atendimentos respiratórios na cidade.'
                }
            },
            {
                id: 'f3_rural_truck',
                type: 'inspectable',
                propId: 'rural_truck',
                label: 'Caminhão de Coleta Rural Ativo',
                x: 4,
                y: 12,
                solid: true,
                showIfFlag: 'f3_river_restored',
                interactId: 'dlg_f3_truck_active',
                irData: {
                    surfaceTemp: '32,0 °C',
                    albedo: '0,55',
                    material: 'Serviço público de coleta regular',
                    note: 'Atendendo à demanda real da zona rural, a coleta regular eliminou a necessidade de queimar resíduos nos terrenos!'
                }
            },
            {
                id: 'f3_radio_tower',
                type: 'inspectable',
                propId: 'radio_tower',
                label: 'Torre do Rádio Comunitário',
                x: 16,
                y: 11,
                solid: true,
                interactId: 'dlg_f3_radio_tower',
                irData: {
                    surfaceTemp: '39,5 °C (estrutura metálica)',
                    albedo: '0,45',
                    material: 'Antena transmissora FM',
                    note: 'Transmitindo boatos que confundem camada de ozônio com efeito estufa e um dia frio com fim do aquecimento global.'
                }
            },
            {
                id: 'npc_elena',
                type: 'npc',
                spriteId: 'elena',
                label: 'Dra. Elena (Física Climática)',
                x: 15,
                y: 5,
                dir: 'left',
                solid: true,
                interactId: 'dlg_f3_elena',
                irData: {
                    surfaceTemp: '36,7 °C',
                    albedo: 'N/A',
                    material: 'Pesquisadora do Observatório Climático',
                    note: 'Monitora a Curva de Keeling (>420 ppm de CO₂) e os dados climáticos regionais há 25 anos.'
                }
            },
            {
                id: 'npc_locutor_boss',
                type: 'encounter_trigger',
                spriteId: 'locutor',
                label: 'Locutor do Rádio (Névoa da Desinformação)',
                x: 15,
                y: 11,
                dir: 'down',
                solid: true,
                interactId: 'dlg_f3_locutor_boss',
                encounterId: 'enc_f3_nevoa',
                irData: {
                    surfaceTemp: '37,2 °C (estúdio quente)',
                    albedo: 'N/A',
                    material: 'Desinformação climática no ar',
                    note: 'Confronto dialético ao vivo! Desmonte os mitos do ozônio e do tempo × clima usando Física rigorosa.'
                }
            }
        ],
        transitions: [
            {
                x: 1,
                y: 6,
                targetMap: 'fase2_bairro',
                entryKey: 'from_fase3_serra',
                requiredFlag: null,
                lockedMessage: '',
                label: 'Voltar para a Fase 2: Bairro & Posto de Saúde'
            },
            {
                x: 20,
                y: 12,
                targetMap: 'fase4_camara',
                entryKey: 'from_fase3_serra',
                requiredFlag: 'f3_boss_cleared',
                lockedMessage: 'Antes de seguir para a Câmara Municipal, enfrente a Névoa da Desinformação na torre de rádio e defina o destino da Serra!',
                label: 'Seguir para a Fase 4: Câmara Municipal & Usina'
            }
        ]
    };

    // =========================================================================
    // FASE 4: CÂMARA MUNICIPAL & USINA (CASO 4 — TERRITÓRIO, ENERGIA & PODER PÚBLICO)
    // =========================================================================
    const fase4Layers = buildLayers(
        [
            'GGGGGGGGGGGGGGGGGGGGGG',
            'GWWWWWWWWWWGGUUUUUUUUG',
            'GWWWWWWWWWWGGUUUUUUUUG',
            'GWFFFRRFFFWGGEEEEEEEEG',
            'GWFFFRRFFFWGGEEEEEEEEG',
            'GWFFFRRFFFWGGEEEEEEEEG',
            'GWFFFRRFFFWGGEEEEEEEEG',
            'GWFFFRRFFFWGGEEEEEEEEG',
            'GWWWWRRWWWWGGEEEEEEEEG',
            'GZZZZZZZZZZZZEEEEEEEEG',
            'GZZZZZZZZZZZZZZZZZZZZG',
            'G<ZZZZZZZZZZZZZZZZZZZG',
            'GZZZZZZZZZZZZGGGGGGGGG',
            'GGGGGGGGGGGGGGGGGGGGGG',
            'GGGGGGGGGGGGGGGGGGGGGG'
        ],
        {
            G: 'park_grass',
            W: 'chamber_wall',
            F: 'chamber_floor',
            R: 'chamber_carpet',
            Z: 'plaza_tile',
            U: 'plant_wall',
            E: 'plant_floor',
            '<': 'portal_prev'
        },
        [
            { x: 2, y: 2, propId: 'chamber_pillar', solid: true },
            { x: 9, y: 2, propId: 'chamber_pillar', solid: true },
            { x: 1, y: 13, propId: 'tree_adult', solid: true },
            { x: 10, y: 13, propId: 'tree_adult', solid: true }
        ]
    );

    const fase4DynamicTiles = []
        .concat(buildDynamicRect(13, 12, 20, 12, 'f4_solar_grid_built', 'park_grass', 'park_grass', false, false))
        .concat(buildDynamicRect(13, 12, 20, 12, 'f4_fossil_expansion', 'burnt_ground', 'park_grass', false, false))
        .concat([
            { x: 11, y: 9, flag: 'f4_solar_grid_built', decoWhenTrue: 'tree_adult', decoWhenFalse: null, solidWhenTrue: true, solidWhenFalse: false }
        ]);

    const fase4Map = {
        id: 'fase4_camara',
        phase: 4,
        name: 'Fase 4: Câmara Municipal & Usina',
        caseTitle: 'Caso 4 • Território, Energia e Poder Público',
        momentTag: '3º Momento • Práxis e Políticas Públicas (OE5)',
        width: fase4Layers.width,
        height: fase4Layers.height,
        ambientTheme: 'civic_climax',
        objectiveDefault: 'Inspecione a Subestação e a Usina Termelétrica à direita, converse com o Prof. Gabriel na praça e participe da Audiência Pública na Câmara Municipal.',
        spawn: { x: 2, y: 11, dir: 'right' },
        entrySpawns: {
            default: { x: 2, y: 11, dir: 'right' },
            from_fase3_serra: { x: 2, y: 11, dir: 'right' }
        },
        ground: fase4Layers.ground,
        decorations: fase4Layers.decorations,
        collisions: fase4Layers.collisions,
        dynamicTiles: fase4DynamicTiles,
        objects: [
            {
                id: 'f4_podium',
                type: 'inspectable',
                propId: 'chamber_podium',
                label: 'Tribuna da Audiência Pública',
                x: 6,
                y: 3,
                solid: true,
                interactId: 'dlg_f4_podium',
                irData: {
                    surfaceTemp: '29,0 °C (plenário lotado)',
                    albedo: 'N/A',
                    material: 'Tribuna legislativa municipal',
                    note: 'Aqui a Física Térmica encontra a cidadania: cobrança formal de políticas públicas climáticas (OE5).'
                }
            },
            {
                id: 'f4_substation',
                type: 'enigma_trigger',
                propId: 'substation',
                label: 'Subestação Elétrica (Efeito Joule)',
                x: 15,
                y: 6,
                solid: true,
                interactId: 'dlg_f4_joule',
                irData: {
                    surfaceTemp: '74,6 °C (transformador no pico!)',
                    albedo: '0,22',
                    material: 'Bobinas de cobre sob alta corrente elétrica',
                    note: 'Dissipação por Efeito Joule (P = R · i²): nos picos de calor, milhões de aparelhos sobrecarregam os cabos centralizados.'
                }
            },
            {
                id: 'f4_power_tower',
                type: 'inspectable',
                propId: 'power_tower',
                label: 'Torre de Transmissão Centralizada',
                x: 18,
                y: 7,
                solid: true,
                interactId: 'dlg_f4_tower',
                irData: {
                    surfaceTemp: '59,2 °C (cabos de alta tensão)',
                    albedo: '0,40',
                    material: 'Cabos metálicos sob resistência elétrica',
                    note: 'Geração solar distribuída nos telhados reduz a corrente de longa distância e alivia perdas por Efeito Joule.'
                }
            },
            {
                id: 'f4_chimney_1',
                type: 'inspectable',
                propId: 'thermal_chimney',
                label: 'Chaminé da Usina Termelétrica',
                x: 18,
                y: 4,
                solid: true,
                hideIfFlag: 'f4_solar_grid_built',
                interactId: 'dlg_f4_chimney',
                irData: {
                    surfaceTemp: '165,0 °C (gases de exaustão)',
                    albedo: '0,15',
                    material: 'Ciclo térmico a óleo combustível',
                    note: 'Pela 2ª Lei da Termodinâmica (rendimento de Carnot), mais de 60% da energia queimada vira calor residual na atmosfera + CO₂!'
                }
            },
            {
                id: 'f4_chimney_2',
                type: 'inspectable',
                propId: 'thermal_chimney',
                label: 'Chaminé Auxiliar a Óleo',
                x: 19,
                y: 4,
                solid: true,
                hideIfFlag: 'f4_solar_grid_built',
                interactId: 'dlg_f4_chimney',
                irData: {
                    surfaceTemp: '158,0 °C',
                    albedo: '0,15',
                    material: 'Queima de combustível fóssil',
                    note: 'Cada hora ligada aumenta a tarifa na bandeira vermelha e intensifica o efeito estufa.'
                }
            },
            {
                id: 'f4_chimney_extra',
                type: 'inspectable',
                propId: 'thermal_chimney',
                label: 'Nova Unidade Termelétrica (Expansão)',
                x: 16,
                y: 4,
                solid: true,
                showIfFlag: 'f4_fossil_expansion',
                interactId: 'dlg_f4_chimney',
                irData: {
                    surfaceTemp: '174,0 °C',
                    albedo: '0,12',
                    material: 'Expansão fóssil de curto prazo',
                    note: 'Aprovada sob pressão tarifária, elevando continuamente emissões de GEE e calor local.'
                }
            },
            {
                id: 'f4_wind_1',
                type: 'inspectable',
                propId: 'wind_turbine',
                label: 'Turbina Eólica Municipal',
                x: 18,
                y: 4,
                solid: true,
                showIfFlag: 'f4_solar_grid_built',
                interactId: 'dlg_f4_clean_grid',
                irData: {
                    surfaceTemp: '27,5 °C',
                    albedo: '0,80',
                    material: 'Conversão cinética direta (sem combustão)',
                    note: 'Geração limpa sem calor residual de queima fóssil nem emissões de CO₂!'
                }
            },
            {
                id: 'f4_wind_2',
                type: 'inspectable',
                propId: 'wind_turbine',
                label: 'Turbina Eólica 02',
                x: 19,
                y: 4,
                solid: true,
                showIfFlag: 'f4_solar_grid_built',
                interactId: 'dlg_f4_clean_grid',
                irData: {
                    surfaceTemp: '27,2 °C',
                    albedo: '0,80',
                    material: 'Energia renovável integrada',
                    note: 'Reduz dependência de termelétricas caras nos períodos de seca.'
                }
            },
            {
                id: 'f4_solar_1',
                type: 'inspectable',
                propId: 'solar_panel',
                label: 'Usina Solar Distribuída',
                x: 14,
                y: 4,
                solid: true,
                showIfFlag: 'f4_solar_grid_built',
                interactId: 'dlg_f4_clean_grid',
                irData: {
                    surfaceTemp: '39,0 °C',
                    albedo: '0,12 (fotovoltaico)',
                    material: 'Placas fotovoltaicas de alta eficiência',
                    note: 'Gera mais energia justamente nos horários mais quentes do dia, aliviando a subestação!'
                }
            },
            {
                id: 'f4_sponge_1',
                type: 'inspectable',
                propId: 'sponge_garden',
                label: 'Jardim de Chuva (Cidade-Esponja)',
                x: 14,
                y: 12,
                solid: true,
                showIfFlag: 'f4_solar_grid_built',
                interactId: 'dlg_f4_sponge',
                irData: {
                    surfaceTemp: '24,8 °C',
                    albedo: '0,22 + Permeabilidade hídrica',
                    material: 'Infraestrutura verde drenante',
                    note: 'Retém água das chuvas fortes, evita enchentes e mantém umidade evaporativa contra ondas de calor.'
                }
            },
            {
                id: 'f4_sponge_2',
                type: 'inspectable',
                propId: 'sponge_garden',
                label: 'Parque Linear Permeável',
                x: 17,
                y: 12,
                solid: true,
                showIfFlag: 'f4_solar_grid_built',
                interactId: 'dlg_f4_sponge',
                irData: {
                    surfaceTemp: '24,4 °C',
                    albedo: '0,24 + Evapotranspiração',
                    material: 'Solo permeável + vegetação nativa',
                    note: 'Parte do Pacto TermoPráxis para justiça climática no município.'
                }
            },
            {
                id: 'f4_ally_maya',
                type: 'npc',
                spriteId: 'maya',
                label: 'Maya (Plateia da Câmara)',
                x: 2,
                y: 5,
                dir: 'right',
                solid: true,
                showIfFlag: 'ally_maya',
                interactId: 'dlg_f4_ally_maya',
                irData: { surfaceTemp: '36,8 °C', albedo: 'N/A', material: 'Aliada recrutada (Fase 1)', note: 'Trouxe a Carta-Compromisso dos estudantes para a audiência!' }
            },
            {
                id: 'f4_ally_davi',
                type: 'npc',
                spriteId: 'davi',
                label: 'Zelador Davi (Plateia)',
                x: 3,
                y: 5,
                dir: 'right',
                solid: true,
                showIfFlag: 'ally_davi',
                interactId: 'dlg_f4_ally_davi',
                irData: { surfaceTemp: '36,8 °C', albedo: 'N/A', material: 'Aliado recrutado (Fase 1)', note: 'Testemunha a redução real do calor após a pintura branca do telhado escolar.' }
            },
            {
                id: 'f4_ally_rosa',
                type: 'npc',
                spriteId: 'rosa',
                label: 'Enfermeira Rosa (Plateia)',
                x: 2,
                y: 6,
                dir: 'right',
                solid: true,
                showIfFlag: 'ally_rosa',
                interactId: 'dlg_f4_ally_rosa',
                irData: { surfaceTemp: '36,8 °C', albedo: 'N/A', material: 'Aliada recrutada (Fase 2)', note: 'Apresenta os boletins de atendimento de exaustão térmica do Posto de Saúde.' }
            },
            {
                id: 'f4_ally_jorge',
                type: 'npc',
                spriteId: 'jorge',
                label: 'Seu Jorge (Plateia)',
                x: 3,
                y: 6,
                dir: 'right',
                solid: true,
                showIfFlag: 'ally_jorge',
                interactId: 'dlg_f4_ally_jorge',
                irData: { surfaceTemp: '36,9 °C', albedo: 'N/A', material: 'Aliado recrutado (Fase 2)', note: 'Veio testemunhar que a sombra das árvores aumentou o movimento na avenida comercial!' }
            },
            {
                id: 'f4_ally_elena',
                type: 'npc',
                spriteId: 'elena',
                label: 'Dra. Elena (Plateia)',
                x: 2,
                y: 7,
                dir: 'right',
                solid: true,
                showIfFlag: 'ally_elena',
                interactId: 'dlg_f4_ally_elena',
                irData: { surfaceTemp: '36,7 °C', albedo: 'N/A', material: 'Aliada recrutada (Fase 3)', note: 'Trouxe as séries históricas climáticas do Observatório para embasar o projeto de lei.' }
            },
            {
                id: 'f4_hostile_seat_1',
                type: 'inspectable',
                propId: 'chamber_seat_hostile',
                label: 'Bancada de Protesto (Escola)',
                x: 8,
                y: 5,
                solid: true,
                showIfFlag: 'f1_hardline',
                interactId: 'dlg_f4_hostile_seats',
                irData: { surfaceTemp: '37,4 °C', albedo: 'N/A', material: 'Ressentimento social (Fase 1)', note: 'Estudantes e funcionários insatisfeitos com a falta de diálogo ou descaso na escola.' }
            },
            {
                id: 'f4_hostile_seat_2',
                type: 'inspectable',
                propId: 'chamber_seat_hostile',
                label: 'Bancada de Protesto (Comércio)',
                x: 8,
                y: 6,
                solid: true,
                showIfFlag: 'f2_hardline',
                interactId: 'dlg_f4_hostile_seats',
                irData: { surfaceTemp: '37,5 °C', albedo: 'N/A', material: 'Ressentimento social (Fase 2)', note: 'Comerciantes e moradores protestando contra medidas impostas sem escuta no bairro.' }
            },
            {
                id: 'f4_hostile_seat_3',
                type: 'inspectable',
                propId: 'chamber_seat_hostile',
                label: 'Bancada de Protesto (Zona Rural)',
                x: 8,
                y: 7,
                solid: true,
                showIfFlag: 'f3_hardline',
                interactId: 'dlg_f4_hostile_seats',
                irData: { surfaceTemp: '37,4 °C', albedo: 'N/A', material: 'Ressentimento social (Fase 3)', note: 'Moradores rurais contestando punições cegas ou descaso ambiental na Serra.' }
            },
            {
                id: 'npc_prof_gabriel_f4',
                type: 'npc',
                spriteId: 'prof_gabriel',
                label: 'Prof. Gabriel',
                x: 4,
                y: 10,
                dir: 'right',
                solid: true,
                interactId: 'dlg_f4_prof',
                irData: {
                    surfaceTemp: '36,8 °C',
                    albedo: 'N/A',
                    material: '3º Momento: Práxis e Poder Público',
                    note: 'Lembra que ações individuais ajudam, mas a transição energética exige cobrar e propor políticas públicas.'
                }
            },
            {
                id: 'npc_marcos_boss',
                type: 'encounter_trigger',
                spriteId: 'marcos',
                label: 'Vereador Marcos (Audiência & Chefe Final)',
                x: 5,
                y: 4,
                dir: 'down',
                solid: true,
                interactId: 'dlg_f4_marcos_boss',
                encounterId: 'enc_f4_colosso',
                irData: {
                    surfaceTemp: '37,1 °C (pressão do lobby da Usina)',
                    albedo: 'N/A',
                    material: 'Decisão Legislativa e Orçamentária',
                    note: 'Clímax do jogo! Equilibre Física Termodinâmica, orçamento, saúde pública e coesão social na votação final.'
                }
            }
        ],
        transitions: [
            {
                x: 1,
                y: 11,
                targetMap: 'fase3_serra',
                entryKey: 'from_fase4_camara',
                requiredFlag: null,
                lockedMessage: '',
                label: 'Voltar para a Fase 3: Serra, Rios & Observatório'
            }
        ]
    };

    const MAPS = {
        fase1_escola: fase1Map,
        fase2_bairro: fase2Map,
        fase3_serra: fase3Map,
        fase4_camara: fase4Map
    };

    function getMap(mapId) {
        return MAPS[mapId] || null;
    }

    function isObjectVisible(obj, flags) {
        const f = flags || {};
        if (obj.showIfFlag && !f[obj.showIfFlag]) return false;
        if (obj.hideIfFlag && f[obj.hideIfFlag]) return false;
        return true;
    }

    function getVisibleObjects(mapId, flags) {
        const map = getMap(mapId);
        if (!map) return [];
        return map.objects.filter(obj => isObjectVisible(obj, flags));
    }

    function applyWorldMutations(mapId, flags) {
        const map = getMap(mapId);
        if (!map) return null;
        const f = flags || {};

        const ground = map.ground.map(row => row.slice());
        const decorations = map.decorations.map(row => row.slice());
        const collisions = map.collisions.map(row => row.slice());

        if (Array.isArray(map.dynamicTiles)) {
            map.dynamicTiles.forEach(rule => {
                const active = !!f[rule.flag];
                const x = rule.x;
                const y = rule.y;
                if (y < 0 || y >= map.height || x < 0 || x >= map.width) return;

                if (active) {
                    if (rule.tileWhenTrue !== undefined) ground[y][x] = rule.tileWhenTrue;
                    if (rule.decoWhenTrue !== undefined) decorations[y][x] = rule.decoWhenTrue;
                    if (rule.solidWhenTrue !== undefined) collisions[y][x] = rule.solidWhenTrue ? 1 : 0;
                } else {
                    if (rule.tileWhenFalse !== undefined) ground[y][x] = rule.tileWhenFalse;
                    if (rule.decoWhenFalse !== undefined) decorations[y][x] = rule.decoWhenFalse;
                    if (rule.solidWhenFalse !== undefined) collisions[y][x] = rule.solidWhenFalse ? 1 : 0;
                }
            });
        }

        return {
            ground: ground,
            decorations: decorations,
            collisions: collisions,
            objects: getVisibleObjects(mapId, f)
        };
    }

    function getActiveTile(mapId, tx, ty, flags) {
        const map = getMap(mapId);
        if (!map || ty < 0 || ty >= map.height || tx < 0 || tx >= map.width) return 'grass';
        const f = flags || {};
        let tile = map.ground[ty][tx];

        if (Array.isArray(map.dynamicTiles)) {
            for (let i = 0; i < map.dynamicTiles.length; i++) {
                const r = map.dynamicTiles[i];
                if (r.x === tx && r.y === ty) {
                    const active = !!f[r.flag];
                    if (active && r.tileWhenTrue !== undefined) tile = r.tileWhenTrue;
                    else if (!active && r.tileWhenFalse !== undefined) tile = r.tileWhenFalse;
                }
            }
        }
        return tile;
    }

    function getActiveDecoration(mapId, tx, ty, flags) {
        const map = getMap(mapId);
        if (!map || ty < 0 || ty >= map.height || tx < 0 || tx >= map.width) return null;
        const f = flags || {};
        let deco = map.decorations[ty][tx];

        if (Array.isArray(map.dynamicTiles)) {
            for (let i = 0; i < map.dynamicTiles.length; i++) {
                const r = map.dynamicTiles[i];
                if (r.x === tx && r.y === ty) {
                    const active = !!f[r.flag];
                    if (active && r.decoWhenTrue !== undefined) deco = r.decoWhenTrue;
                    else if (!active && r.decoWhenFalse !== undefined) deco = r.decoWhenFalse;
                }
            }
        }
        return deco;
    }

    function isSolid(mapId, tx, ty, flags) {
        const map = getMap(mapId);
        if (!map || ty < 0 || ty >= map.height || tx < 0 || tx >= map.width) return true;
        const f = flags || {};
        let solid = map.collisions[ty][tx] === 1;

        if (Array.isArray(map.dynamicTiles)) {
            for (let i = 0; i < map.dynamicTiles.length; i++) {
                const r = map.dynamicTiles[i];
                if (r.x === tx && r.y === ty) {
                    const active = !!f[r.flag];
                    if (active && r.solidWhenTrue !== undefined) solid = !!r.solidWhenTrue;
                    else if (!active && r.solidWhenFalse !== undefined) solid = !!r.solidWhenFalse;
                }
            }
        }

        if (solid) return true;

        const objs = map.objects;
        for (let i = 0; i < objs.length; i++) {
            const o = objs[i];
            if (o.x === tx && o.y === ty && o.solid && isObjectVisible(o, f)) {
                return true;
            }
        }

        return false;
    }

    function getInteractableAt(mapId, tx, ty, flags) {
        const map = getMap(mapId);
        if (!map) return null;
        const f = flags || {};
        for (let i = 0; i < map.objects.length; i++) {
            const o = map.objects[i];
            if (o.x === tx && o.y === ty && isObjectVisible(o, f)) {
                return o;
            }
        }
        return null;
    }

    function getTransitionAt(mapId, tx, ty, flags) {
        const map = getMap(mapId);
        if (!map || !Array.isArray(map.transitions)) return null;
        for (let i = 0; i < map.transitions.length; i++) {
            const tr = map.transitions[i];
            if (tr.x === tx && tr.y === ty) {
                return tr;
            }
        }
        return null;
    }

    global.RPG_MAPS = {
        ORDER: ORDER,
        MAPS: MAPS,
        getMap: getMap,
        applyWorldMutations: applyWorldMutations,
        getActiveTile: getActiveTile,
        getActiveDecoration: getActiveDecoration,
        getVisibleObjects: getVisibleObjects,
        isSolid: isSolid,
        getInteractableAt: getInteractableAt,
        getTransitionAt: getTransitionAt
    };
})(window);
