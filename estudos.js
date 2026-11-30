const STUDY_MODULES = [{
                id: 'mod1',
                badge: 'Módulo 01',
                title: 'Fundamento Constitucional e Evolução das Teorias da Ação',
                subtitle: 'Inafastabilidade da jurisdição, monopólio estatal e o desprendimento do direito material.',
                summary: 'A proibição da autotutela (vingança privada) transfere ao Estado o dever de pacificar os conflitos sociais. O direito de ação constitui direito público subjetivo de provocar a jurisdição: é público por ser exercido perante o Estado, subjetivo por constituir posição jurídica do sujeito, autônomo em relação ao direito material e abstrato quanto ao resultado de mérito.',
                legalDevices: [
                    'CF/88, Art. 5º, XXXV: A lei não excluirá da apreciação do Poder Judiciário lesão ou ameaça a direito (Princípio da Inafastabilidade da Jurisdição).',
                    'CPC/2015, Art. 3º: Não se excluirá da apreciação jurisdicional ameaça ou lesão a direito (§ 1º permite arbitragem; §§ 2º e 3º estimulam solução consensual).',
                    'CPC/2015, Art. 2º: Princípio da Inércia — o processo começa por iniciativa da parte e se desenvolve por impulso oficial, salvo exceções legais.'
                ],
                comparisonTable: {
                    headers: ['Teoria', 'Expoente(s)', 'Concepção sobre o Direito de Ação'],
                    rows: [
                        ['Teoria Imanentista (Civilista)', 'Savigny',
                            'A ação é o próprio direito material em movimento quando violado. Não há autonomia processual.'
                        ],
                        ['Teoria Concreta', 'Wach',
                            'A ação é autônoma em relação ao direito material, mas só existe para quem tem razão (direito a uma tutela favorável).'
                        ],
                        ['Teoria Abstrata', 'Degenkolb e Plósz',
                            'A ação é um direito autônomo de provocar o Judiciário, existindo mesmo para quem não tem razão no mérito.'
                        ],
                        ['Teoria Eclética', 'Enrico Tullio Liebman',
                            'A ação é autônoma, mas o direito a um pronunciamento de mérito depende do preenchimento de requisitos básicos (filtros das condições da ação).'
                        ]
                    ]
                },
                keyPoints: [
                    'As teorias da ação explicam a relação entre ação, direito material e tutela jurisdicional (não confundir com as fases históricas do Direito Processual).',
                    'Exceções à regra da proibição da autotutela são admitidas expressamente pelo ordenamento.',
                    'Exemplo prático: Ana pode acionar o Judiciário para cobrar dívida; se o juiz concluir que o pagamento já ocorreu, a derrota no mérito confirma a autonomia do direito de ação.'
                ],
                keywords: ['Autotutela', 'Inafastabilidade (Art. 5º, XXXV)', 'Inércia (Art. 2º)', 'Savigny', 'Wach',
                    'Degenkolb/Plósz', 'Liebman (Eclética)'
                ]
            },
            {
                id: 'mod2',
                badge: 'Módulo 02',
                title: 'Condições da Ação, CPC/2015 e Teoria da Asserção',
                subtitle: 'Deslocamento da possibilidade jurídica do pedido e análise In Statu Assertionis.',
                summary: 'Sob a influência da Teoria Eclética de Liebman, o ordenamento estabelece filtros para o julgamento de mérito. A grande virada do CPC/2015 (Art. 17) foi reduzir as condições da ação de três para duas: Legitimidade e Interesse de Agir. A possibilidade jurídica do pedido, antes prevista no art. 267, VI do CPC/1973, foi deslocada para o mérito.',
                legalDevices: [
                    'CPC/2015, Art. 17: Para postular em juízo é necessário ter interesse e legitimidade.',
                    'CPC/2015, Art. 330, II e III: Indeferimento da petição inicial por falta manifesta de legitimidade ou interesse.',
                    'CPC/2015, Art. 485, VI e § 3º: Ausência de legitimidade ou interesse gera carência da ação (sentença terminativa, sem mérito), cognoscível de ofício até o trânsito em julgado, respeitado o contraditório (Art. 10).',
                    'CPC/2015, Art. 486, §§ 1º e 2º: A repropositura após extinção pelo inciso VI exige a correção do vício e prova do pagamento/depósito de custas e honorários.'
                ],
                comparisonTable: {
                    headers: ['Critério', 'CPC/1973 (Art. 267, VI)', 'CPC/2015 (Arts. 17 e 485, VI)'],
                    rows: [
                        ['Condições da Ação',
                            '1. Legitimidade; 2. Interesse; 3. Possibilidade Jurídica do Pedido.',
                            '1. Legitimidade; 2. Interesse de Agir (apenas duas).'
                        ],
                        ['Impossibilidade Jurídica',
                            'Gerava carência de ação (extinção sem resolução de mérito).',
                            'Aspecto do mérito (STJ, REsp 1.757.123/SP) -> Improcedência do pedido (Art. 487, I), formando coisa julgada material.'
                        ],
                        ['Improcedência Liminar', 'Não se confundia com carência.',
                            'Exige as hipóteses próprias do Art. 332 do CPC/2015 e causa que dispense instrução probatória.'
                        ]
                    ]
                },
                keyPoints: [
                    'Teoria da Asserção (In Statu Assertionis — adotada pelo STJ, REsp 1.561.498/RJ): legitimidade e interesse são aferidos abstratamente ("scanner de superfície") à luz das afirmações da petição inicial, tomadas como verdadeiras em tese.',
                    'Se a falha é evidente na narrativa inicial (fase postulatória) -> Extinção SEM mérito (Carência da Ação, Art. 485, VI).',
                    'Se a falha só é descoberta após instrução probatória (análise profunda) -> Extinção COM mérito (Improcedência, Art. 487, I).',
                    'Quando o vício processual for corrigível, o juiz deve oportunizar sua correção antes de extinguir (Art. 317).'
                ],
                keywords: ['Art. 17 CPC', 'Possibilidade Jurídica -> Mérito', 'Teoria da Asserção',
                    'In Statu Assertionis', 'Carência da Ação', 'Art. 485, VI', 'Art. 486, § 1º'
                ]
            },
            {
                id: 'mod3',
                badge: 'Módulo 03',
                title: 'Legitimidade e Interesse de Agir em Detalhes',
                subtitle: 'Pertinência subjetiva (ordinária x extraordinária) e o binômio/trinômio do interesse processual.',
                summary: 'A legitimidade define a pertinência subjetiva da demanda: verifica-se quem pode formular o pedido (polo ativo) e contra quem ele pode ser formulado (polo passivo). Já o interesse de agir exige que a tutela jurisdicional seja necessária e útil, manejada pela via processual adequada.',
                legalDevices: [
                    'CPC/2015, Art. 18: Ninguém poderá pleitear direito alheio em nome próprio, salvo quando autorizado pelo ordenamento jurídico.',
                    'CPC/2015, Art. 18, Parágrafo Único: Havendo substituição processual, o substituído poderá intervir como assistente litisconsorcial.',
                    'CF/88, Art. 8º, III: Autorização constitucional para sindicato atuar em defesa dos direitos da categoria (substituição processual).',
                    'CPC/2015, Arts. 71 e 103: Representação legal (ex: pais representando criança) e representação técnica (advogado).'
                ],
                comparisonTable: {
                    headers: ['Modalidade', 'Quem Atua e em Nome de Quem', 'Exemplo dos Materiais'],
                    rows: [
                        ['Legitimação Ordinária',
                            'A parte atua em nome próprio defendendo direito material próprio.',
                            'Credora (Mariana) cobra dívida própria contra o devedor (Carlos).'
                        ],
                        ['Legitimação Extraordinária (Substituição)',
                            'A parte atua em nome próprio defendendo direito material de terceiros, com autorização do ordenamento.',
                            'Sindicato ou Ministério Público defendendo direitos de terceiros.'
                        ],
                        ['Representação (Legal/Técnica)',
                            'O representante age em nome do representado (que é a verdadeira parte). Não é substituição.',
                            'Responsável legal representando menor (Art. 71) ou advogado (Art. 103).'
                        ]
                    ]
                },
                keyPoints: [
                    'Interesse de Agir = Necessidade (provocação do Estado para resolver o conflito) + Utilidade (vantagem fática/resultado prático) + Adequação (instrumento processual correto para a crise jurídica, ex: Ação de Cobrança vs. Mandado de Segurança).',
                    'A simples disponibilidade de negociação extrajudicial não elimina o interesse processual: como regra geral, não se exige esgotamento da via extrajudicial para acessar o Judiciário.',
                    'Caso João, Antônio e Pedro: João cobra em nome próprio dívida que Antônio tem exclusivamente com Pedro sem autorização legal -> Ilegitimidade ativa manifesta (Art. 485, VI).'
                ],
                keywords: ['Pertinência Subjetiva', 'Art. 18 CPC', 'Substituição Processual',
                    'Assistente Litisconsorcial', 'Representação', 'Necessidade', 'Utilidade', 'Adequação'
                ]
            },
            {
                id: 'mod4',
                badge: 'Módulo 04',
                title: 'Elementos da Demanda (Tria Eadem) e Limites da Decisão',
                subtitle: 'Partes, Causa de Pedir (Teoria da Substanciação), Pedido e Princípio da Congruência.',
                summary: 'Os três elementos identificadores da ação (Tria Eadem) formam o código genético de cada demanda: Partes, Causa de Pedir e Pedido (Art. 337, § 2º). Eles delimitam o objeto do processo e vinculam a atuação jurisdicional.',
                legalDevices: [
                    'CPC/2015, Art. 319, III: Exigência dos fatos e fundamentos jurídicos do pedido na inicial (Teoria da Substanciação).',
                    'CPC/2015, Arts. 141 e 492: Princípio da Congruência (Adstrição) — o juiz decidirá o mérito nos limites propostos pelas partes.',
                    'CPC/2015, Art. 322, § 1º: Compreendem-se no principal os juros legais, a correção monetária e as verbas de sucumbência.',
                    'CPC/2015, Arts. 321 e 330, § 1º, I: Emenda da inicial e inépcia por falta de pedido ou causa de pedir.'
                ],
                comparisonTable: {
                    headers: ['Elemento / Instituto', 'Subdivisão / Regra',
                        'Aplicação Prática (Acidente / Cobrança)'
                    ],
                    rows: [
                        ['Partes',
                            'Polo Ativo (Autor) e Polo Passivo (Réu). Não confundir parte material (titular) com formal (representante).',
                            'Vítima (autora) e motorista causador (réu). Juiz e advogado não são partes.'
                        ],
                        ['Causa de Pedir (Substanciação)',
                            'Remota (Fato jurídico) + Próxima (Fundamento jurídico). Erro no artigo de lei não gera inépcia (iura novit curia).',
                            'Remota: colisão de trânsito / empréstimo vencido. Próxima: dever de indenizar (Art. 186 CC) / restituir (Arts. 389 e 586 CC).'
                        ],
                        ['Pedido', 'Imediato (Provimento jurisdicional) + Mediato (Bem da vida pretendido).',
                            'Imediato: condenação do réu. Mediato: pagamento de R$ 8 mil ou R$ 15 mil.'
                        ],
                        ['Vícios de Congruência',
                            'Ultra petita (além do pedido), Extra petita (diferente do pedido) e Citra/Infra petita (omissão sobre pedido).',
                            'Procedência parcial fundamentada não é citra petita; juros e correção são pedidos implícitos (Art. 322, § 1º).'
                        ]
                    ]
                },
                keyPoints: [
                    'O Brasil adota a Teoria da Substanciação: exige narrativa da situação fática (causa remota) e da consequência jurídica (causa próxima). A ausência do fato gera inépcia, mas a qualificação jurídica equivocada pode ser corrigida pelo juiz (iura novit curia), observado o contraditório.',
                    'Sentença ultra, extra ou citra petita viola a arquitetura processual dos arts. 141 e 492.'
                ],
                keywords: ['Tria Eadem', 'Partes', 'Causa Remota', 'Causa Próxima', 'Substanciação',
                    'Iura Novit Curia', 'Pedido Imediato', 'Pedido Mediato', 'Congruência',
                    'Ultra/Extra/Citra Petita'
                ]
            },
            {
                id: 'mod5',
                badge: 'Módulo 05',
                title: 'Diagnóstico Processual e Efeitos das Decisões (Mérito x Sem Mérito)',
                subtitle: 'Litispendência, Coisa Julgada, Conexão, Continência e Sentenças Terminativas vs. Definitivas.',
                summary: 'A comparação entre os elementos de duas ações define o fenômeno processual incidente. Além disso, o desfecho do processo distingue-se entre sentença terminativa (Art. 485) e sentença definitiva de mérito (Art. 487).',
                legalDevices: [
                    'CPC/2015, Art. 337, §§ 1º a 4º e Art. 485, V: Litispendência e Coisa Julgada acarretam extinção sem resolução de mérito.',
                    'CPC/2015, Art. 55 e §§ 1º e 3º: Conexão (comunhão de pedido ou causa de pedir) -> reunião dos processos, salvo se um já foi sentenciado; § 3º admite reunião por risco de decisões conflitantes mesmo sem conexão.',
                    'CPC/2015, Arts. 56 e 57: Continência (mesmas partes e causa de pedir, mas o pedido de uma abrange o das outras).',
                    'CPC/2015, Arts. 485, 486, 487 e 502: Sentença terminativa (sem mérito, sem coisa julgada material) vs. Sentença definitiva (com mérito, apta à coisa julgada material).'
                ],
                comparisonTable: {
                    headers: ['Fenômeno Processual', 'Requisitos de Identidade',
                        'Consequência Jurídica no CPC/2015'],
                    rows: [
                        ['Litispendência',
                            'Tríplice identidade (Partes, Causa e Pedido iguais) + 1ª ação em curso.',
                            'Extinção da ação repetida SEM resolução de mérito (Art. 485, V).'
                        ],
                        ['Coisa Julgada',
                            'Tríplice identidade + decisão de mérito anterior transitada em julgado.',
                            'Extinção da nova ação SEM resolução de mérito (Art. 485, V).'
                        ],
                        ['Conexão (Art. 55)', 'Pedido OU causa de pedir em comum (basta 1 elemento em comum).',
                            'Reunião para julgamento conjunto, salvo se um processo já foi sentenciado (§ 1º).'
                        ],
                        ['Continência (Arts. 56-57)',
                            'Mesmas partes + mesma causa de pedir + pedido mais amplo abrange o menor.',
                            'Se a ação mais ampla veio antes -> extingue a contida sem mérito. Se a menor veio antes -> reúne ambas.'
                        ]
                    ]
                },
                keyPoints: [
                    'Atenção à pegadinha: o slide resume conexão como "dois elementos iguais", mas o material técnico esclarece que basta a comunhão do pedido OU da causa de pedir (Art. 55).',
                    'Sentença Terminativa (Art. 485): extingue sem mérito (ex: carência de ação, litispendência, coisa julgada). Não forma coisa julgada material; permite repropositura se sanado o vício (Art. 486).',
                    'Sentença Definitiva (Art. 487): resolve o mérito (acolhimento/rejeição do pedido, prescrição/decadência, homologação de transação/renúncia/reconhecimento). Após trânsito em julgado, forma coisa julgada material (Art. 502).'
                ],
                keywords: ['Litispendência', 'Coisa Julgada', 'Conexão (Art. 55)', 'Continência (Arts. 56-57)',
                    'Sentença Terminativa (Art. 485)', 'Resolução de Mérito (Art. 487)',
                    'Repropositura (Art. 486)'
                ]
            }
        ];

        /**
         * =========================================================================
         * 2. BANCO DE 60 QUESTÕES INÉDITAS (20 FÁCEIS, 20 MÉDIAS, 20 DIFÍCEIS)
         * Estrutura rigorosa com IDs internos permanentes (ALT_001 a ALT_004),
         * sem dependência de letras fixas para o gabarito.
         * =========================================================================
         */

        function renderStudyModule(currentMod) {
            return `
          <article class="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 sm:p-8 shadow-sm space-y-6 fade-in">
            <div class="border-b border-slate-200 dark:border-slate-800 pb-5">
              <span class="inline-block px-3 py-1 rounded-full text-xs font-bold bg-brand-50 dark:bg-brand-950 text-brand-700 dark:text-brand-300 border border-brand-200 dark:border-brand-800 mb-2">
                ${currentMod.badge}
              </span>
              <h3 class="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white">${currentMod.title}</h3>
              <p class="text-sm text-slate-500 dark:text-slate-400 mt-1">${currentMod.subtitle}</p>
            </div>

            <!-- Conceito e Síntese -->
            <div>
              <h4 class="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2 flex items-center gap-2">
                <i class="fa-solid fa-align-left text-brand-500"></i>
                <span>Síntese Conceitual</span>
              </h4>
              <p class="text-sm sm:text-base text-slate-700 dark:text-slate-200 leading-relaxed bg-slate-50 dark:bg-slate-800/60 p-4 rounded-xl border border-slate-200/80 dark:border-slate-700/80">
                ${currentMod.summary}
              </p>
            </div>

            <!-- Dispositivos Legais -->
            <div>
              <h4 class="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3 flex items-center gap-2">
                <i class="fa-solid fa-gavel text-indigo-500"></i>
                <span>Dispositivos Constitucionais e Legais Fundamentais</span>
              </h4>
              <ul class="space-y-2">
                ${currentMod.legalDevices.map(dev => `
                  <li class="flex items-start gap-3 text-sm text-slate-700 dark:text-slate-200 bg-indigo-50/50 dark:bg-indigo-950/30 p-3.5 rounded-xl border border-indigo-100 dark:border-indigo-900/50">
                    <i class="fa-solid fa-scale-balanced text-indigo-600 dark:text-indigo-400 mt-0.5 shrink-0"></i>
                    <span>${dev}</span>
                  </li>
                `).join('')}
              </ul>
            </div>

            <!-- Quadro Comparativo -->
            <div>
              <h4 class="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3 flex items-center gap-2">
                <i class="fa-solid fa-table-columns text-emerald-500"></i>
                <span>Quadro Comparativo e Classificações</span>
              </h4>
              <div class="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
                <table class="w-full text-left border-collapse text-sm">
                  <thead>
                    <tr class="bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-100">
                      ${currentMod.comparisonTable.headers.map(h => `<th class="p-3.5 font-bold text-xs uppercase tracking-wider border-b border-slate-200 dark:border-slate-700">${h}</th>`).join('')}
                    </tr>
                  </thead>
                  <tbody class="divide-y divide-slate-200 dark:divide-slate-800">
                    ${currentMod.comparisonTable.rows.map(row => `
                      <tr class="hover:bg-slate-50 dark:hover:bg-slate-800/40">
                        ${row.map((cell, cIdx) => `<td class="p-3.5 align-top ${cIdx === 0 ? 'font-bold text-slate-900 dark:text-white' : 'text-slate-600 dark:text-slate-300'}">${cell}</td>`).join('')}
                      </tr>
                    `).join('')}
                  </tbody>
                </table>
              </div>
            </div>

            <!-- Pontos Importantes de Prova -->
            <div>
              <h4 class="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3 flex items-center gap-2">
                <i class="fa-solid fa-star text-amber-500"></i>
                <span>Pontos Importantes & Atenção para Provas</span>
              </h4>
              <div class="grid grid-cols-1 gap-2.5">
                ${currentMod.keyPoints.map(pt => `
                  <div class="flex items-start gap-3 p-3.5 rounded-xl bg-amber-50/60 dark:bg-amber-950/20 border border-amber-200/70 dark:border-amber-900/50 text-sm text-slate-700 dark:text-slate-200">
                    <i class="fa-solid fa-lightbulb text-amber-500 mt-0.5 shrink-0"></i>
                    <span>${pt}</span>
                  </div>
                `).join('')}
              </div>
            </div>

            <!-- Palavras-Chave (Revisão Rápida) -->
            <div class="pt-2 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center gap-2">
              <span class="text-xs font-bold text-slate-500 mr-1"><i class="fa-solid fa-tags mr-1"></i>Palavras-chave:</span>
              ${currentMod.keywords.map(kw => `
                <span class="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-xs font-semibold">
                  ${kw}
                </span>
              `).join('')}
            </div>
          </article>
      `;
        }

        function renderEstudosView() {
            return `
              <div class="space-y-6">
                <div class="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div>
                    <span class="text-xs font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">Material Base Exclusivo</span>
                    <h2 class="text-2xl font-extrabold text-slate-900 dark:text-white mt-1">Área de Estudos & Resumos Estruturados</h2>
                    <p class="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mt-1">
                      Conteúdo consolidado a partir de <em>Dir.Acao.TGP.pdf</em> e <em>TGP 2 - Material de Estudo TGP Direito de Acao.pdf</em>.
                    </p>
                  </div>
                  <a href="index.html" class="px-5 py-3 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-xs font-bold uppercase tracking-wider shadow-sm transition-colors flex items-center gap-2 self-start md:self-auto">
                    <span>Ir para o Simulado</span>
                    <i class="fa-solid fa-arrow-right"></i>
                  </a>
                </div>

                <nav class="flex flex-wrap gap-2" aria-label="Navegação entre módulos">
                  ${STUDY_MODULES.map(mod => `
                    <a href="#${mod.id}" class="px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 text-xs font-bold hover:border-brand-400 transition-colors">
                      ${mod.badge}
                    </a>
                  `).join('')}
                </nav>

                ${STUDY_MODULES.map(mod => `
                  <section id="${mod.id}" class="scroll-mt-24">
                    ${renderStudyModule(mod)}
                  </section>
                `).join('')}
              </div>
            `;
        }

        /**
         * -------------------------------------------------------------------------
         * VIEW 3: ÁREA DE SIMULADOS (NÍVEIS FÁCIL, MÉDIO E DIFÍCIL)
         * -------------------------------------------------------------------------
         */

document.addEventListener('DOMContentLoaded', () => { renderEstudosViewInPage(); });

function renderEstudosViewInPage() {
            document.getElementById('viewContainer').innerHTML = renderEstudosView();
        }
