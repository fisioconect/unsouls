# Balance Patches — Un-Souls

## Balance Patch · v2.11.2-beta
_29 de dezembro de 2026_

### Sistema de Asas
- [AJUSTE] **Exclusividade de Missão e Craft:** asas não dropam mais de monstros nem nas Fendas Escalonáveis.
- [BUFF] **Asas do Trapaceiro (Nv 1 e Nv 2):** adicionados +16 DEF (Nv 1) e +28 DEF (Nv 2), que antes estavam zerados.
- [BUFF] **Asas do Druida (Nv 1, Nv 2 e Mata Anciã):** adicionados +5%, +8% e +10% de Crítico para acompanhar as demais classes.
- [BUFF] **Asas da Fênix Imortal (R5 universal):** reforçadas para 118 Dano, 126 Magia, 98 DEF, 1.200 HP, 450 Mana e 16% Crítico.

---

## Balance Patch · v2.11.1-beta
_29 de dezembro de 2026_

### Progressão de Conjuntos & Comparativo
- [BUFF] **Sets de Classe R4 e R5:** reforçados os conjuntos de classe R4 (+12%, ficando ~20% acima dos R3) e R5 (+22%, ficando ~40% acima dos R3 e ~18% acima dos R4), consolidando uma linha clara de evolução até o topo do jogo.
- [AJUSTE] **Sets R0 (`Aster`, `Caldeira`, `Margem`):** atributos corrigidos para acompanharem a progressão de nível sem ficar atrás de conjuntos anteriores.
- [AJUSTE] **Comparativo Base na Bolsa:** a linha `Sem refino/runas (base)` agora desconsidera tanto o refino quanto as runas do item equipado (indicando quantas runas ele tem), mostrando a força real do item novo.

### Domesticação & Masmorras
- [AJUSTE] **Apito de Osso (Druida):** teto de vida para domesticar subiu de 35% para 50%, alcance do apito subiu de 8 m para 12 m e a fera da missão fica sempre protegida em 1 de vida contra golpes do jogador até o apito ser usado.
- [AJUSTE] **Fenda Escalonável & Toca da Ninhada:** coleta estendida e rápida do pet (`16 m` / `0,18 s`) estendida da Maré para todas as instâncias de masmorra.

---

## Balance Patch · v2.11.0-beta
_28 de dezembro de 2026_

### Arena da Maré
- [AJUSTE] **Escalonamento por Onda:** além do aumento por minuto, a partir da Onda 5 cada onda vencida agora fortalece vida (+6%) e dano (+3,5%) dos monstros, evitando atropelos fáceis além da onda 100.
- [AJUSTE] **Variedade de Monstros:** cada faixa de Renascimento agora conta com 6 a 8 monstros diferentes e até 3 elites rotativos a cada onda.
- [NERF] **Saque e Economia na Maré:** monstros da Arena não derrubam mais equipamentos de conjunto de mundo aberto; chances de materiais/moldes reduzidas (com teto de 2 moldes por entrada), ouro por abate reduzido e bônus final com teto equilibrado.

### Maestria (R6 Nv 100)
- [NERF] **Velocidade de XP de Maestria:** XP necessária por ponto aumentada de `255.000` (+5%/ponto) para `3.200.000` (+14%/ponto), evitando completar dezenas de pontos em poucos minutos de jogo.

### Conjuntos, Runas & Despertar Excelente
- [BUFF] **Progressão de Conjuntos:** `Eclipse Soberano` calibrado para R2; reforçados os bônus de `Aster` (R0 Nv 35), `Margem` (R0 Nv 60), `Convergência` (R3 Nv 55, agora acima do Eclipse) e `Eco Selvagem` (R5 Nv 75) para acompanhar a evolução de nível e Renascimento.
- [BUFF] **Equipamentos Excelentes:** itens Excelentes agora recebem +8% extra no atributo principal e bônus escalados por Renascimento, além de selo e cor próprios para se destacarem de itens normais.
- [AJUSTE] **Despertar Excelente (Ferreira):** exclusivo para equipamentos `+15`, com 45% de chance de sucesso; se falhar, o item não quebra, mas cai para `+12`.
- [AJUSTE] **Refino de Asas & Runas:** refino de Asas agora pede **Pluma Ressonante** (`4× Pena de Eco` + `5.000` ouro no Dorian); encaixe de runas restrito a **armas** e **peças de armadura** (asas e joias bloqueadas).

