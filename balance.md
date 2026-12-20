# Balance Patches — Un-Souls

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
