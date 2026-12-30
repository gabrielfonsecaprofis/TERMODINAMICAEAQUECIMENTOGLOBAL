/* ==========================================================================
   TERMOPRÁXIS RPG — PERSONAGENS, TRAVESSIAS TFC E FASES 1–2 (rpg-story-1.js)
   Expõe: window.RPG_STORY_1 (sem ES Modules — compatível com GitHub Pages e file://)
   ========================================================================== */
(function (global) {
    'use strict';

    // =========================================================================
    // 1. OS 4 PERSONAGENS JOGÁVEIS (COM IMPACTO REAL EM MECÂNICAS E DIÁLOGOS)
    // =========================================================================
    const CHARACTERS = {
        lia: {
            id: 'lia',
            name: 'Lia',
            title: 'Investigadora Empírica',
            role: 'Investigadora Empírica',
            spriteId: 'lia',
            color: '#38bdf8',
            toolName: 'Termômetro Laser IR',
            toolShort: 'Laser IR',
            appearance: 'Cabelo castanho preso em rabo de cavalo, óculos de armação ciano, camisa azul de laboratório de campo e Termômetro Laser IR na mão.',
            purpose: 'Desvendar fenômenos térmicos do cotidiano com medições rigorosas antes de tirar conclusões.',
            actionStyle: 'Observa, mede superfícies com o Laser IR e constrói argumentos baseados em evidências experimentais.',
            motivation: 'Combater achismos, mitos térmicos e desinformação climática na escola e na cidade.',
            gameRole: 'Revela dados ocultos de temperatura e albedo no mapa e fraquezas térmicas nos encontros; porém sofre mais desgaste de coesão em negociações políticas tensas.',
            passiveSkill: 'Olhar Experimental: o Laser IR exibe leituras completas de temperatura superficial, albedo (α) e dicas físicas extras; argumentos técnicos ganham +12 de Estabilidade nos encontros.',
            initialMetrics: {
                tempGlobal: 15.1,
                albedo: 0.30,
                co2: 422,
                tempBody: 36.8,
                reserve: 80,
                budget: 85,
                cohesion: 56
            },
            modifiers: {
                irScanEnabled: true,
                techHintUnlocked: true,
                recruitBonus: false,
                cohesionLossMult: 1.0,
                buildCostMult: 1.0,
                skipDialogPenalty: 1.0,
                civicRouteUnlocked: false,
                politicalWearMult: 1.35,
                encounterArgBonus: 12,
                encounterDialogBonus: 0,
                encounterAdaptBonus: 0
            }
        },
        caua: {
            id: 'caua',
            name: 'Cauã',
            title: 'Mobilizador Comunitário',
            role: 'Mobilizador Comunitário',
            spriteId: 'caua',
            color: '#34d399',
            toolName: 'Caderno de Escuta',
            toolShort: 'Escuta',
            appearance: 'Cabelo black power bem definido, camisa verde-esmeralda com estampa comunitária e Caderno de Escuta do território.',
            purpose: 'Unir ciência térmica e justiça climática para construir soluções coletivas com quem mais sofre com o calor.',
            actionStyle: 'Pratica a escuta ativa freiriana, media conflitos entre moradores e mobiliza mutirões solidários.',
            motivation: 'Enfrentar a desigualdade térmica dos bairros sem árvores, escolas quentes e pontos de ônibus ao sol.',
            gameRole: 'Recruta aliados com facilidade, reduz perdas de coesão social e acalma oponentes pelo diálogo; não recebe dicas técnicas prontas nos enigmas físicos.',
            passiveSkill: 'Círculo de Cultura: reduz em 30% perdas de Coesão Social, facilita o recrutamento de aliados e concede +14 de alívio de Tensão Social ao usar DIALOGAR nos encontros.',
            initialMetrics: {
                tempGlobal: 15.1,
                albedo: 0.30,
                co2: 422,
                tempBody: 36.8,
                reserve: 80,
                budget: 82,
                cohesion: 66
            },
            modifiers: {
                irScanEnabled: false,
                techHintUnlocked: false,
                recruitBonus: true,
                cohesionLossMult: 0.70,
                buildCostMult: 1.0,
                skipDialogPenalty: 0.85,
                civicRouteUnlocked: false,
                politicalWearMult: 0.80,
                encounterArgBonus: 0,
                encounterDialogBonus: 14,
                encounterAdaptBonus: 4
            }
        },
        taina: {
            id: 'taina',
            name: 'Tainá',
            title: 'Construtora Inventiva',
            role: 'Construtora Inventiva',
            spriteId: 'taina',
            color: '#fbbf24',
            toolName: 'Kit de Protótipos',
            toolShort: 'Protótipo',
            appearance: 'Tranças escuras, bandana âmbar com óculos de proteção na testa, macacão mostarda e chave de prototipagem.',
            purpose: 'Transformar leis da Física Térmica em intervenções físicas práticas, acessíveis e replicáveis.',
            actionStyle: 'Coloca a mão na massa, projeta telhados reflexivos, forros isolantes, sombreamentos e bebedouros solares.',
            motivation: 'Provar que engenharia bem fundamentada consegue refrescar escolas, postos de saúde e bairros reais.',
            gameRole: 'Reduz em 30% o custo orçamentário de intervenções físicas e desbloqueia adaptações exclusivas; perde mais coesão social se agir sem conversar com a comunidade.',
            passiveSkill: 'Engenharia do Cotidiano: obras físicas custam 30% menos caixa, ações de ADAPTAR ganham +12 de Estabilidade nos encontros, mas ignorar o diálogo agrava perdas de coesão em 40%.',
            initialMetrics: {
                tempGlobal: 15.1,
                albedo: 0.30,
                co2: 422,
                tempBody: 36.8,
                reserve: 82,
                budget: 90,
                cohesion: 56
            },
            modifiers: {
                irScanEnabled: false,
                techHintUnlocked: true,
                recruitBonus: false,
                cohesionLossMult: 1.0,
                buildCostMult: 0.70,
                skipDialogPenalty: 1.40,
                civicRouteUnlocked: false,
                politicalWearMult: 1.05,
                encounterArgBonus: 4,
                encounterDialogBonus: 0,
                encounterAdaptBonus: 12
            }
        },
        beto: {
            id: 'beto',
            name: 'Beto',
            title: 'Estrategista Cívico',
            role: 'Estrategista Cívico',
            spriteId: 'beto',
            color: '#c084fc',
            toolName: 'Painel Orçamentário',
            toolShort: 'Orçamento',
            appearance: 'Cabelo alinhado, óculos, blazer roxo com gravata lilás e prancheta de orçamento e legislação climática.',
            purpose: 'Converter diagnósticos científicos em políticas públicas permanentes, emendas e metas fiscalizáveis.',
            actionStyle: 'Analisa custos de curto e longo prazo, prepara dossiês e articula decisões no poder público.',
            motivation: 'Superar o improviso e garantir que o Estado assuma responsabilidade na transição energética e adaptação térmica.',
            gameRole: 'Começa com orçamento mais robusto e libera rotas institucionais exclusivas na Fase 4; precisa conquistar a confiança comunitária nas fases locais.',
            passiveSkill: 'Arquitetura Pública: inicia com +R$ 13B de margem fiscal, reduz custos institucionais e desbloqueia emendas na Câmara; porém começa com Coesão inicial menor (50%).',
            initialMetrics: {
                tempGlobal: 15.1,
                albedo: 0.30,
                co2: 422,
                tempBody: 36.8,
                reserve: 80,
                budget: 98,
                cohesion: 50
            },
            modifiers: {
                irScanEnabled: false,
                techHintUnlocked: false,
                recruitBonus: false,
                cohesionLossMult: 1.10,
                buildCostMult: 0.90,
                skipDialogPenalty: 1.15,
                civicRouteUnlocked: true,
                politicalWearMult: 0.75,
                encounterArgBonus: 6,
                encounterDialogBonus: 4,
                encounterAdaptBonus: 4
            }
        }
    };

    // =========================================================================
    // 2. TRAVESSIAS CONCEITUAIS (TFC)
    // =========================================================================
    const TRAVESSIAS = {
        albedo: {
            id: 'albedo',
            title: 'Albedo (α) e Reflexão Solar',
            description: 'Como a fração de luz solar refletida governa tanto o telhado da escola quanto o asfalto do bairro e a fuligem na serra.',
            flagComplete: 'travessia_albedo_complete',
            miniCases: [
                { id: 'mc_telhado_escolar', label: 'Fase 1: Telhado de Fibrocimento vs. Branco' },
                { id: 'mc_asfalto_bairro', label: 'Fase 2: Asfalto Escuro (α≈0,08) na Avenida' },
                { id: 'mc_fuligem_serra', label: 'Fase 3: Fuligem de Queimadas e Albedo Planetário' }
            ]
        },
        calor_latente: {
            id: 'calor_latente',
            title: 'Calor Latente (Q = m · Lᵥ) e Água',
            description: 'A energia usada na evaporação regula o suor na pele, a sombra das árvores urbanas e os rios voadores da serra.',
            flagComplete: 'travessia_latente_complete',
            miniCases: [
                { id: 'mc_ventilador_suor', label: 'Fase 1: Ventilador e Evaporação do Suor' },
                { id: 'mc_bulbo_umido', label: 'Fase 2: Mormaço e Limite de Bulbo Úmido' },
                { id: 'mc_rios_voadores', label: 'Fase 3: Evapotranspiração e Rios Voadores' }
            ]
        },
        equilibrio_radiativo: {
            id: 'equilibrio_radiativo',
            title: 'Balanço Radiativo e Propagação de Calor',
            description: 'Diferenciar condução, convecção e radiação infravermelha (Stefan-Boltzmann) da sala de aula até a matriz energética.',
            flagComplete: 'travessia_radiativo_complete',
            miniCases: [
                { id: 'mc_carro_conveccao', label: 'Fase 1: Carro Fechado vs. Atmosfera Aberta' },
                { id: 'mc_observatorio_gee', label: 'Fase 3: De −18 °C para +15 °C (GEE e IV)' },
                { id: 'mc_usina_joule', label: 'Fase 4: 2ª Lei na Usina e Efeito Joule na Rede' }
            ]
        },
        justica_climatica: {
            id: 'justica_climatica',
            title: 'Justiça Climática, Mitigação e Poder Público',
            description: 'Conectar diagnóstico físico à escuta social, distinguindo mitigação de adaptação e exigindo políticas públicas.',
            flagComplete: 'travessia_justica_complete',
            miniCases: [
                { id: 'mc_negociacao_bairro', label: 'Fase 2: Mitigação × Adaptação no Bairro' },
                { id: 'mc_coleta_rural', label: 'Fase 3: Coleta Rural vs. Punição Cega' },
                { id: 'mc_audiencia_camara', label: 'Fase 4: Proposta Formal ao Poder Público (OE5)' }
            ]
        }
    };

    // =========================================================================
    // 3. METADADOS DAS FASES 1 E 2
    // =========================================================================
    const PHASES = {
        fase1_escola: {
            id: 'fase1_escola',
            phaseNumber: 1,
            caseName: 'Caso 1 — Conforto Térmico Cotidiano',
            objectives: [
                { flag: 'f1_metal_wood_solved', text: 'Investigue a bancada de Metal e Madeira no pátio.' },
                { flag: 'f1_fan_solved', text: 'Examine o ventilador na sala 3º B e converse com a turma.' },
                { flag: 'f1_boss_cleared', text: 'Enfrente a crise térmica com a Direção dentro da sala 3º B.' },
                { flag: null, text: 'Siga pelo portão leste (seta verde) para o Bairro & Posto de Saúde!' }
            ]
        },
        fase2_bairro: {
            id: 'fase2_bairro',
            phaseNumber: 2,
            caseName: 'Caso 2 — Corpo, Ilhas de Calor e Extremos',
            objectives: [
                { flag: 'f2_wetbulb_solved', text: 'Converse com a Enfermeira Rosa no Posto de Saúde sobre o mormaço.' },
                { flag: 'f2_asphalt_measured', text: 'Compare o ponto de ônibus no asfalto quente com a praça arborizada.' },
                { flag: 'f2_boss_cleared', text: 'Converse com Seu Jorge e enfrente o Espectro do Mormaço na avenida.' },
                { flag: null, text: 'Siga pela saída leste da calçada para a Serra, Rios & Observatório!' }
            ]
        }
    };

    // =========================================================================
    // 4. ENIGMAS FÍSICOS & PAUSAS REFLEXIVAS (FASES 1 E 2)
    // =========================================================================
    const REFLECTIONS = {
        ref_f1_metal_wood: {
            id: 'ref_f1_metal_wood',
            phase: 1,
            title: 'Bancada à Sombra: Metal vs. Madeira',
            conceptTag: 'Equilíbrio Térmico & Condução',
            misconceptionTarget: 'metal_mais_frio',
            misconceptionLabel: 'Sensação térmica ≠ Temperatura (Metal e madeira à sombra estão a 25 °C)',
            context: 'Na bancada sombreada do pátio, uma chapa de metal e uma tábua de madeira ficaram paradas por horas no mesmo ambiente. Ao encostar as mãos, o metal parece bem mais gelado.',
            dataPoints: [
                'Leitura do Termômetro Laser IR no Metal: 25,0 °C',
                'Leitura do Termômetro Laser IR na Madeira: 25,0 °C',
                'Temperatura média da pele da mão: ~34,5 °C'
            ],
            techHint: 'Dica empírica: ambos os corpos estão em equilíbrio térmico com o ar da sombra (25 °C). Pense na rapidez com que cada material conduz calor da sua mão (Lei de Fourier: Φ = k · A · ΔT / L).',
            prompt: 'Como explicar para Maya por que o metal parece mais frio mesmo marcando os mesmos 25,0 °C no termômetro laser?',
            options: [
                {
                    id: 'opt_fourier',
                    text: 'Os dois estão à mesma temperatura (25 °C), mas o metal tem alta condutividade térmica e retira calor da nossa mão muito mais rápido que a madeira.',
                    isScientific: true,
                    feedback: 'Exato! Nossa pele não mede temperatura absoluta — ela percebe o fluxo de calor (Lei de Fourier). Como o metal conduz calor rapidamente da mão (34,5 °C) para o objeto (25 °C), sentimos "frio".',
                    deltas: { cohesion: 4 }
                },
                {
                    id: 'opt_cold_inside',
                    text: 'O metal guarda frio natural dentro dele; o termômetro laser se confundiu porque o metal brilha demais.',
                    isScientific: false,
                    feedback: 'Cuidado: "frio" não é uma substância guardada nos objetos. Na sombra, ambos atingem equilíbrio térmico com o ar (25 °C). O que muda é a taxa de condução de calor para fora da sua pele.',
                    deltas: { cohesion: -2 }
                },
                {
                    id: 'opt_wood_produces',
                    text: 'A madeira produz um pouco de calor próprio e por isso fica sempre vários graus acima do metal.',
                    isScientific: false,
                    feedback: 'Madeira não é fonte de calor! Ela é um isolante térmico (baixa condutividade k), então quase não rouba calor da sua mão ao toque, dando sensação mais morna.',
                    deltas: { cohesion: -2 }
                }
            ]
        },

        ref_f1_fan: {
            id: 'ref_f1_fan',
            phase: 1,
            title: 'O Ventilador Realmente Esfria o Ar da Sala?',
            conceptTag: 'Convecção & Evaporação do Suor',
            misconceptionTarget: 'ventilador_esfria_ar',
            misconceptionLabel: 'Ventilador não reduz a temperatura do ar (atua por convecção e evaporação do suor)',
            context: 'O ventilador da sala 3º B gira na velocidade máxima em uma sala fechada e abafada. O termômetro pendurado na parede continua cravado em 31,4 °C — e até subiu 0,2 °C perto do motor.',
            dataPoints: [
                'Temperatura do ar na sala: 31,4 °C (antes e depois de ligar)',
                'Temperatura da carcaça do motor: 38,2 °C (Efeito Joule)',
                'Sensação dos alunos em frente ao vento: alívio temporário'
            ],
            techHint: 'Dica física: o ventilador não retira energia térmica da sala como um ar-condicionado. O ar em movimento renova a camada úmida ao redor da pele e acelera a evaporação do suor (Q = m · Lᵥ).',
            prompt: 'Qual explicação científica dá conta do alívio sentido na pele sem cair no mito de que o ventilador "gela o ar"?',
            options: [
                {
                    id: 'opt_conv_evap',
                    text: 'O ventilador não abaixa a temperatura do ar; ele movimenta o ar por convecção forçada, acelerando a evaporação do suor e a troca térmica na pele.',
                    isScientific: true,
                    feedback: 'Perfeito! Em sala fechada, o motor do ventilador chega até a liberar um pouco de calor. O alívio acontece no corpo humano porque o vento remove o ar quente/úmido junto à pele e acelera o calor latente de evaporação do suor.',
                    deltas: { cohesion: 4 }
                },
                {
                    id: 'opt_fan_cools',
                    text: 'As pás girando cortam as moléculas quentes do ar e reduzem a temperatura da sala em pelo menos 5 °C.',
                    isScientific: false,
                    feedback: 'Na verdade, movimentar o ar fornece energia cinética que depois se dissipa em energia térmica — e o motor ainda esquenta. O termômetro da sala não cai; quem se refresca é a pele suada.',
                    deltas: { cohesion: -2 }
                },
                {
                    id: 'opt_stored_heat',
                    text: 'A sala guardou muito calor nos cantos; o ventilador só precisa de mais potência para empurrar o calor guardado para fora sem abrir janelas.',
                    isScientific: false,
                    feedback: 'Atenção a dois tropeços: calor não fica "guardado" (é energia em trânsito; o que aumenta no ar/paredes é a energia interna) e, sem janelas/ventilação cruzada, o ar quente apenas recircula na sala.',
                    deltas: { cohesion: -2 }
                }
            ]
        },

        ref_f1_car: {
            id: 'ref_f1_car',
            phase: 1,
            title: 'Carro Fechado ao Sol ≠ Atmosfera da Terra',
            conceptTag: 'Convecção vs. Balanço Radiativo',
            misconceptionTarget: 'estufa_vidro_atmosfera',
            misconceptionLabel: 'Carro fechado/estufa de vidro barra convecção; atmosfera retém radiação infravermelha',
            context: 'O painel do carro estacionado no pátio chegou a 58,4 °C com os vidros fechados. O Zelador Davi comentou que a Terra aquece exatamente pelo mesmo motivo, como se houvesse um teto de vidro no céu.',
            dataPoints: [
                'Painel interno sob sol direto: 58,4 °C',
                'Ar externo no pátio: 31,0 °C',
                'Vidros do carro: totalmente fechados (bloqueiam troca de ar)'
            ],
            techHint: 'Dica física: compare o que impede o ar quente de escapar em cada caso. O carro tem paredes sólidas; a atmosfera é aberta para o espaço e troca energia por ondas eletromagnéticas (infravermelho).',
            prompt: 'Como responder ao Davi desfazendo a confusão entre a estufa de vidro e o efeito estufa atmosférico?',
            options: [
                {
                    id: 'opt_car_vs_atm',
                    text: 'No carro fechado, o vidro impede fisicamente o ar quente de subir e sair (bloqueia convecção). Na Terra não há teto sólido: os gases estufa absorvem e reemitem infravermelho.',
                    isScientific: true,
                    feedback: 'Rigor impecável! Essa distinção é uma das mais importantes da Física Térmica: na estufa agrícola e no carro predomina o bloqueio mecânico da convecção; na atmosfera planetária atua o balanço radiativo no infravermelho.',
                    deltas: { cohesion: 4 }
                },
                {
                    id: 'opt_same_glass',
                    text: 'É exatamente a mesma coisa: o CO₂ forma uma casca dura de vidro invisível lá em cima que impede o vento quente de sair do planeta.',
                    isScientific: false,
                    feedback: 'Os gases de efeito estufa não formam uma barreira física sólida nem travam a convecção como um vidro fechado. Eles interagem quanticamente/vibracionalmente com fótons infravermelhos de onda longa.',
                    deltas: { cohesion: -2 }
                },
                {
                    id: 'opt_car_ozone',
                    text: 'O carro esquenta porque a luz entra pelo buraco da camada de ozônio; se fecharmos os vidros, o ozônio fica preso lá dentro.',
                    isScientific: false,
                    feedback: 'Camada de ozônio (radiação UV na estratosfera) não tem relação com o aquecimento do carro nem com o efeito estufa. No carro, a luz visível aquece o interior e os vidros bloqueiam a saída do ar aquecido.',
                    deltas: { cohesion: -2 }
                }
            ]
        },

        ref_f1_school_intervention: {
            id: 'ref_f1_school_intervention',
            phase: 1,
            title: 'Pausa Reflexiva: Física da Intervenção Escolar',
            conceptTag: 'Albedo, Condução e Ventilação Cruzada',
            misconceptionTarget: 'calor_guardado',
            misconceptionLabel: 'Superou "calor guardado": reduziu absorção solar (albedo) e fluxo por condução',
            context: 'Antes de assinar o encaminhamento com a Direção para a sala 3º B, você precisa justificar fisicamente qual mecanismo realmente ataca a causa do superaquecimento escolar.',
            dataPoints: [
                'Telha escura de fibrocimento: α ≈ 0,25 (absorve 75% da luz solar) → 54,8 °C',
                'Tinta branca reflexiva: α ≈ 0,75 (reflete 75% da luz solar) → queda de até 18 °C no teto',
                'Forro isolante reduz k/L na Lei de Fourier; janelas opostas ativam convecção cruzada'
            ],
            techHint: 'Dica TFC: combine redução da radiação absorvida (albedo), barreira à condução térmica (forro) e renovação do ar (convecção cruzada).',
            prompt: 'Qual justificativa física sustenta uma reforma térmica estrutural na escola (e explica por que apenas somar ventiladores falha)?',
            options: [
                {
                    id: 'opt_school_physics',
                    text: 'Telhado branco eleva o albedo (refletindo luz solar), o forro reduz o fluxo de calor por condução e a ventilação cruzada renova o ar aquecido por convecção.',
                    isScientific: true,
                    feedback: 'Justificativa sólida! Você articulou os três mecanismos de propagação de calor (irradiação/albedo, condução e convecção) em uma solução real para a escola.',
                    deltas: { cohesion: 4 }
                },
                {
                    id: 'opt_school_fans_only',
                    text: 'Basta comprar ventiladores maiores porque a sala só está quente por causa do calor guardado nas carteiras.',
                    isScientific: false,
                    feedback: 'Enquanto o telhado escuro continuar absorvendo 75% da radiação solar e irradiando infravermelho a 54 °C para dentro da sala, ventiladores sozinhos não resolvem o balanço energético.',
                    deltas: { cohesion: -2 }
                },
                {
                    id: 'opt_school_dark_absorbs_cold',
                    text: 'Devemos pintar o telhado de preto fosco para que ele absorva o calor e o impeça de descer para os estudantes.',
                    isScientific: false,
                    feedback: 'O efeito seria exatamente o oposto! Superfícies pretas têm albedo próximo de zero: absorvem quase toda a radiação solar, esquentam ainda mais e irradiam/conduzem mais calor para a sala.',
                    deltas: { cohesion: -3 }
                }
            ]
        },

        ref_f2_wetbulb: {
            id: 'ref_f2_wetbulb',
            phase: 2,
            title: 'Posto de Saúde: Por Que o Suor Não Refresca no Mormaço?',
            conceptTag: 'Calor Latente (Q = m · Lᵥ) & Bulbo Úmido',
            misconceptionTarget: 'suor_escorre_esfria',
            misconceptionLabel: 'Suor só resfria quando evapora (Q = m · Lᵥ); umidade extrema trava a sudorese',
            context: 'No Posto de Saúde, dois trabalhadores de obra chegaram com tontura, pele encharcada de suor e temperatura interna subindo para 37,8 °C durante uma tarde de 35 °C com 90% de umidade relativa.',
            dataPoints: [
                'Calor latente de vaporização da água: Lᵥ ≈ 2.400 J/g',
                'Temperatura do ar: 35,0 °C | Umidade relativa: 90% (Bulbo Úmido crítico)',
                'Homeostase humana normal: ~36,8 °C'
            ],
            techHint: 'Dica fisiológica: suar (produzir líquido) não basta — é a mudança de estado líquido → vapor que absorve energia da pele.',
            prompt: 'Qual explicação física ajuda a Enfermeira Rosa a orientar a comunidade sobre o perigo do mormaço extremo?',
            options: [
                {
                    id: 'opt_latent_wetbulb',
                    text: 'O suor só retira calor da pele quando evapora (Q = m · Lᵥ). Com o ar quase saturado de vapor (alto bulbo úmido), o suor escorre sem evaporar e o corpo superaquece.',
                    isScientific: true,
                    feedback: 'Precisão exemplar! Essa é a conexão direta entre Termodinâmica e Fisiologia Humana: sem evaporação, o corpo perde sua principal válvula de escape térmico e entra em risco de hipertermia.',
                    deltas: { cohesion: 4, reserve: 3 }
                },
                {
                    id: 'opt_sweat_liquid_cools',
                    text: 'Quanto mais o suor escorre pingando no chão, mais rápido o corpo esfria — o problema foi apenas falta de vento frio.',
                    isScientific: false,
                    feedback: 'Suor que apenas escorre faz o corpo perder água e sais minerais (desidratação) sem retirar o calor latente de vaporização da pele!',
                    deltas: { cohesion: -2 }
                },
                {
                    id: 'opt_body_stops_heat',
                    text: 'Em dias úmidos o corpo para de gerar metabolismo e absorve água pela pele, o que causa febre instantânea.',
                    isScientific: false,
                    feedback: 'O metabolismo humano continua gerando calor o tempo todo (~100 W em repouso e muito mais sob esforço). O perigo do alto bulbo úmido é não conseguir exportar esse calor para o ambiente.',
                    deltas: { cohesion: -2 }
                }
            ]
        },

        ref_f2_heat_island: {
            id: 'ref_f2_heat_island',
            phase: 2,
            title: 'Avenida Escaldante vs. Praça Arborizada',
            conceptTag: 'Ilhas de Calor, Albedo & Evapotranspiração',
            misconceptionTarget: 'ilha_calor_so_vento',
            misconceptionLabel: 'Ilha de calor urbana decorre do baixo albedo do asfalto e falta de evapotranspiração',
            context: 'A apenas 80 metros de distância, o chão no ponto de ônibus asfaltado marca 56,2 °C enquanto o solo sob as árvores da praça marca 27,6 °C — quase 29 °C de diferença na superfície!',
            dataPoints: [
                'Asfalto escuro: α ≈ 0,08 (absorve 92% da luz solar) | c ≈ 920 J/(kg·K)',
                'Solo com vegetação e árvores: sombra direta + evapotranspiração (Q = m · Lᵥ)',
                'À noite, asfalto e concreto continuam irradiando infravermelho acumulado'
            ],
            techHint: 'Dica TFC: compare o destino da energia solar nos dois lugares — aquecimento sensível do asfalto vs. sombra e calor latente nas árvores.',
            prompt: 'Que argumento físico explica ao Seu Jorge e aos moradores por que a avenida vira uma ilha de calor até à noite?',
            options: [
                {
                    id: 'opt_uhi_physics',
                    text: 'O asfalto escuro (albedo ~0,08) absorve quase toda a radiação solar e irradia infravermelho até de noite; já as árvores fazem sombra e usam energia solar para evaporar água.',
                    isScientific: true,
                    feedback: 'Excelente leitura do território! Você conectou albedo, calor específico, emissão infravermelha e evapotranspiração — exatamente o que explica as ilhas de calor urbanas.',
                    deltas: { cohesion: 4 }
                },
                {
                    id: 'opt_trees_cold_o2',
                    text: 'As árvores produzem oxigênio gelado nas folhas que resfria magicamente o asfalto ao redor.',
                    isScientific: false,
                    feedback: 'As árvores não liberam "oxigênio gelado". O resfriamento real vem do sombreamento (bloqueio de radiação direta) e da evapotranspiração (calor latente de vaporização da água nas folhas).',
                    deltas: { cohesion: -2 }
                },
                {
                    id: 'opt_same_temp_air',
                    text: 'A temperatura na avenida e na praça é sempre igual; as pessoas só reclamam mais no ponto de ônibus por causa do barulho do trânsito.',
                    isScientific: false,
                    feedback: 'Estudos de climatologia urbana (como os divulgados pela Pesquisa FAPESP) mostram diferenças de 4 °C a 8 °C no ar — e mais de 25 °C na superfície — entre bairros impermeabilizados e áreas arborizadas.',
                    deltas: { cohesion: -2 }
                }
            ]
        },

        ref_f2_trash_methane: {
            id: 'ref_f2_trash_methane',
            phase: 2,
            title: 'Terreno Baldio: Fumaça, Fuligem e GEE',
            conceptTag: 'Emissões Locais, Fuligem e Saúde',
            misconceptionTarget: 'queima_lixo_inofensiva',
            misconceptionLabel: 'Queimar lixo libera CO₂/fuligem e agrava doenças respiratórias e efeito estufa',
            context: 'No terreno baldio ao sul da avenida, lixo doméstico e folhas secas estão sendo queimados. A fumaça escura atravessa a rua em direção ao Posto de Saúde.',
            dataPoints: [
                'Combustão aberta libera CO₂, monóxido de carbono e material particulado (fuligem)',
                'Lixo orgânico sem coleta em decomposição anaeróbia libera metano (CH₄)',
                'Fuligem escurece superfícies próximas, reduzindo o albedo local'
            ],
            techHint: 'Dica socioambiental: observar a queima de lixo exige perguntar tanto sobre a Física da fumaça/GEE quanto sobre a falta de coleta regular.',
            prompt: 'Qual análise articula corretamente a Física Ambiental e a solução comunitária para a queima de lixo no bairro?',
            options: [
                {
                    id: 'opt_trash_real',
                    text: 'A queima lança CO₂ e fuligem tóxica (agravando efeito estufa e saúde); acabar com ela exige coleta regular, compostagem e mobilização dos moradores.',
                    isScientific: true,
                    feedback: 'Análise completa! Combater queimadas urbanas e rurais conecta redução de GEE, proteção respiratória e cobrança de serviço público de coleta.',
                    deltas: { cohesion: 4 }
                },
                {
                    id: 'opt_trash_clean_air',
                    text: 'Queimar lixo limpa o terreno e ajuda a secar a umidade do ar, melhorando o conforto térmico do bairro.',
                    isScientific: false,
                    feedback: 'Pelo contrário: a queima gera calor local, libera gases de efeito estufa e enche o ar de partículas finas que sobrecarregam os pulmões de crianças e idosos no Posto de Saúde.',
                    deltas: { cohesion: -3 }
                }
            ]
        },

        ref_f2_mitigation_adapt: {
            id: 'ref_f2_mitigation_adapt',
            phase: 2,
            title: 'Pausa Reflexiva: Mitigação × Adaptação no Bairro',
            conceptTag: 'Mitigação vs. Adaptação Climática',
            misconceptionTarget: 'mitigacao_adaptacao',
            misconceptionLabel: 'Distinção prática entre Mitigação (atacar causas/emissões) e Adaptação (reduzir danos imediatos)',
            context: 'Antes de fechar o plano do bairro com a Enfermeira Rosa e Seu Jorge, precisamos classificar corretamente as frentes de ação para não confundir alívio imediato com redução das causas do aquecimento.',
            dataPoints: [
                'Bebedouro solar e protocolos de pausa térmica no Posto protegem corpos durante a onda de calor',
                'Eliminar queima de lixo, cortar gerador a diesel e ampliar arborização reduzem emissões e ganho térmico',
                'Um bairro resiliente precisa combinar as duas estratégias!'
            ],
            techHint: 'Lembre-se: Mitigação ataca as CAUSAS (reduz emissões de GEE e acúmulo térmico); Adaptação reduz os DANOS e vulnerabilidades diante do calor já presente.',
            prompt: 'Como classificar corretamente as medidas do bairro para apresentar à comunidade?',
            options: [
                {
                    id: 'opt_mit_adapt_ok',
                    text: 'Hidratação no Posto e abrigos frescos são ADAPTAÇÃO (protegem a saúde agora); encerrar queimadas/diesel e ampliar áreas verdes com sequestro de carbono atacam causas (MITIGAÇÃO + microclima).',
                    isScientific: true,
                    feedback: 'Distinção cristalina! Essa clareza conceitual evita gastar todo o orçamento só em paliativos ou esquecer de proteger quem está passando mal hoje.',
                    deltas: { cohesion: 5 }
                },
                {
                    id: 'opt_mit_adapt_swap',
                    text: 'Instalar gerador a diesel no Posto é Mitigação climática porque esfria uma sala; plantar árvores e acabar com queimadas é apenas estética.',
                    isScientific: false,
                    feedback: 'Cuidado: gerador a diesel emite CO₂ — portanto, na verdade PIORA as causas do aquecimento! Ele não é mitigação; é um paliativo poluente.',
                    deltas: { cohesion: -3 }
                },
                {
                    id: 'opt_mit_only',
                    text: 'Mitigação e Adaptação significam exatamente a mesma coisa: qualquer gasto público em dias quentes resolve os dois problemas ao mesmo tempo.',
                    isScientific: false,
                    feedback: 'Não são sinônimos! Distinguir Mitigação (reduzir emissões/causas) de Adaptação (reduzir vulnerabilidade aos extremos) é essencial para planejar políticas públicas eficazes.',
                    deltas: { cohesion: -2 }
                }
            ]
        }
    };

    // =========================================================================
    // 5. DIÁLOGOS RAMIFICADOS DAS FASES 1 E 2
    // =========================================================================
    const DIALOGUES = {
        dlg_f1_prof: {
            id: 'dlg_f1_prof',
            lines: [
                {
                    speaker: 'Prof. Gabriel',
                    spriteId: 'prof_gabriel',
                    mood: 'happy',
                    text: 'Bem-vindo(a) ao pátio da escola! Repare bem ao seu redor antes de qualquer decisão: aqui começa o 1º Momento Pedagógico — partir do calor que sentimos na pele.'
                },
                {
                    speaker: 'Prof. Gabriel',
                    spriteId: 'prof_gabriel',
                    mood: 'neutral',
                    text: 'Converse com a Maya e o Zelador Davi, examine a bancada de metal e madeira, o carro ao sol e o ventilador na sala 3º B. Depois fale com a Direção lá dentro.'
                }
            ],
            choices: [
                {
                    label: 'Usar meu Laser IR para mapear tudo com rigor antes de falar com a Direção.',
                    onlyFor: 'lia',
                    badge: 'LIA • LASER IR',
                    reply: {
                        speaker: 'Prof. Gabriel',
                        spriteId: 'prof_gabriel',
                        mood: 'happy',
                        text: 'Ótima estratégia, Lia! Aperte [X/I] ou o botão B perto de objetos e pessoas para ler temperatura e albedo. Só lembre de escutar as pessoas também na hora de negociar!'
                    }
                },
                {
                    label: 'Primeiro quero ouvir estudantes e funcionários para construir a pauta juntos.',
                    onlyFor: 'caua',
                    badge: 'CAUÃ • ESCUTA',
                    reply: {
                        speaker: 'Prof. Gabriel',
                        spriteId: 'prof_gabriel',
                        mood: 'happy',
                        text: 'Espírito freiriano puro, Cauã! Quando a comunidade participa desde o diagnóstico, as propostas ganham força. Mas não descuide do rigor físico nos argumentos!'
                    }
                },
                {
                    label: 'Já estou vendo o telhado escuro de fibrocimento — vou pensar em um protótipo viável.',
                    onlyFor: 'taina',
                    badge: 'TAINÁ • ENGENHARIA',
                    reply: {
                        speaker: 'Prof. Gabriel',
                        spriteId: 'prof_gabriel',
                        mood: 'happy',
                        text: 'Excelente olhar prático, Tainá! Suas soluções custam menos orçamento, mas lembre-se: uma obra imposta sem diálogo perde apoio da escola.'
                    }
                },
                {
                    label: 'Vou levantar quanto isso pesa no caixa escolar e já pensar na escala municipal.',
                    onlyFor: 'beto',
                    badge: 'BETO • CÍVICO',
                    reply: {
                        speaker: 'Prof. Gabriel',
                        spriteId: 'prof_gabriel',
                        mood: 'happy',
                        text: 'Boa visão sistêmica, Beto! Só cuide para conquistar a confiança de Maya e Davi aqui no chão da escola — você vai precisar deles na Câmara.'
                    }
                },
                {
                    label: 'Entendido! Vou investigar a escola agora.',
                    reply: {
                        speaker: 'Prof. Gabriel',
                        spriteId: 'prof_gabriel',
                        mood: 'happy',
                        text: 'Qualquer dúvida conceitual, abra o Diário/Glossário no topo da tela. Boa investigação!'
                    }
                }
            ]
        },

        dlg_f1_blackboard: {
            id: 'dlg_f1_blackboard',
            lines: [
                {
                    speaker: 'Quadro da Sala 3º B',
                    spriteId: 'prof_gabriel',
                    mood: 'neutral',
                    text: 'No quadro, a turma escreveu suas dúvidas do 1º Momento: "1) Calor e temperatura são a mesma coisa? 2) Ventilador esfria o ar? 3) Por que perto da janela e sob a telha fica insuportável?"'
                }
            ]
        },

        dlg_f1_fountain: {
            id: 'dlg_f1_fountain',
            lines: [
                {
                    speaker: 'Bebedouro do Pátio',
                    spriteId: 'prof_gabriel',
                    mood: 'happy',
                    text: 'Água fresca a 19,2 °C! Você bebe um gole e sente alívio imediato — repor água mantém o suor capaz de evaporar e retirar calor latente da pele.'
                }
            ],
            onEnd: {
                deltas: { reserve: 3 }
            }
        },

        dlg_f1_sign: {
            id: 'dlg_f1_sign',
            lines: [
                {
                    speaker: 'Portão Leste da Escola',
                    spriteId: 'davi',
                    mood: 'neutral',
                    text: 'Saída para a Avenida Principal e o Posto de Saúde (Fase 2). Primeiro precisamos dar um encaminhamento à crise térmica dentro da sala 3º B.'
                }
            ]
        },

        dlg_f1_metal_wood: {
            id: 'dlg_f1_metal_wood',
            lines: [
                {
                    speaker: 'Bancada de Metal e Madeira',
                    spriteId: 'maya',
                    mood: 'surprised',
                    text: 'Maya encosta as mãos na bancada sombreada: "Olha isso! A parte de ferro está gelada e a de madeira está morna... então o metal tem temperatura menor, certo?"'
                }
            ],
            onEnd: {
                openReflection: 'ref_f1_metal_wood',
                setFlags: { f1_metal_wood_solved: true }
            }
        },

        dlg_f1_fan: {
            id: 'dlg_f1_fan',
            lines: [
                {
                    speaker: 'Ventilador da Sala 3º B',
                    spriteId: 'diretor',
                    mood: 'tense',
                    text: 'O ventilador gira barulhento soprando ar morno sobre as carteiras. Um estudante comenta: "Parece que esse ventilador só está jogando vento quente na nossa cara!"'
                }
            ],
            onEnd: {
                openReflection: 'ref_f1_fan',
                setFlags: { f1_fan_solved: true },
                recordTravessia: { concept: 'calor_latente', miniCase: 'mc_ventilador_suor' }
            }
        },

        dlg_f1_car: {
            id: 'dlg_f1_car',
            lines: [
                {
                    speaker: 'Carro Fechado no Pátio',
                    spriteId: 'davi',
                    mood: 'neutral',
                    text: 'Zelador Davi aponta para o carro fechado ao sol: "O painel aí dentro passa de 58 °C! É igualzinho ao efeito estufa do planeta Terra, né? Tipo um vidro fechando o céu."'
                }
            ],
            onEnd: {
                openReflection: 'ref_f1_car',
                setFlags: { f1_car_solved: true },
                recordTravessia: { concept: 'equilibrio_radiativo', miniCase: 'mc_carro_conveccao' }
            }
        },

        dlg_f1_maya: {
            id: 'dlg_f1_maya',
            lines: [
                {
                    speaker: 'Maya',
                    spriteId: 'maya',
                    mood: 'tense',
                    text: 'Oi! A galera do 3º B não aguenta mais estudar às 11h30 debaixo daquela telha de fibrocimento. A Direção quer só comprar mais ventiladores, mas a gente sente que não resolve!'
                }
            ],
            choices: [
                {
                    label: 'Vamos organizar uma roda com o grêmio para apresentar um diagnóstico coletivo à Direção!',
                    onlyFor: 'caua',
                    badge: 'CAUÃ • RECRUTAR',
                    setFlags: { ally_maya: true },
                    npcStatus: { maya: 'ally' },
                    route: 'praxis',
                    deltas: { cohesion: 6 },
                    reply: {
                        speaker: 'Maya',
                        spriteId: 'maya',
                        mood: 'happy',
                        text: 'É disso que a gente precisava, Cauã! Conte comigo — vou mobilizar a turma inteira e ir junto com você até o bairro e a Câmara se for preciso!'
                    }
                },
                {
                    label: 'Se você me ajudar a medir o teto e as carteiras, teremos prova irrefutável para a Direção.',
                    onlyFor: 'lia',
                    badge: 'LIA • DADOS',
                    setFlags: { ally_maya: true },
                    npcStatus: { maya: 'ally' },
                    route: 'praxis',
                    deltas: { cohesion: 4 },
                    reply: {
                        speaker: 'Maya',
                        spriteId: 'maya',
                        mood: 'happy',
                        text: 'Amei a ideia, Lia! Com os números do seu termômetro laser ninguém vai dizer que é "exagero de aluno". Tô dentro da sua equipe!'
                    }
                },
                {
                    label: 'Precisamos ouvir a turma e propor uma reforma física real: telhado claro e árvores no pátio.',
                    setFlags: { ally_maya: true },
                    npcStatus: { maya: 'ally' },
                    route: 'praxis',
                    deltas: { cohesion: 4 },
                    reply: {
                        speaker: 'Maya',
                        spriteId: 'maya',
                        mood: 'happy',
                        text: 'Fechado! Se houver mutirão para plantar mudas e acompanhar a reforma, o grêmio entra junto. Agora você tem nosso apoio!'
                    }
                },
                {
                    label: 'Relaxa, mais ventiladores já quebram o galho por enquanto — reforma dá trabalho demais.',
                    route: 'paliative',
                    deltas: { cohesion: -2 },
                    reply: {
                        speaker: 'Maya',
                        spriteId: 'maya',
                        mood: 'tense',
                        text: 'Hmm... ventilador com telha fervendo só sopra bafo quente. Espero que você mude de ideia lá na sala.'
                    }
                },
                {
                    label: 'Deixe comigo, vou exigir da Direção sem precisar consultar o grêmio.',
                    isHardline: true,
                    badge: 'POSTURA DURA',
                    npcStatus: { maya: 'resentful' },
                    route: 'hardline',
                    deltas: { cohesion: -6 },
                    reply: {
                        speaker: 'Maya',
                        spriteId: 'maya',
                        mood: 'angry',
                        text: 'Sem ouvir quem passa quatro horas derretendo na sala? A gente não quer salvador decidindo por cima de nós!'
                    }
                }
            ]
        },

        dlg_f1_davi: {
            id: 'dlg_f1_davi',
            lines: [
                {
                    speaker: 'Zelador Davi',
                    spriteId: 'davi',
                    mood: 'neutral',
                    text: 'Bom dia! Eu subo nessa laje toda semana para limpar calha. Aquela telha escura de fibrocimento parece chapa de fogão ao meio-dia! Só que pintar tudo custa verba e exige interditar a quadra por dois dias.'
                }
            ],
            choices: [
                {
                    label: 'Davi, posso projetar uma mistura de tinta reflexiva + forro modular que corta 30% do custo da obra!',
                    onlyFor: 'taina',
                    badge: 'TAINÁ • PROJETO',
                    setFlags: { ally_davi: true, taina_school_plan: true },
                    npcStatus: { davi: 'ally' },
                    route: 'praxis',
                    deltas: { cohesion: 5 },
                    reply: {
                        speaker: 'Zelador Davi',
                        spriteId: 'davi',
                        mood: 'happy',
                        text: 'Caramba, Tainá, você manja mesmo de obra! Com esse projeto econômico e bem planejado, eu entro junto para convencer a Direção e até a Câmara!'
                    }
                },
                {
                    label: 'Se a reforma economizar energia de ventiladores o ano todo, o investimento se paga no orçamento.',
                    onlyFor: 'beto',
                    badge: 'BETO • ORÇAMENTO',
                    setFlags: { ally_davi: true },
                    npcStatus: { davi: 'ally' },
                    route: 'praxis',
                    deltas: { cohesion: 4 },
                    reply: {
                        speaker: 'Zelador Davi',
                        spriteId: 'davi',
                        mood: 'happy',
                        text: 'Bem pensado, Beto! A conta de luz da escola vem altíssima todo verão. Conte comigo como aliado nessa pauta!'
                    }
                },
                {
                    label: 'Seu conhecimento sobre a estrutura da escola é essencial. Vamos planejar juntos sem atrapalhar sua rotina.',
                    setFlags: { ally_davi: true },
                    npcStatus: { davi: 'ally' },
                    route: 'praxis',
                    deltas: { cohesion: 4 },
                    reply: {
                        speaker: 'Zelador Davi',
                        spriteId: 'davi',
                        mood: 'happy',
                        text: 'Raramente alguém pergunta a opinião do zelador antes de mexer no prédio. Pode contar comigo daqui até o final!'
                    }
                },
                {
                    label: 'Se interditar a quadra a turma vai reclamar... melhor não mexer no telhado agora.',
                    route: 'paliative',
                    deltas: { cohesion: 1 },
                    reply: {
                        speaker: 'Zelador Davi',
                        spriteId: 'davi',
                        mood: 'tense',
                        text: 'Pois é, evita dor de cabeça hoje, mas amanhã o sol bate de novo na mesma telha escura.'
                    }
                }
            ]
        },

        dlg_f1_diretor_boss: {
            id: 'dlg_f1_diretor_boss',
            lines: [
                {
                    speaker: 'Direção da Escola',
                    spriteId: 'diretor',
                    mood: 'tense',
                    text: 'Opa, que bom que chegou! A sala 3º B está impossível. Como a sala "guardou muito calor", vou resolver rápido: compramos mais três ventiladores para esfriar o ar e pronto!'
                },
                {
                    speaker: 'Direção da Escola',
                    spriteId: 'diretor',
                    mood: 'angry',
                    text: 'Pintar telhado branco e plantar árvores no pátio é caro e interdita a quadra. A menos que você prove na prática a Física disso — sinta o calor descendo desse teto agora!'
                }
            ],
            choices: [
                {
                    label: 'Enfrentar a crise térmica da sala 3º B com Física e Diálogo!',
                    startEncounter: 'enc_f1_fibrocimento'
                },
                {
                    label: 'Espera — quero investigar mais objetos no pátio antes de debater.',
                    reply: {
                        speaker: 'Direção da Escola',
                        spriteId: 'diretor',
                        mood: 'neutral',
                        text: 'Tudo bem, dê uma volta e meça o que precisar. Quando estiver pronto(a), volte aqui na sala!'
                    }
                }
            ]
        },

        dlg_f1_decision: {
            id: 'dlg_f1_decision',
            lines: [
                {
                    speaker: 'Direção da Escola',
                    spriteId: 'diretor',
                    mood: 'surprised',
                    text: 'Você conseguiu estabilizar a discussão e expor o problema real do telhado! Agora precisamos decidir o encaminhamento oficial da escola — sabendo que toda escolha tem um preço.'
                }
            ],
            choices: [
                {
                    label: '[ESTRUTURAL] Pintar telhado de branco (α≈0,75), pôr forro e plantar árvores no pátio (-R$16B | obra na quadra)',
                    costBudget: 16,
                    route: 'praxis',
                    setFlags: { f1_roof_white: true, f1_boss_cleared: true },
                    recordTravessia: { concept: 'albedo', miniCase: 'mc_telhado_escolar' },
                    deltas: { tempGlobal: -0.08, albedo: 0.02, co2: -6, tempBody: -0.06, reserve: 4, cohesion: -3 },
                    reply: {
                        speaker: 'Zelador Davi',
                        spriteId: 'davi',
                        mood: 'happy',
                        text: 'A obra deu trabalho e a quadra ficou fechada dois dias, mas olhe o mapa: o telhado ficou branco reflexivo, as mudas foram plantadas e a sala já caiu vários graus! Portão leste liberado para a Fase 2!'
                    }
                },
                {
                    label: '[PALIATIVO] Comprar ventiladores extras e manter telhado escuro (-R$5B | alívio rápido, +CO₂)',
                    costBudget: 5,
                    route: 'paliative',
                    setFlags: { f1_palliative_fans: true, f1_boss_cleared: true },
                    deltas: { tempGlobal: 0.06, co2: 5, tempBody: 0.06, reserve: -3, cohesion: 5 },
                    reply: {
                        speaker: 'Direção da Escola',
                        spriteId: 'diretor',
                        mood: 'neutral',
                        text: 'Aprovamos os ventiladores sem fechar a quadra e economizamos caixa agora. Só note que o telhado escuro continua radiando calor — a conta energética vai aparecer mais à frente. Portão leste liberado!'
                    }
                },
                {
                    label: '[CURTO PRAZO] Não gastar nada (R$0B) e manter a sala como está',
                    isHardline: true,
                    badge: 'DESCASO',
                    route: 'hardline',
                    setFlags: { f1_hardline: true, f1_boss_cleared: true },
                    npcStatus: { maya: 'resentful', davi: 'resentful' },
                    deltas: { tempGlobal: 0.10, co2: 6, tempBody: 0.15, reserve: -7, cohesion: -12 },
                    reply: {
                        speaker: 'Maya',
                        spriteId: 'maya',
                        mood: 'angry',
                        text: 'Zero reais investidos enquanto a gente passa mal na sala?! Você pode até seguir para o bairro pelo portão leste, mas a escola não vai esquecer esse descaso na Câmara!'
                    }
                }
            ]
        },

        dlg_f2_posto_sign: {
            id: 'dlg_f2_posto_sign',
            lines: [
                {
                    speaker: 'Posto de Saúde do Bairro',
                    spriteId: 'rosa',
                    mood: 'tense',
                    text: 'Painel de atendimentos: pico de casos de tontura, pressão baixa e exaustão térmica nas tardes abafadas. Converse com a Enfermeira Rosa bem aqui ao lado.'
                }
            ]
        },

        dlg_f2_maya_support: {
            id: 'dlg_f2_maya_support',
            lines: [
                {
                    speaker: 'Maya',
                    spriteId: 'maya',
                    mood: 'happy',
                    text: 'Ei! Trouxe garrafas de água do grêmio para ajudar a fila do Posto. Como você construiu diálogo lá na escola, os moradores aqui já estão mais abertos a nos ouvir!'
                }
            ],
            onEnd: {
                deltas: { reserve: 4, cohesion: 3 }
            }
        },

        dlg_f2_rosa: {
            id: 'dlg_f2_rosa',
            lines: [
                {
                    speaker: 'Enfermeira Rosa',
                    spriteId: 'rosa',
                    mood: 'tense',
                    text: 'Que alívio ver alguém da escola aqui! Hoje o ar está em 35 °C com 90% de umidade. Os trabalhadores chegam encharcados de suor e mesmo assim a temperatura do corpo sobe. Muita gente acha que suar pingando já refresca!'
                }
            ],
            choices: [
                {
                    label: 'Vamos explicar à fila a Física do calor latente do suor e do bulbo úmido!',
                    openReflection: 'ref_f2_wetbulb',
                    setFlags: { f2_wetbulb_solved: true, ally_rosa: true },
                    npcStatus: { rosa: 'ally' },
                    recordTravessia: { concept: 'calor_latente', miniCase: 'mc_bulbo_umido' },
                    route: 'praxis'
                },
                {
                    label: 'Posso projetar um bebedouro solar com cobertura fria aqui na frente do Posto!',
                    onlyFor: 'taina',
                    badge: 'TAINÁ • ADAPTAÇÃO',
                    openReflection: 'ref_f2_wetbulb',
                    setFlags: { f2_wetbulb_solved: true, ally_rosa: true, taina_drinker_plan: true },
                    npcStatus: { rosa: 'ally' },
                    recordTravessia: { concept: 'calor_latente', miniCase: 'mc_bulbo_umido' },
                    route: 'praxis',
                    deltas: { cohesion: 4 }
                },
                {
                    label: 'Isso não é só falta de água, Rosa — é desigualdade térmica no bairro todo. Vou mobilizar os moradores!',
                    onlyFor: 'caua',
                    badge: 'CAUÃ • JUSTIÇA',
                    openReflection: 'ref_f2_wetbulb',
                    setFlags: { f2_wetbulb_solved: true, ally_rosa: true },
                    npcStatus: { rosa: 'ally' },
                    recordTravessia: { concept: 'calor_latente', miniCase: 'mc_bulbo_umido' },
                    route: 'praxis',
                    deltas: { cohesion: 6 }
                }
            ]
        },

        dlg_f2_bus_stop: {
            id: 'dlg_f2_bus_stop',
            lines: [
                {
                    speaker: 'Ponto de Ônibus no Asfalto',
                    spriteId: 'prof_gabriel',
                    mood: 'tense',
                    text: 'O asfalto escuro cintila a 56,2 °C e a chapa fina de zinco irradia calor direto sobre quem espera o ônibus. Compare com a praça arborizada logo abaixo antes de propor soluções!'
                }
            ],
            onEnd: {
                openReflection: 'ref_f2_heat_island',
                setFlags: { f2_asphalt_measured: true },
                recordTravessia: { concept: 'albedo', miniCase: 'mc_asfalto_bairro' }
            }
        },

        dlg_f2_bus_stop_cool: {
            id: 'dlg_f2_bus_stop_cool',
            lines: [
                {
                    speaker: 'Ponto de Ônibus Arborizado',
                    spriteId: 'rosa',
                    mood: 'happy',
                    text: 'A temperatura no piso caiu mais de 20 °C! A cobertura clara reflete a luz solar e as copas ao redor evaporam água refrescando quem espera o transporte.'
                }
            ]
        },

        dlg_f2_drinker: {
            id: 'dlg_f2_drinker',
            lines: [
                {
                    speaker: 'Bebedouro Solar Comunitário',
                    spriteId: 'rosa',
                    mood: 'happy',
                    text: 'Água gelada alimentada por painel solar! Uma medida limpa de adaptação que protege o corpo humano sem emitir fumaça.'
                }
            ]
        },

        dlg_f2_diesel: {
            id: 'dlg_f2_diesel',
            lines: [
                {
                    speaker: 'Gerador a Diesel',
                    spriteId: 'rosa',
                    mood: 'tense',
                    text: 'O barulho é alto e o escapamento solta fumaça quente na calçada. Esfriou o consultório lá dentro, mas aumentou o calor e o CO₂ do lado de fora.'
                }
            ]
        },

        dlg_f2_park: {
            id: 'dlg_f2_park',
            lines: [
                {
                    speaker: 'Praça Arborizada',
                    spriteId: 'prof_gabriel',
                    mood: 'happy',
                    text: 'Respire fundo aqui! Sob as árvores, o solo está a 27,6 °C — quase 29 °C mais fresco que o asfalto escuro lá em cima. Sombra + evapotranspiração mudam completamente o microclima.'
                }
            ],
            onEnd: {
                setFlags: { f2_park_visited: true },
                deltas: { reserve: 3 }
            }
        },

        dlg_f2_trash_fire: {
            id: 'dlg_f2_trash_fire',
            lines: [
                {
                    speaker: 'Terreno Baldio com Queimada',
                    spriteId: 'rosa',
                    mood: 'angry',
                    text: 'Alguém ateou fogo no lixo acumulado e nas folhas secas porque o caminhão quase não passa por aqui. A fumaça quente está invadindo o bairro!'
                }
            ],
            onEnd: {
                openReflection: 'ref_f2_trash_methane',
                setFlags: { f2_trash_inspected: true }
            }
        },

        dlg_f2_trash_clean: {
            id: 'dlg_f2_trash_clean',
            lines: [
                {
                    speaker: 'Ponto de Coleta Seletiva',
                    spriteId: 'jorge',
                    mood: 'happy',
                    text: 'Sem queimada de lixo, a fumaça sumiu e o terreno baldio virou área verde limpa para o bairro!'
                }
            ]
        },

        dlg_f2_jorge: {
            id: 'dlg_f2_jorge',
            lines: [
                {
                    speaker: 'Seu Jorge',
                    spriteId: 'jorge',
                    mood: 'angry',
                    text: 'Olha aqui: já ouvi conversa de plantar árvores na avenida! Árvore suja a calçada, quebra o piso com raiz e tira vaga de carro na frente da minha loja. Eu sou contra!'
                }
            ],
            choices: [
                {
                    label: 'Seu Jorge, e se escolhermos juntos mudas de pequeno porte que não quebram calçada e mantivermos vagas rotativas na sombra?',
                    onlyFor: 'caua',
                    badge: 'CAUÃ • ACORDO',
                    setFlags: { ally_jorge: true, f2_jorge_talked: true },
                    npcStatus: { jorge: 'ally' },
                    route: 'praxis',
                    deltas: { cohesion: 7 },
                    reply: {
                        speaker: 'Seu Jorge',
                        spriteId: 'jorge',
                        mood: 'convinced',
                        text: 'Espera... mudas que não quebram o chão e cliente podendo estacionar na sombra sem derreter? Assim você fala minha língua, Cauã! Se fizer direito, eu até apoio na Câmara!'
                    }
                },
                {
                    label: 'Meça comigo: sua calçada está a 51 °C! Ninguém fica caminhando para comprar nesse calor — sombra aumenta o movimento.',
                    onlyFor: 'lia',
                    badge: 'LIA • LASER IR',
                    setFlags: { ally_jorge: true, f2_jorge_talked: true },
                    npcStatus: { jorge: 'ally' },
                    route: 'praxis',
                    deltas: { cohesion: 4 },
                    reply: {
                        speaker: 'Seu Jorge',
                        spriteId: 'jorge',
                        mood: 'surprised',
                        text: '51 graus na minha própria calçada?! Realmente das 11h às 15h a rua fica deserta... Se escolherem árvores que não estraguem o piso, aceito conversar!'
                    }
                },
                {
                    label: 'Podemos usar canteiros permeáveis com barreira de raiz e mudas adequadas de calçada — zero rachadura no piso!',
                    onlyFor: 'taina',
                    badge: 'TAINÁ • SOLUÇÃO',
                    setFlags: { ally_jorge: true, f2_jorge_talked: true },
                    npcStatus: { jorge: 'ally' },
                    route: 'praxis',
                    deltas: { cohesion: 5 },
                    reply: {
                        speaker: 'Seu Jorge',
                        spriteId: 'jorge',
                        mood: 'convinced',
                        text: 'Barreira de raiz e piso drenante? Então não quebra minha fachada nem alaga na chuva! Fechado, Tainá!'
                    }
                },
                {
                    label: 'Entendo sua preocupação com o piso e as vagas. Vamos escolher mudas pequenas adequadas à calçada sem prejudicar sua loja.',
                    setFlags: { ally_jorge: true, f2_jorge_talked: true },
                    npcStatus: { jorge: 'ally' },
                    route: 'praxis',
                    deltas: { cohesion: 5 },
                    reply: {
                        speaker: 'Seu Jorge',
                        spriteId: 'jorge',
                        mood: 'convinced',
                        text: 'Pelo menos você parou para escutar antes de sair quebrando tudo. Se respeitar as vagas e a calçada, tem meu apoio.'
                    }
                },
                {
                    label: 'O clima é mais importante que sua loja. Vamos quebrar essa calçada e plantar árvores quer você goste ou não!',
                    isHardline: true,
                    badge: 'IMPOSIÇÃO',
                    setFlags: { f2_jorge_talked: true },
                    npcStatus: { jorge: 'resentful' },
                    route: 'hardline',
                    deltas: { cohesion: -10 },
                    reply: {
                        speaker: 'Seu Jorge',
                        spriteId: 'jorge',
                        mood: 'angry',
                        text: 'Ah, é assim?! Pois pode anotar: eu vou reunir os comerciantes e barrar tudo o que você tentar aprovar na Câmara Municipal!'
                    }
                }
            ]
        },

        dlg_f2_mormaco_boss: {
            id: 'dlg_f2_mormaco_boss',
            lines: [
                {
                    speaker: 'Espectro do Mormaço',
                    spriteId: 'boss_mormaco',
                    mood: 'angry',
                    text: 'O ar sobre o asfalto de 57 °C pesa como chumbo úmido! O suor escorre sem evaporar, a fila do Posto passa mal e os lojistas discutem sobre o estacionamento.'
                }
            ],
            choices: [
                {
                    label: 'Enfrentar o Domo de Bulbo Úmido na avenida!',
                    startEncounter: 'enc_f2_mormaco'
                },
                {
                    label: 'Quero conversar com Rosa e Seu Jorge antes.',
                    reply: {
                        speaker: 'Prof. Gabriel',
                        spriteId: 'prof_gabriel',
                        mood: 'neutral',
                        text: 'Boa ideia! Ouvir o Posto de Saúde e os moradores fortalece muito suas ações no encontro.'
                    }
                }
            ]
        },

        dlg_f2_decision: {
            id: 'dlg_f2_decision',
            lines: [
                {
                    speaker: 'Enfermeira Rosa',
                    spriteId: 'rosa',
                    mood: 'happy',
                    text: 'O pico de mormaço recuou! Agora o bairro precisa escolher um plano concreto — lembre-se da diferença entre mitigação, adaptação e paliativos que cobram caro depois.'
                }
            ],
            choices: [
                {
                    label: '[ESTRUTURAL] Corredor Verde (mudas adequadas), Bebedouro Solar no Posto e Coleta sem queimada (-R$20B)',
                    costBudget: 20,
                    route: 'praxis',
                    setFlags: { f2_trees_planted: true, f2_boss_cleared: true, f2_mitigation_adapt_sorted: true },
                    recordTravessia: { concept: 'justica_climatica', miniCase: 'mc_negociacao_bairro' },
                    deltas: { tempGlobal: -0.10, albedo: 0.02, co2: -9, tempBody: -0.09, reserve: 8, cohesion: 4 },
                    reply: {
                        speaker: 'Enfermeira Rosa',
                        spriteId: 'rosa',
                        mood: 'happy',
                        text: 'Olhe a transformação na avenida! Árvores sombreadas no ponto de ônibus, bebedouro solar funcionando e o fogo no terreno baldio encerrado. Caminho aberto à direita para a Fase 3 (Serra)!'
                    }
                },
                {
                    label: '[PALIATIVO] Instalar gerador a diesel no Posto e manter o asfalto sem árvores (-R$7B | +CO₂ e fumaça)',
                    costBudget: 7,
                    route: 'paliative',
                    setFlags: { f2_diesel_cooling: true, f2_boss_cleared: true },
                    deltas: { tempGlobal: 0.09, co2: 10, tempBody: 0.05, reserve: -4, cohesion: 4 },
                    reply: {
                        speaker: 'Enfermeira Rosa',
                        spriteId: 'rosa',
                        mood: 'tense',
                        text: 'O consultório refrescou hoje sem briga na avenida, mas o gerador a diesel está soltando fumaça e CO₂ sem parar. Saída leste aberta para a Serra!'
                    }
                },
                {
                    label: '[CURTO PRAZO] Derrubar árvores da praça para abrir mais asfalto e arrecadar taxas (+R$10B | colapso térmico local)',
                    isHardline: true,
                    badge: 'PREDATÓRIA',
                    route: 'hardline',
                    setFlags: { f2_asphalt_expanded: true, f2_hardline: true, f2_boss_cleared: true },
                    npcStatus: { rosa: 'resentful' },
                    deltas: { budget: 10, tempGlobal: 0.16, albedo: -0.02, co2: 13, tempBody: 0.18, reserve: -11, cohesion: -14 },
                    reply: {
                        speaker: 'Enfermeira Rosa',
                        spriteId: 'rosa',
                        mood: 'angry',
                        text: 'Você transformou a única praça fresca do bairro em mais asfalto escaldante por R$ 10B?! O Posto de Saúde vai lotar! Siga para a Serra se quiser, mas eu não apoio esse modelo!'
                    }
                }
            ]
        }
    };

    // =========================================================================
    // 6. ENCONTROS / COMBATES ESTILO UNDERTALE (FASES 1 E 2)
    // =========================================================================
    const ENCOUNTERS = {
        enc_f1_fibrocimento: {
            id: 'enc_f1_fibrocimento',
            name: 'Espectro do Calor Guardado',
            subtitle: 'Fornalha do Fibrocimento • Sala 3º B (11h30)',
            spriteId: 'boss_fibrocimento',
            phase: 1,
            caseRef: 'Caso 1 — Conforto Térmico Cotidiano',
            moment3MP: '2º MOMENTO • ORGANIZAÇÃO DO CONHECIMENTO',
            initialStability: 15,
            initialTension: 60,
            irScanSecret: 'Leitura IR: Telha a 54,8 °C (α=0,25) irradiando IV para baixo; ar da sala a 31,4 °C. Fraqueza: elevar albedo + quebrar mito do "calor guardado".',
            introText: '* O teto escuro de fibrocimento estala a 54,8 °C. A Direção insiste: "A sala guardou muito calor — mais ventiladores resolvem!" Como você age?',
            enemyQuotes: [
                '"Se o ventilador está no máximo, o ar da sala já devia estar gelado!"',
                '"Pintar o telhado de branco é só estética... cor não muda temperatura!"',
                '"Não vamos interditar a quadra por causa de teoria de livro!"',
                '"Espera... 54,8 °C na telha e o ventilador não baixou o termômetro?"'
            ],
            arenaPattern: {
                durationSec: 6.5,
                projectileType: 'heat_wave',
                secondaryType: 'solar_photon',
                bonusType: 'albedo_shield',
                spawnRateMs: 460,
                speed: 1.65,
                hintText: 'Desvie das ondas de calor do teto! Toque nos escudos brancos (Alto Albedo)!'
            },
            actions: {
                INVESTIGAR: {
                    label: 'INVESTIGAR',
                    narrative: 'Você analisa o teto, o termômetro da sala e o fluxo do ventilador.',
                    defaultText: 'Medição obtida: o telhado escuro de fibrocimento tem albedo α ≈ 0,25 (absorve 75% da radiação solar) e atinge 54,8 °C, enquanto o ventilador apenas recircula ar a 31,4 °C.',
                    charText: {
                        lia: 'LASER IR ATIVADO! Você projeta o feixe vermelho no teto (54,8 °C), na parede (32 °C) e na saída do ventilador (31,4 °C). A Direção fica sem palavras diante dos números!'
                    },
                    stabilityDelta: 18,
                    tensionDelta: -8,
                    charBonus: { lia: { stabilityDelta: 14, tensionDelta: -6 } },
                    deltas: { tempBody: -0.02 },
                    arenaCalmFactor: 0.88
                },
                ARGUMENTAR: {
                    label: 'ARGUMENTAR',
                    requiresReflectionId: 'ref_f1_school_intervention',
                    successText: 'Seu argumento físico desmontou o mito do "calor guardado": telhado branco (albedo), forro (condução) e ventilação cruzada (convecção) atacam a causa real!',
                    failText: 'A falha conceitual abriu brecha para o Espectro: "Viu só? Se o calor está guardado, eu compro mais ventiladores!" A arena aquece!',
                    stabilityDelta: 34,
                    tensionDelta: -18,
                    failStabilityDelta: 5,
                    failTensionDelta: 14,
                    deltas: { cohesion: 3 },
                    arenaCalmFactor: 0.72
                },
                ADAPTAR: {
                    label: 'ADAPTAR',
                    narrative: 'Você abre janelas opostas para criar ventilação cruzada e posiciona protótipo de barreira reflexiva na janela ensolarada.',
                    defaultText: 'A corrente de ar por convecção cruzada alivia o abafamento imediato na sala e protege os alunos!',
                    charText: {
                        taina: 'ENGENHARIA DA TAINÁ! Você improvisa uma manta reflexiva na janela oeste e redireciona o fluxo de ar — a sensação térmica cai na hora e economiza verba!'
                    },
                    stabilityDelta: 24,
                    tensionDelta: -10,
                    charBonus: { taina: { stabilityDelta: 14, deltas: { reserve: 4 } } },
                    deltas: { tempBody: -0.04, reserve: 3 },
                    arenaCalmFactor: 0.80
                },
                DIALOGAR: {
                    label: 'DIALOGAR',
                    narrative: 'Você escuta a preocupação real da Direção sobre o orçamento e o uso da quadra, buscando um plano conjunto com alunos e zeladoria.',
                    defaultText: 'A Direção baixa a guarda: "Eu não sou contra o conforto dos alunos... só tenho medo de gastar a verba errada e a comunidade reclamar da obra."',
                    charText: {
                        caua: 'ESCUTA ATIVA DE CAUÃ! Você propõe um mutirão transparente com o grêmio e o Davi, zerando o medo de rejeição comunitária. A Tensão Social despenca!'
                    },
                    stabilityDelta: 16,
                    tensionDelta: -24,
                    charBonus: { caua: { tensionDelta: -16, deltas: { cohesion: 5 } } },
                    deltas: { cohesion: 4 },
                    arenaCalmFactor: 0.78
                },
                IMPOR: {
                    label: 'CONFRONTAR',
                    narrative: 'Você confronta a Direção de forma dura, exigindo interdição imediata da sala na marra sem negociação.',
                    defaultText: 'Você força a parada da aula sob protestos! O calor imediato é contido, mas a tensão política na escola dispara e aliados se afastam.',
                    stabilityDelta: 28,
                    tensionDelta: 22,
                    route: 'hardline',
                    deltas: { cohesion: -9, tempBody: -0.02 },
                    arenaCalmFactor: 1.32
                }
            },
            onStabilize: {
                text: 'O Espectro do Calor Guardado se dissipa! A Direção reconhece a diferença entre calor, temperatura e albedo — agora escolha o encaminhamento oficial da escola.',
                setFlags: { f1_stabilized_peacefully: true },
                nextDialogue: 'dlg_f1_decision'
            },
            onForce: {
                text: 'Você impôs a reforma da escola por decreto sem diálogo! O telhado será pintado de branco (a Física funciona!), mas a Direção, Davi e Maya ficaram ressentidos com sua postura autoritária.',
                setFlags: { f1_roof_white: true, f1_hardline: true, f1_boss_cleared: true },
                npcStatus: { maya: 'resentful', davi: 'resentful' },
                route: 'hardline',
                recordTravessia: { concept: 'albedo', miniCase: 'mc_telhado_escolar' },
                deltas: { budget: -18, tempGlobal: -0.06, albedo: 0.02, cohesion: -14 }
            }
        },

        enc_f2_mormaco: {
            id: 'enc_f2_mormaco',
            name: 'Domo de Bulbo Úmido',
            subtitle: 'Espectro do Mormaço • Avenida Asfaltada & Posto',
            spriteId: 'boss_mormaco',
            phase: 2,
            caseRef: 'Caso 2 — Corpo, Ilhas de Calor e Extremos',
            moment3MP: '2º E 3º MOMENTOS • CORPO HUMANO & MICROCLIMA',
            initialStability: 15,
            initialTension: 65,
            irScanSecret: 'Leitura IR: Asfalto a 57,1 °C (α=0,08) emitindo IV intenso + umidade a 90% travando evaporação do suor (Q=m·Lᵥ). Fraqueza: distinguir Mitigação x Adaptação.',
            introText: '* O asfalto escuro irradia ondas infravermelhas sob 90% de umidade! O suor escorre sem refrescar enquanto moradores e comerciantes discutem na calçada!',
            enemyQuotes: [
                '"Está todo mundo suando em bicas — por que o corpo não esfria?!"',
                '"Árvore só faz sujeira! Deixa o asfalto aberto e liga um gerador!"',
                '"É tudo a mesma coisa: dar água ou plantar árvore não muda nada!"',
                '"O ar está ficando menos abafado... a sombra realmente muda o balanço!"'
            ],
            arenaPattern: {
                durationSec: 7.0,
                projectileType: 'humidity',
                secondaryType: 'ir_photon',
                bonusType: 'water_drop',
                spawnRateMs: 420,
                speed: 1.8,
                hintText: 'Desvie do mormaço roxo e dos fótons IV! Colete gotas azuis para manter a hidratação!'
            },
            actions: {
                INVESTIGAR: {
                    label: 'INVESTIGAR',
                    narrative: 'Você compara a superfície da avenida (57,1 °C) com a praça arborizada (27,6 °C) e verifica a saturação de vapor no ar.',
                    defaultText: 'Diagnóstico: o asfalto (α ≈ 0,08) absorve 92% da luz solar e a umidade de 90% impede a evaporação do suor (Q = m · Lᵥ → quase zero).',
                    charText: {
                        lia: 'VARREDURA IR DE LIA! Você mostra ao vivo para moradores e comerciantes o contraste de quase 30 °C entre o asfalto e a sombra da praça. Impacto imediato!'
                    },
                    stabilityDelta: 18,
                    tensionDelta: -8,
                    charBonus: { lia: { stabilityDelta: 14, tensionDelta: -6 } },
                    deltas: { reserve: 2 },
                    arenaCalmFactor: 0.86
                },
                ARGUMENTAR: {
                    label: 'ARGUMENTAR',
                    requiresReflectionId: 'ref_f2_mitigation_adapt',
                    successText: 'Você articulou com clareza Adaptação (hidratação e abrigos agora) e Mitigação/microclima (arborização e fim das queimadas)! O Domo enfraquece!',
                    failText: 'A confusão entre mitigação e paliativo poluente fortalece o Espectro do Mormaço! As nuvens de umidade apertam na arena!',
                    stabilityDelta: 34,
                    tensionDelta: -18,
                    failStabilityDelta: 6,
                    failTensionDelta: 14,
                    deltas: { cohesion: 4 },
                    arenaCalmFactor: 0.72
                },
                ADAPTAR: {
                    label: 'ADAPTAR',
                    narrative: 'Você monta tendas sombreadas com água fresca para a fila do Posto e demonstra canteiros com barreira de raiz na calçada.',
                    defaultText: 'A fila do Posto respira aliviada! A hidratação segura a temperatura corporal enquanto o bairro debate o corredor verde.',
                    charText: {
                        taina: 'PROTÓTIPO DE TAINÁ! Seu ponto sombreado com teto reflexivo e bebedouro solar conquista os moradores e reduz o custo da reforma do bairro!'
                    },
                    stabilityDelta: 24,
                    tensionDelta: -10,
                    charBonus: { taina: { stabilityDelta: 14, deltas: { reserve: 5, tempBody: -0.05 } } },
                    deltas: { tempBody: -0.05, reserve: 5 },
                    arenaCalmFactor: 0.78
                },
                DIALOGAR: {
                    label: 'DIALOGAR',
                    narrative: 'Você reúne Enfermeira Rosa, Seu Jorge e moradores para conciliar sombra, saúde e o movimento do comércio local.',
                    defaultText: 'Ouvir o medo real dos comerciantes sobre calçadas e vagas transforma briga em busca por mudas adequadas!',
                    charText: {
                        caua: 'MEDIAÇÃO DE CAUÃ! Comerciantes e pacientes do Posto percebem que sofrem com a mesma ilha de calor. A resistência cai drasticamente!'
                    },
                    stabilityDelta: 16,
                    tensionDelta: -25,
                    charBonus: { caua: { tensionDelta: -15, deltas: { cohesion: 6 } } },
                    deltas: { cohesion: 5 },
                    arenaCalmFactor: 0.75
                },
                IMPOR: {
                    label: 'CONFRONTAR',
                    narrative: 'Você ignora a associação de comerciantes e determina a interdição da avenida por decreto imediato.',
                    defaultText: 'A intervenção avança na marra, mas o ressentimento na avenida explode — Seu Jorge promete mobilizar protesto contra você na Câmara!',
                    stabilityDelta: 28,
                    tensionDelta: 24,
                    route: 'hardline',
                    deltas: { cohesion: -10, tempBody: -0.03 },
                    arenaCalmFactor: 1.35
                }
            },
            onStabilize: {
                text: 'O Domo de Bulbo Úmido se desfaz! A comunidade compreendeu calor latente, ilhas de calor e a diferença entre mitigação e adaptação. Hora de definir o plano oficial do bairro.',
                setFlags: { f2_stabilized_peacefully: true },
                nextDialogue: 'dlg_f2_decision'
            },
            onForce: {
                text: 'Você impôs o corredor verde quebrando as calçadas sem ouvir os comerciantes! Fisicamente a avenida refrescou (albedo e evapotranspiração funcionam), mas Seu Jorge organizou uma bancada hostil para te enfrentar na Fase 4!',
                setFlags: { f2_trees_planted: true, f2_hardline: true, f2_boss_cleared: true },
                npcStatus: { jorge: 'resentful' },
                route: 'hardline',
                recordTravessia: { concept: 'justica_climatica', miniCase: 'mc_negociacao_bairro' },
                deltas: { budget: -20, tempGlobal: -0.08, albedo: 0.02, reserve: 6, cohesion: -16 }
            }
        }
    };

    function getCharacter(charId) {
        return CHARACTERS[charId] || CHARACTERS.lia;
    }

    function getDialogue(id) {
        return DIALOGUES[id] || null;
    }

    function getReflection(id) {
        return REFLECTIONS[id] || null;
    }

    function getEncounter(id) {
        return ENCOUNTERS[id] || null;
    }

    global.RPG_STORY_1 = {
        CHARACTERS: CHARACTERS,
        TRAVESSIAS: TRAVESSIAS,
        PHASES: PHASES,
        DIALOGUES: DIALOGUES,
        REFLECTIONS: REFLECTIONS,
        ENCOUNTERS: ENCOUNTERS,
        getCharacter: getCharacter,
        getDialogue: getDialogue,
        getReflection: getReflection,
        getEncounter: getEncounter
    };
})(window);