### Chefes
- [AJUSTE] **Orrûn, a Mãe-Fera:** fases ativadas (+8% dano aos 70% de vida; +15% dano e ataques 20% mais rápidos aos 35%).
- [AJUSTE] **Arconte do Selo:** fases ativadas (zonas de perigo a cada 7 s aos 60% de vida; +25% dano e ataques 20% mais rápidos aos 30%).

---

## Balance Patch · v2.5.0-beta
_20 de dezembro de 2026_

### Habilidades de Buff & Maestria
- [BUFF] **Vínculo Feroz (Druida):** ao subir o nível de Maestria (Nv 1 → 11), além do bônus de dano das feras, a **velocidade de ataque/movimento** (teto +65%) e a **cura nas feras** (teto 65%) agora também escalam com o nível da habilidade.
- [AJUSTE] **Transparência na Tela de Habilidades:** todas as skills de buff, escudo, cura, invocação e marca agora exibem os **valores reais calculados** para o nível atual e a prévia exata do próximo nível.

---

## Balance Patch · v1.9.0-beta
_17 de dezembro de 2026_

### Arena da Maré (Fim de Jogo)
- [AJUSTE] **Escalonamento de Dano na Arena da Maré:** corrigido o bug de dupla multiplicação de dano por Renascimento (`_spawn_horde_wave` aplicava `1 + R×20%` em cima do escalonamento que `MonsterAI` já fazia por ciclo), que causava hit-kill em personagens R4/R5 mesmo com 16k+ de Vida e 1.500+ de Defesa. Agora o multiplicador de dano da Maré escala suavemente por minuto (`0.62×` no minuto 1 até `1.18×` no minuto 8; elites `×1.08`).

### Classe Druida & 2ª Classe (Druida Primevo)
- [BUFF] **Druida Primevo (2ª Classe):** libera até **3 feras ativas simultâneas** (`+1` limite), `+25%` vida e `+15%` dano para invocações, **Chamado do Alfa** (Quimera elite em miniatura com golpe em área de 3 m) e **Rugido da Fenda** (empurrão + atordoamento de 3,0 s a 4,5 s em PvE; máx. 1,2 s no PvP).
- [BUFF] **Asas & Set Vínculo da Fenda (Druida):** novos bônus de equipamento (`Vida das Feras` e `Dano das Feras`) nas Asas de Raiz Viva / Copa Primeva e no Conjunto Vínculo da Fenda (Dorian, R3+).

---

## Balance Patch · v1.6.0-beta
_17 de dezembro de 2026_

### Classe Druida & Invocações
- [BUFF] **Crítico das Feras Aliadas:** invocações deixam de ter crítico fixo de 5% e passam a herdar **50% da chance de crítico do Druida** (teto de 45%).
- [BUFF] **Vínculo Feroz (correção):** o bônus de `+20% velocidade` agora acelera também a cadência de ataque das feras (antes acelerava apenas a movimentação).

### Drops & Progressão Inicial
- [NERF] **Mapas Iniciais (Clareira, Bosque e Ruínas):** chance de drop de **Pedra de Afinação** e **Tomo de Maestria** em monstros comuns reduzida para evitar excesso de recursos no início da jornada (elites, chefes e mapas avançados mantidos).
- [AJUSTE] **Arsenal Troféu (R5):** 5 armas R5 (~12% acima do Craft R3 base) e 2 conjuntos R5 sem classe (`Brasa Primordial` e `Eco Selvagem`) introduzidos mantendo peças R3 **★ Ancestrais** competitivas.

---

## Balance Patch · v1.4.0-beta
_17 de dezembro de 2026_

### Mapas de Fim de Jogo & XP
- [BUFF] **Cidadela do Eclipse (R4+):** monstros comuns e elites ficaram bem mais resistentes e letais (`Sentinela do Crepúsculo`: 9.600 → 24.000 HP · 320 → 680 ATQ; `Arcanista do Eclipse`: 10.400 → 26.500 HP · 355 → 740 ATQ; `Executor do Eclipse`: 34.000 → 78.000 HP · 530 → 1.100 ATQ), com XP elevada (+43% a +48%) para recompensar grupos R4–R6.
- [BUFF] **Abismo das Cinzas (R3+):** `Brasa Abissal`, `Cavaleiro das Cinzas` e `Colosso de Escória` reforçados em Vida, Ataque, Defesa e XP (+26% a +31% XP).

