/* ==========================================================================
   TERMOPRÁXIS RPG — FASES 3–4, ALIADOS, GLOSSÁRIO E FINAIS (rpg-story-2.js)
   Expõe: window.RPG_STORY_2 (sem ES Modules — compatível com GitHub Pages e file://)
   ========================================================================== */
(function (global) {
    'use strict';

    const PHASES = {
        fase3_serra: {
            id: 'fase3_serra',
            phaseNumber: 3,
            caseName: 'Caso 3 — Balanço Radiativo e Clima',
            objectives: [
                { flag: 'f3_radiative_solved', text: 'Visite a Dra. Elena e a Cúpula do Observatório (nordeste) para analisar o balanço radiativo.' },
                { flag: 'f3_weather_climate_solved', text: 'Verifique a Estação Meteorológica e a Régua do Rio na serra.' },
                { flag: 'f3_boss_cleared', text: 'Atravesse a ponte e enfrente a Névoa da Desinformação na Torre de Rádio.' },
                { flag: null, text: 'Siga pela trilha sudeste (seta verde) para a Fase 4: Câmara Municipal & Usina!' }
            ]
        },
        fase4_camara: {
            id: 'fase4_camara',
            phaseNumber: 4,
            caseName: 'Caso 4 — Território, Energia e Poder Público',
            objectives: [
                { flag: 'f4_joule_solved', text: 'Inspecione a Subestação Elétrica e a Usina Termelétrica no setor leste.' },
                { flag: 'f4_boss_cleared', text: 'Entre na Câmara Municipal, converse com sua plateia e participe da Audiência Pública com o Vereador Marcos.' },
                { flag: null, text: 'Decisão final concluída! Revise seu Dossiê Pedagógico.' }
            ]
        }
    };

    const ALLIES = {
        maya: {
            id: 'maya',
            name: 'Maya',
            role: 'Líder do Grêmio Estudantil (Fase 1)',
            spriteId: 'maya',
            flag: 'ally_maya',
            bio: 'Mobilizou a turma do 3º B com a Carta-Compromisso escolar contra o calor extremo.',
            bossBonus: {
                label: 'Apoio do Grêmio',
                tensionDelta: -10,
                stabilityDelta: 8,
                quote: 'Maya ergue a Carta-Compromisso dos estudantes na galeria da Câmara: "A escola já provou que ciência e diálogo funcionam!"'
            }
        },
        davi: {
            id: 'davi',
            name: 'Zelador Davi',
            role: 'Infraestrutura Escolar (Fase 1)',
            spriteId: 'davi',
            flag: 'ally_davi',
            bio: 'Conhece na prática telhados, isolamento térmico e o peso da conta de energia elétrica.',
            bossBonus: {
                label: 'Laudo Prático da Escola',
                tensionDelta: -6,
                stabilityDelta: 10,
                quote: 'Davi mostra o registro de energia da escola: "Com telhado claro e manutenção, gastamos menos luz e a sala esfriou de verdade!"'
            }
        },
        rosa: {
            id: 'rosa',
            name: 'Enfermeira Rosa',
            role: 'Posto de Saúde Municipal (Fase 2)',
            spriteId: 'rosa',
            flag: 'ally_rosa',
            bio: 'Documenta casos de exaustão térmica e defende protocolos de hidratação e bulbo úmido.',
            bossBonus: {
                label: 'Boletim de Saúde Pública',
                tensionDelta: -8,
                stabilityDelta: 10,
                reserveDelta: 6,
                quote: 'Rosa apresenta os prontuários de onda de calor: "Cada grau extra na cidade lota o Posto de Saúde — prevenir é mais barato que remediar!"'
            }
        },
        jorge: {
            id: 'jorge',
            name: 'Seu Jorge',
            role: 'Associação Comercial da Avenida (Fase 2)',
            spriteId: 'jorge',
            flag: 'ally_jorge',
            bio: 'Comerciante que passou da resistência inicial ao apoio quando viu dados e mudas adequadas.',
            bossBonus: {
                label: 'Apoio do Comércio Local',
                tensionDelta: -14,
                stabilityDelta: 6,
                quote: 'Seu Jorge pede o microfone: "Eu tinha medo de perder cliente, mas a sombra na avenida dobrou o movimento à tarde! Vereador, o comércio apoia!"'
            }
        },
        elena: {
            id: 'elena',
            name: 'Dra. Elena',
            role: 'Física Climática do Observatório (Fase 3)',
            spriteId: 'elena',
            flag: 'ally_elena',
            bio: 'Pesquisadora responsável pelas séries históricas de temperatura, CO₂ e balanço radiativo.',
            bossBonus: {
                label: 'Dossiê do Observatório',
                tensionDelta: -6,
                stabilityDelta: 14,
                quote: 'Dra. Elena projeta 30 anos de dados no plenário: "Não é opinião — são séries históricas e termodinâmica verificada!"'
            }
        },
        marcos: {
            id: 'marcos',
            name: 'Vereador Marcos',
            role: 'Relator do Orçamento Municipal (Fase 4)',
            spriteId: 'marcos',
            flag: 'ally_marcos',
            bio: 'Político pragmático preocupado com tarifas e reeleição; só muda de voto diante de coalizão e viabilidade fiscal.',
            bossBonus: {
                label: 'Relatoria Favorável',
                tensionDelta: -12,
                stabilityDelta: 12,
                quote: 'Vereador Marcos bate o martelo: "Com esse plano orçamentário e a comunidade unida, eu assino o parecer favorável!"'
            }
        }
    };

    const GLOSSARY = [
        {
            id: 'gl_temp_calor',
            title: 'Temperatura, Energia Interna e Calor',
            formula: 'T(K) = T(°C) + 273,15 | ΔU = Q − W',
            phase: 'Fase 1',
            text: 'Temperatura mede a energia cinética média de agitação das partículas. Energia interna (U) é o total microscópico do sistema. Calor (Q) nunca fica "guardado": é energia térmica em trânsito motivada por diferença de temperatura até o equilíbrio térmico.'
        },
        {
            id: 'gl_fourier',
            title: 'Condução Térmica e Lei de Fourier',
            formula: 'Φ = k · A · ΔT / L',
            phase: 'Fase 1',
            text: 'Propagação de calor por choques entre partículas vizinhas. Metal e madeira na mesma sala estão à mesma temperatura (ex.: 25 °C), mas o metal tem alta condutividade térmica (k) e retira calor da pele muito mais rápido, parecendo mais frio.'
        },
        {
            id: 'gl_conveccao',
            title: 'Convecção e Ventilador em Sala Fechada',
            formula: 'Fluxo de fluidos por densidade / convecção forçada',
            phase: 'Fase 1',
            text: 'Em líquidos e gases, parcelas aquecidas ficam menos densas e sobem. Um ventilador não reduz a temperatura do ar (seu motor até libera pequeno calor): ele acelera a renovação do ar junto à pele e a evaporação do suor.'
        },
        {
            id: 'gl_albedo',
            title: 'Albedo (α) e Ilhas de Calor Urbanas',
            formula: '0 ≤ α ≤ 1 (Fração refletida)',
            phase: 'Fases 1–3',
            text: 'Razão entre a radiação solar refletida e a incidente. Gelo/neve (~0,85) e telhado branco (~0,75) refletem grande parte da luz; asfalto escuro (~0,08) e fuligem (~0,05) absorvem quase tudo, formando Ilhas de Calor e realimentando o aquecimento (feedback gelo-albedo).'
        },
        {
            id: 'gl_latente',
            title: 'Calor Latente, Bulbo Úmido e Rios Voadores',
            formula: 'Q = m · Lᵥ (Lᵥ ≈ 2.400 J/g na pele)',
            phase: 'Fases 2–3',
            text: 'Energia absorvida na mudança de estado físico sem variar a temperatura. O suor só resfria o corpo quando evapora; sob umidade extrema (alto bulbo úmido), a evaporação trava. Na floresta, a evapotranspiração converte radiação solar em vapor, alimentando os Rios Voadores.'
        },
        {
            id: 'gl_radiativo',
            title: 'Stefan-Boltzmann, Wien e Efeito Estufa',
            formula: 'P = ε · σ · A · T⁴ | F_abs = 340,25·(1−α)',
            phase: 'Fase 3',
            text: 'Sem gases de efeito estufa, o equilíbrio radiativo da Terra seria −18 °C (255 K). Com o efeito estufa natural (ε ≈ 0,78), moléculas de H₂O, CO₂ e CH₄ absorvem e reemitem infravermelho (~10 μm), mantendo +15 °C (288 K). O vidro de um carro barra convecção; a atmosfera atua por radiação. Não tem relação com buraco na camada de ozônio (radiação UV).'
        },
        {
            id: 'gl_tempo_clima_henry',
            title: 'Tempo × Clima e Lei de Henry',
            formula: 'Séries históricas (≥30 anos) | Solubilidade ↓ com T ↑',
            phase: 'Fase 3',
            text: 'Tempo meteorológico é o estado momentâneo da atmosfera (um dia frio ou chuvoso não nega tendência climática). Clima exige séries históricas de décadas. Pela Lei de Henry, águas mais quentes dissolvem menos CO₂, reduzindo a absorção oceânica.'
        },
        {
            id: 'gl_joule_carnot',
            title: 'Efeito Joule, 2ª Lei da Termodinâmica e Práxis',
            formula: 'P = R · i² | η_Carnot = 1 − T_f / T_q',
            phase: 'Fase 4',
            text: 'Cabos elétricos sobrecarregados em picos de calor dissipam energia como calor por Efeito Joule. Pela 2ª Lei, termelétricas fósseis perdem >60% da energia queimada como calor residual e CO₂. Superar o impasse exige combinar Mitigação (atacar causas), Adaptação (proteger vidas) e Políticas Públicas.'
        }
    ];

    const REFLECTIONS = {
        ref_f3_radiative_balance: {
            id: 'ref_f3_radiative_balance',
            phase: 3,
            title: 'Observatório: O Balanço Radiativo da Terra',
            conceptTag: 'Stefan-Boltzmann & Efeito Estufa',
            misconceptionTarget: 'efeito_estufa_vilao_total',
            misconceptionLabel: 'Efeito estufa natural (+33 °C: de −18 °C para +15 °C) é vital; o problema é a intensificação antrópica',
            context: 'Na cúpula do Observatório, a Dra. Elena exibe o espectrômetro infravermelho. Com fluxo solar médio S₀/4 = 340,25 W/m² e albedo planetário α = 0,30, a Terra absorve 238,2 W/m². Sem atmosfera, a Lei de Stefan-Boltzmann (P = ε · σ · A · T⁴) dá Tₑ = 255 K (−18 °C).',
            dataPoints: [
                'Sem GEE (ε = 0): Tₑ ≈ 255 K (−18 °C) — planeta congelado',
                'Com Efeito Estufa Natural (ε ≈ 0,78, ~280 ppm CO₂): Tₛ ≈ 288 K (+15 °C)',
                'Atualidade (>420 ppm CO₂ + CH₄): aumento de ε desloca o equilíbrio térmico para cima'
            ],
            techHint: 'Dica TFC (Travessia com o Carro da Fase 1): lembre que a atmosfera não tem teto de vidro; moléculas com 3+ átomos (CO₂, CH₄, H₂O) vibram absorvendo fótons infravermelhos de onda longa emitidos pela Terra.',
            prompt: 'Qual interpretação física resume corretamente o efeito estufa natural e o aquecimento global atual?',
            options: [
                {
                    id: 'opt_rad_correct',
                    text: 'O efeito estufa natural (absorção e reemissão de infravermelho por GEE) é vital porque eleva a Terra de −18 °C para +15 °C; o perigo atual é a intensificação antrópica acelerada que desequilibra o balanço radiativo.',
                    isScientific: true,
                    feedback: 'Rigor científico de alto nível! Pela Lei de Stefan-Boltzmann, ao reter mais radiação infravermelha na baixa troposfera, a superfície precisa elevar sua temperatura absoluta T para voltar a irradiar os 238,2 W/m² ao espaço.',
                    deltas: { cohesion: 4 }
                },
                {
                    id: 'opt_rad_turn_off',
                    text: 'O efeito estufa é um defeito 100% artificial criado por fábricas; se zerarmos todos os gases estufa da atmosfera, a Terra ficaria num clima agradável de +22 °C.',
                    isScientific: false,
                    feedback: 'Sem o efeito estufa natural (principalmente vapor d’água e CO₂ pré-industrial), a temperatura média da Terra despencaria para −18 °C e os oceanos congelariam!',
                    deltas: { cohesion: -2 }
                },
                {
                    id: 'opt_rad_glass_roof',
                    text: 'O CO₂ cria uma parede sólida de vidro na atmosfera que bloqueia o vento quente de subir para o espaço, igualzinho ao carro fechado da Fase 1.',
                    isScientific: false,
                    feedback: 'Travessia importante com a Fase 1: no carro fechado o vidro bloqueia a convecção do ar; na atmosfera aberta da Terra não há teto sólido — o fenômeno é radiativo no infravermelho.',
                    deltas: { cohesion: -2 }
                }
            ]
        },

        ref_f3_weather_climate: {
            id: 'ref_f3_weather_climate',
            phase: 3,
            title: 'Estação Meteorológica: Um Dia Frio Desmente o Clima?',
            conceptTag: 'Tempo Meteorológico × Clima',
            misconceptionTarget: 'tempo_vs_clima',
            misconceptionLabel: 'Diferença entre Tempo (estado momentâneo) e Clima (séries históricas de décadas)',
            context: 'O locutor do rádio comunitário leu no ar: "Fez 14 °C e choveu na terça-feira passada! Isso prova que essa história de aquecimento global é invenção!" Na estação, você acessa 35 anos de registros contínuos do INMET.',
            dataPoints: [
                'Registro isolado (terça-feira): frente fria pontual → 14 °C',
                'Série histórica (1991–2026): média anual subiu +1,4 °C e ondas de calor triplicaram',
                'OMM / IPCC: clima é padrão estatístico de longo prazo (mínimo 30 anos)'
            ],
            techHint: 'Dica metodológica: compare um evento pontual de um dia (tempo) com a tendência estatística construída ao longo de décadas (clima).',
            prompt: 'Como desmontar o argumento do dia frio na frente dos ouvintes da serra?',
            options: [
                {
                    id: 'opt_wc_series',
                    text: 'Uma frente fria de um dia descreve o TEMPO meteorológico; o CLIMA só pode ser avaliado por séries históricas de décadas — e os registros mostram aquecimento consistente e extremos mais frequentes.',
                    isScientific: true,
                    feedback: 'Excelente! Superar a confusão entre tempo e clima é essencial para ler notícias científicas e enfrentar desinformação com base em dados históricos.',
                    deltas: { cohesion: 4 }
                },
                {
                    id: 'opt_wc_no_cold',
                    text: 'Se o planeta está aquecendo, não pode mais existir nenhum dia frio ou chuvoso; então o termômetro da estação deve estar quebrado.',
                    isScientific: false,
                    feedback: 'Aquecimento global refere-se à média planetária ao longo de décadas — frentes frias e variações diárias continuam ocorrendo, embora ondas de calor fiquem mais frequentes e intensas.',
                    deltas: { cohesion: -2 }
                },
                {
                    id: 'opt_wc_same',
                    text: 'Tempo e clima são a mesma coisa: basta olhar pela janela durante uma semana para confirmar ou negar mudanças climáticas.',
                    isScientific: false,
                    feedback: 'Observar apenas uma semana mostra apenas flutuações de tempo meteorológico. Sem séries históricas de longo prazo, não é possível diagnosticar mudanças climáticas.',
                    deltas: { cohesion: -2 }
                }
            ]
        },

        ref_f3_river_henry_albedo: {
            id: 'ref_f3_river_henry_albedo',
            phase: 3,
            title: 'Serra e Rio: Evapotranspiração, Lei de Henry e Feedback Albedo',
            conceptTag: 'Rios Voadores, Lei de Henry & Feedback Positivo',
            misconceptionTarget: 'feedback_positivo_bom',
            misconceptionLabel: 'Feedback positivo (gelo/fuligem-albedo) e Lei de Henry amplificam o aquecimento; florestas bombeiam calor latente',
            context: 'O leito do rio na serra está perigosamente baixo e coberto por cinzas de queimadas. A Dra. Elena liga três fenômenos em rede: perda de árvores dos Rios Voadores, fuligem escura reduzindo o albedo e águas mais quentes absorvendo menos CO₂ (Lei de Henry).',
            dataPoints: [
                'Mata ciliar e floresta: bombeiam vapor d’água via calor latente (Q = m · Lᵥ)',
                'Lei de Henry: quanto maior a temperatura da água, MENOR a solubilidade de CO₂',
                'Feedback positivo gelo/fuligem-albedo: superfície mais escura → absorve mais sol → aquece mais'
            ],
            techHint: 'Atenção à linguagem da Física: "feedback positivo" NÃO significa "coisa boa" — significa um ciclo que se autoamplifica e acelera o desequilíbrio!',
            prompt: 'Qual análise conecta corretamente florestas, águas quentes e o feedback do albedo na serra e no planeta?',
            options: [
                {
                    id: 'opt_henry_feedback_ok',
                    text: 'Sem árvores, cai a evapotranspiração (menos Rios Voadores); a fuligem/perda de gelo baixa o albedo num feedback positivo que autoamplifica o calor; e pela Lei de Henry águas mais quentes retêm menos CO₂.',
                    isScientific: true,
                    feedback: 'Síntese magistral da TFC! Você cruzou calor latente, albedo, solubilidade de gases (Lei de Henry) e retroalimentação positiva num único raciocínio integrado.',
                    deltas: { cohesion: 4, reserve: 3 }
                },
                {
                    id: 'opt_feedback_good',
                    text: 'Feedback positivo significa que o planeta se corrige sozinho para melhor, e águas quentes dissolvem muito mais gás carbônico igual refrigerante quente.',
                    isScientific: false,
                    feedback: 'Dois inversões clássicas: o refrigerante quente PERDE gás rápido (Lei de Henry: solubilidade cai com aumento de T), e feedback positivo na Física é um ciclo que se autoamplifica empurrando o sistema ao limite!',
                    deltas: { cohesion: -2 }
                },
                {
                    id: 'opt_smoke_helps_rain',
                    text: 'Queimar a mata ajuda o rio porque o fogo seca a terra e faz a água correr mais rápido para a cidade.',
                    isScientific: false,
                    feedback: 'Sem mata ciliar e raízes, a água da chuva escorre sem infiltrar (causando enxurrada e depois seca severa), enquanto a perda de evapotranspiração enfraquece o ciclo das chuvas.',
                    deltas: { cohesion: -3 }
                }
            ]
        },

        ref_f3_ozone_vs_ghg: {
            id: 'ref_f3_ozone_vs_ghg',
            phase: 3,
            title: 'Pausa Reflexiva no Ar: Camada de Ozônio ≠ Efeito Estufa',
            conceptTag: 'Espectro EM: UV (Ozônio) vs. IV (GEE)',
            misconceptionTarget: 'camada_ozonio_estufa',
            misconceptionLabel: 'Desconstruiu "aquecimento global = buraco na camada de ozônio" (UV estratosférico vs. IV troposférico)',
            context: 'No debate ao vivo da rádio comunitária, o locutor dispara: "Todo mundo sabe que o aquecimento global é só o sol entrando pelo buraco na camada de ozônio! Se o ozônio já está fechando, não precisa parar queimada nem reduzir CO₂!"',
            dataPoints: [
                'Camada de Ozônio (O₃ na estratosfera): filtra radiação Ultravioleta (UV — alta energia)',
                'Efeito Estufa (CO₂, CH₄, H₂O na troposfera): absorve e reemite Infravermelho (IV — calor térmico)',
                'Protocolo de Montreal controlou CFCs (ozônio), mas CO₂ subiu de 280 para >420 ppm'
            ],
            techHint: 'Dica de espectro eletromagnético: diferencie radiação UV (ozônio) de radiação Infravermelha emitida pela Terra (gases de efeito estufa).',
            prompt: 'Qual resposta científica corrige ao vivo a confusão entre camada de ozônio e efeito estufa?',
            options: [
                {
                    id: 'opt_ozone_distinct',
                    text: 'São fenômenos distintos! A camada de ozônio (O₃) filtra radiação ultravioleta (UV) na estratosfera; já o aquecimento global vem do excesso de GEE (CO₂, CH₄) retendo radiação infravermelha emitida pela Terra.',
                    isScientific: true,
                    feedback: 'Na mosca! Você desconstruiu um dos mitos mais persistentes do Ensino Médio usando a física do espectro eletromagnético — e a névoa de desinformação perde força!',
                    deltas: { cohesion: 5 }
                },
                {
                    id: 'opt_ozone_causes_heat',
                    text: 'Realmente o buraco na camada de ozônio deixa o calor do espaço vazar direto para o bairro, então só precisamos proibir sprays antigos.',
                    isScientific: false,
                    feedback: 'Essa confusão faz parecer que controlar CFCs já resolveu a crise climática! O aquecimento global atual é governado pelo balanço radiativo no infravermelho causado por CO₂, metano e desmatamento.',
                    deltas: { cohesion: -3 }
                },
                {
                    id: 'opt_ozone_is_co2',
                    text: 'A camada de ozônio é feita de fumaça de queimada e CO₂; quanto mais queimada, maior o buraco no céu.',
                    isScientific: false,
                    feedback: 'O ozônio estratosférico é O₃ (três átomos de oxigênio), não CO₂! Queimadas liberam CO₂ e fuligem que intensificam o efeito estufa e pioram a saúde respiratória.',
                    deltas: { cohesion: -2 }
                }
            ]
        },

        ref_f4_joule_second_law: {
            id: 'ref_f4_joule_second_law',
            phase: 4,
            title: 'Subestação & Usina: Efeito Joule e 2ª Lei da Termodinâmica',
            conceptTag: '2ª Lei (Eficiência) & Efeito Joule (P = R · i²)',
            misconceptionTarget: 'termeletrica_eficiente',
            misconceptionLabel: 'Termelétricas perdem >60% como calor residual (2ª Lei) e redes sobrecarregadas dissipam calor (Efeito Joule)',
            context: 'O transformador da subestação marca 74,6 °C no pico da tarde quente enquanto o lobby da Usina Termelétrica a óleo oferece ampliar a queima fóssil prometendo "energia garantida e barata hoje".',
            dataPoints: [
                'Dissipação por Efeito Joule nos cabos: P = R · i² (dobrar corrente quadruplica calor perdido!)',
                '2ª Lei da Termodinâmica (Carnot): máquinas térmicas fósseis rejeitam >60% da energia como calor residual + CO₂',
                'Geração solar distribuída nos telhados produz justamente no pico de calor, reduzindo a corrente na rede'
            ],
            techHint: 'Dica da Física da Energia: compare a eficiência de queimar combustível fóssil para girar turbinas vs. gerar energia solar perto do consumo.',
            prompt: 'Qual argumento físico você levará à tribuna da Câmara contra a ampliação da usina a óleo?',
            options: [
                {
                    id: 'opt_joule_carnot_ok',
                    text: 'Pela 2ª Lei, termelétricas desperdiçam mais de 60% da energia queimada como calor residual e CO₂; já a geração solar distribuída alivia a corrente nos cabos, cortando perdas por Efeito Joule (P = R · i²) no pico do calor.',
                    isScientific: true,
                    feedback: 'Argumento irrefutável na Câmara! Você uniu a 2ª Lei da Termodinâmica e o Efeito Joule para mostrar por que a transição renovável distribuída é superior física e economicamente no longo prazo.',
                    deltas: { cohesion: 4 }
                },
                {
                    id: 'opt_thermal_100pct',
                    text: 'Usinas a óleo convertem 100% do calor em eletricidade sem desperdício, então o único problema é o cheiro da chaminé.',
                    isScientific: false,
                    feedback: 'A 2ª Lei da Termodinâmica proíbe qualquer máquina térmica de atingir 100% de rendimento! A maior parte da energia fóssil queimada vira calor rejeitado no ambiente, além das emissões de GEE.',
                    deltas: { cohesion: -2 }
                },
                {
                    id: 'opt_more_current_less_heat',
                    text: 'Aumentar a corrente elétrica nos cabos antigos faz a rede esfriar mais depressa, eliminando o risco de apagão.',
                    isScientific: false,
                    feedback: 'Pela Lei de Joule (P = R · i²), a potência dissipada em calor cresce com o QUADRADO da corrente! Empurrar mais corrente em cabos quentes acelera falhas e apagões.',
                    deltas: { cohesion: -3 }
                }
            ]
        },

        ref_f4_civic_policy: {
            id: 'ref_f4_civic_policy',
            phase: 4,
            title: 'Pausa Reflexiva na Tribuna: Da Ação Individual à Política Pública',
            conceptTag: 'Práxis, Políticas Públicas & Justiça Climática',
            misconceptionTarget: 'so_acao_individual_basta',
            misconceptionLabel: 'Superou o silêncio institucional (OE5): articulou diagnóstico físico a políticas públicas estruturais',
            context: 'No plenário lotado, o Vereador Marcos tenta encerrar a audiência dizendo: "Já fizemos campanha de conscientização! Agora cada cidadão que plante sua mudinha em casa e economize luz, sem cobrar leis nem mexer no orçamento da Prefeitura."',
            dataPoints: [
                'Ações cotidianas têm valor educativo, mas não alteram sozinhas a matriz elétrica nem drenam avenidas',
                'Política pública climática: metas de albedo/arborização escolar, Cidade-Esponja, coleta rural e transição solar',
                'Contradição real: transição justa exige realocar verba ou tributar grandes emissores (custo político inicial)'
            ],
            techHint: 'Lembre-se do 3º Momento Pedagógico (Práxis): transformar a realidade exige articular responsabilidade individual, mobilização coletiva e cobrança formal ao Poder Público.',
            prompt: 'Como responder ao Vereador Marcos na tribuna superando a ideia de que "só boa vontade individual resolve"?',
            options: [
                {
                    id: 'opt_civic_praxis',
                    text: 'Atitudes cotidianas importam, mas matriz energética, coleta rural, drenagem permeável e conforto térmico das escolas dependem de política pública, orçamento vinculado e fiscalização cidadã!',
                    isScientific: true,
                    feedback: 'Protagonismo cidadão pleno! Você superou a armadilha de culpabilizar apenas o indivíduo e formulou uma cobrança fundamentada em Física Térmica e Justiça Climática ao Poder Público.',
                    deltas: { cohesion: 6 }
                },
                {
                    id: 'opt_civic_only_posters',
                    text: 'O vereador tem razão: basta distribuir panfletos pedindo para as famílias desligarem o ventilador e não precisa criar nenhuma lei municipal.',
                    isScientific: false,
                    feedback: 'Campanhas genéricas de "conscientização" sem infraestrutura (coleta, arborização, energia limpa e escolas adaptadas) deixam a população mais vulnerável desprotegida diante das ondas de calor.',
                    deltas: { cohesion: -4 }
                },
                {
                    id: 'opt_civic_no_budget',
                    text: 'A Prefeitura deve aprovar tudo sem explicar de onde sai o dinheiro — orçamento e tarifas não têm nada a ver com ciência.',
                    isScientific: false,
                    feedback: 'Ignorar a realidade fiscal gera impasses reais! Políticas públicas sérias combinam rigor físico com transparência orçamentária (como redirecionar subsídios fósseis para energia limpa).',
                    deltas: { cohesion: -2 }
                }
            ]
        }
    };

    const DIALOGUES = {
        dlg_f3_elena: {
            id: 'dlg_f3_elena',
            lines: [
                {
                    speaker: 'Dra. Elena',
                    spriteId: 'elena',
                    mood: 'happy',
                    text: 'Bem-vindo(a) ao Observatório Climático da Serra! Daqui de cima conseguimos ligar o calor da escola e do bairro ao balanço de energia do planeta inteiro.'
                },
                {
                    speaker: 'Dra. Elena',
                    spriteId: 'elena',
                    mood: 'happy',
                    showIfFlag: 'f1_roof_white',
                    text: 'Fiquei sabendo que vocês aumentaram o albedo do telhado da escola! Esse mesmo princípio físico (α) governa o gelo polar e a fuligem das queimadas aqui na serra.'
                },
                {
                    speaker: 'Dra. Elena',
                    spriteId: 'elena',
                    mood: 'tense',
                    showIfFlag: 'f2_diesel_cooling',
                    text: 'Nossos sensores já captaram o pico de CO₂ vindo do gerador a diesel instalado no bairro lá embaixo... decisões paliativas sempre cobram a conta na atmosfera.'
                },
                {
                    speaker: 'Dra. Elena',
                    spriteId: 'elena',
                    mood: 'tense',
                    showIfFlag: 'f2_asphalt_expanded',
                    text: 'Nossos satélites registraram a perda de vegetação na praça do bairro — a ilha de calor já está alterando a circulação local de umidade até aqui na serra!'
                },
                {
                    speaker: 'Dra. Elena',
                    spriteId: 'elena',
                    mood: 'neutral',
                    text: 'Examine a Cúpula do Observatório e a Estação Meteorológica ao lado. Depois precisamos rebater os boatos na Torre de Rádio ao sul da ponte!'
                }
            ],
            choices: [
                {
                    label: 'Dra. Elena, quero cruzar minhas medições de Laser IR do bairro com o espectrômetro infravermelho do Observatório!',
                    onlyFor: 'lia',
                    badge: 'LIA • CIÊNCIA',
                    setFlags: { ally_elena: true, lia_observatory_partner: true },
                    npcStatus: { elena: 'ally' },
                    route: 'praxis',
                    deltas: { cohesion: 4 },
                    reply: {
                        speaker: 'Dra. Elena',
                        spriteId: 'elena',
                        mood: 'happy',
                        text: 'Brilhante, Lia! Seus registros empíricos completam perfeitamente nossas séries de satélite. Vou levar o dossiê científico com você até a Câmara Municipal!'
                    }
                },
                {
                    label: 'A gente precisa traduzir esses gráficos para a linguagem dos moradores da zona rural e ouvir por que eles queimam lixo.',
                    onlyFor: 'caua',
                    badge: 'CAUÃ • ESCUTA',
                    setFlags: { ally_elena: true },
                    npcStatus: { elena: 'ally' },
                    route: 'praxis',
                    deltas: { cohesion: 6 },
                    reply: {
                        speaker: 'Dra. Elena',
                        spriteId: 'elena',
                        mood: 'happy',
                        text: 'Você tem toda razão, Cauã! Ciência fechada na torre não transforma o território. Conte comigo como aliada para dialogar com a comunidade e a Câmara!'
                    }
                },
                {
                    label: 'Com esses dados de 30 anos em mãos, posso montar uma justificativa técnica irrefutável para o orçamento municipal.',
                    onlyFor: 'beto',
                    badge: 'BETO • DOSSIÊ',
                    setFlags: { ally_elena: true },
                    npcStatus: { elena: 'ally' },
                    route: 'praxis',
                    deltas: { cohesion: 4 },
                    reply: {
                        speaker: 'Dra. Elena',
                        spriteId: 'elena',
                        mood: 'happy',
                        text: 'Perfeito, Beto! Um projeto de lei ancorado em séries históricas reais fica muito mais difícil de rebater no plenário. Estou com vocês!'
                    }
                },
                {
                    label: 'Seus dados são fundamentais! Vamos unir o Observatório à comunidade da escola e do bairro.',
                    setFlags: { ally_elena: true },
                    npcStatus: { elena: 'ally' },
                    route: 'praxis',
                    deltas: { cohesion: 4 },
                    reply: {
                        speaker: 'Dra. Elena',
                        spriteId: 'elena',
                        mood: 'happy',
                        text: 'Combinado! Assim que resolverem a crise da desinformação e das queimadas na serra, estarei na Câmara Municipal com todo o dossiê climático!'
                    }
                }
            ]
        },

        dlg_f3_observatory: {
            id: 'dlg_f3_observatory',
            lines: [
                {
                    speaker: 'Cúpula do Observatório',
                    spriteId: 'elena',
                    mood: 'neutral',
                    text: 'No monitor principal, o modelo radiativo mostra a Terra congelando a −18 °C sem GEE, estabilizando em +15 °C no equilíbrio natural e aquecendo rapidamente acima de 420 ppm de CO₂.'
                }
            ],
            onEnd: {
                openReflection: 'ref_f3_radiative_balance',
                setFlags: { f3_radiative_solved: true },
                recordTravessia: { concept: 'equilibrio_radiativo', miniCase: 'mc_observatorio_gee' }
            }
        },

        dlg_f3_station: {
            id: 'dlg_f3_station',
            lines: [
                {
                    speaker: 'Estação Meteorológica',
                    spriteId: 'elena',
                    mood: 'neutral',
                    text: 'Os sensores registram a temperatura de hoje e a comparam com a série histórica de 1991 a 2026. Lá embaixo, o rádio comunitário usa um único dia frio para negar a tendência climática!'
                }
            ],
            onEnd: {
                openReflection: 'ref_f3_weather_climate',
                setFlags: { f3_weather_climate_solved: true }
            }
        },

        dlg_f3_solar: {
            id: 'dlg_f3_solar',
            lines: [
                {
                    speaker: 'Painel Solar do Observatório',
                    spriteId: 'elena',
                    mood: 'happy',
                    text: 'Este arranjo fotovoltaico gera toda a eletricidade do Observatório sem queimar óleo nem emitir fumaça — um exemplo em pequena escala do que discutiremos na Usina da Fase 4.'
                }
            ]
        },

        dlg_f3_flying_tree: {
            id: 'dlg_f3_flying_tree',
            lines: [
                {
                    speaker: 'Árvore dos Rios Voadores',
                    spriteId: 'elena',
                    mood: 'happy',
                    text: 'Você observa finas nuvens de vapor subindo da copa: uma árvore grande bombeia centenas de litros de água por dia por evapotranspiração (calor latente Q = m · Lᵥ), irrigando chuvas a quilômetros de distância!'
                }
            ],
            onEnd: {
                recordTravessia: { concept: 'calor_latente', miniCase: 'mc_rios_voadores' }
            }
        },

        dlg_f3_river: {
            id: 'dlg_f3_river',
            lines: [
                {
                    speaker: 'Régua Fluviométrica do Rio',
                    spriteId: 'elena',
                    mood: 'tense',
                    text: 'O nível da água caiu abaixo da marca amarela e a temperatura superficial do rio subiu. Dra. Elena lembra: água mais quente absorve menos gases dissolvidos (Lei de Henry) e a fuligem escura das queimadas reduz o albedo!'
                }
            ],
            onEnd: {
                openReflection: 'ref_f3_river_henry_albedo',
                setFlags: { f3_river_inspected: true },
                recordTravessia: { concept: 'albedo', miniCase: 'mc_fuligem_serra' }
            }
        },

        dlg_f3_smoke: {
            id: 'dlg_f3_smoke',
            lines: [
                {
                    speaker: 'Foco de Queimada Rural',
                    spriteId: 'prof_gabriel',
                    mood: 'tense',
                    text: 'Moradores da zona rural explicam que o caminhão de coleta de lixo quase nunca chega até aqui, levando muitos a queimar resíduos e mato seco — mas a fuligem escura e o CO₂ estão asfixiando a serra e baixando o albedo!'
                }
            ],
            onEnd: {
                recordTravessia: { concept: 'albedo', miniCase: 'mc_fuligem_serra' }
            }
        },

        dlg_f3_truck_active: {
            id: 'dlg_f3_truck_active',
            lines: [
                {
                    speaker: 'Caminhão de Coleta Rural',
                    spriteId: 'elena',
                    mood: 'happy',
                    text: 'Com rota regular de coleta chegando à zona rural e mata ciliar replantada, as queimadas cessaram, o céu limpou e o rio voltou a correr cheio!'
                }
            ]
        },

        dlg_f3_radio_tower: {
            id: 'dlg_f3_radio_tower',
            lines: [
                {
                    speaker: 'Torre do Rádio Comunitário',
                    spriteId: 'locutor',
                    mood: 'angry',
                    text: 'Os alto-falantes ecoam pela serra: "Fez frio terça passada, então aquecimento global não existe! E se esquentar é só buraco na camada de ozônio!" Fale com o locutor ao lado para debater ao vivo!'
                }
            ]
        },

        dlg_f3_locutor_boss: {
            id: 'dlg_f3_locutor_boss',
            lines: [
                {
                    speaker: 'Locutor do Rádio',
                    spriteId: 'locutor',
                    mood: 'angry',
                    text: 'Olha só quem apareceu! Querem mandar a gente parar queimada por causa de "efeito estufa"? Todo mundo sabe que isso é buraco na camada de ozônio — e semana passada até esfriou!'
                },
                {
                    speaker: 'Locutor do Rádio',
                    spriteId: 'locutor',
                    mood: 'tense',
                    text: 'O microfone está aberto para a cidade inteira ouvir. Se você tem tanta ciência assim, entre no ar e enfrente a Névoa da Desinformação agora!'
                }
            ],
            choices: [
                {
                    label: 'Entrar ao vivo no rádio e enfrentar a Névoa da Desinformação!',
                    startEncounter: 'enc_f3_nevoa'
                },
                {
                    label: 'Vou conferir primeiro os dados no Observatório da Dra. Elena.',
                    reply: {
                        speaker: 'Locutor do Rádio',
                        spriteId: 'locutor',
                        mood: 'neutral',
                        text: 'Vá lá buscar seus gráficos — mas eu continuo no ar!'
                    }
                }
            ]
        },

        dlg_f3_decision: {
            id: 'dlg_f3_decision',
            lines: [
                {
                    speaker: 'Dra. Elena',
                    spriteId: 'elena',
                    mood: 'happy',
                    text: 'A transmissão esclareceu os ouvintes! Agora precisamos decidir o encaminhamento concreto para a zona rural, as nascentes e o combate às queimadas na serra.'
                }
            ],
            choices: [
                {
                    label: '[ESTRUTURAL] Rota de Coleta Rural + Brigada Comunitária e Mata Ciliar (-R$24B | recupera rio e limpa fumaça)',
                    costBudget: 24,
                    route: 'praxis',
                    setFlags: { f3_river_restored: true, f3_boss_cleared: true },
                    recordTravessia: { concept: 'justica_climatica', miniCase: 'mc_coleta_rural' },
                    deltas: { tempGlobal: -0.14, albedo: 0.02, co2: -13, tempBody: -0.06, reserve: 10, cohesion: 4 },
                    reply: {
                        speaker: 'Dra. Elena',
                        spriteId: 'elena',
                        mood: 'happy',
                        text: 'Veja o cenário mudar diante dos seus olhos! O caminhão de coleta chegou à zona rural, a fumaça dissipou e o rio voltou a correr cheio! Trilha sudeste liberada para a Fase 4 (Câmara Municipal)!'
                    }
                },
                {
                    label: '[PALIATIVO] Apenas cartazes de "conscientização" sem coleta rural nem brigada (-R$6B | fumaça persiste)',
                    costBudget: 6,
                    route: 'paliative',
                    setFlags: { f3_smog_persists: true, f3_boss_cleared: true },
                    deltas: { tempGlobal: 0.08, albedo: -0.01, co2: 9, reserve: -6, cohesion: 2 },
                    reply: {
                        speaker: 'Dra. Elena',
                        spriteId: 'elena',
                        mood: 'tense',
                        text: 'Gastamos pouco e evitamos atrito, mas sem caminhão de lixo na zona rural nem restauração de nascentes, a fumaça volta e o rio segue raso. Siga para a Câmara Municipal pela trilha sudeste!'
                    }
                },
                {
                    label: '[IMPOSIÇÃO PUNITIVA] Aplicar multas pesadas nos pequenos moradores sem oferecer coleta (R$0B | -20% Coesão)',
                    isHardline: true,
                    badge: 'PUNIÇÃO CEGA',
                    route: 'hardline',
                    setFlags: { f3_river_restored: true, f3_hardline: true, f3_boss_cleared: true },
                    deltas: { budget: 4, tempGlobal: -0.06, albedo: 0.01, co2: -5, cohesion: -20 },
                    reply: {
                        speaker: 'Dra. Elena',
                        spriteId: 'elena',
                        mood: 'angry',
                        text: 'As queimadas pararam por medo das multas, mas punir quem não tem coleta de lixo sem oferecer o serviço revoltou toda a zona rural! Eles estão marchando para protestar na Câmara!'
                    }
                },
                {
                    label: '[PREDATÓRIA] Liberar queima e expansão de pasto em troca de arrecadação rápida (+R$15B | colapso hídrico)',
                    isHardline: true,
                    badge: 'DESMATE',
                    route: 'hardline',
                    setFlags: { f3_smog_persists: true, f3_hardline: true, f3_boss_cleared: true },
                    npcStatus: { elena: 'resentful' },
                    deltas: { budget: 15, tempGlobal: 0.20, albedo: -0.03, co2: 18, tempBody: 0.12, reserve: -14, cohesion: -14 },
                    reply: {
                        speaker: 'Dra. Elena',
                        spriteId: 'elena',
                        mood: 'angry',
                        text: 'Liberar queimadas por R$ 15B?! A fuligem está derretendo o albedo e secando os Rios Voadores! O Observatório rompe o acordo — siga para a Câmara e arque com o resultado!'
                    }
                }
            ]
        },

        dlg_f4_prof: {
            id: 'dlg_f4_prof',
            lines: [
                {
                    speaker: 'Prof. Gabriel',
                    spriteId: 'prof_gabriel',
                    mood: 'happy',
                    text: 'Chegamos ao 3º Momento Pedagógico em escala municipal! Repare: na escola e no bairro vocês diagnosticaram o território; agora estamos diante da Câmara Municipal e da Usina Termelétrica.'
                },
                {
                    speaker: 'Prof. Gabriel',
                    spriteId: 'prof_gabriel',
                    mood: 'neutral',
                    text: 'Antes de entrar no plenário, inspecione a Subestação Elétrica e a Usina à direita. Lembre-se: cidadania científica também significa propor e cobrar políticas públicas concretas — sem ignorar contradições reais de orçamento e tarifas!'
                }
            ]
        },

        dlg_f4_podium: {
            id: 'dlg_f4_podium',
            lines: [
                {
                    speaker: 'Tribuna da Câmara Municipal',
                    spriteId: 'marcos',
                    mood: 'neutral',
                    text: 'Microfone oficial da Audiência Pública sobre Clima, Energia e Conforto Térmico. Fale com o Vereador Marcos logo abaixo para iniciar a sessão decisiva!'
                }
            ]
        },

        dlg_f4_joule: {
            id: 'dlg_f4_joule',
            lines: [
                {
                    speaker: 'Subestação Elétrica em Sobrecarga',
                    spriteId: 'prof_gabriel',
                    mood: 'tense',
                    text: 'Os transformadores zumbem a 74,6 °C com faíscas no pico do calor! O consórcio da usina quer usar esse risco de apagão para aprovar mais uma unidade termelétrica a óleo.'
                }
            ],
            onEnd: {
                openReflection: 'ref_f4_joule_second_law',
                setFlags: { f4_joule_solved: true },
                recordTravessia: { concept: 'equilibrio_radiativo', miniCase: 'mc_usina_joule' }
            }
        },

        dlg_f4_tower: {
            id: 'dlg_f4_tower',
            lines: [
                {
                    speaker: 'Torre de Transmissão Centralizada',
                    spriteId: 'prof_gabriel',
                    mood: 'neutral',
                    text: 'Cabos de longa distância aquecidos a 59 °C. Quanto mais alta a corrente elétrica puxada por ar-condicionado centralizado, maior a perda por Efeito Joule (P = R · i²).'
                }
            ]
        },

        dlg_f4_chimney: {
            id: 'dlg_f4_chimney',
            lines: [
                {
                    speaker: 'Usina Termelétrica a Óleo',
                    spriteId: 'prof_gabriel',
                    mood: 'tense',
                    text: 'Gases de exaustão a 165 °C sobem pela chaminé. Pela 2ª Lei da Termodinâmica, mais de 60% da energia do combustível queimado vira calor desperdiçado na atmosfera — além de toneladas de CO₂.'
                }
            ]
        },

        dlg_f4_clean_grid: {
            id: 'dlg_f4_clean_grid',
            lines: [
                {
                    speaker: 'Microrrede Solar & Eólica',
                    spriteId: 'elena',
                    mood: 'happy',
                    text: 'Energia solar distribuída nos telhados e turbinas eólicas operando sem combustão fóssil! A subestação saiu da zona crítica de Efeito Joule.'
                }
            ]
        },

        dlg_f4_sponge: {
            id: 'dlg_f4_sponge',
            lines: [
                {
                    speaker: 'Infraestrutura de Cidade-Esponja',
                    spriteId: 'rosa',
                    mood: 'happy',
                    text: 'Jardins de chuva permeáveis seguram enxurradas e mantêm umidade evaporativa que refresca a praça durante ondas de calor!'
                }
            ]
        },

        dlg_f4_ally_maya: {
            id: 'dlg_f4_ally_maya',
            lines: [
                {
                    speaker: 'Maya (Plateia da Câmara)',
                    spriteId: 'maya',
                    mood: 'happy',
                    text: 'Trouxe a Carta-Compromisso assinada pela turma inteira! Quando a discussão esquentar com o Vereador Marcos, o grêmio vai falar em seu apoio!'
                }
            ]
        },
        dlg_f4_ally_davi: {
            id: 'dlg_f4_ally_davi',
            lines: [
                {
                    speaker: 'Zelador Davi (Plateia)',
                    spriteId: 'davi',
                    mood: 'happy',
                    text: 'Trouxe as contas de luz da escola antes e depois do telhado branco. Quero ver alguém dizer que albedo não economiza dinheiro público!'
                }
            ]
        },
        dlg_f4_ally_rosa: {
            id: 'dlg_f4_ally_rosa',
            lines: [
                {
                    speaker: 'Enfermeira Rosa (Plateia)',
                    spriteId: 'rosa',
                    mood: 'happy',
                    text: 'Estou com os relatórios de exaustão térmica do Posto de Saúde. Saúde pública e Física Térmica caminham juntas nessa audiência!'
                }
            ]
        },
        dlg_f4_ally_jorge: {
            id: 'dlg_f4_ally_jorge',
            lines: [
                {
                    speaker: 'Seu Jorge (Plateia)',
                    spriteId: 'jorge',
                    mood: 'happy',
                    text: 'Quem diria, hein? Eu que comecei reclamando de árvore vim aqui convencer os vereadores de que sombra boa atrai cliente e salva a avenida!'
                }
            ]
        },
        dlg_f4_ally_elena: {
            id: 'dlg_f4_ally_elena',
            lines: [
                {
                    speaker: 'Dra. Elena (Plateia)',
                    spriteId: 'elena',
                    mood: 'happy',
                    text: 'Os gráficos de 35 anos do Observatório estão prontos para projeção no telão da Câmara. A ciência está do seu lado na tribuna!'
                }
            ]
        },
        dlg_f4_hostile_seats: {
            id: 'dlg_f4_hostile_seats',
            lines: [
                {
                    speaker: 'Bancada de Protesto',
                    spriteId: 'jorge',
                    mood: 'angry',
                    text: 'Vários moradores seguram cartazes contra você: "Você decidiu por cima da gente ou ignorou nossa dor lá atrás! Não vamos deixar passar seu plano sem cobrar!"'
                }
            ]
        },

        dlg_f4_marcos_boss: {
            id: 'dlg_f4_marcos_boss',
            lines: [
                {
                    speaker: 'Vereador Marcos',
                    spriteId: 'marcos',
                    mood: 'tense',
                    text: 'A sessão está aberta! Vou ser direto: a subestação está no limite do apagão. A Usina a óleo promete segurar a energia hoje sem mexer em impostos. Transição solar e Cidade-Esponja custam caro no curto prazo!'
                },
                {
                    speaker: 'Vereador Marcos',
                    spriteId: 'marcos',
                    mood: 'surprised',
                    showIfFlag: 'ally_jorge',
                    text: 'Confesso que fiquei surpreso ao ver até o Seu Jorge do comércio sentado na sua plateia... você realmente conversou com o bairro.'
                },
                {
                    speaker: 'Vereador Marcos',
                    spriteId: 'marcos',
                    mood: 'angry',
                    showIfFlag: 'f2_hardline',
                    text: 'E olhe essa galeria cheia de comerciantes protestando contra suas medidas na avenida! Você acha mesmo que tem apoio popular para aprovar mudança estrutural?'
                },
                {
                    speaker: 'Vereador Marcos',
                    spriteId: 'marcos',
                    mood: 'angry',
                    text: 'Chega de discurso bonito: vamos enfrentar o Impasse Termodinâmico — Clima, Corpo Humano, Tarifas e Orçamento frente a frente!'
                }
            ],
            choices: [
                {
                    label: 'Subir à tribuna e enfrentar o Impasse Termodinâmico!',
                    startEncounter: 'enc_f4_colosso'
                },
                {
                    label: 'Beto: Antes da votação, quero protocolar a Emenda do Orçamento Climático Participativo!',
                    onlyFor: 'beto',
                    badge: 'BETO • ROTA CÍVICA',
                    setFlags: { beto_policy_authored: true, ally_marcos: true },
                    npcStatus: { marcos: 'ally' },
                    route: 'praxis',
                    deltas: { budget: 10, cohesion: 6 },
                    startEncounter: 'enc_f4_colosso'
                },
                {
                    label: 'Vou inspecionar a Subestação e a Usina antes de abrir a audiência.',
                    reply: {
                        speaker: 'Vereador Marcos',
                        spriteId: 'marcos',
                        mood: 'neutral',
                        text: 'Vá lá ver os números da subestação. Volte aqui quando estiver pronto(a) para votar!'
                    }
                }
            ]
        },

        dlg_f4_decision: {
            id: 'dlg_f4_decision',
            lines: [
                {
                    speaker: 'Vereador Marcos',
                    spriteId: 'marcos',
                    mood: 'surprised',
                    text: 'O debate sacudiu a Câmara inteira! A subestação, o Posto de Saúde e a comunidade aguardam o voto final do Plano Municipal de Clima e Energia. Qual projeto você protocola e aprova?'
                }
            ],
            choices: [
                {
                    label: '[PACTO TERMOPRÁXIS] Lei de Transição Solar/Eólica + Cidade-Esponja + Protocolo de Ondas de Calor (-R$28B | taxação gradual fóssil)',
                    costBudget: 28,
                    route: 'praxis',
                    setFlags: { f4_solar_grid_built: true, f4_civic_proposal_filed: true, f4_boss_cleared: true },
                    recordTravessia: { concept: 'justica_climatica', miniCase: 'mc_audiencia_camara' },
                    deltas: { tempGlobal: -0.18, albedo: 0.02, co2: -18, tempBody: -0.10, reserve: 10, cohesion: 6 },
                    triggerEnding: true
                },
                {
                    label: '[BETO • EMENDA PARTICIPATIVA] Redirecionar subsídio fóssil para Microrrede Solar + Fundo Escolar (-R$14B | rota institucional)',
                    onlyFor: 'beto',
                    badge: 'BETO • LEI CLIMÁTICA',
                    costBudget: 14,
                    route: 'praxis',
                    setFlags: { f4_solar_grid_built: true, f4_civic_proposal_filed: true, beto_policy_authored: true, f4_boss_cleared: true },
                    recordTravessia: { concept: 'justica_climatica', miniCase: 'mc_audiencia_camara' },
                    deltas: { tempGlobal: -0.18, albedo: 0.02, co2: -18, tempBody: -0.10, reserve: 10, cohesion: 8 },
                    triggerEnding: true
                },
                {
                    label: '[ACORDO MISTO] Adaptação pontual (abrigos/água) sem fechar a Termelétrica a óleo (-R$10B | caixa estável, emissões continuam)',
                    costBudget: 10,
                    route: 'paliative',
                    setFlags: { f4_mixed_accord: true, f4_boss_cleared: true },
                    deltas: { tempGlobal: 0.10, co2: 12, tempBody: -0.02, reserve: 4, cohesion: 4 },
                    triggerEnding: true
                },
                {
                    label: '[CURTO PRAZO] Expandir Termelétrica a óleo + obras de concreto por receita imediata (+R$18B | alto CO₂ e calor)',
                    isHardline: true,
                    badge: 'EXPANSÃO FÓSSIL',
                    route: 'hardline',
                    setFlags: { f4_fossil_expansion: true, f4_boss_cleared: true },
                    deltas: { budget: 18, tempGlobal: 0.28, albedo: -0.02, co2: 24, tempBody: 0.22, reserve: -12, cohesion: -14 },
                    triggerEnding: true
                }
            ]
        }
    };

    const ENCOUNTERS = {
        enc_f3_nevoa: {
            id: 'enc_f3_nevoa',
            name: 'A Névoa da Desinformação',
            subtitle: 'Rádio Comunitário & Fumaça da Serra • Ao Vivo',
            spriteId: 'boss_nevoa',
            phase: 3,
            caseRef: 'Caso 3 — Balanço Radiativo e Clima',
            moment3MP: '2º MOMENTO FRACTAL • ESCALA PLANETÁRIA',
            initialStability: 12,
            initialTension: 68,
            irScanSecret: 'Leitura Espectral: CO₂ > 420 ppm absorvendo IV (~15 μm); fuligem reduzindo albedo local. Fraqueza: separar Ozônio (UV) de GEE (IV) e Tempo × Clima.',
            introText: '* Boatos sobre "camada de ozônio", "dia frio negando clima" e "teto de vidro" se misturam à fumaça da serra no microfone aberto!',
            enemyQuotes: [
                '"Fez 14 °C terça-feira! Cadê o tal do aquecimento global agora?!"',
                '"Todo mundo sabe que o calor vem do buraco na camada de ozônio!"',
                '"Se o efeito estufa é igual um carro fechado, é só abrir o vento!"',
                '"Espera... radiação UV no ozônio e infravermelho no CO₂ são coisas diferentes?"'
            ],
            arenaPattern: {
                durationSec: 7.2,
                projectileType: 'rumor',
                secondaryType: 'smoke',
                bonusType: 'albedo_shield',
                spawnRateMs: 390,
                speed: 1.9,
                hintText: 'Desvie das bolhas de boato e da fumaça! Colete escudos claros de evidência!'
            },
            actions: {
                INVESTIGAR: {
                    label: 'INVESTIGAR',
                    narrative: 'Você checa o espectrômetro do Observatório e as séries históricas de 35 anos contra as falas do rádio.',
                    defaultText: 'Dados confirmados: +1,4 °C em 35 anos de série histórica; Terra a −18 °C sem GEE e +15 °C no equilíbrio natural; CO₂ ultrapassou 420 ppm.',
                    charText: {
                        lia: 'ESPECTRO IR DE LIA! Você exibe ao vivo a banda de absorção infravermelha do CO₂ e desmascara cada boato em segundos!'
                    },
                    stabilityDelta: 18,
                    tensionDelta: -8,
                    charBonus: { lia: { stabilityDelta: 14, tensionDelta: -8 } },
                    deltas: { cohesion: 2 },
                    arenaCalmFactor: 0.85
                },
                ARGUMENTAR: {
                    label: 'ARGUMENTAR',
                    requiresReflectionId: 'ref_f3_ozone_vs_ghg',
                    successText: 'Você separou ao vivo Camada de Ozônio (UV) de Efeito Estufa (Infravermelho) e Tempo × Clima! A Névoa da Desinformação recua!',
                    failText: 'A confusão conceitual virou corte viral no rádio: "Viu? Nem eles sabem se é ozônio ou CO₂!" A Névoa engrossa na arena!',
                    stabilityDelta: 34,
                    tensionDelta: -18,
                    failStabilityDelta: 5,
                    failTensionDelta: 16,
                    setFlags: { f3_ozone_debunked: true },
                    deltas: { cohesion: 4 },
                    arenaCalmFactor: 0.72
                },
                ADAPTAR: {
                    label: 'ADAPTAR',
                    narrative: 'Você propõe no ar um plano prático de coleta rural de resíduos e proteção das nascentes para eliminar a necessidade de queimadas.',
                    defaultText: 'Ouvintes da zona rural ligam apoiando: "Se o caminhão de lixo passar aqui, ninguém precisa pôr fogo em resíduo!"',
                    charText: {
                        taina: 'PLANO PRÁTICO DE TAINÁ! Você detalha pontos de entrega voluntária e compostagem comunitária de baixo custo — o estúdio inteiro aprova!'
                    },
                    stabilityDelta: 24,
                    tensionDelta: -12,
                    charBonus: { taina: { stabilityDelta: 12, deltas: { reserve: 4 } } },
                    deltas: { reserve: 4, co2: -3 },
                    arenaCalmFactor: 0.78
                },
                DIALOGAR: {
                    label: 'DIALOGAR',
                    narrative: 'Sem ridicularizar quem acreditava nos boatos, você acolhe as dúvidas dos ouvintes e convida moradores rurais a falar no microfone.',
                    defaultText: 'O tom do rádio muda completamente: em vez de briga de ego, o programa vira um Círculo de Cultura tirando dúvidas reais da população!',
                    charText: {
                        caua: 'PALAVRA LIVRE DE CAUÃ! Os moradores reconhecem a sinceridade da escuta e passam a desmontar os boatos junto com você. Tensão cai drasticamente!'
                    },
                    stabilityDelta: 18,
                    tensionDelta: -26,
                    charBonus: { caua: { tensionDelta: -16, deltas: { cohesion: 6 } } },
                    deltas: { cohesion: 5 },
                    arenaCalmFactor: 0.74
                },
                IMPOR: {
                    label: 'CONFRONTAR',
                    narrative: 'Você ataca o locutor ao vivo chamando os ouvintes de ignorantes e exige o fechamento da rádio comunitária.',
                    defaultText: 'A briga ao vivo explode a audiência contra você! A transmissão é interrompida na marra, mas metade da serra ficou ressentida.',
                    stabilityDelta: 28,
                    tensionDelta: 24,
                    route: 'hardline',
                    deltas: { cohesion: -11 },
                    arenaCalmFactor: 1.35
                }
            },
            onStabilize: {
                text: 'A Névoa da Desinformação se dissipa! Os ouvintes compreenderam a diferença entre ozônio, efeito estufa, tempo e clima. Agora defina a ação na Serra.',
                setFlags: { f3_ozone_debunked: true, f3_stabilized_peacefully: true },
                nextDialogue: 'dlg_f3_decision'
            },
            onForce: {
                text: 'Você tirou o rádio do ar na marra sem dialogar com os ouvintes! A desinformação cessou por força de ofício, mas a zona rural organizou protesto contra você na Câmara!',
                setFlags: { f3_ozone_debunked: true, f3_hardline: true, f3_boss_cleared: true, f3_smog_persists: true },
                route: 'hardline',
                deltas: { cohesion: -16, co2: 5 }
            }
        },

        enc_f4_colosso: {
            id: 'enc_f4_colosso',
            name: 'O Impasse Termodinâmico',
            subtitle: 'Colosso do Carbono, Tarifas e Curto Prazo • Audiência Final',
            spriteId: 'boss_colosso',
            phase: 4,
            caseRef: 'Caso 4 — Território, Energia e Poder Público',
            moment3MP: '3º MOMENTO • CLÍMAX CÍVICO E TERMODINÂMICO',
            isFinalBoss: true,
            initialStability: 10,
            initialTension: 72,
            irScanSecret: 'Análise Sistêmica: Termelétrica perde >60% como calor residual (2ª Lei); cabos a 74,6 °C (Efeito Joule P=R·i²). Aliados recrutados reduzem a Tensão e fortalecem cada turno!',
            introText: '* O plenário ferve sob onda de calor recorde enquanto a Subestação faisca por Efeito Joule! O Impasse Termodinâmico testa tudo o que você construiu nas 4 fases!',
            enemyQuotes: [
                '"Ampliar a termelétrica a óleo segura o caixa hoje — o futuro a gente vê depois!"',
                '"Cada cidadão que se vire em casa! Não vamos criar lei nem mexer no orçamento!"',
                '"O calor lá fora está sobrecarregando a rede e o Posto de Saúde ao mesmo tempo!"',
                '"A ciência, a comunidade e os números estão fechando o cerco ao curto-prazismo..."'
            ],
            arenaPattern: {
                durationSec: 8.0,
                projectileType: 'joule_spark',
                secondaryType: 'ir_photon',
                bonusType: 'water_drop',
                spawnRateMs: 350,
                speed: 2.05,
                hintText: 'CLÍMAX! Desvie das faíscas Joule e fótons IV! Colete gotas azuis para proteger a homeostase!'
            },
            dynamicSetup: function (state) {
                const f = (state && state.flags) || {};
                const m = (state && state.metrics) || {};
                const allies = (state && Array.isArray(state.allies)) ? state.allies : [];
                let startStab = 10 + allies.length * 6;
                let startTens = 74 - allies.length * 6;
                let speedMult = 1.0;
                const notes = [];

                if (f.f1_hardline) { startTens += 8; speedMult += 0.08; notes.push('Protesto escolar fortalece a resistência'); }
                if (f.f2_hardline) { startTens += 10; speedMult += 0.10; notes.push('Comerciantes ressentidos pressionam a Câmara'); }
                if (f.f3_hardline) { startTens += 10; speedMult += 0.10; notes.push('Zona rural contesta punição sem coleta'); }
                if (m.tempGlobal >= 15.8) { startTens += 8; speedMult += 0.12; notes.push('Onda de calor global acoplada acelera a arena'); }
                if (m.cohesion >= 68) { startStab += 8; startTens -= 8; notes.push('Alta coesão comunitária dá força à tribuna'); }
                if (f.beto_policy_authored) { startStab += 12; startTens -= 10; notes.push('Emenda Orçamentária de Beto já protocolada'); }

                return {
                    initialStability: Math.max(5, Math.min(55, startStab)),
                    initialTension: Math.max(25, Math.min(95, startTens)),
                    arenaSpeedMult: Math.max(0.75, Math.min(1.45, speedMult)),
                    summaryNotes: notes
                };
            },
            actions: {
                INVESTIGAR: {
                    label: 'INVESTIGAR',
                    narrative: 'Você projeta no telão da Câmara o acoplamento entre 2ª Lei na Usina, Efeito Joule na rede, Ilhas de Calor e Saúde Pública.',
                    defaultText: 'Os números calaram o lobby: termelétrica desperdiça >60% como calor residual e a conta hospitalar das ondas de calor custa mais que a transição limpa!',
                    charText: {
                        lia: 'DOSSIÊ EMPÍRICO DE LIA! Você exibe o mapa térmico IR completo da escola, do bairro, da serra e da subestação (74,6 °C). O plenário fica boquiaberto!',
                        beto: 'AUDITORIA DE BETO! Você demonstra a planilha de 10 anos provando que a bandeira vermelha da usina a óleo quebra o orçamento municipal!'
                    },
                    stabilityDelta: 20,
                    tensionDelta: -10,
                    charBonus: {
                        lia: { stabilityDelta: 14, tensionDelta: -6 },
                        beto: { stabilityDelta: 14, tensionDelta: -10 }
                    },
                    deltas: { cohesion: 3 },
                    arenaCalmFactor: 0.85
                },
                ARGUMENTAR: {
                    label: 'ARGUMENTAR',
                    requiresReflectionId: 'ref_f4_civic_policy',
                    successText: 'Você conectou Termodinâmica, Justiça Climática e responsabilidade do Poder Público na tribuna! A bancada indecisa muda de lado!',
                    failText: 'Recuar na cobrança de política pública deu fôlego ao lobby da Usina: "Viu só? Deixem a lei de fora!" A arena dispara faíscas!',
                    stabilityDelta: 36,
                    tensionDelta: -20,
                    failStabilityDelta: 6,
                    failTensionDelta: 16,
                    setFlags: { f4_civic_proposal_filed: true },
                    deltas: { cohesion: 5 },
                    arenaCalmFactor: 0.70
                },
                ADAPTAR: {
                    label: 'ADAPTAR',
                    narrative: 'Você apresenta o pacote integrado de Microrrede Solar Distribuída nos telhados públicos e Jardins de Chuva (Cidade-Esponja) para aliviar rede e calor juntos.',
                    defaultText: 'A solução técnica concreta reduz a corrente de pico nos cabos da subestação e demonstra viabilidade imediata!',
                    charText: {
                        taina: 'ENGENHARIA INTEGRADA DE TAINÁ! Seu projeto modular aproveita os próprios telhados das escolas e postos para gerar energia limpa no horário de pico — custo cai 30%!'
                    },
                    stabilityDelta: 24,
                    tensionDelta: -10,
                    charBonus: { taina: { stabilityDelta: 16, deltas: { budget: 6, tempBody: -0.05 } } },
                    deltas: { tempBody: -0.05, reserve: 4 },
                    arenaCalmFactor: 0.78
                },
                DIALOGAR: {
                    label: 'DIALOGAR',
                    narrative: 'Você dá voz aos aliados na galeria — escola, posto de saúde, comércio e ciência — e propõe transição justa sem tarifas abusivas para famílias de baixa renda.',
                    defaultText: 'Os depoimentos reais da cidade emocionam o plenário e reduzem drasticamente a resistência política!',
                    charText: {
                        caua: 'COALIZÃO POPULAR DE CAUÃ! Escola, bairro e serra falam em uma só voz pela justiça climática. Vereador Marcos percebe que votar contra seria isolar-se do povo!',
                        beto: 'ARTICULAÇÃO CÍVICA DE BETO! Você negocia o cronograma de transição gradual com o Vereador Marcos garantindo previsibilidade fiscal e apoio legislativo!'
                    },
                    stabilityDelta: 18,
                    tensionDelta: -26,
                    charBonus: {
                        caua: { tensionDelta: -18, deltas: { cohesion: 8 } },
                        beto: { stabilityDelta: 10, tensionDelta: -14, deltas: { cohesion: 5 } }
                    },
                    deltas: { cohesion: 5 },
                    arenaCalmFactor: 0.74
                },
                IMPOR: {
                    label: 'CONFRONTAR',
                    narrative: 'Você ignora a negociação orçamentária e exige aprovação na marra sob ameaça de bloqueio imediato das vias.',
                    defaultText: 'O plenário entra em tumulto! A pressão assusta o lobby, mas vereadores e parte dos moradores reagem contra a falta de transparência.',
                    stabilityDelta: 26,
                    tensionDelta: 24,
                    route: 'hardline',
                    deltas: { cohesion: -12 },
                    arenaCalmFactor: 1.35
                }
            },
            onStabilize: {
                text: 'O Impasse Termodinâmico foi aberto para deliberação democrática! Chegou o momento de protocolar e votar o destino energético e climático do município.',
                setFlags: { f4_stabilized_peacefully: true },
                nextDialogue: 'dlg_f4_decision'
            },
            onForce: {
                text: 'A audiência terminou em ruptura política! Mesmo forçando a pauta na marra, ainda é preciso votar qual pacote será aprovado pela Câmara.',
                setFlags: { f4_hardline: true },
                route: 'hardline',
                nextDialogue: 'dlg_f4_decision'
            }
        }
    };

    const PROTAGONIST_EPILOGUES = {
        lia: {
            masteryTitle: 'Mapa Térmico IR do Município (Rota de Lia)',
            masteryText: 'Lia e a Dra. Elena publicaram o primeiro Mapa Térmico Infravermelho colaborativo da cidade, treinando estudantes de outras escolas a medir albedo, temperatura e balanço radiativo contra fake news.',
            defaultText: 'Lia guardou seu Termômetro Laser IR no laboratório da escola, levando no caderno a lição de que dados rigorosos transformam muito mais quando caminham junto com a escuta das pessoas.'
        },
        caua: {
            masteryTitle: 'Fórum Permanente de Justiça Climática (Rota de Cauã)',
            masteryText: 'Cauã transformou a coalizão de Maya, Davi, Rosa, Seu Jorge e Dra. Elena em um Fórum Permanente de Justiça Climática que fiscaliza escolas, bairros periféricos e o orçamento municipal o ano inteiro.',
            defaultText: 'Cauã aprendeu na prática que mobilizar o território e traduzir a Física Térmica para o cotidiano dão voz ativa a quem antes era ignorado nas decisões climáticas.'
        },
        taina: {
            masteryTitle: 'Oficina Aberta de Tecnologias Térmicas (Rota de Tainá)',
            masteryText: 'Tainá fundou a Oficina Aberta de Tecnologias Térmicas na escola, replicando telhados reflexivos, forros acessíveis, bebedouros solares e jardins de chuva por toda a rede municipal.',
            defaultText: 'Tainá comprovou que criatividade e leis da termodinâmica mudam a realidade concreta — e que cada protótipo dura muito mais quando é construído junto com quem vai usá-lo.'
        },
        beto: {
            masteryTitle: 'Lei do Orçamento Climático Participativo (Rota de Beto)',
            masteryText: 'Beto protocolou e viu sancionada a Lei do Orçamento Climático Participativo, vinculando a Carta-Compromisso da turma a metas públicas anuais de descarbonização, arborização e conforto escolar.',
            defaultText: 'Beto constatou que políticas públicas consistentes precisam tanto de responsabilidade fiscal quanto de confiança construída no chão da escola e do bairro.'
        }
    };

    const ENDINGS = {
        end_protagonista_secreto: {
            id: 'end_protagonista_secreto',
            sceneId: 'end_praxis_plena',
            badge: 'FINAL SECRETO • MAESTRIA TERMOPRÁXIS',
            title: 'Práxis Plena: O Legado do Protagonista',
            narrative: 'Você cumpriu o propósito singular do seu personagem enquanto estabilizou o Clima, protegeu a Fisiologia Humana, superou concepções alternativas e conquistou políticas públicas com forte apoio popular. Escola, bairro, serra e Câmara agora operam como uma rede viva de ciência e justiça climática.'
        },
        end_praxis_plena: {
            id: 'end_praxis_plena',
            sceneId: 'end_praxis_plena',
            badge: 'FINAL 1 • EQUILÍBRIO DINÂMICO E PRÁXIS COLETIVA',
            title: 'Equilíbrio Dinâmico e Práxis Coletiva',
            narrative: 'Por meio de diálogo, rigor em Física Térmica e coragem diante das contradições reais de custo e política, vocês aprovaram o Pacto TermoPráxis. Telhados brancos, avenidas arborizadas, coleta rural, rio recuperado e microrrede solar estabilizaram o balanço energético e a saúde coletiva.'
        },
        end_adaptacao_sem_mitigacao: {
            id: 'end_adaptacao_sem_mitigacao',
            sceneId: 'end_pacto_comunitario',
            badge: 'FINAL 2 • ADAPTAÇÃO SEM MITIGAÇÃO',
            title: 'Adaptação Sem Mitigação (Escudo Frágil)',
            narrative: 'A comunidade se mobilizou, criou sombras, hidratação e alívios imediatos que protegeram muitas vidas hoje — mas a matriz fóssil e as emissões de GEE continuam subindo. Sem atacar as causas estruturais nem aprovar transição energética na Câmara, cada verão exigirá ainda mais esforço apenas para sobreviver.'
        },
        end_tecnicismo_sem_povo: {
            id: 'end_tecnicismo_sem_povo',
            sceneId: 'end_transicao_tensa',
            badge: 'FINAL 3 • TECNICISMO SEM POVO',
            title: 'Tecnicismo Sem Povo (Transição sob Tensão)',
            narrative: 'Seus cálculos físicos funcionaram: o albedo subiu, as emissões recuaram e a temperatura estabilizou. Porém, ao impor soluções de cima para baixo sem escutar estudantes, comerciantes ou moradores rurais, a confiança social se rompeu — mostrando que ciência sem diálogo democrático corre risco constante de retrocesso.'
        },
        end_equilibrio_paliativo: {
            id: 'end_equilibrio_paliativo',
            sceneId: 'end_equilibrio_paliativo',
            badge: 'FINAL 4 • DÍVIDA TÉRMICA ADIADA',
            title: 'Alívio de Curto Prazo (Dívida Térmica Adiada)',
            narrative: 'O orçamento fechou sem sobressaltos e evitou-se atrito político imediato com medidas paliativas (ventiladores, geradores pontuais e acordos tímidos). Contudo, as ilhas de calor e a concentração de CO₂ seguem acumulando uma dívida térmica que explodirá na próxima onda de calor extrema.'
        },
        end_colapso_termico: {
            id: 'end_colapso_termico',
            sceneId: 'end_colapso_termico',
            badge: 'FINAL 5 • COLAPSO POR BIFURCAÇÃO TÉRMICA',
            title: 'Colapso por Bifurcação Térmica (Clima ↔ Corpo)',
            narrative: 'O acúmulo de emissões fósseis, perda de albedo e descaso com a hidratação empurrou os dois sistemas acoplados além do limiar de estabilidade. O planeta superaqueceu a atmosfera local, a umidade e o calor travaram a evaporação do suor (Q = m · Lᵥ) e o Posto de Saúde entrou em colapso.'
        },
        end_impasse_civico: {
            id: 'end_impasse_civico',
            sceneId: 'end_impasse_civico',
            badge: 'FINAL 6 • PARALISIA INSTITUCIONAL',
            title: 'Impasse Cívico (Insolvência ou Ruptura Social)',
            narrative: 'Antes mesmo de completar a transição energética, o esgotamento total do orçamento ou o rompimento da coesão comunitária paralisou a gestão municipal. Na governança climática, equilibrar caixa, escuta popular e Física é indispensável para tirar projetos do papel.'
        }
    };

    function hasCharacterMastery(state) {
        const f = state.flags || {};
        const charId = state.characterId || 'lia';
        const alliesCount = Array.isArray(state.allies) ? state.allies.length : 0;
        if (charId === 'lia') return !!(f.lia_ir_mastery || (f.lia_observatory_partner && (state.irScansCount || 0) >= 4));
        if (charId === 'caua') return !!(f.caua_full_coalition || alliesCount >= 4);
        if (charId === 'taina') return !!(f.taina_eco_upgrades || (f.f1_roof_white && f.f2_trees_planted && f.f4_solar_grid_built));
        if (charId === 'beto') return !!(f.beto_policy_authored && f.f4_civic_proposal_filed);
        return false;
    }

    function countCompletedTravessias(state) {
        const f = state.flags || {};
        let total = 0;
        ['travessia_albedo_complete', 'travessia_latente_complete', 'travessia_radiativo_complete', 'travessia_justica_complete'].forEach(k => {
            if (f[k]) total++;
        });
        return total;
    }

    function evaluateEnding(state) {
        const m = (state && state.metrics) || {};
        const f = (state && state.flags) || {};
        const r = (state && state.route) || { praxis: 0, paliative: 0, hardline: 0 };
        const charId = (state && state.characterId) || 'lia';
        const alliesCount = (state && Array.isArray(state.allies)) ? state.allies.length : 0;
        const travessiasDone = countCompletedTravessias(state);
        const mastery = hasCharacterMastery(state);

        let chosen = null;

        if (m.tempGlobal >= 16.4 || m.tempBody >= 37.9 || m.reserve <= 24) {
            chosen = ENDINGS.end_colapso_termico;
        } else if (m.budget <= -15 || m.cohesion <= 16) {
            chosen = ENDINGS.end_impasse_civico;
        } else if (
            f.f4_boss_cleared &&
            f.f4_civic_proposal_filed &&
            f.f4_solar_grid_built &&
            m.tempGlobal <= 15.5 &&
            m.tempBody <= 37.1 &&
            m.cohesion >= 62 &&
            alliesCount >= 3 &&
            mastery
        ) {
            const ep = PROTAGONIST_EPILOGUES[charId] || PROTAGONIST_EPILOGUES.lia;
            chosen = {
                id: 'end_protagonista_secreto',
                sceneId: 'end_praxis_plena',
                badge: ENDINGS.end_protagonista_secreto.badge,
                title: ep.masteryTitle,
                narrative: ENDINGS.end_protagonista_secreto.narrative
            };
        } else if (
            f.f4_boss_cleared &&
            f.f4_civic_proposal_filed &&
            f.f4_solar_grid_built &&
            m.tempGlobal <= 15.7 &&
            m.cohesion >= 55
        ) {
            chosen = ENDINGS.end_praxis_plena;
        } else if (
            f.f4_boss_cleared &&
            (f.f4_solar_grid_built || m.tempGlobal <= 15.6) &&
            (m.cohesion < 55 || r.hardline >= 2)
        ) {
            chosen = ENDINGS.end_tecnicismo_sem_povo;
        } else if (
            f.f4_boss_cleared &&
            (alliesCount >= 3 || m.cohesion >= 60) &&
            (!f.f4_solar_grid_built || f.f4_mixed_accord || f.f4_fossil_expansion)
        ) {
            chosen = ENDINGS.end_adaptacao_sem_mitigacao;
        } else {
            chosen = ENDINGS.end_equilibrio_paliativo;
        }

        const charEpObj = PROTAGONIST_EPILOGUES[charId] || PROTAGONIST_EPILOGUES.lia;
        const charEpilogueText = mastery ? charEpObj.masteryText : charEpObj.defaultText;

        let routeLabel = 'Equilibrada / Investigativa';
        if (r.praxis >= r.paliative && r.praxis >= r.hardline && r.praxis > 0) {
            routeLabel = 'Dialógica & Estrutural (Práxis)';
        } else if (r.hardline >= r.paliative && r.hardline > 0) {
            routeLabel = 'Impositiva / Curto-Prazista';
        } else if (r.paliative > 0) {
            routeLabel = 'Paliativa / Pragmática';
        }

        return {
            id: chosen.id,
            sceneId: chosen.sceneId,
            badge: chosen.badge,
            title: chosen.title,
            narrative: chosen.narrative,
            charEpilogue: charEpilogueText,
            charMasteryAchieved: mastery,
            travessiasCompleted: travessiasDone,
            routeLabel: routeLabel
        };
    }

    function getAlly(id) {
        return ALLIES[id] || null;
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

    global.RPG_STORY_2 = {
        PHASES: PHASES,
        ALLIES: ALLIES,
        GLOSSARY: GLOSSARY,
        DIALOGUES: DIALOGUES,
        REFLECTIONS: REFLECTIONS,
        ENCOUNTERS: ENCOUNTERS,
        ENDINGS: ENDINGS,
        getAlly: getAlly,
        getDialogue: getDialogue,
        getReflection: getReflection,
        getEncounter: getEncounter,
        evaluateEnding: evaluateEnding
    };
})(window);
