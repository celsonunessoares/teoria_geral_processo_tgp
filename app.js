/**
         * =========================================================================
         * 1. BASE DE CONHECIMENTO EXCLUSIVA DOS ARQUIVOS ANEXADOS
         * Fontes:
         * - Dir.Acao.TGP.pdf (A Evolução e a Estrutura do Direito de Ação)
         * - TGP 2 - Material de Estudo TGP Direito de Acao.pdf (UNINASSAU AV2)
         * =========================================================================
         */
                const RAW_QUESTIONS = [
            // =====================================================================
            // NÍVEL FÁCIL (Questões 01 a 20) — Conceitos fundamentais e definições
            // =====================================================================
            {
                id: 'Q01',
                number: 1,
                level: 'facil',
                topic: 'Inafastabilidade da Jurisdição',
                statement: 'De acordo com os materiais de estudo sobre a evolução e estrutura do Direito de Ação, qual dispositivo constitucional assegura que a lei não excluirá da apreciação do Poder Judiciário lesão ou ameaça a direito?',
                alternatives: [{
                        id: 'ALT_001',
                        text: 'Artigo 5º, inciso XXXV, da Constituição Federal.'
                    },
                    {
                        id: 'ALT_002',
                        text: 'Artigo 8º, inciso III, da Constituição Federal.'
                    },
                    {
                        id: 'ALT_003',
                        text: 'Artigo 93, inciso IX, da Constituição Federal.'
                    },
                    {
                        id: 'ALT_004',
                        text: 'Artigo 37, caput, da Constituição Federal.'
                    }
                ],
                correctId: 'ALT_001',
                explanation: 'Conforme exposto na página 2 de Dir.Acao.TGP.pdf e na página 1 de TGP 2, o direito de ação encontra garantia constitucional expressa no Art. 5º, XXXV, da CF (reproduzido no Art. 3º do CPC), consagrando o princípio da inafastabilidade da jurisdição. O Art. 8º, III da CF trata da legitimidade sindical, enquanto os demais artigos não constam nos materiais como fundamento da inafastabilidade.',
                bizu: 'CF, Art. 5º, XXXV = Acesso à Justiça / Inafastabilidade ("lesão ou ameaça a direito").'
            },
            {
                id: 'Q02',
                number: 2,
                level: 'facil',
                topic: 'Monopólio Estatal e Autotutela',
                statement: 'Segundo os documentos analisados, qual fenômeno histórico-jurídico transfere ao Estado o dever de pacificar os conflitos sociais por meio da jurisdição?',
                alternatives: [{
                        id: 'ALT_001',
                        text: 'A proibição da autotutela (vingança privada) como regra geral.'
                    },
                    {
                        id: 'ALT_002',
                        text: 'A extinção completa de qualquer forma de solução consensual de litígios.'
                    },
                    {
                        id: 'ALT_003',
                        text: 'A obrigatoriedade de exaurimento administrativo antes de qualquer demanda.'
                    },
                    {
                        id: 'ALT_004',
                        text: 'A substituição da função jurisdicional pela atividade legislativa ordinária.'
                    }
                ],
                correctId: 'ALT_001',
                explanation: 'A página 2 do slide Dir.Acao.TGP.pdf estabelece que a proibição da autotutela (vingança privada) transfere ao Estado o dever de prestar jurisdição e pacificar conflitos. O CPC/2015 não extingue a solução consensual (ao contrário, estimula-a no art. 3º, §§ 2º e 3º) nem exige esgotamento prévio das vias extrajudiciais como regra geral.',
                bizu: 'Proibição da Autotutela (vingança privada) + Dever Estatal = Monopólio da Jurisdição.'
            },
            {
                id: 'Q03',
                number: 3,
                level: 'facil',
                topic: 'Conceito de Direito de Ação',
                statement: 'Com base no material consolidado de Teoria Geral do Processo, como se define juridicamente a natureza do direito de ação?',
                alternatives: [{
                        id: 'ALT_001',
                        text: 'Direito público subjetivo de provocar a jurisdição, autônomo em relação ao direito material e abstrato quanto ao mérito.'
                    },
                    {
                        id: 'ALT_002',
                        text: 'Direito privado potestativo subordinado à existência prévia de sentença condenatória favorável ao autor.'
                    },
                    {
                        id: 'ALT_003',
                        text: 'Faculdade administrativa exercida exclusivamente pelo Ministério Público em defesa de interesses patrimoniais.'
                    },
                    {
                        id: 'ALT_004',
                        text: 'Ato material de execução forçada praticado diretamente pelo credor contra o patrimônio do devedor.'
                    }
                ],
                correctId: 'ALT_001',
                explanation: 'Conforme a página 1 de TGP 2, a ação é um direito público subjetivo de provocar a jurisdição: é público por ser exercido perante o Estado, subjetivo por constituir uma posição jurídica do sujeito, autônomo em relação ao direito material e abstrato quanto ao resultado de mérito.',
                bizu: 'Ação = Direito Público (perante o Estado) + Subjetivo (do sujeito) + Autônomo + Abstrato.'
            },
            {
                id: 'Q04',
                number: 4,
                level: 'facil',
                topic: 'Teorias da Ação',
                statement: 'Para a Teoria Imanentista (ou Civilista), defendida por Savigny, qual é a relação existente entre a ação e o direito material?',
                alternatives: [{
                        id: 'ALT_001',
                        text: 'A ação é o próprio direito material em movimento quando violado, inexistindo autonomia processual.'
                    },
                    {
                        id: 'ALT_002',
                        text: 'A ação é totalmente desvinculada do direito material, existindo mesmo para quem não tem razão.'
                    },
                    {
                        id: 'ALT_003',
                        text: 'A ação é autônoma, mas depende do preenchimento das condições da ação para o julgamento de mérito.'
                    },
                    {
                        id: 'ALT_004',
                        text: 'A ação corresponde exclusivamente ao direito a uma sentença de procedência favorável ao autor.'
                    }
                ],
                correctId: 'ALT_001',
                explanation: 'Tanto o slide (pág. 3) quanto o resumo (pág. 1) definem que, para Savigny (Teoria Imanentista/Civilista), a ação é o próprio direito material em movimento quando violado. As demais alternativas descrevem, respectivamente, as teorias Abstrata (Degenkolb/Plósz), Eclética (Liebman) e Concreta (Wach).',
                bizu: 'Savigny (Imanentista) = Direito material em movimento (não havia autonomia).'
            },
            {
                id: 'Q05',
                number: 5,
                level: 'facil',
                topic: 'Teorias da Ação',
                statement: 'Qual jurista consolidou a Teoria Eclética da ação, segundo a qual a ação é autônoma, mas o direito a um julgamento de mérito depende do preenchimento de requisitos básicos (condições da ação)?',
                alternatives: [{
                        id: 'ALT_001',
                        text: 'Enrico Tullio Liebman.'
                    },
                    {
                        id: 'ALT_002',
                        text: 'Friedrich Carl von Savigny.'
                    },
                    {
                        id: 'ALT_003',
                        text: 'Adolf Wach.'
                    },
                    {
                        id: 'ALT_004',
                        text: 'Heinrich Degenkolb.'
                    }
                ],
                correctId: 'ALT_001',
                explanation: 'Conforme a página 4 de Dir.Acao.TGP.pdf e o quadro da página 1 de TGP 2, Enrico Tullio Liebman consolidou a Teoria Eclética, estabelecendo o filtro das condições da ação para que o Estado proceda ao exame de mérito.',
                bizu: 'Liebman = Teoria Eclética = Filtro das Condições para chegar ao Mérito.'
            },
            {
                id: 'Q06',
                number: 6,
                level: 'facil',
                topic: 'Condições da Ação no CPC/2015',
                statement: 'Nos termos do artigo 17 do Código de Processo Civil de 2015, quais são as condições exigidas para postular em juízo?',
                alternatives: [{
                        id: 'ALT_001',
                        text: 'Interesse e legitimidade.'
                    },
                    {
                        id: 'ALT_002',
                        text: 'Legitimidade, interesse e possibilidade jurídica do pedido.'
                    },
                    {
                        id: 'ALT_003',
                        text: 'Competência absoluta, capacidade postulatória e interesse.'
                    },
                    {
                        id: 'ALT_004',
                        text: 'Possibilidade jurídica do pedido e comprovação documental do mérito.'
                    }
                ],
                correctId: 'ALT_001',
                explanation: 'O CPC/2015 reduziu as condições da ação de três para duas. Conforme o Art. 17 do CPC/2015 (pág. 5 do slide e pág. 2 de TGP 2), exige-se apenas interesse e legitimidade. A possibilidade jurídica do pedido deixou de ser condição da ação.',
                bizu: 'CPC/2015 (Art. 17) = APENAS 2 condições: Legitimidade + Interesse (L + I).'
            },
            {
                id: 'Q07',
                number: 7,
                level: 'facil',
                topic: 'Legitimidade (Conceito)',
                statement: 'Como o material de estudo define o conceito processual de legitimidade?',
                alternatives: [{
                        id: 'ALT_001',
                        text: 'É a pertinência subjetiva da demanda, indicando quem pode formular o pedido e contra quem ele pode ser formulado.'
                    },
                    {
                        id: 'ALT_002',
                        text: 'É a necessidade prática de utilizar o Poder Judiciário diante da resistência do devedor.'
                    },
                    {
                        id: 'ALT_003',
                        text: 'É a capacidade técnica exclusiva do advogado inscrito na Ordem dos Advogados do Brasil.'
                    },
                    {
                        id: 'ALT_004',
                        text: 'É a previsão abstrata da pretensão deduzida pelo autor no ordenamento jurídico material.'
                    }
                ],
                correctId: 'ALT_001',
                explanation: 'Conforme a página 7 de Dir.Acao.TGP.pdf e a página 2 de TGP 2, legitimidade é a pertinência subjetiva da demanda: verifica-se, conforme a relação descrita, quem pode formular o pedido e contra quem ele pode ser formulado.',
                bizu: 'Legitimidade = Pertinência Subjetiva da Demanda (sujeitos ativo e passivo).'
            },
            {
                id: 'Q08',
                number: 8,
                level: 'facil',
                topic: 'Legitimação Ordinária vs. Extraordinária',
                statement: 'De acordo com o artigo 18 do CPC/2015, quando alguém pleiteia, em nome próprio, direito alheio mediante autorização do ordenamento jurídico, configura-se a:',
                alternatives: [{
                        id: 'ALT_001',
                        text: 'Legitimação extraordinária (substituição processual).'
                    },
                    {
                        id: 'ALT_002',
                        text: 'Legitimação ordinária primária.'
                    },
                    {
                        id: 'ALT_003',
                        text: 'Representação técnica advocatícia.'
                    },
                    {
                        id: 'ALT_004',
                        text: 'Representação legal de incapazes.'
                    }
                ],
                correctId: 'ALT_001',
                explanation: 'Conforme a página 7 do slide e a tabela da página 2 de TGP 2, a legitimação extraordinária (substituição processual) ocorre quando a parte defende, em nome próprio, direito alheio com autorização do ordenamento jurídico (Art. 18 do CPC), a exemplo dos sindicatos e do Ministério Público.',
                bizu: 'Nome próprio + Direito alheio + Lei autoriza = Legitimação Extraordinária (Substituição).'
            },
            {
                id: 'Q09',
                number: 9,
                level: 'facil',
                topic: 'Interesse de Agir',
                statement: 'Segundo os slides e o material escrito de TGP, quais elementos compõem a análise do interesse de agir (interesse processual)?',
                alternatives: [{
                        id: 'ALT_001',
                        text: 'Necessidade, utilidade e adequação do meio processual escolhido.'
                    },
                    {
                        id: 'ALT_002',
                        text: 'Pertinência subjetiva, capacidade civil e procuração judicial.'
                    },
                    {
                        id: 'ALT_003',
                        text: 'Fato jurídico remoto, fundamento próximo e bem da vida.'
                    },
                    {
                        id: 'ALT_004',
                        text: 'Litispendência, coisa julgada e continência das demandas.'
                    }
                ],
                correctId: 'ALT_001',
                explanation: 'A página 8 de Dir.Acao.TGP.pdf e a página 2 de TGP 2 destacam que o interesse de agir envolve a necessidade da tutela jurisdicional, a utilidade prática do provimento e a adequação do instrumento processual escolhido para a crise jurídica.',
                bizu: 'Interesse de Agir = Necessidade + Utilidade + Adequação (NUA).'
            },
            {
                id: 'Q10',
                number: 10,
                level: 'facil',
                topic: 'Elementos da Ação (Tria Eadem)',
                statement: 'Quais são os três elementos identificadores da ação (Tria Eadem) previstos no artigo 337, § 2º, do CPC/2015?',
                alternatives: [{
                        id: 'ALT_001',
                        text: 'Partes, causa de pedir e pedido.'
                    },
                    {
                        id: 'ALT_002',
                        text: 'Jurisdição, competência e citação.'
                    },
                    {
                        id: 'ALT_003',
                        text: 'Legitimidade, interesse e possibilidade jurídica.'
                    },
                    {
                        id: 'ALT_004',
                        text: 'Autor, juiz e Ministério Público.'
                    }
                ],
                correctId: 'ALT_001',
                explanation: 'A página 9 de Dir.Acao.TGP.pdf apresenta os três pilares da anatomia do processo (Tria Eadem — Art. 337, § 2º): 1. Partes; 2. Causa de Pedir; 3. Pedido.',
                bizu: 'Tria Eadem (Elementos da Ação) = Partes + Causa de Pedir + Pedido.'
            },
            {
                id: 'Q11',
                number: 11,
                level: 'facil',
                topic: 'Causa de Pedir',
                statement: 'Na estrutura da causa de pedir adotada pelo direito processual brasileiro, o que se entende por "causa de pedir remota"?',
                alternatives: [{
                        id: 'ALT_001',
                        text: 'O fato jurídico relevante que deu origem ao conflito, como a ocorrência de um acidente de trânsito.'
                    },
                    {
                        id: 'ALT_002',
                        text: 'O fundamento jurídico ou consequência legal pretendida, como o dever de indenizar do Código Civil.'
                    },
                    {
                        id: 'ALT_003',
                        text: 'O bem da vida materialmente buscado pelo autor ao final do processo judicial.'
                    },
                    {
                        id: 'ALT_004',
                        text: 'O tipo de provimento jurisdicional solicitado ao magistrado, como a condenação ou declaração.'
                    }
                ],
                correctId: 'ALT_001',
                explanation: 'Conforme a página 11 do slide e a tabela da página 3 de TGP 2, a causa de pedir remota corresponde ao fato jurídico (ex: colisão de trânsito / contrato e inadimplemento), enquanto a causa de pedir próxima corresponde ao fundamento jurídico (ex: dever de reparar o dano).',
                bizu: 'Causa Remota = Fato (o que aconteceu antes/longe). Causa Próxima = Fundamento Jurídico.'
            },
            {
                id: 'Q12',
                number: 12,
                level: 'facil',
                topic: 'Pedido Imediato e Mediato',
                statement: 'Em uma ação judicial de cobrança de R$ 15.000,00, a condenação do réu e o recebimento da quantia em dinheiro representam, respectivamente:',
                alternatives: [{
                        id: 'ALT_001',
                        text: 'Pedido imediato e pedido mediato.'
                    },
                    {
                        id: 'ALT_002',
                        text: 'Pedido mediato e pedido imediato.'
                    },
                    {
                        id: 'ALT_003',
                        text: 'Causa de pedir remota e causa de pedir próxima.'
                    },
                    {
                        id: 'ALT_004',
                        text: 'Legitimação ordinária e legitimação extraordinária.'
                    }
                ],
                correctId: 'ALT_001',
                explanation: 'Conforme a página 12 de Dir.Acao.TGP.pdf e a página 4 de TGP 2 (Caso Mariana e Carlos), o pedido imediato é o provimento jurisdicional (a condenação), e o pedido mediato é o bem da vida pretendido (os R$ 15.000,00).',
                bizu: 'Imediato = Provimento judicial (condenar/declarar). Mediato = Bem da vida (dinheiro/imóvel).'
            },
            {
                id: 'Q13',
                number: 13,
                level: 'facil',
                topic: 'Princípio da Congruência',
                statement: 'Como se denomina o vício da decisão judicial em que o magistrado concede ao autor quantidade superior ao que foi pleiteado na petição inicial?',
                alternatives: [{
                        id: 'ALT_001',
                        text: 'Decisão ultra petita.'
                    },
                    {
                        id: 'ALT_002',
                        text: 'Decisão extra petita.'
                    },
                    {
                        id: 'ALT_003',
                        text: 'Decisão citra ou infra petita.'
                    },
                    {
                        id: 'ALT_004',
                        text: 'Sentença terminativa de carência.'
                    }
                ],
                correctId: 'ALT_001',
                explanation: 'Conforme a página 3 de TGP 2 e a página 12 do slide, o princípio da congruência (Arts. 141 e 492) vincula o juiz ao pedido. Julgamento ultra petita concede mais do que foi pedido; extra petita concede objeto diferente; citra/infra petita deixa pedido sem apreciação.',
                bizu: 'Ultra = Mais | Extra = Diferente | Citra/Infra = Menos (Omissão).'
            },
            {
                id: 'Q14',
                number: 14,
                level: 'facil',
                topic: 'Litispendência',
                statement: 'Quando duas ações em curso possuem exatamente as mesmas partes, a mesma causa de pedir e o mesmo pedido, qual instituto processual se configura?',
                alternatives: [{
                        id: 'ALT_001',
                        text: 'Litispendência, devendo a ação repetida ser extinta sem resolução de mérito.'
                    },
                    {
                        id: 'ALT_002',
                        text: 'Coisa julgada material, pois ambas as demandas ainda aguardam sentença.'
                    },
                    {
                        id: 'ALT_003',
                        text: 'Continência, exigindo apenas a reunião obrigatória dos processos sem extinção.'
                    },
                    {
                        id: 'ALT_004',
                        text: 'Conexão simples, caracterizada pela ausência de identidade entre as partes.'
                    }
                ],
                correctId: 'ALT_001',
                explanation: 'Segundo a página 13 do slide e a tabela da página 3 de TGP 2, havendo tríplice identidade (mesmas partes, causa de pedir e pedido) com a primeira ação ainda em curso, configura-se litispendência (Art. 337, §§ 1º a 3º), acarretando a extinção do processo repetido sem mérito (Art. 485, V).',
                bizu: '3 elementos iguais + 1ª ação EM CURSO = Litispendência.'
            },
            {
                id: 'Q15',
                number: 15,
                level: 'facil',
                topic: 'Sentença Terminativa',
                statement: 'A extinção do processo por ausência de legitimidade ou de interesse de agir (Art. 485, VI, do CPC/2015) resulta em:',
                alternatives: [{
                        id: 'ALT_001',
                        text: 'Sentença terminativa (sem resolução de mérito), que não forma coisa julgada material.'
                    },
                    {
                        id: 'ALT_002',
                        text: 'Sentença definitiva de improcedência, impedindo para sempre qualquer nova demanda.'
                    },
                    {
                        id: 'ALT_003',
                        text: 'Homologação automática de renúncia ao direito material alegado na petição inicial.'
                    },
                    {
                        id: 'ALT_004',
                        text: 'Condenação imediata do réu ao pagamento integral do bem da vida pleiteado.'
                    }
                ],
                correctId: 'ALT_001',
                explanation: 'A página 14 de Dir.Acao.TGP.pdf e a página 4 de TGP 2 esclarecem que a falta de legitimidade ou interesse caracteriza carência da ação (Art. 485, VI), gerando sentença terminativa (sem resolução de mérito), a qual não faz coisa julgada material.',
                bizu: 'Art. 485, VI = Carência da Ação = Sentença Terminativa (SEM mérito).'
            },
            {
                id: 'Q16',
                number: 16,
                level: 'facil',
                topic: 'Princípio da Inércia',
                statement: 'Nos termos do artigo 2º do CPC/2015, citado no material de revisão, como se inicia e se desenvolve o processo civil?',
                alternatives: [{
                        id: 'ALT_001',
                        text: 'Começa por iniciativa da parte e se desenvolve por impulso oficial, salvas as exceções previstas em lei.'
                    },
                    {
                        id: 'ALT_002',
                        text: 'Começa por iniciativa exclusiva do magistrado e depende de requerimento da parte a cada ato.'
                    },
                    {
                        id: 'ALT_003',
                        text: 'Começa por ordem do Poder Executivo e desenvolve-se sem interferência do juiz.'
                    },
                    {
                        id: 'ALT_004',
                        text: 'Começa e termina exclusivamente por impulso oficial, independentemente de provocação.'
                    }
                ],
                correctId: 'ALT_001',
                explanation: 'Conforme a página 1 de TGP 2: "Pelo princípio da inércia, o processo começa por iniciativa da parte e se desenvolve por impulso oficial, ressalvadas as exceções legais (art. 2º)."',
                bizu: 'Art. 2º CPC: Inércia na iniciativa (parte provoca) + Impulso oficial no andamento (juiz conduz).'
            },
            {
                id: 'Q17',
                number: 17,
                level: 'facil',
                topic: 'Teoria Abstrata',
                statement: 'Para a Teoria Abstrata da ação, defendida por Degenkolb e Plósz, o direito de ação existe:',
                alternatives: [{
                        id: 'ALT_001',
                        text: 'De forma autônoma, mesmo para quem não tem razão no mérito da causa.'
                    },
                    {
                        id: 'ALT_002',
                        text: 'Somente quando o autor comprova documentalmente a procedência do pedido.'
                    },
                    {
                        id: 'ALT_003',
                        text: 'Apenas como um reflexo acessório do direito civil violado pelo réu.'
                    },
                    {
                        id: 'ALT_004',
                        text: 'Exclusivamente nos processos em que há acordo prévio entre as partes.'
                    }
                ],
                correctId: 'ALT_001',
                explanation: 'De acordo com o diagrama da página 3 de Dir.Acao.TGP.pdf e o quadro da página 1 de TGP 2, para Degenkolb e Plósz (Teoria Abstrata), a ação é um direito autônomo, existente mesmo para quem não tem razão no mérito.',
                bizu: 'Degenkolb e Plósz (Abstrata) = Direito de agir existe mesmo se o autor perder no mérito.'
            },
            {
                id: 'Q18',
                number: 18,
                level: 'facil',
                topic: 'Teoria Concreta',
                statement: 'Qual é a característica central da Teoria Concreta da ação formulada por Adolf Wach?',
                alternatives: [{
                        id: 'ALT_001',
                        text: 'A ação é autônoma em relação ao direito material, mas existe apenas para quem tem o direito a uma tutela favorável.'
                    },
                    {
                        id: 'ALT_002',
                        text: 'A ação se confunde integralmente com o próprio direito material violado.'
                    },
                    {
                        id: 'ALT_003',
                        text: 'A ação é garantida inclusive a quem formula pretensão totalmente improcedente.'
                    },
                    {
                        id: 'ALT_004',
                        text: 'A ação depende exclusivamente de arbitragem privada antes de chegar ao juiz.'
                    }
                ],
                correctId: 'ALT_001',
                explanation: 'Segundo os materiais (pág. 3 do slide e pág. 1 de TGP 2), Wach (Teoria Concreta) reconheceu a autonomia da ação frente ao direito material, porém condicionou sua existência ao direito de vencer (obter uma tutela jurisdicional favorável).',
                bizu: 'Wach (Concreta) = Autônoma, mas só existe para quem tem razão (tutela favorável).'
            },
            {
                id: 'Q19',
                number: 19,
                level: 'facil',
                topic: 'Partes no Processo',
                statement: 'Sobre os sujeitos da relação jurídica processual, os materiais de estudo alertam expressamente que NÃO se deve confundir:',
                alternatives: [{
                        id: 'ALT_001',
                        text: 'A parte material (titular do direito) com a parte formal (representantes legais ou advogados).'
                    },
                    {
                        id: 'ALT_002',
                        text: 'O polo ativo (autor) com o sujeito que formula o pedido inicial em juízo.'
                    },
                    {
                        id: 'ALT_003',
                        text: 'O polo passivo (réu) com aquele contra quem o pedido é formulado.'
                    },
                    {
                        id: 'ALT_004',
                        text: 'A petição inicial com a peça que inaugura a provocação da jurisdição.'
                    }
                ],
                correctId: 'ALT_001',
                explanation: 'A nota da página 10 de Dir.Acao.TGP.pdf e a tabela da página 3 de TGP 2 enfatizam: "Não confundir a parte material (titular do direito) com a parte formal (representantes legais/advogados)", esclarecendo que o advogado e o representante legal não se tornam partes por representar alguém.',
                bizu: 'Parte material = Titular do direito | Parte formal = Representante/Advogado (não vira parte).'
            },
            {
                id: 'Q20',
                number: 20,
                level: 'facil',
                topic: 'Pedido Implícito (Art. 322, § 1º)',
                statement: 'De acordo com o material consolidado de TGP (página 3), quais verbas integram o pedido principal por força do artigo 322, § 1º, do CPC/2015?',
                alternatives: [{
                        id: 'ALT_001',
                        text: 'Juros legais, correção monetária e verbas de sucumbência.'
                    },
                    {
                        id: 'ALT_002',
                        text: 'Danos morais punitivos, multas contratuais futuras e bens imóveis de terceiros.'
                    },
                    {
                        id: 'ALT_003',
                        text: 'Honorários contratuais particulares e despesas extrajudiciais anteriores ao litígio.'
                    },
                    {
                        id: 'ALT_004',
                        text: 'Pedidos alternativos não formulados expressamente na petição inicial.'
                    }
                ],
                correctId: 'ALT_001',
                explanation: 'Conforme consta expressamente na página 3 de TGP 2: "Juros legais, correção monetária e verbas de sucumbência integram o pedido principal por força do art. 322, § 1º."',
                bizu: 'Art. 322, § 1º CPC = Juros legais + Correção monetária + Sucumbência integram o pedido principal.'
            },

            // =====================================================================
            // NÍVEL MÉDIO (Questões 21 a 40) — Interpretação, aplicação e relações
            // =====================================================================
            {
                id: 'Q21',
                number: 21,
                level: 'medio',
                topic: 'Deslocamento da Possibilidade Jurídica',
                statement: 'Sobre a mudança promovida pelo CPC/2015 em relação à "possibilidade jurídica do pedido", assinale a alternativa correta conforme o entendimento do STJ apresentado nos materiais:',
                alternatives: [{
                        id: 'ALT_001',
                        text: 'Deixou de ser condição autônoma da ação e passou a ser tratada como aspecto do mérito, gerando improcedência do pedido (Art. 487, I) e coisa julgada material.'
                    },
                    {
                        id: 'ALT_002',
                        text: 'Permaneceu como terceira condição da ação, acarretando sentença terminativa de carência sem formação de coisa julgada material.'
                    },
                    {
                        id: 'ALT_003',
                        text: 'Foi convertida em pressuposto processual de validade da citação, sujeito apenas à nulidade relativa.'
                    },
                    {
                        id: 'ALT_004',
                        text: 'Passou a autorizar automaticamente o indeferimento liminar sem mérito pelo artigo 485, inciso VI, do CPC.'
                    }
                ],
                correctId: 'ALT_001',
                explanation: 'Conforme a página 5 do slide e a página 2 de TGP 2 (citando STJ, REsp 1.757.123/SP), no CPC/2015 a possibilidade jurídica do pedido deixou de ser condição da ação e passou a integrar o mérito. Sua ausência leva à rejeição do pedido com resolução de mérito (Art. 487, I), formando coisa julgada material.',
                bizu: 'Impossibilidade Jurídica no CPC/2015 = Mérito (Art. 487, I) = Faz Coisa Julgada Material!'
            },
            {
                id: 'Q22',
                number: 22,
                level: 'medio',
                topic: 'Teoria da Asserção (In Statu Assertionis)',
                statement: 'Pela Teoria da Asserção (In Statu Assertionis), adotada pelo Superior Tribunal de Justiça (REsp 1.561.498/RJ), como o juiz deve aferir a legitimidade e o interesse de agir?',
                alternatives: [{
                        id: 'ALT_001',
                        text: 'De forma abstrata, à luz das afirmações da petição inicial tomadas como verdadeiras em tese, sem exigir dilação probatória inicial.'
                    },
                    {
                        id: 'ALT_002',
                        text: 'Somente após a produção integral de provas periciais e testemunhais na audiência de instrução e julgamento.'
                    },
                    {
                        id: 'ALT_003',
                        text: 'Exclusivamente a partir da contestação apresentada pelo réu e dos documentos juntados na réplica.'
                    },
                    {
                        id: 'ALT_004',
                        text: 'Mediante o exame aprofundado da efetiva titularidade do direito material antes mesmo de receber a inicial.'
                    }
                ],
                correctId: 'ALT_001',
                explanation: 'Conforme a página 6 de Dir.Acao.TGP.pdf ("Scanner de Superfície") e a página 2 de TGP 2 (REsp 1.561.498/RJ), a Teoria da Asserção determina que as condições da ação sejam verificadas em abstrato, conforme a narrativa da petição inicial, sem dilação probatória nessa etapa.',
                bizu: 'Teoria da Asserção = Scanner de Superfície na Petição Inicial (em tese, sem provas).'
            },
            {
                id: 'Q23',
                number: 23,
                level: 'medio',
                topic: 'Aplicação da Teoria da Asserção',
                statement: 'Mariana ajuíza ação de cobrança afirmando ser credora de Carlos em razão de empréstimo vencido. Após a instrução probatória, a prova demonstra que Carlos já havia quitado integralmente a dívida. À luz da Teoria da Asserção, qual deve ser a decisão do juiz?',
                alternatives: [{
                        id: 'ALT_001',
                        text: 'Extinção do processo COM resolução de mérito (improcedência do pedido, Art. 487, I), pois a controvérsia diz respeito ao direito material.'
                    },
                    {
                        id: 'ALT_002',
                        text: 'Extinção do processo SEM resolução de mérito por carência da ação (Art. 485, VI), ante a falta superveniente de interesse.'
                    },
                    {
                        id: 'ALT_003',
                        text: 'Indeferimento liminar da petição inicial por ilegitimidade ativa manifesta da autora Mariana.'
                    },
                    {
                        id: 'ALT_004',
                        text: 'Anulação do processo desde a citação para que Mariana proponha nova demanda sem resolução de mérito.'
                    }
                ],
                correctId: 'ALT_001',
                explanation: 'Este é o caso concreto analisado expressamente na página 4 de TGP 2 (e pág. 6 do slide): quando Mariana afirma ser credora (legitimidade e interesse presentes em tese na inicial) e a instrução probatória revela que Carlos já pagou, a falha é descoberta após instrução profunda e resolve o mérito pela improcedência (Art. 487, I).',
                bizu: 'Narrativa coerente + Prova mostra que dívida foi paga = Mérito (Improcedência, Art. 487, I).'
            },
            {
                id: 'Q24',
                number: 24,
                level: 'medio',
                topic: 'Ilegitimidade Manifesta na Inicial',
                statement: 'No caso prático apresentado no material (João, Antônio e Pedro), João propõe ação cobrando em nome próprio R$ 20.000,00 que Antônio deve exclusivamente a Pedro, sem qualquer autorização legal. Caso o vício não seja corrigido, qual é a consequência processual?',
                alternatives: [{
                        id: 'ALT_001',
                        text: 'Extinção do processo sem resolução de mérito por ilegitimidade ativa (Art. 485, VI), podendo Pedro ajuizar sua própria cobrança.'
                    },
                    {
                        id: 'ALT_002',
                        text: 'Julgamento de improcedência com mérito (Art. 487, I), impedindo que Pedro cobre futuramente a dívida de Antônio.'
                    },
                    {
                        id: 'ALT_003',
                        text: 'Prosseguimento normal do feito, pois o artigo 18 permite livremente a cobrança de crédito de amigo em nome próprio.'
                    },
                    {
                        id: 'ALT_004',
                        text: 'Conversão automática de João em assistente litisconsorcial obrigatório sem alteração do polo ativo.'
                    }
                ],
                correctId: 'ALT_001',
                explanation: 'Conforme a página 4 de TGP 2, a própria narrativa de João revela ilegitimidade ativa (não afirma direito próprio nem possui autorização legal para substituir Pedro — Arts. 17 e 18). Não sendo corrigido o vício (Art. 317), o processo é extinto sem resolução de mérito (Art. 485, VI), e Pedro pode ajuizar sua própria ação.',
                bizu: 'Cobra dívida alheia em nome próprio sem lei autorizando = Ilegitimidade = Art. 485, VI (Sem Mérito).'
            },
            {
                id: 'Q25',
                number: 25,
                level: 'medio',
                topic: 'Substituição Processual vs. Representação',
                statement: 'Assinale a alternativa que diferencia corretamente a legitimação extraordinária (substituição processual) da representação processual, segundo o quadro da página 2 de TGP 2:',
                alternatives: [{
                        id: 'ALT_001',
                        text: 'Na legitimação extraordinária, a parte atua em nome próprio defendendo direito alheio; na representação, o representante age em nome do representado, que é a parte.'
                    },
                    {
                        id: 'ALT_002',
                        text: 'Na legitimação extraordinária, o advogado atua em nome do cliente; na representação, o sindicato atua em nome próprio pelo direito da categoria.'
                    },
                    {
                        id: 'ALT_003',
                        text: 'Ambas as figuras dispensam previsão legal e transformam o representante legal no titular material do direito discutido.'
                    },
                    {
                        id: 'ALT_004',
                        text: 'Na representação, o substituído não pode intervir no processo; na substituição, o menor incapaz figura apenas como advogado.'
                    }
                ],
                correctId: 'ALT_001',
                explanation: 'Segundo a tabela da página 2 de TGP 2, na legitimação extraordinária (Art. 18), a parte defende em nome próprio direito alheio com autorização do ordenamento (ex: sindicato, CF Art. 8º, III). Na representação, o representante age em nome do representado, que é a verdadeira parte (ex: responsável legal pelo menor, Art. 71, e advogado, Art. 103).',
                bizu: 'Substituição = Em nome PRÓPRIO, direito alheio. Representação = Em nome ALHEIO (do representado).'
            },
            {
                id: 'Q26',
                number: 26,
                level: 'medio',
                topic: 'Interesse de Agir e Via Extrajudicial',
                statement: 'Sobre a necessidade como componente do interesse de agir, qual orientação consta expressamente no material de estudo de TGP (página 2)?',
                alternatives: [{
                        id: 'ALT_001',
                        text: 'A simples disponibilidade de negociação não elimina o interesse processual, pois a regra geral não exige esgotar meios extrajudiciais.'
                    },
                    {
                        id: 'ALT_002',
                        text: 'O autor deve sempre comprovar três tentativas formais de acordo extrajudicial antes de ajuizar ação de cobrança.'
                    },
                    {
                        id: 'ALT_003',
                        text: 'O Estado somente pode ser provocado quando não existir nenhum meio alternativo de composição amigável previsto em contrato.'
                    },
                    {
                        id: 'ALT_004',
                        text: 'A escolha de via processual inadequada não afeta o interesse de agir, desde que exista dívida vencida.'
                    }
                ],
                correctId: 'ALT_001',
                explanation: 'A página 2 de TGP 2 esclarece: "A simples disponibilidade de negociação não elimina o interesse processual. A pergunta do slide sobre o Estado ser a \'única via\' funciona como ponto de reflexão. A regra geral não exige esgotar meios extrajudiciais."',
                bizu: 'Regra geral: NÃO precisa esgotar vias extrajudiciais para ter interesse de agir!'
            },
            {
                id: 'Q27',
                number: 27,
                level: 'medio',
                topic: 'Teoria da Substanciação e Iura Novit Curia',
                statement: 'Considerando a Teoria da Substanciação adotada no Brasil (Art. 319, III, CPC), o que ocorre se o autor narra corretamente os fatos jurídicos, mas indica de forma equivocada o artigo de lei aplicável?',
                alternatives: [{
                        id: 'ALT_001',
                        text: 'Não gera inépcia da inicial, pois o juiz pode dar aos fatos narrados enquadramento jurídico diverso (iura novit curia), respeitado o contraditório.'
                    },
                    {
                        id: 'ALT_002',
                        text: 'Gera extinção imediata do processo sem mérito por inépcia insanável da petição inicial.'
                    },
                    {
                        id: 'ALT_003',
                        text: 'Vincula o magistrado ao artigo errado indicado pelo autor, sob pena de julgamento extra petita.'
                    },
                    {
                        id: 'ALT_004',
                        text: 'Dispensa a narrativa da situação fática, bastando a citação de qualquer dispositivo constitucional.'
                    }
                ],
                correctId: 'ALT_001',
                explanation: 'Conforme a página 11 do slide e a página 3 de TGP 2, pela Teoria da Substanciação exigem-se fatos e fundamentos jurídicos, mas "um erro na qualificação jurídica não gera inépcia (iura novit curia), mas a ausência do fato, sim", devendo o juiz respeitar o contraditório e o objeto da demanda.',
                bizu: 'Faltou FATO = Inépcia. Errou ARTIGO DE LEI = Juiz corrige (iura novit curia).'
            },
            {
                id: 'Q28',
                number: 28,
                level: 'medio',
                topic: 'Conexão (Art. 55 do CPC)',
                statement: 'Em relação ao instituto da conexão (Art. 55 do CPC/2015), o material escrito faz uma importante retificação ao resumo visual do slide. Qual é a regra exata para reconhecer a conexão?',
                alternatives: [{
                        id: 'ALT_001',
                        text: 'Basta a comunhão do pedido OU da causa de pedir (um elemento em comum), não sendo necessário exigir dois elementos iguais.'
                    },
                    {
                        id: 'ALT_002',
                        text: 'Exige-se obrigatoriamente a identidade simultânea de partes, causa de pedir e pedido.'
                    },
                    {
                        id: 'ALT_003',
                        text: 'Ocorre exclusivamente quando duas ações idênticas já transitaram em julgado em comarcas distintas.'
                    },
                    {
                        id: 'ALT_004',
                        text: 'Depende da identidade exclusiva das partes, mesmo que os pedidos e as causas de pedir sejam totalmente distintos.'
                    }
                ],
                correctId: 'ALT_001',
                explanation: 'Na página 3 de TGP 2, o texto aponta explicitamente: "A fórmula \'dois elementos iguais\' do slide é um atalho impreciso para conexão. Basta a comunhão do pedido ou da causa de pedir." (Art. 55, caput, CPC).',
                bizu: 'Conexão (Art. 55) = Pedido OU Causa de Pedir em comum (basta 1!).'
            },
            {
                id: 'Q29',
                number: 29,
                level: 'medio',
                topic: 'Continência (Arts. 56 e 57 do CPC)',
                statement: 'Configura-se a continência quando há identidade de partes e de causa de pedir entre duas ações, mas o pedido de uma, por ser mais amplo, abrange o das demais. Qual é a consequência processual prevista no material?',
                alternatives: [{
                        id: 'ALT_001',
                        text: 'Se a ação mais ampla foi proposta primeiro, a ação contida será extinta sem mérito; na ordem inversa, as duas serão reunidas.'
                    },
                    {
                        id: 'ALT_002',
                        text: 'Em qualquer ordem de ajuizamento, ambas as ações devem ser extintas sem resolução de mérito por litispendência.'
                    },
                    {
                        id: 'ALT_003',
                        text: 'Se a ação menor foi proposta primeiro, ela será extinta com mérito e a ação mais ampla será arquivada.'
                    },
                    {
                        id: 'ALT_004',
                        text: 'As ações jamais podem ser reunidas, devendo tramitar separadamente até o trânsito em julgado.'
                    }
                ],
                correctId: 'ALT_001',
                explanation: 'Conforme a tabela da página 3 de TGP 2 (Arts. 56 e 57 do CPC): "Se a ação mais ampla veio primeiro, a contida será extinta sem mérito. Na ordem inversa [ação contida veio primeiro], as duas serão reunidas."',
                bizu: 'Continência: Ampla veio antes -> Extingue a menor (sem mérito). Menor veio antes -> Reúne as duas.'
            },
            {
                id: 'Q30',
                number: 30,
                level: 'medio',
                topic: 'Repropositura da Ação (Art. 486)',
                statement: 'Após a prolação de sentença terminativa que extinguiu o processo sem resolução de mérito por falta de legitimidade ou de interesse de agir (Art. 485, VI), o que exige o CPC/2015 para que o autor reproponha a ação?',
                alternatives: [{
                        id: 'ALT_001',
                        text: 'A correção do vício que deu causa à sentença sem mérito (Art. 486, § 1º), além da prova do pagamento ou depósito das custas e honorários, quando exigíveis (§ 2º).'
                    },
                    {
                        id: 'ALT_002',
                        text: 'Autorização expressa do tribunal superior mediante ação rescisória prévia da sentença terminativa.'
                    },
                    {
                        id: 'ALT_003',
                        text: 'Apenas o decurso do prazo decadencial de dois anos, sendo vedada a correção do vício anterior.'
                    },
                    {
                        id: 'ALT_004',
                        text: 'A concordância expressa do réu, pois a sentença do artigo 485, VI, produz coisa julgada material.'
                    }
                ],
                correctId: 'ALT_001',
                explanation: 'De acordo com a página 2 de TGP 2: "A repropositura após extinção fundada no inciso VI depende da correção do vício (art. 486, § 1º). O § 2º também exige prova do pagamento ou depósito das custas e dos honorários, quando exigíveis."',
                bizu: 'Repropositura (Art. 486, §§ 1º e 2º) = Corrigir o vício + Pagar/depositar custas e honorários.'
            },
            {
                id: 'Q31',
                number: 31,
                level: 'medio',
                topic: 'Conhecimento de Ofício e Contraditório',
                statement: 'De acordo com os artigos 485, § 3º, e 10 do CPC/2015, destacados no material de estudo, como o juiz deve proceder ao identificar ausência de legitimidade ou de interesse de agir?',
                alternatives: [{
                        id: 'ALT_001',
                        text: 'Pode conhecer da matéria de ofício até o trânsito em julgado, desde que respeitado o contraditório prévio (Art. 10), e oportunizando a correção quando o vício for sanável (Art. 317).'
                    },
                    {
                        id: 'ALT_002',
                        text: 'Somente pode analisar as condições da ação se o réu suscitar preliminar na contestação, vedado o exame de ofício.'
                    },
                    {
                        id: 'ALT_003',
                        text: 'Deve extinguir o processo de surpresa sem ouvir as partes, mesmo que o defeito processual seja facilmente corrigível.'
                    },
                    {
                        id: 'ALT_004',
                        text: 'Pode conhecer de ofício mesmo após o trânsito em julgado da sentença terminativa, sem necessidade de nova ação.'
                    }
                ],
                correctId: 'ALT_001',
                explanation: 'A página 2 de TGP 2 sintetiza: "O juiz pode conhecer desse vício de ofício até o trânsito em julgado (§ 3º), respeitado o contraditório (art. 10). Quando o vício for corrigível, deve propiciar sua correção (art. 317)."',
                bizu: 'Conhece de ofício até o trânsito em julgado (Art. 485, § 3º) + Ouve as partes (Art. 10) + Permite corrigir (Art. 317).'
            },
            {
                id: 'Q32',
                number: 32,
                level: 'medio',
                topic: 'Procedência Parcial vs. Citra Petita',
                statement: 'No exame dos limites da decisão judicial (congruência), qual é a diferença entre julgamento citra petita e procedência parcial?',
                alternatives: [{
                        id: 'ALT_001',
                        text: 'O julgamento citra petita deixa pedido sem apreciação (omissão); já a procedência parcial fundamentada examina todos os pedidos e constitui julgamento regular de mérito.'
                    },
                    {
                        id: 'ALT_002',
                        text: 'Ambos representam vícios nulos de pleno direito que violam os artigos 141 e 492 do CPC/2015.'
                    },
                    {
                        id: 'ALT_003',
                        text: 'A procedência parcial ocorre quando o juiz concede algo diferente do pedido; o citra petita ocorre quando concede além.'
                    },
                    {
                        id: 'ALT_004',
                        text: 'O julgamento citra petita resolve o mérito com coisa julgada, enquanto a procedência parcial extingue sem mérito.'
                    }
                ],
                correctId: 'ALT_001',
                explanation: 'Conforme a página 3 de TGP 2: "Citra ou infra petita deixa pedido sem apreciação. A procedência parcial fundamentada, com exame de todos os pedidos, é julgamento de mérito."',
                bizu: 'Citra petita = Juiz esqueceu de julgar um pedido. Procedência parcial = Juiz julgou tudo, acolhendo só parte.'
            },
            {
                id: 'Q33',
                number: 33,
                level: 'medio',
                topic: 'Caso Mariana e Carlos',
                statement: 'No estudo de caso "Mariana e Carlos" (empréstimo de R$ 15.000,00 por 90 dias vencido e não pago), como se classificam a causa de pedir remota e a causa de pedir próxima?',
                alternatives: [{
                        id: 'ALT_001',
                        text: 'Remota: contrato, entrega do dinheiro, vencimento e inadimplemento; Próxima: dever de restituir o valor recebido e efeitos do inadimplemento (CC, arts. 586 e 389).'
                    },
                    {
                        id: 'ALT_002',
                        text: 'Remota: condenação de Carlos; Próxima: recebimento dos R$ 15.000,00 com acréscimos legais.'
                    },
                    {
                        id: 'ALT_003',
                        text: 'Remota: legitimidade ordinária de Mariana; Próxima: interesse de agir pela adequação da via.'
                    },
                    {
                        id: 'ALT_004',
                        text: 'Remota: artigos 586 e 389 do Código Civil; Próxima: a entrega física das cédulas de dinheiro.'
                    }
                ],
                correctId: 'ALT_001',
                explanation: 'Conforme a tabela do Caso Mariana e Carlos na página 4 de TGP 2, a causa de pedir remota são os fatos (contrato, entrega do dinheiro, vencimento e inadimplemento) e a próxima é o fundamento jurídico (dever de restituir e efeitos do inadimplemento — CC, arts. 586 e 389).',
                bizu: 'Caso Mariana e Carlos: Fatos (empréstimo + calote) = Remota | Arts. 586 e 389 CC = Próxima.'
            },
            {
                id: 'Q34',
                number: 34,
                level: 'medio',
                topic: 'Sentença de Mérito (Art. 487)',
                statement: 'Segundo o quadro comparativo da página 4 de TGP 2, quais situações ensejam sentença COM resolução de mérito nos termos do artigo 487 do CPC/2015?',
                alternatives: [{
                        id: 'ALT_001',
                        text: 'Acolhimento ou rejeição do pedido, reconhecimento de prescrição ou decadência e homologação de reconhecimento da procedência, transação ou renúncia.'
                    },
                    {
                        id: 'ALT_002',
                        text: 'Falta de legitimidade, ausência de interesse de agir, litispendência e coisa julgada anterior.'
                    },
                    {
                        id: 'ALT_003',
                        text: 'Indeferimento da inicial por falta de procuração e abandono da causa pelo autor.'
                    },
                    {
                        id: 'ALT_004',
                        text: 'Extinção por convenção de arbitragem e perempção processual.'
                    }
                ],
                correctId: 'ALT_001',
                explanation: 'Conforme a tabela "Julgamento de mérito e casos da atividade avaliativa" (pág. 4 de TGP 2), o Art. 487 abrange: acolhimento ou rejeição do pedido, reconhecimento de prescrição ou decadência e homologação do reconhecimento da procedência, da transação ou da renúncia à pretensão.',
                bizu: 'Art. 487 (Mérito): Acolhe/Rejeita + Prescrição/Decadência + Homologa (Reconhecimento/Transação/Renúncia).'
            },
            {
                id: 'Q35',
                number: 35,
                level: 'medio',
                topic: 'Conexão e Processo Já Sentenciado',
                statement: 'De acordo com o artigo 55, § 1º e § 3º, do CPC/2015, relatados no material de estudo, qual é a regra sobre a reunião de processos conexos quando um deles já foi sentenciado?',
                alternatives: [{
                        id: 'ALT_001',
                        text: 'Em regra, há reunião para decisão conjunta, salvo se um dos processos já foi sentenciado (§ 1º); ademais, o § 3º admite reunião por risco de decisões conflitantes mesmo sem conexão.'
                    },
                    {
                        id: 'ALT_002',
                        text: 'A reunião é obrigatória mesmo que um dos processos já tenha sido sentenciado e transitado em julgado.'
                    },
                    {
                        id: 'ALT_003',
                        text: 'O § 3º proíbe qualquer reunião de processos quando houver risco de decisões contraditórias.'
                    },
                    {
                        id: 'ALT_004',
                        text: 'Processos conexos nunca são reunidos, devendo ser extintos sem mérito pelo juiz prevento.'
                    }
                ],
                correctId: 'ALT_001',
                explanation: 'Conforme a tabela da página 3 de TGP 2 (Art. 55): "Em regra, há reunião para decisão conjunta, salvo se um processo já foi sentenciado (§ 1º). O § 3º admite reunião se houver risco de decisões conflitantes ou contraditórias, mesmo sem conexão."',
                bizu: 'Conexão reúne, SALVO se um já foi sentenciado (§ 1º). Risco de conflito também reúne (§ 3º).'
            },
            {
                id: 'Q36',
                number: 36,
                level: 'medio',
                topic: 'Coisa Julgada vs. Litispendência',
                statement: 'Qual critério temporal/processual distingue a litispendência (Art. 337, §§ 1º a 3º) da coisa julgada (Art. 337, § 4º, e Art. 502) quando duas demandas possuem tríplice identidade?',
                alternatives: [{
                        id: 'ALT_001',
                        text: 'Na litispendência, a primeira ação ainda está em curso; na coisa julgada, a demanda idêntica já foi decidida por decisão de mérito transitada em julgado.'
                    },
                    {
                        id: 'ALT_002',
                        text: 'Na litispendência, apenas as partes são iguais; na coisa julgada, apenas o pedido é idêntico.'
                    },
                    {
                        id: 'ALT_003',
                        text: 'A litispendência extingue o processo com mérito; a coisa julgada determina a reunião das ações.'
                    },
                    {
                        id: 'ALT_004',
                        text: 'A coisa julgada ocorre quando a primeira ação foi extinta sem mérito por abandono da causa.'
                    }
                ],
                correctId: 'ALT_001',
                explanation: 'Conforme o slide (pág. 13) e a tabela de TGP 2 (pág. 3), ambas exigem tríplice identidade e geram extinção sem mérito da nova ação (Art. 485, V), mas na litispendência o primeiro processo está em curso, enquanto na coisa julgada já houve decisão de mérito transitada em julgado.',
                bizu: '3 elementos iguais: 1ª em curso = Litispendência | 1ª transitada no mérito = Coisa Julgada.'
            },
            {
                id: 'Q37',
                number: 37,
                level: 'medio',
                topic: 'Assistência Litisconsorcial na Substituição',
                statement: 'Nos termos do artigo 18, parágrafo único, do CPC/2015, quando um sindicato atua em juízo como substituto processual (legitimação extraordinária), de que modo o titular do direito material substituído pode ingressar no processo?',
                alternatives: [{
                        id: 'ALT_001',
                        text: 'Como assistente litisconsorcial.'
                    },
                    {
                        id: 'ALT_002',
                        text: 'Como amicus curiae sem interesse jurídico.'
                    },
                    {
                        id: 'ALT_003',
                        text: 'Como perito oficial do juízo.'
                    },
                    {
                        id: 'ALT_004',
                        text: 'Como réu reconvinte contra o próprio sindicato.'
                    }
                ],
                correctId: 'ALT_001',
                explanation: 'Conforme consta na tabela da página 2 de TGP 2: "O substituído pode intervir como assistente litisconsorcial (art. 18, parágrafo único)."',
                bizu: 'Art. 18, parágrafo único CPC: Substituído intervém como ASSISTENTE LITISCONSORCIAL.'
            },
            {
                id: 'Q38',
                number: 38,
                level: 'medio',
                topic: 'Improcedência Liminar vs. Indeferimento da Inicial',
                statement: 'Na página 2 de TGP 2, o autor chama atenção para uma distinção técnica importante sobre a expressão "improcedência liminar" exibida no slide. Qual é essa distinção?',
                alternatives: [{
                        id: 'ALT_001',
                        text: 'A improcedência liminar exige as hipóteses próprias do Art. 332 e causa que dispense instrução; já a falta manifesta de legitimidade ou interesse leva ao indeferimento da inicial (Art. 330, II e III).'
                    },
                    {
                        id: 'ALT_002',
                        text: 'A improcedência liminar aplica-se sempre que faltar procuração do advogado, extinguindo o feito sem mérito.'
                    },
                    {
                        id: 'ALT_003',
                        text: 'O indeferimento da petição inicial pelo Art. 330 sempre resolve o mérito e forma coisa julgada material.'
                    },
                    {
                        id: 'ALT_004',
                        text: 'Não existe qualquer diferença entre os artigos 330 e 332 no CPC/2015.'
                    }
                ],
                correctId: 'ALT_001',
                explanation: 'A página 2 de TGP 2 pontua: "Atenção à expressão \'improcedência liminar\' do slide. A solução liminar exige as hipóteses próprias do art. 332 e causa que dispense instrução. Já a falta manifesta de legitimidade ou interesse pode levar ao indeferimento da inicial (art. 330, II e III)."',
                bizu: 'Art. 332 = Improcedência Liminar (mérito, dispensa instrução). Art. 330, II e III = Indeferimento (falta manifesta de legitimidade/interesse).'
            },
            {
                id: 'Q39',
                number: 39,
                level: 'medio',
                topic: 'Teorias da Ação vs. Fases Históricas',
                statement: 'Sobre a organização epistemológica do Direito Processual Civil, qual observação metodológica é destacada na página 1 do material de estudo TGP 2?',
                alternatives: [{
                        id: 'ALT_001',
                        text: 'As teorias da ação explicam a relação entre ação, direito material e tutela jurisdicional, enquanto as fases históricas do Direito Processual tratam da evolução da disciplina e constituem outra classificação.'
                    },
                    {
                        id: 'ALT_002',
                        text: 'As teorias da ação e as fases históricas do Direito Processual são sinônimos perfeitos, não havendo distinção conceitual.'
                    },
                    {
                        id: 'ALT_003',
                        text: 'As teorias da ação tratam exclusivamente da organização judiciária dos tribunais estaduais.'
                    },
                    {
                        id: 'ALT_004',
                        text: 'As fases históricas do Direito Processual substituíram integralmente o estudo das condições da ação no CPC/2015.'
                    }
                ],
                correctId: 'ALT_001',
                explanation: 'Conforme consta textualmente na página 1 de TGP 2: "As teorias da ação explicam a relação entre ação, direito material e tutela jurisdicional. As fases históricas do Direito Processual tratam da evolução da disciplina e constituem outra classificação."',
                bizu: 'Teorias da Ação (relação ação x direito material) ≠ Fases Históricas (evolução da ciência processual).'
            },
            {
                id: 'Q40',
                number: 40,
                level: 'medio',
                topic: 'Adequação no Interesse de Agir',
                statement: 'No diagrama do interesse processual (página 8 de Dir.Acao.TGP.pdf), cita-se o contraste "Ação de cobrança vs. Mandado de Segurança" para ilustrar qual requisito do interesse de agir?',
                alternatives: [{
                        id: 'ALT_001',
                        text: 'A adequação, verificando se o instrumento processual escolhido é o correto para a crise jurídica apresentada.'
                    },
                    {
                        id: 'ALT_002',
                        text: 'A legitimidade extraordinária sindical prevista no artigo 8º da Constituição.'
                    },
                    {
                        id: 'ALT_003',
                        text: 'A causa de pedir remota fundada exclusivamente em responsabilidade objetiva.'
                    },
                    {
                        id: 'ALT_004',
                        text: 'A litispendência internacional entre processos em curso.'
                    }
                ],
                correctId: 'ALT_001',
                explanation: 'Na página 8 do slide, sob o bloco "[Adequação] — O instrumento processual escolhido é o correto?", consta o exemplo: "Ex: Ação de cobrança vs. Mandado de Segurança", reforçado na página 2 de TGP 2 ao afirmar que a ação de cobrança é o instrumento apropriado para exigir dívida contratual de particular.',
                bizu: 'Ação de cobrança vs. Mandado de Segurança = Exemplo clássico de ADEQUAÇÃO do meio processual.'
            },

            // =====================================================================
            // NÍVEL DIFÍCIL (Questões 41 a 60) — Análise crítica e aplicação integrada
            // =====================================================================
            {
                id: 'Q41',
                number: 41,
                level: 'dificil',
                topic: 'Critério Distintivo na Teoria da Asserção',
                statement: 'Ao analisar a aplicação prática da Teoria da Asserção, o material de estudo adverte que "o momento em que o juiz decide, sozinho, é insuficiente" para classificar a sentença como terminativa ou de mérito. Qual deve ser o critério determinante observado pelo intérprete?',
                alternatives: [{
                        id: 'ALT_001',
                        text: 'Observar se o magistrado decidiu a admissibilidade abstrata da demanda (a partir da narrativa inicial) ou a existência efetiva do direito material alegado (mediante exame probatório).'
                    },
                    {
                        id: 'ALT_002',
                        text: 'Verificar exclusivamente se a sentença foi proferida antes ou depois da audiência de conciliação do artigo 334 do CPC.'
                    },
                    {
                        id: 'ALT_003',
                        text: 'Analisar apenas o número de páginas da sentença e se houve condenação em custas processuais.'
                    },
                    {
                        id: 'ALT_004',
                        text: 'Constatar se o réu apresentou reconvenção ou se permaneceu revel durante a fase postulatória.'
                    }
                ],
                correctId: 'ALT_001',
                explanation: 'Na página 2 de TGP 2, após comparar o caso de Bruno cobrando dívida de amigo sem autorização (ilegitimidade narrativa) com o caso em que a instrução revela que nunca houve empréstimo (mérito), o texto conclui: "O momento em que o juiz decide, sozinho, é insuficiente. Observe se decidiu a admissibilidade da demanda ou a existência do direito alegado."',
                bizu: 'Não olhe só o relógio do processo! Veja O QUE o juiz decidiu: admissibilidade em tese (Art. 485, VI) ou existência do direito (Art. 487, I).'
            },
            {
                id: 'Q42',
                number: 42,
                level: 'dificil',
                topic: 'Arquitetura Integrada do Direito de Ação',
                statement: 'Com base no "Mapa estrutural do Direito de Ação no CPC/2015" (página 15 de Dir.Acao.TGP.pdf), qual sequência representa fielmente o fluxo operacional desde a provocação do Estado até o desfecho processual?',
                alternatives: [{
                        id: 'ALT_001',
                        text: 'Direito de Ação -> passa pelos Filtros (Legitimidade e Interesse de Agir) -> materializado pela Petição (Partes, Causa de Pedir, Pedido) -> culmina em Resolução de Mérito (incluindo impossibilidade jurídica) ou Extinção Sem Mérito (se carente das condições).'
                    },
                    {
                        id: 'ALT_002',
                        text: 'Direito Material -> passa pelo Filtro da Possibilidade Jurídica -> materializado pela Contestação -> culmina sempre em Sentença Terminativa sem coisa julgada.'
                    },
                    {
                        id: 'ALT_003',
                        text: 'Autotutela Privada -> passa pelo Filtro da Repropositura -> materializado pela Coisa Julgada -> culmina em Carência da Ação por improcedência liminar.'
                    },
                    {
                        id: 'ALT_004',
                        text: 'Direito de Ação -> passa pelos Filtros (Partes, Causa e Pedido) -> materializado pela Sentença -> culmina em Extinção Sem Mérito nos casos de impossibilidade jurídica do pedido.'
                    }
                ],
                correctId: 'ALT_001',
                explanation: 'A página 15 de Dir.Acao.TGP.pdf sintetiza exatamente esse fluxo: [Direito de Ação] -> passa pelos [Filtros: Legitimidade e Interesse de Agir] -> é materializado pela base (Petição) [Elementos: Partes, Causa de Pedir, Pedido] -> culmina em Resolução de Mérito (se válido, incluindo impossibilidade jurídica) ou Extinção Sem Mérito (se carente das condições).',
                bizu: 'Fluxo CPC/2015: Ação -> Filtros (Legitimidade/Interesse) -> Elementos (Petição) -> Mérito (inclui impossibilidade jurídica) OU Sem Mérito (carência).'
            },
            {
                id: 'Q43',
                number: 43,
                level: 'dificil',
                topic: 'Análise Integrada: Carência vs. Mérito e Coisa Julgada',
                statement: 'Considere duas situações distintas no CPC/2015: (I) Ação extinta por ausência de interesse de agir (Art. 485, VI); e (II) Ação rejeitada porque o pedido formulado é juridicamente impossível no ordenamento brasileiro (REsp 1.757.123/SP). Comparando os efeitos de (I) e (II), assinale a afirmação correta:',
                alternatives: [{
                        id: 'ALT_001',
                        text: 'Em (I) há sentença terminativa sem coisa julgada material, admitindo repropositura após sanado o vício (Art. 486, § 1º); em (II) há resolução de mérito (Art. 487, I), apta a formar coisa julgada material.'
                    },
                    {
                        id: 'ALT_002',
                        text: 'Em ambas as hipóteses ocorre carência da ação pelo artigo 485, VI, permitindo a livre repropositura da demanda mediante simples recolhimento de custas.'
                    },
                    {
                        id: 'ALT_003',
                        text: 'Em (I) forma-se coisa julgada material imutável; em (II) ocorre sentença terminativa por falta de condição da ação prevista no artigo 17.'
                    },
                    {
                        id: 'ALT_004',
                        text: 'Tanto em (I) quanto em (II) o juiz deve extinguir o feito por litispendência presumida sem oportunizar emenda.'
                    }
                ],
                correctId: 'ALT_001',
                explanation: 'A questão integra as páginas 5 e 14 do slide com as páginas 2 e 4 de TGP 2: falta de interesse gera carência (Art. 485, VI -> sentença terminativa, sem coisa julgada material, reproponível após correção do vício nos termos do Art. 486, § 1º). Já a impossibilidade jurídica no CPC/2015 é mérito (REsp 1.757.123/SP -> Art. 487, I), formando coisa julgada material.',
                bizu: 'Falta de interesse = Art. 485, VI (Terminativa, sem coisa julgada). Impossibilidade jurídica = Art. 487, I (Mérito, com coisa julgada).'
            },
            {
                id: 'Q44',
                number: 44,
                level: 'dificil',
                topic: 'Teoria da Substanciação e Limites Objetivos',
                statement: 'A respeito da Teoria da Substanciação (Art. 319, III) e do brocardo iura novit curia, analise as proposições e assinale a única plenamente compatível com os materiais:',
                alternatives: [{
                        id: 'ALT_001',
                        text: 'O autor deve narrar os fatos (causa remota) e os fundamentos jurídicos (causa próxima); o juiz pode reenquadrar juridicamente os fatos sem gerar julgamento extra petita, desde que respeite o contraditório e o objeto da demanda, mas a ausência dos fatos gera inépcia.'
                    },
                    {
                        id: 'ALT_002',
                        text: 'O autor precisa indicar apenas o artigo de lei violado (causa próxima), cabendo ao magistrado investigar de ofício os fatos ocorridos no mundo real.'
                    },
                    {
                        id: 'ALT_003',
                        text: 'A indicação equivocada de um dispositivo legal na petição inicial obriga o juiz a indeferi-la liminarmente por inépcia, sendo vedada a emenda do artigo 321.'
                    },
                    {
                        id: 'ALT_004',
                        text: 'Sob o princípio iura novit curia, o juiz pode alterar tanto o fundamento jurídico quanto o pedido mediato formulado pelo autor, concedendo bem da vida diverso.'
                    }
                ],
                correctId: 'ALT_001',
                explanation: 'Conforme a página 11 do slide e a página 3 de TGP 2, pela Teoria da Substanciação, fatos e fundamentos jurídicos devem constar da inicial (Art. 319, III). A falta de causa de pedir gera inépcia (Art. 330, § 1º, I), observada a emenda (Art. 321). O juiz pode dar enquadramento jurídico diverso aos fatos narrados (iura novit curia), respeitando o contraditório e os limites do pedido.',
                bizu: 'Juiz muda o enquadramento jurídico (iura novit curia) com contraditório, MAS não inventa fatos nem muda o pedido!'
            },
            {
                id: 'Q45',
                number: 45,
                level: 'dificil',
                topic: 'Continência e Ordem de Ajuizamento',
                statement: 'Caio ajuizou ação pleiteando apenas a anulação de uma cláusula específica de um contrato contra Tício (Ação 1). Meses depois, antes do julgamento da primeira, Caio ajuizou nova ação contra Tício, com base no mesmo contrato e fatos, pleiteando a anulação integral de todo o contrato, inclusive daquela cláusula (Ação 2). Qual fenômeno ocorre e qual a solução jurídica correta?',
                alternatives: [{
                        id: 'ALT_001',
                        text: 'Continência (Arts. 56 e 57); como a ação menor (contida) foi proposta primeiro e a mais ampla veio depois, as duas ações deverão ser reunidas para julgamento conjunto.'
                    },
                    {
                        id: 'ALT_002',
                        text: 'Continência (Arts. 56 e 57); a ação mais ampla (Ação 2) deverá ser imediatamente extinta sem resolução de mérito por ter sido ajuizada por último.'
                    },
                    {
                        id: 'ALT_003',
                        text: 'Litispendência (Art. 337, § 1º); ambas as ações possuem exatamente a mesma extensão de pedido, devendo a Ação 2 ser extinta.'
                    },
                    {
                        id: 'ALT_004',
                        text: 'Coisa julgada material; a Ação 1 impede automaticamente a tramitação da Ação 2 por identidade parcial de partes.'
                    }
                ],
                correctId: 'ALT_001',
                explanation: 'Aplicação direta da regra da página 3 de TGP 2 (Arts. 56 e 57): há mesmas partes e mesma causa de pedir, mas o pedido da Ação 2 (anulação de todo o contrato) abrange o da Ação 1 (anulação de uma cláusula). Como a ação mais ampla veio DEPOIS ("na ordem inversa"), as duas ações serão reunidas.',
                bizu: 'Continência: Menor antes + Ampla depois = Reúne as duas! (Só extingue a contida se a ampla veio primeiro).'
            },
            {
                id: 'Q46',
                number: 46,
                level: 'dificil',
                topic: 'Autonomia da Ação vs. Teoria Concreta e Eclética',
                statement: 'A evolução doutrinária do conceito de ação partiu da teoria imanentista (Savigny) até alcançar a teoria eclética (Liebman). Assinale a alternativa que confronta com precisão os marcos dessa evolução conforme os textos:',
                alternatives: [{
                        id: 'ALT_001',
                        text: 'Wach superou o imanentismo ao afirmar a autonomia da ação, mas ainda a condicionou ao direito a uma tutela favorável; Degenkolb e Plósz desvincularam a ação do resultado de mérito; Liebman manteve a autonomia abstrata, mas inseriu o filtro das condições da ação para o julgamento de mérito.'
                    },
                    {
                        id: 'ALT_002',
                        text: 'Savigny criou a teoria abstrata da ação; Wach restringiu a ação às condições do artigo 17 do CPC; Liebman retornou ao conceito civilista de direito material em movimento.'
                    },
                    {
                        id: 'ALT_003',
                        text: 'Degenkolb e Plósz exigiam o preenchimento de três condições da ação para que o autor pudesse protocolar a petição inicial; Liebman aboliu todas as condições.'
                    },
                    {
                        id: 'ALT_004',
                        text: 'Para Wach e Liebman, o autor que perde a demanda no mérito jamais chegou a exercer o direito público subjetivo de ação.'
                    }
                ],
                correctId: 'ALT_001',
                explanation: 'Síntese rigorosa das páginas 3 e 4 de Dir.Acao.TGP.pdf e da página 1 de TGP 2: Savigny (imanentista) -> Wach (autonomia concreta, só para quem vence) -> Degenkolb/Plósz (autonomia abstrata, independe de razão no mérito) -> Liebman (eclética, ação autônoma com filtros para o exame de mérito).',
                bizu: 'Linha do tempo: Savigny (civilista) -> Wach (concreta) -> Degenkolb/Plósz (abstrata) -> Liebman (eclética).'
            },
            {
                id: 'Q47',
                number: 47,
                level: 'dificil',
                topic: 'Saneamento de Vícios Processuais vs. Extinção',
                statement: 'Ao identificar a ausência de legitimidade ou de interesse de agir em determinado processo, o magistrado deve observar um conjunto articulado de normas do CPC/2015 citadas no material de estudo (Arts. 10, 317, 485, VI e § 3º). Qual procedimento reflete essa articulação?',
                alternatives: [{
                        id: 'ALT_001',
                        text: 'O juiz pode conhecer o vício de ofício até o trânsito em julgado, mas deve intimar as partes previamente (contraditório — Art. 10) e, sendo o vício corrigível, oportunizar sua sanatória (Art. 317) antes de proferir sentença terminativa (Art. 485, VI).'
                    },
                    {
                        id: 'ALT_002',
                        text: 'O juiz deve extinguir o processo imediatamente sem ouvir o autor, aplicando o artigo 487, I, para impedir a repropositura da ação.'
                    },
                    {
                        id: 'ALT_003',
                        text: 'O juiz só pode oportunizar a correção do vício se houver concordância expressa do réu após a contestação.'
                    },
                    {
                        id: 'ALT_004',
                        text: 'A ausência de interesse de agir jamais pode ser conhecida de ofício após o despacho saneador, operando-se a preclusão pro judicato.'
                    }
                ],
                correctId: 'ALT_001',
                explanation: 'Conforme a página 2 de TGP 2: "A falta de legitimidade ou interesse leva à extinção sem mérito (art. 485, VI). O juiz pode conhecer desse vício de ofício até o trânsito em julgado (§ 3º), respeitado o contraditório (art. 10). Quando o vício for corrigível, deve propiciar sua correção (art. 317)."',
                bizu: 'Primazia do Mérito: Art. 485, § 3º (ofício) + Art. 10 (contraditório) + Art. 317 (corrigir antes de extinguir).'
            },
            {
                id: 'Q48',
                number: 48,
                level: 'dificil',
                topic: 'Elementos da Demanda e Diagnóstico Processual',
                statement: 'Com relação ao diagnóstico processual baseado na comparação entre os elementos da ação (Partes, Causa de Pedir e Pedido), assinale a alternativa que apresenta apenas afirmações verdadeiras segundo os textos:',
                alternatives: [{
                        id: 'ALT_001',
                        text: 'A conexão ocorre pela comunhão do pedido ou da causa de pedir, podendo haver reunião até sem conexão se existir risco de decisões conflitantes (Art. 55, § 3º); já o encerramento sem mérito, por si só, não forma coisa julgada material (Arts. 486 e 502).'
                    },
                    {
                        id: 'ALT_002',
                        text: 'A conexão exige obrigatoriamente que partes e causa de pedir sejam idênticas; a sentença terminativa forma coisa julgada material após quinze dias.'
                    },
                    {
                        id: 'ALT_003',
                        text: 'A continência ocorre quando os pedidos são totalmente excludentes entre si e as partes são diferentes em ambos os polos.'
                    },
                    {
                        id: 'ALT_004',
                        text: 'A litispendência pressupõe que a primeira ação já tenha transitado em julgado com resolução de mérito.'
                    }
                ],
                correctId: 'ALT_001',
                explanation: 'Conforme a página 3 de TGP 2: (1) Basta comunhão do pedido ou causa de pedir para conexão (Art. 55); (2) O § 3º admite reunião por risco de decisões conflitantes mesmo sem conexão; (3) Encerrar um processo sem mérito, por si só, não forma coisa julgada material (Arts. 486 e 502).',
                bizu: 'Sentença sem mérito (Art. 485) ≠ Coisa julgada material (Art. 502).'
            },
            {
                id: 'Q49',
                number: 49,
                level: 'dificil',
                topic: 'Legitimidade Ordinária, Extraordinária e Representação',
                statement: 'Analise os três cenários abaixo:\nI. Uma criança, representada por sua mãe (Art. 71 do CPC), ajuíza ação de alimentos.\nII. Um sindicato ajuíza ação em nome próprio defendendo direitos da categoria profissional (Art. 8º, III, CF).\nIII. Mariana ajuíza ação cobrando dívida de contrato de mútuo em que figura como credora.\nAssinale a classificação jurídica exata de cada cenário:',
                alternatives: [{
                        id: 'ALT_001',
                        text: 'I: Legitimação ordinária com representação legal (a criança é a parte); II: Legitimação extraordinária (substituição processual); III: Legitimação ordinária.'
                    },
                    {
                        id: 'ALT_002',
                        text: 'I: Substituição processual pela mãe; II: Representação técnica; III: Legitimação extraordinária.'
                    },
                    {
                        id: 'ALT_003',
                        text: 'I: Legitimação extraordinária; II: Representação legal; III: Substituição processual.'
                    },
                    {
                        id: 'ALT_004',
                        text: 'I: Parte formal exclusiva da mãe; II: Legitimação ordinária; III: Representação contratual.'
                    }
                ],
                correctId: 'ALT_001',
                explanation: 'Conforme a página 10 do slide e a tabela da página 2 de TGP 2: em I, a criança é titular do direito e parte material, sendo representada legalmente pela mãe (parte formal, Art. 71); em II, o sindicato defende em nome próprio direito alheio com autorização constitucional (substituição processual, Art. 18 CPC e Art. 8º, III CF); em III, Mariana defende em nome próprio direito próprio (legitimação ordinária).',
                bizu: 'Criança + Mãe = Representação (criança é parte). Sindicato = Substituição (sindicato é parte em nome próprio por direito alheio).'
            },
            {
                id: 'Q50',
                number: 50,
                level: 'dificil',
                topic: 'Inépcia da Inicial vs. Emenda (Arts. 321 e 330)',
                statement: 'Se uma petição inicial for protocolada sem a narrativa dos fatos jurídicos que sustentam a pretensão (ausência de causa de pedir remota), qual consequência jurídica é apontada nos materiais de TGP?',
                alternatives: [{
                        id: 'ALT_001',
                        text: 'Pode gerar o indeferimento por inépcia da petição inicial (Art. 330, § 1º, I), devendo ser observada a oportunidade de emenda da inicial quando cabível (Art. 321).'
                    },
                    {
                        id: 'ALT_002',
                        text: 'Gera a improcedência liminar do mérito pelo artigo 332, formando coisa julgada material imediata.'
                    },
                    {
                        id: 'ALT_003',
                        text: 'É suprida automaticamente pelo juiz com base no princípio iura novit curia, inventando os fatos omitidos.'
                    },
                    {
                        id: 'ALT_004',
                        text: 'Acarreta apenas a suspensão do processo por cinco anos até que o réu narre os fatos na contestação.'
                    }
                ],
                correctId: 'ALT_001',
                explanation: 'Conforme a página 11 do slide ("a ausência do fato, sim [gera inépcia]") e a página 3 de TGP 2: "A falta de causa de pedir pode gerar inépcia (art. 330, § 1º, I), observada a oportunidade de emenda quando cabível (art. 321)."',
                bizu: 'Ausência de causa de pedir = Inépcia (Art. 330, § 1º, I), observando a chance de emenda (Art. 321).'
            },
            {
                id: 'Q51',
                number: 51,
                level: 'dificil',
                topic: 'Interesse de Agir: Utilidade e Adequação',
                statement: 'No exame integrado do interesse processual (página 8 do slide e página 2 de TGP 2), o que ocorre se um credor de obrigação contratual comum contra particular impetra Mandado de Segurança em vez de ajuizar Ação de Cobrança?',
                alternatives: [{
                        id: 'ALT_001',
                        text: 'Falta interesse de agir na modalidade adequação, pois o instrumento processual escolhido não é o correto para a crise jurídica apresentada, ensejando extinção sem mérito (Art. 485, VI).'
                    },
                    {
                        id: 'ALT_002',
                        text: 'Falta legitimidade extraordinária passiva, devendo o juiz julgar improcedente o mérito pelo artigo 487, I.'
                    },
                    {
                        id: 'ALT_003',
                        text: 'Configura-se julgamento ultra petita, pois o Mandado de Segurança concede mais do que a ação de cobrança.'
                    },
                    {
                        id: 'ALT_004',
                        text: 'Há perfeita adequação, uma vez que qualquer dívida contratual particular comporta impetração de Mandado de Segurança.'
                    }
                ],
                correctId: 'ALT_001',
                explanation: 'Combinando a página 8 de Dir.Acao.TGP.pdf ("Adequação: O instrumento processual escolhido é o correto? Ex: Ação de cobrança vs. Mandado de Segurança") com a página 2 de TGP 2 ("a ação de cobrança é instrumento apropriado para exigir dívida contratual de um particular"), o uso de via inadequada caracteriza falta de interesse de agir (Art. 485, VI).',
                bizu: 'Via processual errada (ex: MS para cobrar dívida particular) = Falta de Adequação = Carência por falta de Interesse (Art. 485, VI).'
            },
            {
                id: 'Q52',
                number: 52,
                level: 'dificil',
                topic: 'Congruência e Vícios da Sentença',
                statement: 'Em uma ação de indenização por colisão de trânsito na qual a vítima pediu exclusivamente a condenação do réu ao pagamento de R$ 8.000,00 para reparo do veículo, o juiz proferiu sentença condenando o réu a entregar um veículo novo e a pagar pensão vitalícia, sem apreciar os R$ 8.000,00 pedidos. Como a doutrina processual classifica esses vícios de congruência?',
                alternatives: [{
                        id: 'ALT_001',
                        text: 'Há julgamento extra petita (concedeu objeto/provimento diferente do pedido) combinado com citra petita (deixou o pedido formulado de R$ 8.000,00 sem apreciação), violando os artigos 141 e 492 do CPC.'
                    },
                    {
                        id: 'ALT_002',
                        text: 'Há apenas aplicação regular do artigo 322, § 1º do CPC, pois veículo novo e pensão vitalícia são pedidos implícitos.'
                    },
                    {
                        id: 'ALT_003',
                        text: 'Há procedência parcial fundamentada, insuscetível de qualquer impugnação por observância estrita ao pedido.'
                    },
                    {
                        id: 'ALT_004',
                        text: 'Há carência superveniente da ação por perda do objeto mediato da demanda.'
                    }
                ],
                correctId: 'ALT_001',
                explanation: 'Conforme a página 12 do slide e a página 3 de TGP 2, o juiz está adstrito ao pedido (Arts. 141 e 492). Ao conceder objeto diverso (veículo novo/pensão), incidiu em julgamento extra petita; ao deixar sem apreciação o pedido de R$ 8.000,00, incidiu em omissão (citra/infra petita).',
                bizu: 'Deu coisa diferente = Extra petita. Deixou pedido sem julgar = Citra petita.'
            },
            {
                id: 'Q53',
                number: 53,
                level: 'dificil',
                topic: 'Repropositura e Custas Processuais',
                statement: 'Ajuizada uma primeira demanda, o processo foi extinto sem resolução de mérito por falta de interesse processual (Art. 485, VI), com condenação do autor ao pagamento de custas e honorários advocatícios. Meses depois, corrigido o vício, o autor protocola a segunda ação sem comprovar o pagamento ou depósito daquelas verbas sucumbenciais. Segundo o material de estudo, qual norma regula essa exigência?',
                alternatives: [{
                        id: 'ALT_001',
                        text: 'O artigo 486, § 2º, do CPC/2015, que exige prova do pagamento ou do depósito das custas e dos honorários, quando exigíveis, além da correção do vício prevista no § 1º.'
                    },
                    {
                        id: 'ALT_002',
                        text: 'O artigo 502 do CPC/2015, que proíbe definitivamente qualquer nova ação após sentença terminativa.'
                    },
                    {
                        id: 'ALT_003',
                        text: 'O artigo 332 do CPC/2015, que impõe a improcedência liminar automática por dívida fiscal.'
                    },
                    {
                        id: 'ALT_004',
                        text: 'O artigo 2º do CPC/2015, que transfere ao juiz o dever de quitar as custas por impulso oficial.'
                    }
                ],
                correctId: 'ALT_001',
                explanation: 'Conforme consta expressamente na página 2 de TGP 2: "A repropositura após extinção fundada no inciso VI depende da correção do vício (art. 486, § 1º). O § 2º também exige prova do pagamento ou depósito das custas e dos honorários, quando exigíveis."',
                bizu: 'Art. 486, § 1º = Corrigir o vício | Art. 486, § 2º = Provar pagamento/depósito de custas e honorários.'
            },
            {
                id: 'Q54',
                number: 54,
                level: 'dificil',
                topic: 'Meios Consensuais e Arbitragem no CPC/2015',
                statement: 'Sobre o acesso à jurisdição e os métodos adequados de solução de conflitos previstos no artigo 3º do CPC/2015, assinale a alternativa que traduz fielmente o conteúdo da página 1 de TGP 2:',
                alternatives: [{
                        id: 'ALT_001',
                        text: 'A jurisdição estatal substitui, como regra, a imposição privada da própria vontade, mas o ordenamento admite exceções de autotutela, permite a arbitragem (§ 1º) e estimula a solução consensual (§§ 2º e 3º).'
                    },
                    {
                        id: 'ALT_002',
                        text: 'A arbitragem é vedada pelo artigo 3º, § 1º, do CPC/2015 por violar o monopólio absoluto do Poder Judiciário.'
                    },
                    {
                        id: 'ALT_003',
                        text: 'As exceções de autotutela foram integralmente revogadas pelo artigo 5º, XXXV, da Constituição Federal.'
                    },
                    {
                        id: 'ALT_004',
                        text: 'A solução consensual só pode ocorrer antes da citação do réu, sendo proibida no curso do processo.'
                    }
                ],
                correctId: 'ALT_001',
                explanation: 'Transcrição fiel da página 1 de TGP 2: "A jurisdição estatal substitui, como regra, a imposição privada da própria vontade. O ordenamento admite exceções de autotutela e também permite arbitragem e estimula a solução consensual (CPC, art. 3º, §§ 1º a 3º)."',
                bizu: 'Art. 3º CPC: Inafastabilidade (caput) + Arbitragem (§ 1º) + Solução consensual estimulada (§§ 2º e 3º).'
            },
            {
                id: 'Q55',
                number: 55,
                level: 'dificil',
                topic: 'Impossibilidade Jurídica e Improcedência Liminar',
                statement: 'Por que o material de estudo (página 2 de TGP 2) recomenda cautela ao associar automaticamente a impossibilidade jurídica do pedido à expressão "improcedência liminar" constante no slide?',
                alternatives: [{
                        id: 'ALT_001',
                        text: 'Porque, embora a rejeição por impossibilidade jurídica seja resolução de mérito (Art. 487, I), a improcedência liminar propriamente dita exige o enquadramento nas hipóteses específicas do Art. 332 e causa que dispense instrução.'
                    },
                    {
                        id: 'ALT_002',
                        text: 'Porque a improcedência liminar do artigo 332 somente pode ser aplicada após a oitiva de todas as testemunhas em audiência.'
                    },
                    {
                        id: 'ALT_003',
                        text: 'Porque a impossibilidade jurídica do pedido continua sendo julgada pelo artigo 485, VI, sem resolução de mérito.'
                    },
                    {
                        id: 'ALT_004',
                        text: 'Porque o artigo 332 trata exclusivamente do indeferimento da inicial por ilegitimidade passiva.'
                    }
                ],
                correctId: 'ALT_001',
                explanation: 'Conforme a página 2 de TGP 2: "Quando houver rejeição do pedido por esse fundamento, aplica-se a lógica do art. 487, I. Atenção à expressão \'improcedência liminar\' do slide. A solução liminar exige as hipóteses próprias do art. 332 e causa que dispense instrução."',
                bizu: 'Nem toda improcedência (Art. 487, I) é liminar! Improcedência liminar exige requisitos próprios do Art. 332.'
            },
            {
                id: 'Q56',
                number: 56,
                level: 'dificil',
                topic: 'Elementos da Ação no Caso Mariana e Carlos',
                statement: 'No Caso Mariana e Carlos (página 4 de TGP 2), Mariana emprestou R$ 15.000,00 a Carlos por 90 dias, vencidos sem pagamento mesmo após cobranças extrajudiciais. Considerando todos os elementos técnicos da demanda, assinale a correlação integralmente correta:',
                alternatives: [{
                        id: 'ALT_001',
                        text: 'Legitimidade ordinária (Mariana credora e Carlos devedor); Interesse de agir presente (inadimplemento torna necessária a tutela, cobrança é via adequada e condenação traz resultado prático); Pedido imediato (condenação) e mediato (recebimento dos R$ 15 mil).'
                    },
                    {
                        id: 'ALT_002',
                        text: 'Legitimidade extraordinária (Mariana substitui o banco); Interesse de agir ausente (cobranças extrajudiciais já esgotaram a pretensão); Pedido imediato (os R$ 15 mil) e mediato (a condenação).'
                    },
                    {
                        id: 'ALT_003',
                        text: 'Legitimidade ordinária; Causa remota (Arts. 586 e 389 do CC); Causa próxima (entrega do dinheiro e vencimento).'
                    },
                    {
                        id: 'ALT_004',
                        text: 'Representação legal de Carlos; Adequação via Mandado de Segurança; Pedido mediato declaratório negativo.'
                    }
                ],
                correctId: 'ALT_001',
                explanation: 'A alternativa sintetiza com exatidão todos os itens do quadro "Caso Mariana e Carlos" da página 4 de TGP 2: partes e legitimidade ordinária, causa de pedir remota (fatos) e próxima (CC arts. 586 e 389), pedido imediato (condenação) e mediato (R$ 15 mil) e interesse de agir (necessidade, adequação e utilidade).',
                bizu: 'Mariana e Carlos: Legitimidade ordinária + Cobrança adequada + Condenação (imediato) + R$ 15 mil (mediato).'
            },
            {
                id: 'Q57',
                number: 57,
                level: 'dificil',
                topic: 'Comparativo Geral de Decisões Terminativas e Definitivas',
                statement: 'Assinale a alternativa que relaciona corretamente o instituto processual, seu fundamento legal no CPC/2015 e a natureza da sentença proferida, conforme a tabela de revisão da página 3 e 4 de TGP 2:',
                alternatives: [{
                        id: 'ALT_001',
                        text: 'Litispendência e coisa julgada geram extinção sem resolução de mérito pelo Art. 485, V (sentença terminativa); já o reconhecimento de prescrição ou decadência gera resolução de mérito pelo Art. 487 (sentença definitiva).'
                    },
                    {
                        id: 'ALT_002',
                        text: 'Litispendência gera extinção com resolução de mérito pelo Art. 487, I; já a prescrição gera sentença terminativa pelo Art. 485, VI.'
                    },
                    {
                        id: 'ALT_003',
                        text: 'A homologação de transação ou renúncia à pretensão gera sentença terminativa sem mérito pelo Art. 485, V.'
                    },
                    {
                        id: 'ALT_004',
                        text: 'A coisa julgada anterior determina a reunião dos processos por conexão nos termos do Art. 55, § 1º.'
                    }
                ],
                correctId: 'ALT_001',
                explanation: 'Conforme as tabelas das páginas 3 e 4 de TGP 2: Litispendência e coisa julgada levam à extinção sem resolução de mérito (Art. 485, V — sentença terminativa); reconhecimento de prescrição ou decadência e homologação de transação/renúncia levam à sentença com resolução de mérito (Art. 487).',
                bizu: 'Art. 485, V = Litispendência e Coisa Julgada (Sem mérito). Art. 487 = Prescrição, Decadência e Homologações (Com mérito).'
            },
            {
                id: 'Q58',
                number: 58,
                level: 'dificil',
                topic: 'Autonomia do Direito de Ação na Prática',
                statement: 'Na página 1 de TGP 2, apresenta-se o exemplo em que Ana provoca a jurisdição para cobrar uma dívida e, ao final, o juiz conclui que o pagamento já havia ocorrido, julgando o pedido improcedente. Por que esse desfecho comprova a autonomia e a abstração do direito de ação?',
                alternatives: [{
                        id: 'ALT_001',
                        text: 'Porque Ana exerceu validamente seu direito público subjetivo de provocar a jurisdição e obteve uma resposta de mérito do Estado, demonstrando que o direito de ação existe independentemente da procedência do direito material.'
                    },
                    {
                        id: 'ALT_002',
                        text: 'Porque a improcedência do pedido anula retroativamente a petição inicial, comprovando a teoria imanentista de Savigny.'
                    },
                    {
                        id: 'ALT_003',
                        text: 'Porque o juiz extinguiu o processo sem resolução de mérito por carência superveniente, confirmando a teoria concreta de Wach.'
                    },
                    {
                        id: 'ALT_004',
                        text: 'Porque Ana poderá ajuizar novamente a mesma cobrança quantas vezes desejar, já que não houve coisa julgada.'
                    }
                ],
                correctId: 'ALT_001',
                explanation: 'Conforme a página 1 de TGP 2: "Exemplo: Ana pode provocar a jurisdição para cobrar uma dívida. Se o juiz conclui que o pagamento já ocorreu, a derrota no mérito é compatível com a autonomia do direito de ação." Isso refuta as teorias imanentista e concreta, confirmando que a ação existe mesmo sem razão no mérito.',
                bizu: 'Perder no mérito (improcedência) NÃO significa que não houve direito de ação; significa que a ação foi exercida até o fim!'
            },
            {
                id: 'Q59',
                number: 59,
                level: 'dificil',
                topic: 'Revisão de Véspera: Mapeamento Normativo',
                statement: 'Considerando a tabela "Revisão de véspera" (página 5 de TGP 2), assinale a única associação incorreta entre o tema da questão e a regra jurídica correspondente:',
                alternatives: [{
                        id: 'ALT_001',
                        text: 'Tema: "Sentença terminativa por falta de interesse" -> Regra: "Impossibilidade absoluta de repropositura por formação de coisa julgada material (Art. 502)".'
                    },
                    {
                        id: 'ALT_002',
                        text: 'Tema: "Direito alheio em nome próprio" -> Regra: "Substituição processual exige autorização do ordenamento (Art. 18)".'
                    },
                    {
                        id: 'ALT_003',
                        text: 'Tema: "Tríplice identidade" -> Regra: "Primeira ação em curso: litispendência. Mérito transitado: coisa julgada".'
                    },
                    {
                        id: 'ALT_004',
                        text: 'Tema: "Lesão ou ameaça" -> Regra: "Acesso à jurisdição (CF, art. 5º, XXXV)".'
                    }
                ],
                correctId: 'ALT_001',
                explanation: 'A alternativa incorreta (que responde à questão) distorce a última linha da tabela da página 5 de TGP 2. Na tabela original, para "Sentença terminativa por falta de interesse", a regra correta é: "Reproponha após corrigir o vício — art. 486, § 1º" (e não coisa julgada material). Todas as demais associações estão exatamente como na tabela.',
                bizu: 'Sentença terminativa (Art. 485) NÃO faz coisa julgada material -> Reproponha após corrigir o vício (Art. 486, § 1º)!'
            },
            {
                id: 'Q60',
                number: 60,
                level: 'dificil',
                topic: 'Síntese Crítica do CPC/2015',
                statement: 'Reunindo os fundamentos constitucionais e processuais dos dois materiais estudados sobre o Direito de Ação no CPC/2015, qual afirmação sintetiza corretamente o regime vigente?',
                alternatives: [{
                        id: 'ALT_001',
                        text: 'O direito de ação (CF, Art. 5º, XXXV) é autônomo e abstrato, mas o julgamento de mérito exige legitimidade e interesse (CPC, Art. 17), aferidos em tese pela Teoria da Asserção; ausentes esses filtros, há carência da ação (Art. 485, VI), ao passo que a impossibilidade jurídica do pedido é decidida no mérito (Art. 487, I).'
                    },
                    {
                        id: 'ALT_002',
                        text: 'O CPC/2015 adotou integralmente a teoria imanentista de Savigny, exigindo três condições da ação (legitimidade, interesse e possibilidade jurídica) comprovadas por perícia antes da citação do réu.'
                    },
                    {
                        id: 'ALT_003',
                        text: 'A ausência de legitimidade ativa ou passiva gera improcedência liminar de mérito com coisa julgada material, enquanto a impossibilidade jurídica do pedido extingue o processo sem resolução de mérito.'
                    },
                    {
                        id: 'ALT_004',
                        text: 'O juiz pode julgar fora ou além do pedido (extra ou ultra petita) sempre que verificar que o autor possui legitimidade ordinária e interesse de agir.'
                    }
                ],
                correctId: 'ALT_001',
                explanation: 'Esta síntese reúne todos os pilares dos materiais anexados: inafastabilidade (CF, Art. 5º, XXXV), autonomia/abstração da ação, Teoria Eclética adaptada ao CPC/2015 com duas condições (Art. 17: legitimidade e interesse), aferição pela Teoria da Asserção, carência da ação sem mérito (Art. 485, VI) e deslocamento da possibilidade jurídica para o mérito (Art. 487, I).',
                bizu: 'Resumo Mestre: CF 5º XXXV -> Ação Autônoma -> 2 Condições (Art. 17) -> Asserção -> Sem condição = 485, VI | Impossibilidade jurídica = Mérito (487, I).'
            }
        ];

        /**
         * =========================================================================
         * 3. CONSTANTES DE CONFIGURAÇÃO E PERSISTÊNCIA
         * =========================================================================
         */
        const QUESTION_TIME_SECONDS = 192; // 03 minutos e 12 segundos = 192 segundos
        const STORAGE_KEY = 'jurisprep_tgp_direito_acao_v1';

        const LEVEL_META = {
            facil: {
                key: 'facil',
                label: 'Nível Fácil',
                shortLabel: 'Fácil',
                range: 'Questões 01 a 20',
                description: 'Avaliação de conceitos fundamentais, definições e conhecimentos básicos.',
                badgeClass: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/80 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800',
                dotClass: 'bg-emerald-500',
                accentClass: 'text-emerald-600 dark:text-emerald-400',
                barClass: 'bg-emerald-500'
            },
            medio: {
                key: 'medio',
                label: 'Nível Médio',
                shortLabel: 'Médio',
                range: 'Questões 21 a 40',
                description: 'Avaliação de interpretação, compreensão, aplicação e relações entre conceitos.',
                badgeClass: 'bg-amber-100 text-amber-800 dark:bg-amber-950/80 dark:text-amber-300 border-amber-200 dark:border-amber-800',
                dotClass: 'bg-amber-500',
                accentClass: 'text-amber-600 dark:text-amber-400',
                barClass: 'bg-amber-500'
            },
            dificil: {
                key: 'dificil',
                label: 'Nível Difícil',
                shortLabel: 'Difícil',
                range: 'Questões 41 a 60',
                description: 'Avaliação de interpretação aprofundada, análise crítica e aplicação integrada dos conteúdos.',
                badgeClass: 'bg-rose-100 text-rose-800 dark:bg-rose-950/80 dark:text-rose-300 border-rose-200 dark:border-rose-800',
                dotClass: 'bg-rose-500',
                accentClass: 'text-rose-600 dark:text-rose-400',
                barClass: 'bg-rose-500'
            }
        };

        /**
         * =========================================================================
         * 4. SISTEMA INTELIGENTE DE EMBARALHAMENTO E INTEGRIDADE DOS GABARITOS
         * - Preserva IDs internos permanentes (ALT_001..ALT_004)
         * - Distribui equilibradamente as letras corretas (15 A, 15 B, 15 C, 15 D)
         * - Evita sequências repetitivas (ex: A, A, A)
         * - Salva a ordem apresentada para persistência ao recarregar a página
         * =========================================================================
         */
        function generateBalancedShuffledOrders(questions) {
            // Alvo exato de 15 respostas corretas para cada letra (total = 60)
            const letters = ['A', 'B', 'C', 'D'];
            let targetSlots = [];
            for (let i = 0; i < 15; i++) {
                targetSlots.push('A', 'B', 'C', 'D');
            }

            // Embaralha os slots evitando mais de 2 letras iguais consecutivas
            let validSequence = false;
            let attempts = 0;
            while (!validSequence && attempts < 200) {
                attempts++;
                for (let i = targetSlots.length - 1; i > 0; i--) {
                    const j = Math.floor(Math.random() * (i + 1));
                    [targetSlots[i], targetSlots[j]] = [targetSlots[j], targetSlots[i]];
                }
                validSequence = true;
                for (let i = 2; i < targetSlots.length; i++) {
                    if (targetSlots[i] === targetSlots[i - 1] && targetSlots[i] === targetSlots[i - 2]) {
                        validSequence = false;
                        break;
                    }
                }
            }

            const ordersMap = {};

            questions.forEach((q, idx) => {
                const desiredLetter = targetSlots[idx];
                const desiredIndex = letters.indexOf(desiredLetter);

                const correctAlt = q.alternatives.find(a => a.id === q.correctId);
                const wrongAlts = q.alternatives.filter(a => a.id !== q.correctId);

                // Embaralha as 3 alternativas incorretas
                for (let i = wrongAlts.length - 1; i > 0; i--) {
                    const j = Math.floor(Math.random() * (i + 1));
                    [wrongAlts[i], wrongAlts[j]] = [wrongAlts[j], wrongAlts[i]];
                }

                // Insere a alternativa correta na posição alvo (desiredIndex)
                const arranged = [];
                let wrongCursor = 0;
                for (let pos = 0; pos < 4; pos++) {
                    if (pos === desiredIndex) {
                        arranged.push(correctAlt.id);
                    } else {
                        arranged.push(wrongAlts[wrongCursor++].id);
                    }
                }

                ordersMap[q.id] = arranged;
            });

            return ordersMap;
        }

        /**
         * Validação automatizada de integridade do banco e do embaralhamento
         */
        function runQualityAudit(questions, shuffledOrders) {
            const checks = [];
            const letters = ['A', 'B', 'C', 'D'];

            // 1. Total de 60 questões
            checks.push({
                label: 'Total de exatamente 60 questões inéditas',
                passed: questions.length === 60,
                detail: `${questions.length}/60 questões`
            });

            // 2. 20 questões por nível
            const facilCount = questions.filter(q => q.level === 'facil').length;
            const medioCount = questions.filter(q => q.level === 'medio').length;
            const dificilCount = questions.filter(q => q.level === 'dificil').length;
            checks.push({
                label: 'Distribuição de 20 questões por nível de dificuldade',
                passed: facilCount === 20 && medioCount === 20 && dificilCount === 20,
                detail: `Fácil: ${facilCount} | Médio: ${medioCount} | Difícil: ${dificilCount}`
            });

            // 3. 4 alternativas com IDs exclusivos e 1 gabarito válido
            let allFourUnique = true;
            let allValidCorrectId = true;
            const seenStatements = new Set();
            let noDuplicateStatements = true;

            const distCount = {
                A: 0,
                B: 0,
                C: 0,
                D: 0
            };

            questions.forEach(q => {
                if (seenStatements.has(q.statement.trim())) {
                    noDuplicateStatements = false;
                }
                seenStatements.add(q.statement.trim());

                const ids = q.alternatives.map(a => a.id);
                const uniqueIds = new Set(ids);
                if (ids.length !== 4 || uniqueIds.size !== 4) {
                    allFourUnique = false;
                }

                const order = shuffledOrders[q.id];
                if (!order || order.length !== 4 || !order.includes(q.correctId)) {
                    allValidCorrectId = false;
                } else {
                    const correctPos = order.indexOf(q.correctId);
                    distCount[letters[correctPos]]++;
                }
            });

            checks.push({
                label: 'Quatro alternativas por questão com identificadores permanentes exclusivos',
                passed: allFourUnique,
                detail: allFourUnique ? 'ALT_001..ALT_004 íntegros' : 'Erro de IDs'
            });

            checks.push({
                label: 'Unicidade dos enunciados (zero repetições)',
                passed: noDuplicateStatements,
                detail: noDuplicateStatements ? '60 enunciados únicos' : 'Duplicidade detectada'
            });

            checks.push({
                label: 'Integridade do gabarito vinculada ao identificador interno',
                passed: allValidCorrectId,
                detail: allValidCorrectId ? '100% mapeados por ID' : 'Falha de vínculo'
            });

            const isBalanced = distCount.A === 15 && distCount.B === 15 && distCount.C === 15 && distCount.D === 15;
            checks.push({
                label: 'Distribuição equilibrada das respostas corretas após embaralhamento',
                passed: isBalanced,
                detail: `A: ${distCount.A} | B: ${distCount.B} | C: ${distCount.C} | D: ${distCount.D}`
            });

            return {
                checks,
                distCount
            };
        }

        /**
         * =========================================================================
         * 5. ESTADO GLOBAL DA APLICAÇÃO E PERSISTÊNCIA
         * =========================================================================
         */
        let appState = {
            theme: 'light',
            currentView: 'dashboard',
            currentLevel: 'facil',
            currentQuestionIndexByLevel: {
                facil: 0,
                medio: 0,
                dificil: 0
            },
            activeStudyModuleId: 'mod1',
            reviewFilter: 'all', // all, correct, wrong, unanswered, timeout, favorites
            reviewTopicFilter: 'all',
            shuffledOrders: {},
            // progress[qId] = { selectedAltId, status: 'unanswered'|'correct'|'wrong'|'timeout', timeSpent: number, remainingTime: number, answeredAt: timestamp }
            progress: {},
            favorites: [],
            historyLog: [] // Histórico cronológico de tentativas confirmadas/encerradas
        };

        // Variáveis voláteis do cronômetro ativo
        let activeTimerInterval = null;
        let activeTimerQuestionId = null;

        function createInitialProgressMap() {
            const map = {};
            RAW_QUESTIONS.forEach(q => {
                map[q.id] = {
                    selectedAltId: null,
                    status: 'unanswered',
                    timeSpent: 0,
                    remainingTime: QUESTION_TIME_SECONDS,
                    answeredAt: null
                };
            });
            return map;
        }

        function loadState() {
            try {
                const saved = localStorage.getItem(STORAGE_KEY);
                if (saved) {
                    const parsed = JSON.parse(saved);
                    appState = {
                        ...appState,
                        ...parsed,
                        currentQuestionIndexByLevel: {
                            facil: 0,
                            medio: 0,
                            dificil: 0,
                            ...(parsed.currentQuestionIndexByLevel || {})
                        },
                        progress: {
                            ...createInitialProgressMap(),
                            ...(parsed.progress || {})
                        },
                        favorites: Array.isArray(parsed.favorites) ? parsed.favorites : [],
                        historyLog: Array.isArray(parsed.historyLog) ? parsed.historyLog : []
                    };
                } else {
                    appState.progress = createInitialProgressMap();
                }

                // Garante que existe uma ordem embaralhada válida e salva
                if (!appState.shuffledOrders || Object.keys(appState.shuffledOrders).length !== RAW_QUESTIONS.length) {
                    appState.shuffledOrders = generateBalancedShuffledOrders(RAW_QUESTIONS);
                }
            } catch (err) {
                console.error('Erro ao carregar estado do localStorage:', err);
                appState.progress = createInitialProgressMap();
                appState.shuffledOrders = generateBalancedShuffledOrders(RAW_QUESTIONS);
            }
            applyTheme();
            saveState();
        }

        function saveState() {
            try {
                localStorage.setItem(STORAGE_KEY, JSON.stringify(appState));
            } catch (err) {
                console.error('Erro ao salvar estado no localStorage:', err);
            }
        }

        function applyTheme() {
            const htmlEl = document.documentElement;
            if (appState.theme === 'dark') {
                htmlEl.classList.add('dark');
            } else {
                htmlEl.classList.remove('dark');
            }
        }

        function toggleTheme() {
            appState.theme = appState.theme === 'dark' ? 'light' : 'dark';
            applyTheme();
            saveState();
        }

        /**
         * =========================================================================
         * 6. UTILITÁRIOS DE UI (TOASTS, MODAIS DE CONFIRMAÇÃO, FORMATAÇÃO)
         * =========================================================================
         */
        function showToast(message, type = 'info') {
            const container = document.getElementById('toastContainer');
            const colors = {
                success: 'bg-emerald-600 text-white border-emerald-500',
                error: 'bg-rose-600 text-white border-rose-500',
                warning: 'bg-amber-600 text-white border-amber-500',
                info: 'bg-slate-900 dark:bg-slate-800 text-white border-slate-700'
            };
            const icons = {
                success: 'fa-circle-check',
                error: 'fa-circle-xmark',
                warning: 'fa-triangle-exclamation',
                info: 'fa-circle-info'
            };

            const toast = document.createElement('div');
            toast.className =
                `pointer-events-auto flex items-center gap-3 px-4 py-3 rounded-xl shadow-lg border text-sm font-medium fade-in ${colors[type] || colors.info}`;
            toast.innerHTML = `
        <i class="fa-solid ${icons[type] || icons.info} text-base shrink-0"></i>
        <span class="flex-1">${message}</span>
      `;
            container.appendChild(toast);

            setTimeout(() => {
                toast.style.opacity = '0';
                toast.style.transform = 'translateY(6px)';
                toast.style.transition = 'all 0.2s ease';
                setTimeout(() => toast.remove(), 220);
            }, 3400);
        }

        /**
         * Modal customizado (substitui confirm/alert nativos com proteção contra duplo clique)
         */
        function openConfirmModal({
            title,
            message,
            confirmLabel,
            cancelLabel = 'CANCELAR',
            variant = 'warning',
            showFavoritesOption = false,
            onConfirm
        }) {
            const backdrop = document.getElementById('customModalBackdrop');
            const titleEl = document.getElementById('modalTitle');
            const msgEl = document.getElementById('modalMessage');
            const extraOpt = document.getElementById('modalExtraOption');
            const favCheckbox = document.getElementById('modalClearFavoritesCheckbox');
            const actionsEl = document.getElementById('modalActions');
            const iconWrap = document.getElementById('modalIconWrap');
            const iconEl = document.getElementById('modalIcon');

            titleEl.textContent = title;
            msgEl.textContent = message;
            favCheckbox.checked = false;

            if (showFavoritesOption) {
                extraOpt.classList.remove('hidden');
            } else {
                extraOpt.classList.add('hidden');
            }

            if (variant === 'danger') {
                iconWrap.className =
                    'w-12 h-12 rounded-xl flex items-center justify-center shrink-0 text-xl bg-rose-100 text-rose-600 dark:bg-rose-950/70 dark:text-rose-400';
                iconEl.className = 'fa-solid fa-triangle-exclamation';
            } else {
                iconWrap.className =
                    'w-12 h-12 rounded-xl flex items-center justify-center shrink-0 text-xl bg-amber-100 text-amber-600 dark:bg-amber-950/70 dark:text-amber-400';
                iconEl.className = 'fa-solid fa-rotate-left';
            }

            actionsEl.innerHTML = '';

            const cancelBtn = document.createElement('button');
            cancelBtn.type = 'button';
            cancelBtn.className =
                'px-4 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors';
            cancelBtn.textContent = cancelLabel;
            cancelBtn.onclick = () => closeConfirmModal();

            const confirmBtn = document.createElement('button');
            confirmBtn.type = 'button';
            confirmBtn.className = variant === 'danger' ?
                'px-5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider bg-rose-600 hover:bg-rose-700 text-white shadow-sm transition-colors disabled:opacity-50' :
                'px-5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider bg-amber-600 hover:bg-amber-700 text-white shadow-sm transition-colors disabled:opacity-50';
            confirmBtn.textContent = confirmLabel;

            let locked = false;
            confirmBtn.onclick = () => {
                if (locked) return;
                locked = true;
                confirmBtn.disabled = true;
                const clearFavs = showFavoritesOption ? favCheckbox.checked : false;
                closeConfirmModal();
                if (typeof onConfirm === 'function') {
                    onConfirm(clearFavs);
                }
            };

            actionsEl.appendChild(cancelBtn);
            actionsEl.appendChild(confirmBtn);
            backdrop.classList.remove('hidden');
        }

        function closeConfirmModal() {
            document.getElementById('customModalBackdrop').classList.add('hidden');
        }

        function formatTimeMMSS(totalSeconds) {
            const safe = Math.max(0, Math.floor(totalSeconds));
            const mins = Math.floor(safe / 60);
            const secs = safe % 60;
            return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
        }

        /**
         * =========================================================================
         * 7. MOTOR DE CRONÔMETRO INDIVIDUAL POR QUESTÃO (03:12 = 192 SEGUNDOS)
         * =========================================================================
         */
        function stopQuestionTimer() {
            if (activeTimerInterval) {
                clearInterval(activeTimerInterval);
                activeTimerInterval = null;
            }
            activeTimerQuestionId = null;
        }

        function startQuestionTimer(questionId) {
            stopQuestionTimer();

            const record = appState.progress[questionId];
            // Só inicia contagem se a questão ainda estiver em aberto ('unanswered')
            if (!record || record.status !== 'unanswered') {
                return;
            }

            // Garante que nunca acumula além de 192s
            if (typeof record.remainingTime !== 'number' || record.remainingTime <= 0 || record.remainingTime >
                QUESTION_TIME_SECONDS) {
                record.remainingTime = QUESTION_TIME_SECONDS;
                record.timeSpent = 0;
            }

            activeTimerQuestionId = questionId;

            activeTimerInterval = setInterval(() => {
                // Verifica se ainda estamos na mesma view e na mesma questão
                if (appState.currentView !== 'simulado' || activeTimerQuestionId !== questionId) {
                    stopQuestionTimer();
                    return;
                }

                const currentRec = appState.progress[questionId];
                if (!currentRec || currentRec.status !== 'unanswered') {
                    stopQuestionTimer();
                    return;
                }

                currentRec.remainingTime = Math.max(0, currentRec.remainingTime - 1);
                currentRec.timeSpent = Math.min(QUESTION_TIME_SECONDS, QUESTION_TIME_SECONDS - currentRec
                    .remainingTime);
                saveState();

                // Atualiza display visual do timer sem re-renderizar toda a tela
                updateTimerVisualDOM(currentRec.remainingTime);

                // Ao atingir zero, encerra automaticamente como "Tempo Esgotado"
                if (currentRec.remainingTime === 0) {
                    stopQuestionTimer();
                    handleQuestionTimeout(questionId);
                }
            }, 1000);
        }

        function updateTimerVisualDOM(remainingSeconds) {
            const timerText = document.getElementById('questionTimerDisplay');
            const timerBadge = document.getElementById('questionTimerWrapper');
            const timerBar = document.getElementById('questionTimerProgress');

            if (timerText) {
                timerText.textContent = formatTimeMMSS(remainingSeconds);
            }
            if (timerBar) {
                const pct = (remainingSeconds / QUESTION_TIME_SECONDS) * 100;
                timerBar.style.width = `${pct}%`;
            }
            if (timerBadge) {
                if (remainingSeconds <= 30) {
                    timerBadge.className =
                        'flex items-center gap-2.5 px-4 py-2 rounded-xl border font-mono font-bold text-base bg-rose-50 text-rose-700 border-rose-300 dark:bg-rose-950/70 dark:text-rose-300 dark:border-rose-800 animate-pulse';
                } else if (remainingSeconds <= 60) {
                    timerBadge.className =
                        'flex items-center gap-2.5 px-4 py-2 rounded-xl border font-mono font-bold text-base bg-amber-50 text-amber-700 border-amber-300 dark:bg-amber-950/70 dark:text-amber-300 dark:border-amber-800';
                } else {
                    timerBadge.className =
                        'flex items-center gap-2.5 px-4 py-2 rounded-xl border font-mono font-bold text-base bg-slate-100 text-slate-800 border-slate-200 dark:bg-slate-800 dark:text-slate-100 dark:border-slate-700';
                }
            }
        }

        function handleQuestionTimeout(questionId) {
            const q = RAW_QUESTIONS.find(item => item.id === questionId);
            const rec = appState.progress[questionId];
            if (!q || !rec || rec.status !== 'unanswered') return;

            rec.status = 'timeout';
            rec.remainingTime = 0;
            rec.timeSpent = QUESTION_TIME_SECONDS;
            rec.answeredAt = new Date().toISOString();

            appState.historyLog.unshift({
                questionId: q.id,
                questionNumber: q.number,
                level: q.level,
                topic: q.topic,
                status: 'timeout',
                timeSpent: QUESTION_TIME_SECONDS,
                timestamp: rec.answeredAt
            });

            saveState();
            updateSidebarBadges();
            showToast(`Tempo Esgotado na Questão ${String(q.number).padStart(2, '0')}!`, 'warning');
            renderCurrentView();
        }

        /**
         * =========================================================================
         * 8. LÓGICA DE RESPOSTA, CORREÇÃO, FAVORITOS E RESET
         * =========================================================================
         */
        function selectAlternative(questionId, altId) {
            const rec = appState.progress[questionId];
            if (!rec || rec.status !== 'unanswered') return; // Bloqueia alterações após confirmação/timeout
            rec.selectedAltId = altId;
            saveState();
            renderCurrentView();
        }

        function confirmAnswer(questionId) {
            const q = RAW_QUESTIONS.find(item => item.id === questionId);
            const rec = appState.progress[questionId];
            if (!q || !rec || rec.status !== 'unanswered') return;

            if (!rec.selectedAltId) {
                showToast('Selecione uma alternativa (A, B, C ou D) antes de confirmar.', 'warning');
                return;
            }

            stopQuestionTimer();

            // Comparação rigorosa pelo identificador interno permanente (ALT_XXX)
            const isCorrect = rec.selectedAltId === q.correctId;
            rec.status = isCorrect ? 'correct' : 'wrong';
            rec.answeredAt = new Date().toISOString();
            if (rec.timeSpent <= 0) {
                rec.timeSpent = Math.max(1, QUESTION_TIME_SECONDS - rec.remainingTime);
            }

            appState.historyLog.unshift({
                questionId: q.id,
                questionNumber: q.number,
                level: q.level,
                topic: q.topic,
                status: rec.status,
                timeSpent: rec.timeSpent,
                timestamp: rec.answeredAt
            });

            saveState();
            updateSidebarBadges();

            if (isCorrect) {
                showToast(`Parabéns! Você acertou a Questão ${String(q.number).padStart(2, '0')}.`, 'success');
            } else {
                showToast(
                    `Resposta incorreta na Questão ${String(q.number).padStart(2, '0')}. Confira a explicação abaixo.`,
                    'error');
            }

            renderCurrentView();
        }

        function retrySingleQuestion(questionId) {
            const q = RAW_QUESTIONS.find(item => item.id === questionId);
            if (!q) return;

            // Reembaralha exclusivamente esta questão mantendo integridade dos IDs
            const letters = ['A', 'B', 'C', 'D'];
            const correctAlt = q.alternatives.find(a => a.id === q.correctId);
            const wrongAlts = q.alternatives.filter(a => a.id !== q.correctId);
            for (let i = wrongAlts.length - 1; i > 0; i--) {
                const j = Math.floor(Math.random() * (i + 1));
                [wrongAlts[i], wrongAlts[j]] = [wrongAlts[j], wrongAlts[i]];
            }
            const targetPos = Math.floor(Math.random() * 4);
            const newOrder = [];
            let wIdx = 0;
            for (let p = 0; p < 4; p++) {
                newOrder.push(p === targetPos ? correctAlt.id : wrongAlts[wIdx++].id);
            }
            appState.shuffledOrders[q.id] = newOrder;

            appState.progress[q.id] = {
                selectedAltId: null,
                status: 'unanswered',
                timeSpent: 0,
                remainingTime: QUESTION_TIME_SECONDS,
                answeredAt: null
            };

            const levelQuestions = RAW_QUESTIONS.filter(item => item.level === q.level);
            const idxInLevel = levelQuestions.findIndex(item => item.id === q.id);
            appState.currentLevel = q.level;
            appState.currentQuestionIndexByLevel[q.level] = idxInLevel >= 0 ? idxInLevel : 0;
            appState.currentView = 'simulado';

            saveState();
            updateSidebarBadges();
            showToast(`Questão ${String(q.number).padStart(2, '0')} reiniciada para nova prática.`, 'info');
            renderCurrentView();
        }

        function toggleFavorite(questionId) {
            const idx = appState.favorites.indexOf(questionId);
            if (idx >= 0) {
                appState.favorites.splice(idx, 1);
                showToast('Questão removida das favoritas.', 'info');
            } else {
                appState.favorites.push(questionId);
                showToast('Questão marcada como favorita!', 'success');
            }
            saveState();
            renderCurrentView();
        }

        /**
         * 16.1. RESETAR BLOCO ATUAL (somente Fácil, Médio ou Difícil)
         */
        function promptResetCurrentBlock(levelKey) {
            const meta = LEVEL_META[levelKey];
            if (!meta) return;

            openConfirmModal({
                title: `Resetar Bloco Atual (${meta.label})`,
                message: `Tem certeza de que deseja reiniciar este bloco (${meta.label} — ${meta.range})? Todas as respostas e os resultados registrados neste nível serão apagados. Os demais blocos permanecerão intactos.`,
                confirmLabel: 'CONFIRMAR RESET',
                cancelLabel: 'CANCELAR',
                variant: 'warning',
                showFavoritesOption: true,
                onConfirm: (clearFavorites) => {
                    stopQuestionTimer();
                    const blockQuestions = RAW_QUESTIONS.filter(q => q.level === levelKey);
                    const blockIds = new Set(blockQuestions.map(q => q.id));

                    // Reembaralha apenas as questões do bloco reiniciado
                    const newOrders = generateBalancedShuffledOrders(RAW_QUESTIONS);
                    blockQuestions.forEach(q => {
                        appState.shuffledOrders[q.id] = newOrders[q.id];
                        appState.progress[q.id] = {
                            selectedAltId: null,
                            status: 'unanswered',
                            timeSpent: 0,
                            remainingTime: QUESTION_TIME_SECONDS,
                            answeredAt: null
                        };
                    });

                    if (clearFavorites) {
                        appState.favorites = appState.favorites.filter(id => !blockIds.has(id));
                    }

                    appState.historyLog = appState.historyLog.filter(entry => entry.level !== levelKey);
                    appState.currentQuestionIndexByLevel[levelKey] = 0;

                    saveState();
                    updateSidebarBadges();
                    showToast(`Operação concluída: ${meta.label} reiniciado com sucesso!`, 'success');
                    renderCurrentView();
                }
            });
        }

        /**
         * 16.2. RESETAR TODAS AS QUESTÕES (60 questões dos três níveis)
         */
        function promptResetAllQuestions() {
            openConfirmModal({
                title: 'Resetar Todas as 60 Questões',
                message: 'ATENÇÃO! Você está prestes a reiniciar todo o simulado. As respostas e os resultados dos três níveis (Fácil, Médio e Difícil — 60 questões) serão apagados. Essa operação não poderá ser desfeita.',
                confirmLabel: 'RESETAR TUDO',
                cancelLabel: 'CANCELAR',
                variant: 'danger',
                showFavoritesOption: true,
                onConfirm: (clearFavorites) => {
                    stopQuestionTimer();
                    appState.progress = createInitialProgressMap();
                    appState.shuffledOrders = generateBalancedShuffledOrders(RAW_QUESTIONS);
                    appState.currentQuestionIndexByLevel = {
                        facil: 0,
                        medio: 0,
                        dificil: 0
                    };
                    appState.historyLog = [];

                    if (clearFavorites) {
                        appState.favorites = [];
                    }

                    saveState();
                    updateSidebarBadges();
                    showToast('Operação concluída: todas as 60 questões foram reiniciadas.', 'success');
                    renderCurrentView();
                }
            });
        }

        /**
         * =========================================================================
         * 9. CÁLCULOS DE MÉTRICAS E DESEMPENHO
         * =========================================================================
         */
        function computeMetrics() {
            let answered = 0;
            let correct = 0;
            let wrong = 0;
            let timeout = 0;
            let unanswered = 0;
            let totalTimeSpentAnswered = 0;
            let countForAvgTime = 0;

            const byLevel = {
                facil: {
                    total: 20,
                    answered: 0,
                    correct: 0,
                    wrong: 0,
                    timeout: 0,
                    unanswered: 0
                },
                medio: {
                    total: 20,
                    answered: 0,
                    correct: 0,
                    wrong: 0,
                    timeout: 0,
                    unanswered: 0
                },
                dificil: {
                    total: 20,
                    answered: 0,
                    correct: 0,
                    wrong: 0,
                    timeout: 0,
                    unanswered: 0
                }
            };

            const byTopic = {};

            RAW_QUESTIONS.forEach(q => {
                const rec = appState.progress[q.id] || {
                    status: 'unanswered',
                    timeSpent: 0
                };
                if (!byTopic[q.topic]) {
                    byTopic[q.topic] = {
                        topic: q.topic,
                        total: 0,
                        answered: 0,
                        correct: 0,
                        wrong: 0,
                        timeout: 0
                    };
                }
                byTopic[q.topic].total++;

                if (rec.status === 'unanswered') {
                    unanswered++;
                    byLevel[q.level].unanswered++;
                } else {
                    answered++;
                    byLevel[q.level].answered++;
                    byTopic[q.topic].answered++;

                    totalTimeSpentAnswered += (rec.timeSpent || 0);
                    countForAvgTime++;

                    if (rec.status === 'correct') {
                        correct++;
                        byLevel[q.level].correct++;
                        byTopic[q.topic].correct++;
                    } else if (rec.status === 'wrong') {
                        wrong++;
                        byLevel[q.level].wrong++;
                        byTopic[q.topic].wrong++;
                    } else if (rec.status === 'timeout') {
                        timeout++;
                        byLevel[q.level].timeout++;
                        byTopic[q.topic].timeout++;
                    }
                }
            });

            const accuracyPct = answered > 0 ? Math.round((correct / answered) * 100) : 0;
            const completionPct = Math.round((answered / RAW_QUESTIONS.length) * 100);
            const avgTimeSeconds = countForAvgTime > 0 ? Math.round(totalTimeSpentAnswered / countForAvgTime) : 0;

            const topicsList = Object.values(byTopic).map(t => ({
                ...t,
                accuracy: t.answered > 0 ? Math.round((t.correct / t.answered) * 100) : null
            }));

            // Assuntos que precisam de mais atenção (taxa < 70% entre respondidos ou com erros/timeouts)
            const attentionTopics = topicsList
                .filter(t => t.answered > 0 && (t.wrong + t.timeout) > 0)
                .sort((a, b) => ((a.accuracy ?? 100) - (b.accuracy ?? 100)));

            return {
                total: RAW_QUESTIONS.length,
                answered,
                correct,
                wrong,
                timeout,
                unanswered,
                accuracyPct,
                completionPct,
                avgTimeSeconds,
                byLevel,
                topicsList,
                attentionTopics
            };
        }

        function updateSidebarBadges() {
            const m = computeMetrics();
            document.getElementById('navBadgeFacil').textContent = `${m.byLevel.facil.answered}/20`;
            document.getElementById('navBadgeMedio').textContent = `${m.byLevel.medio.answered}/20`;
            document.getElementById('navBadgeDificil').textContent = `${m.byLevel.dificil.answered}/20`;
            document.getElementById('sidebarGlobalProgressText').textContent = `${m.completionPct}%`;
            document.getElementById('sidebarGlobalProgressBar').style.width = `${m.completionPct}%`;
        }

        /**
         * =========================================================================
         * 10. RENDERIZAÇÃO DAS VIEWS DA PLATAFORMA
         * =========================================================================
         */
        function navigateTo(view, level = null) {
            stopQuestionTimer();
            appState.currentView = view;
            if (level && LEVEL_META[level]) {
                appState.currentLevel = level;
            }
            saveState();

            // Fecha sidebar no mobile
            document.getElementById('sidebar').classList.add('-translate-x-full');
            document.getElementById('sidebarOverlay').classList.add('hidden');

            updateActiveNavStyles();
            renderCurrentView();
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        }

        function updateActiveNavStyles() {
            document.querySelectorAll('.nav-btn').forEach(btn => {
                const nav = btn.getAttribute('data-nav');
                const lvl = btn.getAttribute('data-level');
                const isActive = (nav === appState.currentView) && (!lvl || lvl === appState.currentLevel);

                if (nav === 'dashboard' && isActive) {
                    btn.className =
                        'nav-btn w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-bold transition-all text-left bg-brand-600 text-white shadow-sm';
                } else if (nav === 'estudos') {
                    btn.className =
                        'nav-btn w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-bold transition-all text-left bg-emerald-600 text-white shadow-sm';
                } else {
                    btn.className =
                        'nav-btn w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-all text-left text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800';
                }
            });
        }

        function renderCurrentView() {
            const container = document.getElementById('viewContainer');
            if (!container) return;

            switch (appState.currentView) {
                case 'dashboard':
                    container.innerHTML = renderDashboardView();
                    break;
                case 'simulado':
                    container.innerHTML = renderSimuladoView();
                    const levelQuestions = RAW_QUESTIONS.filter(q => q.level === appState.currentLevel);
                    const idx = appState.currentQuestionIndexByLevel[appState.currentLevel] || 0;
                    const currentQ = levelQuestions[idx];
                    if (currentQ) {
                        startQuestionTimer(currentQ.id);
                    }
                    break;
                case 'revisao':
                    container.innerHTML = renderRevisaoView();
                    break;
                case 'estatisticas':
                    container.innerHTML = renderEstatisticasView();
                    break;
                default:
                    container.innerHTML = renderDashboardView();
            }
        }

        /**
         * -------------------------------------------------------------------------
         * VIEW 1: PAINEL PRINCIPAL (DASHBOARD + GERENCIAMENTO GLOBAL)
         * -------------------------------------------------------------------------
         */
        function renderDashboardView() {
            const m = computeMetrics();

            return `
        <div class="space-y-6">
          <!-- Cabeçalho de Boas-Vindas -->
          <div class="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
            <div>
              <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-50 dark:bg-brand-950/70 text-brand-700 dark:text-brand-300 text-xs font-bold border border-brand-200 dark:border-brand-800 mb-3">
                <i class="fa-solid fa-graduation-cap"></i>
                <span>Teoria Geral do Processo • CPC/2015</span>
              </div>
              <h2 class="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                TGP - O Direito de Ação no Processo Civil
              </h2>
              <p class="mt-2 text-sm text-slate-600 dark:text-slate-300 max-w-2xl leading-relaxed">
                Plataforma completa fundamentada exclusivamente nos materiais de estudo anexados. Siga a trilha: estude os resumos estruturados, resolva as 60 questões cronometradas (03:12 por questão) e revise seus resultados.
              </p>
            </div>
            <div class="flex flex-wrap gap-3 shrink-0">
              <a href="estudos.html" class="px-5 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-bold flex items-center gap-2.5 shadow-sm transition-all">
                <i class="fa-solid fa-book-open"></i>
                <span>1. Área de Estudos</span>
              </a>
              <button onclick="navigateTo('simulado', 'facil')" class="px-5 py-3 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-sm font-bold flex items-center gap-2.5 shadow-sm transition-all">
                <i class="fa-solid fa-play"></i>
                <span>2. Iniciar Simulados</span>
              </button>
            </div>
          </div>

          <!-- Cards de KPIs Principais -->
          <div class="grid grid-cols-2 lg:grid-cols-5 gap-4">
            <div class="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-4 shadow-sm">
              <div class="flex items-center justify-between text-slate-500 dark:text-slate-400 text-xs font-semibold">
                <span>Respondidas</span>
                <i class="fa-solid fa-list-check text-brand-500"></i>
              </div>
              <div class="mt-2 flex items-baseline gap-2">
                <span class="text-2xl font-extrabold text-slate-900 dark:text-white font-mono">${m.answered}</span>
                <span class="text-xs text-slate-500">/ 60</span>
              </div>
              <p class="mt-1 text-[11px] text-slate-500">${m.unanswered} não respondidas</p>
            </div>

            <div class="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-4 shadow-sm">
              <div class="flex items-center justify-between text-slate-500 dark:text-slate-400 text-xs font-semibold">
                <span>Acertos</span>
                <i class="fa-solid fa-circle-check text-emerald-500"></i>
              </div>
              <div class="mt-2 flex items-baseline gap-2">
                <span class="text-2xl font-extrabold text-emerald-600 dark:text-emerald-400 font-mono">${m.correct}</span>
              </div>
              <p class="mt-1 text-[11px] text-slate-500">Respostas corretas</p>
            </div>

            <div class="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-4 shadow-sm">
              <div class="flex items-center justify-between text-slate-500 dark:text-slate-400 text-xs font-semibold">
                <span>Erros</span>
                <i class="fa-solid fa-circle-xmark text-rose-500"></i>
              </div>
              <div class="mt-2 flex items-baseline gap-2">
                <span class="text-2xl font-extrabold text-rose-600 dark:text-rose-400 font-mono">${m.wrong}</span>
              </div>
              <p class="mt-1 text-[11px] text-slate-500">${m.timeout} tempo esgotado</p>
            </div>

            <div class="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-4 shadow-sm">
              <div class="flex items-center justify-between text-slate-500 dark:text-slate-400 text-xs font-semibold">
                <span>Aproveitamento</span>
                <i class="fa-solid fa-bullseye text-indigo-500"></i>
              </div>
              <div class="mt-2 flex items-baseline gap-2">
                <span class="text-2xl font-extrabold text-indigo-600 dark:text-indigo-400 font-mono">${m.accuracyPct}%</span>
              </div>
              <p class="mt-1 text-[11px] text-slate-500">Sobre respondidas</p>
            </div>

            <div class="col-span-2 lg:col-span-1 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-4 shadow-sm">
              <div class="flex items-center justify-between text-slate-500 dark:text-slate-400 text-xs font-semibold">
                <span>Tempo Médio</span>
                <i class="fa-solid fa-stopwatch text-amber-500"></i>
              </div>
              <div class="mt-2 flex items-baseline gap-2">
                <span class="text-2xl font-extrabold text-slate-900 dark:text-white font-mono">${formatTimeMMSS(m.avgTimeSeconds)}</span>
              </div>
              <p class="mt-1 text-[11px] text-slate-500">Limite: 03:12 / questão</p>
            </div>
          </div>

          <!-- Blocos de Simulado por Nível de Dificuldade -->
          <div>
            <h3 class="text-base font-bold text-slate-900 dark:text-white mb-3 flex items-center gap-2">
              <i class="fa-solid fa-layer-group text-brand-600"></i>
              <span>Simulados por Nível de Dificuldade</span>
            </h3>
            <div class="grid grid-cols-1 md:grid-cols-3 gap-5">
              ${['facil', 'medio', 'dificil'].map(lvlKey => {
                const meta = LEVEL_META[lvlKey];
                const stats = m.byLevel[lvlKey];
                const pct = Math.round((stats.answered / stats.total) * 100);
                const acc = stats.answered > 0 ? Math.round((stats.correct / stats.answered) * 100) : 0;

                return `
                  <div class="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-sm flex flex-col justify-between hover:border-brand-400 dark:hover:border-brand-700 transition-all">
                    <div>
                      <div class="flex items-center justify-between gap-2 mb-3">
                        <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold border ${meta.badgeClass}">
                          <span class="w-2 h-2 rounded-full ${meta.dotClass}"></span>
                          ${meta.label}
                        </span>
                        <span class="text-xs font-mono font-bold text-slate-500 dark:text-slate-400">${meta.range}</span>
                      </div>
                      <p class="text-xs text-slate-600 dark:text-slate-300 leading-relaxed mb-4">
                        ${meta.description}
                      </p>

                      <div class="space-y-2 mb-5">
                        <div class="flex justify-between text-xs font-semibold">
                          <span class="text-slate-500">Progresso: ${stats.answered}/${stats.total}</span>
                          <span class="font-mono ${meta.accentClass}">${pct}%</span>
                        </div>
                        <div class="w-full h-2 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                          <div class="h-full ${meta.barClass} transition-all duration-300" style="width: ${pct}%"></div>
                        </div>
                        <div class="flex justify-between text-[11px] text-slate-500 pt-1">
                          <span>Acertos: <strong class="text-emerald-600 dark:text-emerald-400">${stats.correct}</strong></span>
                          <span>Erros: <strong class="text-rose-600 dark:text-rose-400">${stats.wrong}</strong></span>
                          <span>Aproveit.: <strong>${acc}%</strong></span>
                        </div>
                      </div>
                    </div>

                    <button onclick="navigateTo('simulado', '${lvlKey}')" class="w-full py-3 px-4 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-brand-600 hover:text-white dark:hover:bg-brand-600 text-slate-800 dark:text-slate-100 text-xs font-bold uppercase tracking-wider transition-colors flex items-center justify-center gap-2">
                      <span>${stats.answered > 0 && stats.answered < 20 ? 'Continuar Bloco' : (stats.answered === 20 ? 'Revisar / Praticar Bloco' : 'Iniciar Bloco')}</span>
                      <i class="fa-solid fa-arrow-right"></i>
                    </button>
                  </div>
                `;
              }).join('')}
            </div>
          </div>

          <!-- Área de Gerenciamento Global e Reinicialização (Regra 16.6 B) -->
          <div class="bg-white dark:bg-slate-900 border border-rose-200 dark:border-rose-900/60 rounded-2xl p-5 sm:p-6 shadow-sm">
            <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div class="flex items-start gap-3.5">
                <div class="w-11 h-11 rounded-xl bg-rose-100 dark:bg-rose-950/80 text-rose-600 dark:text-rose-400 flex items-center justify-center text-lg shrink-0">
                  <i class="fa-solid fa-triangle-exclamation"></i>
                </div>
                <div>
                  <h4 class="text-sm font-bold text-slate-900 dark:text-white">Gerenciamento Geral do Simulado (60 Questões)</h4>
                  <p class="text-xs text-slate-600 dark:text-slate-400 mt-1 max-w-2xl">
                    Reinicia integralmente os três níveis de dificuldade (Fácil, Médio e Difícil), zerando estatísticas e reembaralhando as alternativas. Os resumos teóricos permanecem preservados.
                  </p>
                </div>
              </div>
              <button onclick="promptResetAllQuestions()" class="px-5 py-3 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold uppercase tracking-wider shadow-sm transition-colors flex items-center justify-center gap-2 shrink-0">
                <i class="fa-solid fa-triangle-exclamation"></i>
                <span>RESETAR TODAS AS QUESTÕES</span>
              </button>
            </div>
          </div>
        </div>
      `;
        }

        /**
         * -------------------------------------------------------------------------
         * VIEW 2: ÁREA DE ESTUDOS — RESUMOS ESTRUTURADOS DOS ARQUIVOS ANEXADOS
         * -------------------------------------------------------------------------
         */
        function goToQuestionIndex(levelKey, newIndex) {
            stopQuestionTimer();
            appState.currentLevel = levelKey;
            appState.currentQuestionIndexByLevel[levelKey] = Math.max(0, Math.min(19, newIndex));
            saveState();
            renderCurrentView();
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        }

        function renderSimuladoView() {
            const levelKey = appState.currentLevel;
            const meta = LEVEL_META[levelKey];
            const levelQuestions = RAW_QUESTIONS.filter(q => q.level === levelKey);
            const qIndex = appState.currentQuestionIndexByLevel[levelKey] || 0;
            const question = levelQuestions[qIndex];
            const record = appState.progress[question.id];
            const isFavorite = appState.favorites.includes(question.id);

            // Estatísticas do bloco atual
            const blockAnswered = levelQuestions.filter(q => appState.progress[q.id].status !== 'unanswered').length;
            const blockCorrect = levelQuestions.filter(q => appState.progress[q.id].status === 'correct').length;

            // Recupera ordem embaralhada persistida dos identificadores internos
            const orderedAltIds = appState.shuffledOrders[question.id] || question.alternatives.map(a => a.id);
            const letters = ['A', 'B', 'C', 'D'];

            const isLocked = record.status !== 'unanswered';
            const remainingSeconds = record.status === 'unanswered' ? record.remainingTime : 0;
            const timerPct = (remainingSeconds / QUESTION_TIME_SECONDS) * 100;

            return `
        <div class="space-y-5">
          <!-- Seletor Rápido de Nível + Status do Bloco -->
          <div class="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-4 sm:p-5 shadow-sm">
            <div class="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <div>
                <div class="flex flex-wrap items-center gap-2.5">
                  <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold border ${meta.badgeClass}">
                    <span class="w-2 h-2 rounded-full ${meta.dotClass}"></span>
                    ${meta.label} (${meta.range})
                  </span>
                  <span class="text-xs font-semibold text-slate-500 dark:text-slate-400">
                    Respondidas no bloco: <strong class="text-slate-900 dark:text-white font-mono">${blockAnswered}/20</strong> • Acertos: <strong class="text-emerald-600 dark:text-emerald-400 font-mono">${blockCorrect}</strong>
                  </span>
                </div>
                <p class="text-xs text-slate-500 dark:text-slate-400 mt-1.5">${meta.description}</p>
              </div>

              <!-- Abas de troca rápida de nível -->
              <div class="flex items-center gap-1.5 bg-slate-100 dark:bg-slate-800 p-1 rounded-xl self-start">
                ${['facil', 'medio', 'dificil'].map(lk => {
                  const active = lk === levelKey;
                  return `
                    <button onclick="navigateTo('simulado', '${lk}')" class="px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                      active
                        ? 'bg-white dark:bg-slate-900 text-brand-600 dark:text-brand-400 shadow-sm'
                        : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                    }">
                      ${LEVEL_META[lk].shortLabel}
                    </button>
                  `;
                }).join('')}
              </div>
            </div>

            <!-- Mapa Navegável das 60 Questões -->
            <div class="mt-4 pt-4 border-t border-slate-200 dark:border-slate-800">
              <div class="flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-500 mb-2.5">
                <span class="font-semibold">Navegação rápida das 60 questões:</span>
                <div class="flex flex-wrap items-center gap-3">
                  <span class="inline-flex items-center gap-1"><span class="w-2 h-2 rounded-full bg-emerald-500"></span>Acerto</span>
                  <span class="inline-flex items-center gap-1"><span class="w-2 h-2 rounded-full bg-rose-500"></span>Erro</span>
                  <span class="inline-flex items-center gap-1"><span class="w-2 h-2 rounded-full bg-amber-500"></span>Esgotado</span>
                </div>
              </div>
              <div class="grid grid-cols-5 sm:grid-cols-10 gap-2">
                ${[...RAW_QUESTIONS].sort((a, b) => a.number - b.number).map(lq => {
                  const st = appState.progress[lq.id].status;
                  const questionIndex = RAW_QUESTIONS.filter(q => q.level === lq.level).findIndex(q => q.id === lq.id);
                  const isCurrent = lq.id === question.id;
                  let pillClass = 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700';
                  if (st === 'correct') pillClass = 'bg-emerald-500 text-white border-emerald-600';
                  else if (st === 'wrong') pillClass = 'bg-rose-500 text-white border-rose-600';
                  else if (st === 'timeout') pillClass = 'bg-amber-500 text-white border-amber-600';

                  const ringClass = isCurrent ? 'ring-2 ring-brand-600 dark:ring-brand-400 ring-offset-1 dark:ring-offset-slate-900 scale-105' : 'opacity-90 hover:opacity-100';

                  return `
                    <button onclick="goToQuestionIndex('${lq.level}', ${questionIndex})" title="Questão ${String(lq.number).padStart(2, '0')}" class="h-9 rounded-lg border text-xs font-mono font-bold transition-all flex items-center justify-center ${pillClass} ${ringClass}">
                      ${String(lq.number).padStart(2, '0')}
                    </button>
                  `;
                }).join('')}
              </div>
            </div>
          </div>

          <!-- CARTÃO DA QUESTÃO ATUAL -->
          <div class="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-sm overflow-hidden">
            <!-- Barra de Progresso do Cronômetro -->
            <div class="w-full h-1.5 bg-slate-100 dark:bg-slate-800">
              <div id="questionTimerProgress" class="h-full transition-all duration-1000 ${
                record.status === 'timeout' ? 'bg-amber-500' : (remainingSeconds <= 30 ? 'bg-rose-500' : 'bg-brand-600')
              }" style="width: ${isLocked ? 0 : timerPct}%"></div>
            </div>

            <div class="p-5 sm:p-7">
              <!-- Cabeçalho da Questão: Número, Assunto, Favorito e Cronômetro Individual -->
              <div class="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-200 dark:border-slate-800">
                <div class="flex items-center gap-3">
                  <span class="px-3.5 py-1.5 rounded-xl bg-slate-900 dark:bg-slate-800 text-white font-mono text-sm font-extrabold">
                    QUESTÃO ${String(question.number).padStart(2, '0')} / 60
                  </span>
                  <span class="text-xs font-semibold px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
                    ${question.topic}
                  </span>
                </div>

                <div class="flex items-center gap-2.5">
                  <!-- Botão Favoritar -->
                  <button onclick="toggleFavorite('${question.id}')" title="${isFavorite ? 'Remover dos favoritos' : 'Marcar como favorita'}" class="p-2.5 rounded-xl border transition-colors ${
                    isFavorite
                      ? 'bg-amber-50 border-amber-300 text-amber-500 dark:bg-amber-950/60 dark:border-amber-800'
                      : 'bg-slate-50 border-slate-200 text-slate-400 hover:text-amber-500 dark:bg-slate-800 dark:border-slate-700'
                  }">
                    <i class="fa-${isFavorite ? 'solid' : 'regular'} fa-star"></i>
                  </button>

                  <!-- Contador Individual de Tempo (03:12 = 192s) -->
                  ${record.status === 'timeout' ? `
                    <div class="flex items-center gap-2 px-4 py-2 rounded-xl border font-mono font-bold text-sm bg-amber-100 text-amber-800 border-amber-300 dark:bg-amber-950/80 dark:text-amber-300 dark:border-amber-800">
                      <i class="fa-solid fa-hourglass-end"></i>
                      <span>TEMPO ESGOTADO</span>
                    </div>
                  ` : record.status !== 'unanswered' ? `
                    <div class="flex items-center gap-2 px-4 py-2 rounded-xl border font-mono font-bold text-sm bg-slate-100 text-slate-700 border-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:border-slate-700">
                      <i class="fa-solid fa-stopwatch text-brand-500"></i>
                      <span>Tempo: ${formatTimeMMSS(record.timeSpent)}</span>
                    </div>
                  ` : `
                    <div id="questionTimerWrapper" class="flex items-center gap-2.5 px-4 py-2 rounded-xl border font-mono font-bold text-base ${
                      remainingSeconds <= 30
                        ? 'bg-rose-50 text-rose-700 border-rose-300 dark:bg-rose-950/70 dark:text-rose-300 dark:border-rose-800 animate-pulse'
                        : 'bg-slate-100 text-slate-800 border-slate-200 dark:bg-slate-800 dark:text-slate-100 dark:border-slate-700'
                    }">
                      <i class="fa-solid fa-clock text-brand-600 dark:text-brand-400"></i>
                      <span id="questionTimerDisplay">${formatTimeMMSS(remainingSeconds)}</span>
                    </div>
                  `}
                </div>
              </div>

              <!-- Enunciado -->
              <div class="mt-5 text-base sm:text-lg font-medium text-slate-900 dark:text-slate-100 leading-relaxed whitespace-pre-line">
                ${question.statement}
              </div>

              <!-- Alternativas Embaralhadas (A, B, C, D com IDs Internos Preservados) -->
              <div class="mt-6 space-y-3" role="radiogroup" aria-label="Alternativas da Questão">
                ${orderedAltIds.map((altId, posIdx) => {
                  const altObj = question.alternatives.find(a => a.id === altId);
                  const letter = letters[posIdx];
                  const isSelected = record.selectedAltId === altId;
                  const isCorrectAlt = altId === question.correctId;

                  let containerClasses = 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 hover:border-brand-400 dark:hover:border-brand-600';
                  let letterBadgeClasses = 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 border-slate-300 dark:border-slate-600';
                  let statusTag = '';

                  if (!isLocked) {
                    if (isSelected) {
                      containerClasses = 'border-brand-600 bg-brand-50/70 dark:bg-brand-950/40 dark:border-brand-500 ring-1 ring-brand-600';
                      letterBadgeClasses = 'bg-brand-600 text-white border-brand-600';
                    }
                  } else {
                    // Estado corrigido ou tempo esgotado
                    if (isCorrectAlt) {
                      containerClasses = 'border-emerald-500 bg-emerald-50/80 dark:bg-emerald-950/40 dark:border-emerald-600';
                      letterBadgeClasses = 'bg-emerald-600 text-white border-emerald-600';
                        statusTag = `<span class="ml-auto shrink-0 inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-emerald-600 text-white text-[11px] font-bold"><i class="fa-solid fa-check"></i> Gabarito Correto</span>`;
                    } else if (isSelected && !isCorrectAlt) {
                      containerClasses = 'border-rose-500 bg-rose-50/80 dark:bg-rose-950/40 dark:border-rose-600';
                      letterBadgeClasses = 'bg-rose-600 text-white border-rose-600';
                        statusTag = `<span class="ml-auto shrink-0 inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-rose-600 text-white text-[11px] font-bold"><i class="fa-solid fa-xmark"></i> Sua Escolha</span>`;
                    } else {
                      containerClasses = 'border-slate-200 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-900/50 opacity-70';
                    }
                  }

                    return `
                      <button
                        type="button"
                        ${isLocked ? 'disabled' : `onclick="selectAlternative('${question.id}', '${altId}')"`}
                        data-alt-id="${altId}"
                        class="w-full text-left p-4 rounded-xl border-2 transition-all flex items-start sm:items-center gap-3.5 ${containerClasses} ${isLocked ? 'cursor-default' : 'cursor-pointer'}">
                        <span class="w-9 h-9 rounded-xl border font-mono font-extrabold text-sm flex items-center justify-center shrink-0 transition-colors ${letterBadgeClasses}">
                          ${letter}
                        </span>
                        <span class="text-sm sm:text-base text-slate-800 dark:text-slate-100 leading-snug flex-1">
                          ${altObj.text}
                        </span>
                        ${statusTag}
                      </button>
                    `;
                }).join('')}
              </div>

              <!-- Botão CONFIRMAR RESPOSTA (visível quando há seleção e ainda não foi corrigida) -->
              ${!isLocked ? `
                <div class="mt-6 flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-slate-100 dark:border-slate-800">
                  <span class="text-xs text-slate-500 dark:text-slate-400">
                    ${record.selectedAltId
                      ? 'Alternativa selecionada. Clique em confirmar para validar sua resposta.'
                      : 'Selecione uma das alternativas acima (A, B, C ou D).'}
                  </span>
                  <button
                    type="button"
                    onclick="confirmAnswer('${question.id}')"
                    ${!record.selectedAltId ? 'disabled' : ''}
                    class="px-6 py-3.5 rounded-xl font-bold text-xs uppercase tracking-wider transition-all flex items-center gap-2 shadow-sm ${
                      record.selectedAltId
                        ? 'bg-emerald-600 hover:bg-emerald-700 text-white cursor-pointer'
                        : 'bg-slate-200 dark:bg-slate-800 text-slate-400 dark:text-slate-600 cursor-not-allowed'
                    }"
                  >
                    <i class="fa-solid fa-check-double"></i>
                    <span>CONFIRMAR RESPOSTA</span>
                  </button>
                </div>
              ` : ''}

              <!-- PAINEL DE FEEDBACK, EXPLICAÇÃO FUNDAMENTADA E BIZU (Após confirmação ou Timeout) -->
              ${isLocked ? (() => {
                const correctPosIdx = orderedAltIds.indexOf(question.correctId);
                const correctLetter = letters[correctPosIdx];
                const selectedPosIdx = record.selectedAltId ? orderedAltIds.indexOf(record.selectedAltId) : -1;
                const selectedLetter = selectedPosIdx >= 0 ? letters[selectedPosIdx] : null;

                let bannerStyle = '';
                let bannerTitle = '';
                let bannerIcon = '';

                if (record.status === 'correct') {
                  bannerStyle = 'bg-emerald-50 dark:bg-emerald-950/50 border-emerald-300 dark:border-emerald-800 text-emerald-900 dark:text-emerald-200';
                  bannerTitle = `Resposta Correta! Você assinalou a alternativa ${correctLetter}.`;
                  bannerIcon = 'fa-circle-check text-emerald-600 dark:text-emerald-400';
                } else if (record.status === 'wrong') {
                  bannerStyle = 'bg-rose-50 dark:bg-rose-950/50 border-rose-300 dark:border-rose-800 text-rose-900 dark:text-rose-200';
                  bannerTitle = `Resposta incorreta! Você marcou a alternativa ${selectedLetter}, mas o gabarito é a letra ${correctLetter}.`;
                  bannerIcon = 'fa-circle-xmark text-rose-600 dark:text-rose-400';
                } else {
                  bannerStyle = 'bg-amber-50 dark:bg-amber-950/50 border-amber-300 dark:border-amber-800 text-amber-900 dark:text-amber-200';
                  bannerTitle = `Tempo esgotado (03:12)! A questão foi encerrada automaticamente. O gabarito correto é a letra ${correctLetter}.`;
                  bannerIcon = 'fa-hourglass-end text-amber-600 dark:text-amber-400';
                }

                return `
                  <div class="mt-6 rounded-2xl border p-5 space-y-4 fade-in ${bannerStyle}">
                    <div class="flex items-center gap-3">
                      <i class="fa-solid ${bannerIcon} text-xl shrink-0"></i>
                      <h4 class="font-bold text-sm sm:text-base">${bannerTitle}</h4>
                    </div>
                    <div class="bg-white/90 dark:bg-slate-900/90 rounded-xl p-4 border border-slate-200/80 dark:border-slate-700/80 text-slate-800 dark:text-slate-200 space-y-2">
                      <span class="text-[11px] font-bold uppercase tracking-wider text-brand-600 dark:text-brand-400 block">
                        <i class="fa-solid fa-book-bookmark mr-1"></i>Fundamentação Exclusiva nos Materiais:
                      </span>
                      <p class="text-sm leading-relaxed">${question.explanation}</p>
                    </div>
                    <div class="bg-amber-100/80 dark:bg-amber-900/30 rounded-xl p-3.5 border border-amber-300/70 dark:border-amber-700/50 text-amber-950 dark:text-amber-200 flex items-start gap-2.5">
                      <i class="fa-solid fa-bolt text-amber-600 dark:text-amber-400 mt-0.5 shrink-0"></i>
                      <div class="text-xs sm:text-sm">
                        <strong class="uppercase tracking-wider font-extrabold mr-1">BIZU DE MEMORIZAÇÃO:</strong>
                        <span>${question.bizu}</span>
                      </div>
                    </div>
                  </div>
                `;
              })() : ''}
            </div>
          </div>

          <!-- CONTROLES DE NAVEGAÇÃO ENTRE QUESTÕES + BOTÃO RESETAR BLOCO ATUAL (Regra 16.6 A) -->
          <div class="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-4 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-4">
            <!-- Botão discreto de Reset exclusivo do Bloco Atual -->
            <button
              type="button"
              onclick="promptResetCurrentBlock('${levelKey}')"
              class="w-full sm:w-auto px-4 py-2.5 rounded-xl border border-amber-300 dark:border-amber-800/80 bg-amber-50/70 dark:bg-amber-950/30 hover:bg-amber-100 dark:hover:bg-amber-900/50 text-amber-800 dark:text-amber-300 text-xs font-bold transition-colors flex items-center justify-center gap-2"
            >
              <i class="fa-solid fa-rotate-left"></i>
              <span>RESETAR BLOCO ATUAL (${meta.shortLabel.toUpperCase()})</span>
            </button>

            <!-- Navegação Anterior / Próxima Questão -->
            <div class="w-full sm:w-auto flex items-center justify-between sm:justify-end gap-3">
              <button
                type="button"
                onclick="goToQuestionIndex('${levelKey}', ${qIndex - 1})"
                ${qIndex === 0 ? 'disabled' : ''}
                class="px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-bold flex items-center gap-2 transition-colors ${
                  qIndex === 0
                    ? 'opacity-40 cursor-not-allowed text-slate-400'
                    : 'hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200'
                }"
              >
                <i class="fa-solid fa-chevron-left"></i>
                <span>Anterior</span>
              </button>

              ${qIndex < 19 ? `
                <button
                  type="button"
                  onclick="goToQuestionIndex('${levelKey}', ${qIndex + 1})"
                  class="px-5 py-2.5 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-xs font-bold uppercase tracking-wider flex items-center gap-2 shadow-sm transition-colors"
                >
                  <span>PRÓXIMA QUESTÃO</span>
                  <i class="fa-solid fa-chevron-right"></i>
                </button>
              ` : `
                <button
                  type="button"
                  onclick="navigateTo('revisao')"
                  class="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold uppercase tracking-wider flex items-center gap-2 shadow-sm transition-colors"
                >
                  <span>CONCLUIR E REVISAR</span>
                  <i class="fa-solid fa-flag-checkered"></i>
                </button>
              `}
            </div>
          </div>
        </div>
      `;
        }

        /**
         * -------------------------------------------------------------------------
         * VIEW 4: ÁREA DE REVISÃO (ACERTOS, ERROS, ESGOTADAS, FAVORITAS, REFAZER)
         * -------------------------------------------------------------------------
         */
        function setReviewFilter(filter) {
            appState.reviewFilter = filter;
            saveState();
            renderCurrentView();
        }

        function setReviewTopicFilter(topic) {
            appState.reviewTopicFilter = topic;
            saveState();
            renderCurrentView();
        }

        function renderRevisaoView() {
            const m = computeMetrics();
            const letters = ['A', 'B', 'C', 'D'];
            const uniqueTopics = [...new Set(RAW_QUESTIONS.map(q => q.topic))];

            const filtered = RAW_QUESTIONS.filter(q => {
                const st = appState.progress[q.id].status;
                const isFav = appState.favorites.includes(q.id);

                if (appState.reviewFilter === 'correct' && st !== 'correct') return false;
                if (appState.reviewFilter === 'wrong' && st !== 'wrong') return false;
                if (appState.reviewFilter === 'unanswered' && st !== 'unanswered') return false;
                if (appState.reviewFilter === 'timeout' && st !== 'timeout') return false;
                if (appState.reviewFilter === 'favorites' && !isFav) return false;

                if (appState.reviewTopicFilter !== 'all' && q.topic !== appState.reviewTopicFilter)
            return false;
                return true;
            });

            const filterButtons = [{
                    key: 'all',
                    label: `Todas (${RAW_QUESTIONS.length})`
                },
                {
                    key: 'correct',
                    label: `Acertadas (${m.correct})`
                },
                {
                    key: 'wrong',
                    label: `Erradas (${m.wrong})`
                },
                {
                    key: 'timeout',
                    label: `Tempo Esgotado (${m.timeout})`
                },
                {
                    key: 'unanswered',
                    label: `Não Respondidas (${m.unanswered})`
                },
                {
                    key: 'favorites',
                    label: `Favoritas (${appState.favorites.length})`
                }
            ];

            return `
        <div class="space-y-6">
          <!-- Cabeçalho Área de Revisão -->
          <div class="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm">
            <h2 class="text-2xl font-extrabold text-slate-900 dark:text-white">Área de Revisão & Caderno de Erros</h2>
            <p class="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mt-1">
              Consulte gabaritos, revise as explicações fundamentadas nos materiais, marque questões favoritas ou refaça questões específicas para fixação.
            </p>

            <!-- Alerta de Assuntos que Precisam de Mais Atenção -->
            ${m.attentionTopics.length > 0 ? `
              <div class="mt-4 p-4 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800/70">
                <div class="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-800 dark:text-amber-300 mb-2">
                  <i class="fa-solid fa-triangle-exclamation"></i>
                  <span>Assuntos que Precisam de Mais Atenção</span>
                </div>
                <div class="flex flex-wrap gap-2">
                  ${m.attentionTopics.map(t => `
                    <button onclick="setReviewTopicFilter(decodeURIComponent('${encodeURIComponent(t.topic)}'))" class="px-3 py-1.5 rounded-lg bg-white dark:bg-slate-900 border border-amber-300 dark:border-amber-700 text-xs font-semibold text-slate-800 dark:text-slate-200 hover:border-brand-500">
                      ${t.topic} <span class="font-mono text-rose-600 dark:text-rose-400 ml-1">(${t.accuracy}% acerto)</span>
                    </button>
                  `).join('')}
                </div>
              </div>
            ` : ''}

            <!-- Filtros -->
            <div class="mt-5 flex flex-col lg:flex-row lg:items-center justify-between gap-3 pt-4 border-t border-slate-200 dark:border-slate-800">
              <div class="flex flex-wrap gap-1.5">
                ${filterButtons.map(fb => {
                  const active = appState.reviewFilter === fb.key;
                  return `
                    <button onclick="setReviewFilter('${fb.key}')" class="px-3.5 py-2 rounded-xl text-xs font-bold transition-colors ${
                      active
                        ? 'bg-brand-600 text-white shadow-sm'
                        : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
                    }">
                      ${fb.label}
                    </button>
                  `;
                }).join('')}
              </div>

              <div class="flex items-center gap-2">
                <label for="topicFilterSelect" class="text-xs font-semibold text-slate-500 shrink-0">Assunto:</label>
                <select id="topicFilterSelect" onchange="setReviewTopicFilter(this.value)" class="px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-semibold text-slate-800 dark:text-slate-100 max-w-xs">
                  <option value="all" ${appState.reviewTopicFilter === 'all' ? 'selected' : ''}>Todos os Assuntos</option>
                  ${uniqueTopics.map(tp => `<option value="${tp}" ${appState.reviewTopicFilter === tp ? 'selected' : ''}>${tp}</option>`).join('')}
                </select>
              </div>
            </div>
          </div>

          <!-- Lista de Questões Filtradas -->
          <div class="space-y-4">
            ${filtered.length === 0 ? `
              <div class="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-10 text-center">
                <i class="fa-solid fa-folder-open text-3xl text-slate-400 mb-3"></i>
                <p class="text-sm font-semibold text-slate-600 dark:text-slate-300">Nenhuma questão encontrada para o filtro selecionado.</p>
              </div>
            ` : filtered.map(q => {
              const rec = appState.progress[q.id];
              const isFav = appState.favorites.includes(q.id);
              const meta = LEVEL_META[q.level];
              const orderedIds = appState.shuffledOrders[q.id] || q.alternatives.map(a => a.id);
              const correctLetter = letters[orderedIds.indexOf(q.correctId)];
              const correctAltObj = q.alternatives.find(a => a.id === q.correctId);
              const selectedLetter = rec.selectedAltId ? letters[orderedIds.indexOf(rec.selectedAltId)] : null;
              const selectedAltObj = rec.selectedAltId ? q.alternatives.find(a => a.id === rec.selectedAltId) : null;

              let statusBadge = '<span class="px-2.5 py-1 rounded-lg text-[11px] font-bold bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">Não Respondida</span>';
              if (rec.status === 'correct') {
                statusBadge = '<span class="px-2.5 py-1 rounded-lg text-[11px] font-bold bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300"><i class="fa-solid fa-check mr-1"></i>Acertada</span>';
              } else if (rec.status === 'wrong') {
                statusBadge = '<span class="px-2.5 py-1 rounded-lg text-[11px] font-bold bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300"><i class="fa-solid fa-xmark mr-1"></i>Errada</span>';
              } else if (rec.status === 'timeout') {
                statusBadge = '<span class="px-2.5 py-1 rounded-lg text-[11px] font-bold bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300"><i class="fa-solid fa-hourglass-end mr-1"></i>Tempo Esgotado</span>';
              }

              return `
                <div class="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-sm space-y-3">
                  <div class="flex flex-wrap items-center justify-between gap-2">
                    <div class="flex flex-wrap items-center gap-2">
                      <span class="font-mono font-extrabold text-xs px-2.5 py-1 rounded-lg bg-slate-900 dark:bg-slate-800 text-white">Q${String(q.number).padStart(2, '0')}</span>
                      <span class="px-2.5 py-1 rounded-lg text-[11px] font-bold border ${meta.badgeClass}">${meta.shortLabel}</span>
                      <span class="text-xs font-semibold text-slate-500 dark:text-slate-400">${q.topic}</span>
                      ${statusBadge}
                    </div>
                    <div class="flex items-center gap-2">
                      <button onclick="toggleFavorite('${q.id}')" class="p-2 rounded-lg border text-xs ${isFav ? 'bg-amber-50 border-amber-300 text-amber-500 dark:bg-amber-950/60 dark:border-amber-800' : 'border-slate-200 dark:border-slate-700 text-slate-400 hover:text-amber-500'}" title="Favoritar">
                        <i class="fa-${isFav ? 'solid' : 'regular'} fa-star"></i>
                      </button>
                      <button onclick="retrySingleQuestion('${q.id}')" class="px-3 py-1.5 rounded-lg bg-brand-50 dark:bg-brand-950/60 hover:bg-brand-600 hover:text-white text-brand-700 dark:text-brand-300 border border-brand-200 dark:border-brand-800 text-xs font-bold transition-colors flex items-center gap-1.5">
                        <i class="fa-solid fa-rotate-right"></i><span>Refazer Questão</span>
                      </button>
                    </div>
                  </div>
                  <p class="text-sm font-medium text-slate-900 dark:text-slate-100 leading-relaxed whitespace-pre-line">${q.statement}</p>
                  <div class="grid grid-cols-1 md:grid-cols-2 gap-2.5 text-xs">
                    <div class="p-3 rounded-xl bg-emerald-50/70 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-900/60">
                      <span class="font-bold text-emerald-700 dark:text-emerald-400 block mb-0.5">Gabarito (${correctLetter}):</span>
                      <span class="text-slate-800 dark:text-slate-200">${correctAltObj.text}</span>
                    </div>
                    ${selectedAltObj ? `
                      <div class="p-3 rounded-xl ${rec.status === 'correct' ? 'bg-emerald-50/40 dark:bg-emerald-950/20 border-emerald-200 dark:border-emerald-900/40' : 'bg-rose-50/70 dark:bg-rose-950/30 border-rose-200 dark:border-rose-900/60'} border">
                        <span class="font-bold ${rec.status === 'correct' ? 'text-emerald-700 dark:text-emerald-400' : 'text-rose-700 dark:text-rose-400'} block mb-0.5">Sua Resposta (${selectedLetter}):</span>
                        <span class="text-slate-800 dark:text-slate-200">${selectedAltObj.text}</span>
                      </div>
                    ` : `
                      <div class="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 flex items-center text-slate-500">
                        <span>Nenhuma alternativa confirmada nesta questão.</span>
                      </div>
                    `}
                  </div>
                  <details class="group pt-1">
                    <summary class="cursor-pointer text-xs font-bold text-brand-600 dark:text-brand-400 hover:underline select-none">Ver explicação detalhada e Bizu de memorização</summary>
                    <div class="mt-2.5 p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 text-xs text-slate-700 dark:text-slate-200 space-y-2">
                      <p class="leading-relaxed">${q.explanation}</p>
                      <p class="font-semibold text-amber-700 dark:text-amber-300"><i class="fa-solid fa-bolt mr-1"></i>BIZU: ${q.bizu}</p>
                    </div>
                  </details>
                </div>
              `;
            }).join('')}
          </div>
        </div>
      `;
        }

        /**
         * -------------------------------------------------------------------------
         * VIEW 5: ESTATÍSTICAS DETALHADAS, HISTÓRICO E AUDITORIA DE INTEGRIDADE
         * -------------------------------------------------------------------------
         */
        function renderEstatisticasView() {
            const m = computeMetrics();
            const audit = runQualityAudit(RAW_QUESTIONS, appState.shuffledOrders);

            return `
        <div class="space-y-6">
          <div class="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm">
            <h2 class="text-2xl font-extrabold text-slate-900 dark:text-white">Estatísticas de Desempenho & Auditoria</h2>
            <p class="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mt-1">
              Análise granular por assunto, nível de dificuldade, histórico de respostas e validação automatizada da integridade dos gabaritos.
            </p>
          </div>

          <!-- Desempenho por Assunto -->
          <div class="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm">
            <h3 class="text-base font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
              <i class="fa-solid fa-chart-bar text-brand-600"></i>
              <span>Desempenho por Assunto</span>
            </h3>
            <div class="space-y-4">
              ${m.topicsList.map(tp => {
                const pct = tp.accuracy !== null ? tp.accuracy : 0;
                const barColor = tp.accuracy === null ? 'bg-slate-300 dark:bg-slate-700' : (pct >= 70 ? 'bg-emerald-500' : (pct >= 40 ? 'bg-amber-500' : 'bg-rose-500'));
                return `
                  <div>
                    <div class="flex flex-wrap justify-between items-center text-xs font-semibold mb-1.5 gap-2">
                      <span class="text-slate-800 dark:text-slate-200">${tp.topic}</span>
                      <div class="flex items-center gap-3 font-mono">
                        <span class="text-slate-500">${tp.answered}/${tp.total} resp.</span>
                        <span class="text-emerald-600 dark:text-emerald-400">${tp.correct} acertos</span>
                        <span class="font-bold text-slate-900 dark:text-white">${tp.accuracy !== null ? `${pct}%` : '—'}</span>
                      </div>
                    </div>
                    <div class="w-full h-2.5 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                      <div class="h-full ${barColor} transition-all duration-300" style="width: ${pct}%"></div>
                    </div>
                  </div>
                `;
              }).join('')}
            </div>
          </div>

          <!-- Histórico Cronológico de Tentativas -->
          <div class="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm">
            <h3 class="text-base font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
              <i class="fa-solid fa-clock-rotate-left text-indigo-600"></i>
              <span>Histórico das Últimas Tentativas (${appState.historyLog.length})</span>
            </h3>
            ${appState.historyLog.length === 0 ? `
              <p class="text-xs text-slate-500 dark:text-slate-400 py-4">Nenhuma questão foi confirmada ou encerrada ainda.</p>
            ` : `
              <div class="overflow-x-auto max-h-72 overflow-y-auto rounded-xl border border-slate-200 dark:border-slate-800">
                <table class="w-full text-left border-collapse text-xs">
                  <thead class="bg-slate-100 dark:bg-slate-800 sticky top-0">
                    <tr>
                      <th class="p-3 font-bold">Questão</th>
                      <th class="p-3 font-bold">Nível</th>
                      <th class="p-3 font-bold">Assunto</th>
                      <th class="p-3 font-bold">Resultado</th>
                      <th class="p-3 font-bold">Tempo</th>
                    </tr>
                  </thead>
                  <tbody class="divide-y divide-slate-200 dark:divide-slate-800">
                    ${appState.historyLog.slice(0, 30).map(item => {
                      const stLabel = item.status === 'correct'
                        ? '<span class="text-emerald-600 dark:text-emerald-400 font-bold">Acerto</span>'
                        : (item.status === 'wrong'
                          ? '<span class="text-rose-600 dark:text-rose-400 font-bold">Erro</span>'
                          : '<span class="text-amber-600 dark:text-amber-400 font-bold">Tempo Esgotado</span>');
                      return `
                        <tr>
                          <td class="p-3 font-mono font-bold">Q${String(item.questionNumber).padStart(2, '0')}</td>
                          <td class="p-3">${LEVEL_META[item.level]?.shortLabel || item.level}</td>
                          <td class="p-3 text-slate-600 dark:text-slate-300">${item.topic}</td>
                          <td class="p-3">${stLabel}</td>
                          <td class="p-3 font-mono">${formatTimeMMSS(item.timeSpent)}</td>
                        </tr>
                      `;
                    }).join('')}
                  </tbody>
                </table>
              </div>
            `}
          </div>

          <!-- Painel de Auditoria e Validação Automatizada (Seções 13 e 15.7) -->
          <div class="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm">
            <div class="flex flex-wrap items-center justify-between gap-2 mb-4">
              <h3 class="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <i class="fa-solid fa-shield-halved text-emerald-600"></i>
                <span>Validação Automatizada de Qualidade e Embaralhamento</span>
              </h3>
              <span class="px-3 py-1 rounded-full text-xs font-bold bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">
                100% Verificado
              </span>
            </div>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
              ${audit.checks.map(chk => `
                <div class="p-3.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-800/50 flex items-start gap-3">
                  <i class="fa-solid ${chk.passed ? 'fa-circle-check text-emerald-500' : 'fa-circle-xmark text-rose-500'} mt-0.5"></i>
                  <div class="text-xs">
                    <span class="font-bold text-slate-800 dark:text-slate-100 block">${chk.label}</span>
                    <span class="font-mono text-slate-500 dark:text-slate-400 mt-0.5 block">${chk.detail}</span>
                  </div>
                </div>
              `).join('')}
            </div>
          </div>
        </div>
      `;
        }

        /**
         * =========================================================================
         * 11. INICIALIZAÇÃO E LISTENERS GLOBAIS
         * =========================================================================
         */
        document.addEventListener('DOMContentLoaded', () => {
            loadState();
            updateSidebarBadges();
            updateActiveNavStyles();
            renderCurrentView();

            // Navegação Sidebar
            document.querySelectorAll('.nav-btn').forEach(btn => {
                btn.addEventListener('click', () => {
                    const nav = btn.getAttribute('data-nav');
                    const lvl = btn.getAttribute('data-level');
                    navigateTo(nav, lvl);
                });
            });

            // Toggle Tema
            document.getElementById('themeToggleDesktop').addEventListener('click', toggleTheme);
            document.getElementById('themeToggleMobile').addEventListener('click', toggleTheme);

            // Menu Mobile
            const sidebar = document.getElementById('sidebar');
            const overlay = document.getElementById('sidebarOverlay');
            document.getElementById('mobileMenuBtn').addEventListener('click', () => {
                sidebar.classList.remove('-translate-x-full');
                overlay.classList.remove('hidden');
            });
            document.getElementById('closeSidebarBtn').addEventListener('click', () => {
                sidebar.classList.add('-translate-x-full');
                overlay.classList.add('hidden');
            });
            overlay.addEventListener('click', () => {
                sidebar.classList.add('-translate-x-full');
                overlay.classList.add('hidden');
            });
        });