### Combate, Crítico & Buffs
- [AJUSTE] **Teto de Crítico:** chance crítica base limitada a **85%** (podendo subir até 95% com buffs de combate), corrigindo valores inflados acima de 100% na tela de atributos.
- [AJUSTE] **Buffs Defensivos:** redução de dano de habilidades defensivas limitada a **65%**, evitando invulnerabilidade em níveis altos de maestria.
- [BUFF] **Poções de Fim de Jogo:** novas **Poção de Vida Suprema** (+2.500 + 35% HP máx.) e **Poção de Mana Suprema** (+1.500 + 35% MP máx.) para acompanhar os valores de vida/mana nos ciclos R2–R6.

### Economia & Chaves
- [AJUSTE] **Fragmentos de Chave:** chaves de Fenda e Maré deixam de cair prontas de monstros e passam a cair como **Fragmentos de Chave**, forjados no Dorian com **Fragmentos de Memória** (dando uso contínuo aos fragmentos acumulados).

---

## Balance Patch · v1.3.1-beta
_17 de dezembro de 2026_

### Economia e Progressão
- [AJUSTE] **Selo do Renascimento:** passou a ser vinculado ao personagem (não pode ser vendido em lojas nem anunciado no Market). Objetivo: manter o Renascimento ligado à conquista direta em Chefes e Fendas.
- [AJUSTE] **Requisitos das Fendas (T1–T10):** cada Tier agora combina Renascimento mínimo e Nível mínimo (de **T1: R1 Nv 30** até **T10: R6 Nv 95**), evitando saltos prematuros e organizando a curva de dificuldade.

---

## Balance Patch · v1.3.0-beta
_17 de dezembro de 2026_

### Classes
- [BUFF] **Guardiã:** magias em área ampliadas (raios entre 5,5 m e 7,2 m) com anéis visuais no chão, melhorando a presença em hordas e grupos.

### Renascimento e Fim de Jogo
- [AJUSTE] **Custo e Prova de Renascimento:** renascer agora pede ouro progressivo, Cristais do Eco e **Selos do Renascimento**. A partir do R4, exige ter concluído Fendas de Tier equivalente (R4 → T3+, R5 → T5+, R6 → T7+).
- [NERF] **Bônus de XP acima de R3:** o multiplicador bônus de XP agora trava em **+90% (R3)**, enquanto a XP necessária continua crescendo — tornando os ciclos altos uma conquista mais longa e disputada.
- [AJUSTE] **Teto da Season 2:** limite máximo fixado em **R6**.
- [BUFF] **Hordas e Instâncias:** densidade de monstros aumentada no Abismo das Cinzas e na Cidadela do Eclipse; monstros das Fendas e da Arena da Maré agora avançam imediatamente sobre o grupo.

---

## Balance Patch · v1.1.0-beta (PvP & PvE)
_17 de dezembro de 2026_

### Combate PvP (Modo PK)
- [AJUSTE] **Equilíbrio entre jogadores:** ao ativar o modo PK, entra em vigor um ajuste dedicado de PvP com redução de dano explosivo, teto de controle de grupo (CC) e janelas mais justas de reação entre todas as 5 classes.

### Combate PvE e Itens
- [BUFF] **Chefes de Fim de Jogo:** vida e resistência calibradas para evitar abates instantâneos em grupos avançados.
- [AJUSTE] **Malho do Titã & Escada Eclipse → Convergência:** atributos reequilibrados para que cada degrau de equipamento faça diferença real sem tornar o fim de jogo trivial.
- [AJUSTE] **Requisitos de Atributos:** pontos mínimos dos equipamentos redistribuídos para impedir que personagens recém-criados equipem peças de fim de jogo sem progressão.
- [NERF] **Drop global de Pedra de Afinação:** reduzido em mapas comuns e concentrado com chance maior na **Arena da Maré**, valorizando o evento de ondas.
