# Portfólio Senger Corretores

## Regra que vale acima de tudo

**NUNCA FAÇA NADA QUE NÃO FOR MANDADO OU ORDENADO PELO USUÁRIO.**

Faça exatamente o que foi pedido — nada a mais. Nada de arquivo extra, opção
extra, melhoria por conta própria ou passo que ninguém pediu. Na dúvida sobre o
que ele quer, pergunte antes em vez de adivinhar e entregar as duas coisas.

Site de portfólio dos empreendimentos da Construtora Senger (Carazinho/RS), com
um painel administrativo que o dono usa pelo celular.

---

# REGRAS ATUAIS — PREVALECEM SOBRE O HISTÓRICO

**Este arquivo é longo e tem memória de mais de 290 versões. Muita coisa ali
embaixo descreve comportamento que já foi abandonado.** Quando o histórico
contradisser esta seção, **esta seção ganha** — e, mais importante: *nunca
ressuscite* um comportamento só porque um parágrafo antigo o descreve. Trechos
já substituídos estão marcados com **REGRA ANTIGA — substituída por…**; se você
encontrar um que contradiga o que está aqui e não esteja marcado, marque-o.

## O que este produto é (e o que não é)

**Não é um portal imobiliário público.** É (1) uma ferramenta de trabalho do
corretor da Senger e (2) uma apresentação privada e dirigida, enviada a um lead
que **já demonstrou interesse**. Daí decorre tudo:

- **não** criar navegação aberta para o lead, formulário de captação, chatbot,
  pop-up agressivo ou "funcionalidade porque todo site imobiliário tem";
- **não** mostrar contagem de estoque ao cliente ("restam 3", "12 unidades") —
  decisão comercial firme desde a v107;
- o corretor escolhe o que mostrar; o cliente recebe **exatamente aquilo**;
- modo corretor = eficiência. Modo cliente = clareza, confiança e informação.
  Não é a mesma interface servindo aos dois.

## A mensagem da unidade cabe antes do "Ler mais" do WhatsApp (v520)

O dono, com o print do 504 do Renaissance (30/11/2026): o link só abria
depois de tocar em "Ler mais" — tocando antes, abria `.../materia` e dava 404.
A mensagem tinha 810 caracteres e o link começava no 721; o WhatsApp mostra só
o começo e o link saía cortado. Ordem dele: *"resolva aí, só me apresenta a
solução"*.

- **Os diferenciais do prédio saíram da mensagem da unidade** (`itemBullets`):
  quadra, piscinas, fitness, salão, hall… Eles continuam na página que o link
  abre. A mensagem do empreendimento e a da seleção não mudaram.
- **Localização de várias linhas não vai à mensagem** (`ondeFica`): o
  `localizacao` do Nova Vila Rica III é o texto inteiro do "Sobre" (v459); a
  mensagem usa só a cidade.
- Medido nas 183 unidades à venda: o link começa no máximo no caractere ~552
  (Outros Imóveis); o 504 ficou com 457 caracteres. **Não acrescente linha à
  mensagem da unidade sem medir de novo.**

## Quality 802A: "Financiamento bancário", sem o "Entrada +" (v485)

Ordem do dono (02/11/2026), com o print da mensagem do 802A: *"retire a
palavra 'entrada +', deixe apenas financiamento bancário, e somente no Quality
802A — os demais mantenha a palavra entrada"*. A unidade 802A tem
**`pagamento: "Financiamento bancário"`** no `data.js`; `itemMessage` usa o
`pagamento` da unidade quando há, senão `condicoesDe(emp)`. **Só a mensagem
de envio da unidade mudou** — a ficha do link (`?u=802A`), o PDF e a mensagem
do empreendimento seguem com "Entrada + financiamento bancário".

## A foto em pé (9:16) é só no Quality (v486)

Ordem do dono (03/11/2026), com o print do mapa do Nova Vila Rica III cortado
no visor: *"todas fotos da galeria estão cortando nesse tamanho, não pode isso
— nesse tamanho somente do Quality 802A eu mandei; os demais produtos devem
ficar apresentando no tamanho que é enviado pra galeria"*. A classe `.em-pe`
do visor (v477) só vai na galeria do **Quality** (`emp.id === "quality"`); em
todos os outros empreendimentos a foto da galeria abre **inteira, no formato
em que foi enviada**, sem corte.

> **REGRA ANTIGA em parte — substituída pela de cima:** a v477 abaixo dizia
> "em todo empreendimento".

## As fotos da galeria abrem todas em pé, modelo C (v477)

O dono, com três prints do visor do Quality (foto em pé, quadrada e
deitada): *"veja a quantidade de formato diferente na mesma galeria"*. Viu
quatro modelos (A moldura fixa com fundo escuro, B moldura fixa com fundo
borrado, C todas em pé, D todas deitadas) e escolheu: *"quero a C"*.

- Em todo empreendimento, a foto da galeria abre no visor **em pé, 9:16, do
  mesmo tamanho**, cobrindo o quadro: a foto deitada **perde as laterais**
  (`abrirVisor(…, emPe)` põe a classe `.em-pe` no palco; CSS no bloco "v477"
  do fim do `styles.css`). O **Aproximar** continua.
- **Planta, mapa do lote e planta da unidade não mudaram** — abrem inteiros,
  sem a classe. A grade de miniaturas também não mudou.

## Foto da galeria não tem legenda (v476)

Ordem do dono (31/10/2026), depois das fotos novas do Quality: *"tire
legenda, não quero, nunca será preciso legenda nas galerias de nenhum
produto"*. Em todo empreendimento, a foto da galeria abre em tela cheia **sem
legenda** (`photoMedia` vai ao visor sem o campo `legenda`), e o PDF do
empreendimento mostra as fotos **sem a legenda embaixo**. O campo `legenda`
continua no `data.js` e no painel — as **plantas** dependem dele ("Ver
planta", "Planta humanizada"), e elas continuam com o nome.

## "Enviar tela" na ficha do prédio em 3D: só a imagem, modelo B (v468)

Pedido do dono (29/10/2026), com o print do 201A do Quality no prédio em 3D:
*"um botão tipo 'enviar tela' onde o cliente receberia essas informações e
imagem do prédio selecionado bem como está no meu print"* — e, depois:
*"não precisa link, somente a imagem printada como te mandei"*. Viu quatro
modelos (A igual ao print, deitado; B em pé; C faixa escura; D balão no
apartamento) e escolheu o **B**: *"b, pode aplicar"*.

- **Onde:** na ficha do prédio em 3D (`fichaDoPredio`), o botão **"Enviar
  tela"** ocupa a linha inteira embaixo do Compartilhar e do Selecionar. **Só
  no modo corretor** e só em prédio com `maquete` (o 3D).
- **A imagem** (`montarImagemDaTela`, 1080 × 1600 px, JPEG): em cima, o prédio
  **do jeito que está girado na tela**, com o apartamento escolhido pintado e a
  legenda; embaixo, a ficha — "Ficha da unidade", nome, tipologia e final,
  m², a etiqueta da garagem com os carrinhos e o valor — e a logo da Senger.
  O prédio é desenhado de novo no tamanho da imagem (`foto(largura, altura)`,
  em `criarPredio3d`), sem recorte, e volta ao tamanho da tela.
- **O envio é só a imagem — sem texto e sem link** (`enviarTela`). No celular,
  `navigator.share({ files })` (o dono escolhe o WhatsApp e o contato); no
  computador, a imagem é copiada para colar no WhatsApp, e sem como copiar é
  baixada. **É exceção pedida por ele à regra da v333** (nenhum envio com
  arquivo): lá o problema era a legenda sumir junto da foto, e aqui não há
  legenda. **Os outros envios não mudaram** — *"compartilhar empreendimento e
  unidade, deixa como está"*.

- **Nome do empreendimento e prazo de entrega (v469).** Com a v468 no ar o
  dono mandou: *"faltou nome do empreendimento e prazo de entrega"*. O nome
  entra logo acima do apartamento, na cor da marca; o prazo (`emp.entrega`,
  ou o `statusLabel`) entra antes do valor, como "PRAZO DE ENTREGA" e o texto
  embaixo, no mesmo feitio do "VALOR".

Teste: *"o Enviar tela da ficha do prédio monta a imagem em pé, e o cliente
não tem o botão"*.

## A grade de fotos é só a galeria, sem a capa; o Sobre respeita as quebras de linha (v462)

Pedido do dono (26/10/2026), com o Nova Vila Rica III: *"o painel tem 6 fotos
e o site mostra 7, com uma repetida, mesmo depois de publicar e recarregar"*.
Não era cache: a grade "Imagens" começava **pela capa** (`hero`) e só depois
vinham as fotos da galeria — e no Nova Vila Rica III a capa é a mesma foto da
primeira da galeria (a da galeria leva a marca d'água). A capa já está no alto
da página, então saía duas vezes.

- **A grade de fotos mostra exatamente as fotos da galeria do painel, cada uma
  uma vez.** A capa fica **só no alto da página** (`.detail-hero`) e não entra
  mais na grade nem no visor em tela cheia (`photoMedia`, em `app.js`, pula
  `emp.hero`). Vale para todos os empreendimentos; só se nota no que tem a
  capa repetida na galeria. Quem quiser a capa também na grade, cadastra a foto
  na galeria pelo painel.
- **O PDF do empreendimento não mudou** (não foi pedido): continua com até 8
  fotos, a capa entre elas.
- **O "Sobre o empreendimento" respeita as quebras de linha** do texto colado
  no painel: `.sobre-texto` ganhou `white-space: pre-line`. O texto do
  `localizacao` já guardava os `\n`; a página é que os ignorava. Só a página
  do empreendimento — o endereço no PDF e a busca não mudaram.

Testes: *"a grade de fotos mostra só a galeria, sem repetir a capa"* e *"o
Sobre respeita as quebras de linha do texto do painel"*.

## O texto do "Sobre o empreendimento" se edita no painel (v459)

Pergunta do dono (26/10/2026), com o print do Nova Vila Rica III: *"esse
'sobre o empreendimento' onde coloco o descritivo no painel administrativo q
nao to achando?"*. Não existia: o parágrafo vinha só do `data.js`. Ordem dele:
*"eu quero um canal no painel onde eu edite essas obs"*.

- **Onde:** Materiais → **Sobre o empreendimento** (quinto item do submenu,
  filtro `sobre`; o cartão de padrões no alto da tela também leva lá). Cada
  empreendimento tem um campo de texto com o parágrafo atual; escreveu, acende
  o **Publicar no site**, e sobe no mesmo commit de tudo o mais.
- **O campo é o `localizacao`** do `data.js` — é ele que o site mostra como o
  parágrafo do "Sobre" (`emp.localizacao || emp.tagline`, em `app.js`), e que
  sai também como endereço no PDF do empreendimento e entra na busca. A
  tagline (a frase da faixa escura) **não** é editada aqui.
- **Gravação:** é a mesma `anotarMaterial`/`aplicarMaterial` do folder e do
  vídeo (`tipoOp: "material"`, `campo: "localizacao"`): troca só a linha
  `localizacao:` do bloco; sem a linha, entra logo depois da `tagline:` (ou da
  `cidade:`, no Nova Vila Rica I & II, que não tem tagline). Campo esvaziado
  tira a linha, e a guarda de regressão (`CAMPOS_DE_MATERIAL`) pede
  confirmação antes de publicar o texto em branco.
- **Os diferenciais** (a lista com ✓ embaixo do parágrafo) **continuam só no
  `data.js`** — não foram pedidos.

Teste: *"o painel edita o texto do Sobre e grava a linha localizacao no
data.js"*.

## A imagem do envio é sempre a capa do empreendimento (v456)

Ordem do dono (26/10/2026), com o print do WhatsApp: a prévia do link do Nova
Vila Rica III ainda mostrava a foto antiga do loteamento, não a capa nova da
v454 — *"mas eu quero q vá essa da capa"* e, em seguida, *"quero sempre q vá
junto nos envios dos empreendimentos a imagem da capa daquele empreendimento,
regra para todos eles"*.

- **O que é a prévia:** nenhum envio leva arquivo (v333); a foto que aparece
  no WhatsApp é a `og:image` da ponte `l/<emp>/` (e de `l/<emp>/u/<n>/`), o
  JPEG `assets/preview/<id>.jpg`, de 1200 × 630. Até a v455 esse JPEG era
  feito à mão, e **em 8 dos 10 empreendimentos era outra foto, não a capa**.
- **Regra:** a prévia é **a própria capa** (`hero`), cobrindo a imagem
  inteira, centrada. Sem texto, sem moldura.
- **`tools/gerar-previas.js`** refaz as prévias a partir das capas (só o que
  está diferente; `--tudo` refaz todas) e grava
  **`assets/preview/capas.json`**: de qual arquivo de capa, e com qual SHA-256,
  cada prévia foi feita. **`tools/validar.js` falha** quando a capa muda sem a
  prévia ir junto, ou quando o manifesto falta.
- **O painel faz sozinho:** ao trocar a capa em Materiais, `gerarPreviaDaCapa`
  desenha a prévia no navegador (o mesmo desenho da ferramenta), e ela sobe
  **no mesmo commit** que a capa, com o `capas.json` atualizado
  (`manifestoDasPrevias`). Tirar a capa da fila tira a prévia junto
  (`removerUploadCampo`).
- **As montagens da seleção** (`assets/preview/sel/`) e a prévia do portfólio
  também desenham a capa, mas **não** saem do painel: depois de uma capa nova,
  continua valendo `node tools/gerar-montagens.js` e `node tools/gerar-pontes.js`
  (as 511 montagens com o Nova Vila Rica III foram refeitas na v456).

- **O endereço da imagem muda junto com ela (v457).** Com a v456 no ar o dono
  mandou: *"já tá na 456 e não foi a imagem da capa no link"*. O arquivo na
  `main` era a capa — mas o endereço `assets/preview/<id>.jpg` era o mesmo de
  antes, e **o WhatsApp (e o servidor) guardam a imagem pelo endereço**: foto
  nova no mesmo endereço continua aparecendo como a velha. Agora toda ponte
  escreve a imagem com **`?v=<8 letras do resumo do arquivo>`**
  (`comVersao`, em `tools/gerar-pontes.js`; vale para a prévia do
  empreendimento, as montagens da seleção e o portfólio). **O painel reescreve
  as pontes do empreendimento** (`l/<id>/` e `l/<id>/u/*/`) com o `?v=` da
  prévia nova no mesmo commit da capa (`pontesDaPrevia`), e
  `tools/validar.js` falha se alguma ponte apontar para um resumo que não é o
  do arquivo no disco. **Depois de refazer prévia ou montagem, rode
  `node tools/gerar-pontes.js`** — sem isso o validador acusa.

- **O link do envio também muda a cada versão (v458).** Com a v457 no ar o
  dono mandou o print de novo, de outra conversa: *"Continua enviando o link
  sem a foto da capa"*. O que faltava era o **endereço da página**: o WhatsApp
  do aparelho guarda a prévia inteira de um link que já enviou e não busca de
  novo, mesmo com a imagem nova. Agora o link do empreendimento e o da unidade
  levam a versão do site (`l/<emp>/?v=458`, `l/<emp>/u/<n>/?v=458`;
  `comVersaoDoSite`, no `app.js`, dentro de `pontePara` e `ponteDaUnidade`).
  Cada publicação é um link novo para o WhatsApp, e a prévia é buscada de novo.
  A ponte repassa a query ao portfólio, que ignora o `v=`. Os links da seleção
  (`l/sel/`) e do portfólio não mudaram. Teste: *"o link do empreendimento e o
  da unidade levam a versão do site, para o WhatsApp buscar a prévia nova"*.

Teste: *"trocar a capa pelo painel manda a prévia do link junto, feita da
capa"* (confere também as pontes com o `?v=` novo).

## O prédio em 3D, que gira: "Ver no prédio" do Renaissance (v434), do Boulevard (v435), do Premium Office (v436), do Evolutti (v438), do Prime e do Quality (v442) e do Personalité (v443)

Pedido do dono (20/10/2026), depois de ver o mapa em abas e o mapa 2D do
Premium: *"queria q fosse imagem do predio, e eu pudesse ir girando ele para
ver os lados e ver os aptos e salas vendidas e a disposição"*. Viu seis
modelos (escolheu a **A**, maquete branca), mais seis estilos dela (escolheu o
**6**, vendido em cinza escuro) e quatro opções de número (escolheu a **3**,
depois de ver as duas vistas de lado): *"opcao 3 / pode aplicar"*.

- **Como é:** a maquete branca do prédio, que gira com o dedo ou o mouse.
  Disponível = branco com contorno verde e **o número do apartamento escrito
  em toda parede de fora** (frente, fundos e laterais). Vendido = **cinza
  escuro com "VENDIDO" escrito**, e o toque nele não abre nada (como no mapa
  2D). Escolhido = na cor da marca. No canto de baixo à esquerda, o aviso
  **"⟳ Arraste para girar"** (v453 — os botões Frente · Lateral · Fundos · De
  cima saíram); no canto de cima, a legenda.
- **A ficha é a de sempre** (`fichaDoPredio`, `mostrarFichaDoPredio`): ao lado
  no computador, embaixo no celular com a tela descendo até ela, com planta,
  planta técnica, Compartilhar e Selecionar (o cliente vê sem os dois botões
  da equipe, regra da v432).
- **De onde sai o desenho:** `mapaPredio.maquete` no `data.js`, em metros
  (medidas tiradas do modelo 3D do Renaissance; a rua é o lado **+z**):
  `massas` (o que não é unidade — térreo, lazer do 4º, núcleo da escada, casa
  de máquinas; com `andares` repete por andar), `pavimentos` (altura de cada
  faixa de andares), `finais` (a caixa de cada final por faixa de andares) e
  `avulsas` (as salas do térreo). Preço e situação continuam vindo do
  cadastro. `tools/validar.js` falha se uma unidade ficar sem lugar no prédio.
- **No celular**, arrastar de lado gira e arrastar para cima/baixo continua
  rolando a página. **No computador**, a rodinha do mouse rola a página; o
  zoom é com Ctrl + rodinha.
- **O three.js** (r180, licença MIT) mora em `assets/vendor/three/` e só é
  baixado em página que tem prédio em 3D. O `OrbitControls.js` é o original
  com uma linha mudada (importa `./three.module.min.js` em vez de `three`).
- **Aparelho sem WebGL 2** (ou que perca o desenho no meio) **volta para as
  abas da v431**, que continuam no HTML, escondidas. Os testes de navegador
  rodam as abas num navegador sem WebGL de propósito, e o 3D no grupo
  **"PRÉDIO EM 3D"**, num navegador com WebGL.
- **Boulevard em 3D (v435).** O dono mandou as quatro fachadas (prancha A10,
  1:100 — a lateral diz "1/75", mas as medidas só fecham em 1:100), viu os
  quatro lados e aprovou: *"blz, pode aplicar"*. 11 andares (3º ao 13º, 3,156 m
  cada, o 3º a 7,34 m do chão); torre de 21,9 m de largura e 25,3 m de fundo,
  mais as sacadas da frente; garagem de 31,2 × 56,2 m embaixo e o bloco baixo
  sobre ela, atrás da torre. Final **01 na frente à esquerda, 02 na frente à
  direita, 03 nos fundos à esquerda e 04 nos fundos à direita** (o mapinha das
  plantas). **No lugar do 303 fica o "Salão de festas"** — uma massa com
  `rotulo`, que escreve o nome nas paredes de fora. Sem WebGL, as abas
  "Apartamentos 3 suítes" (01, 02) e "Apartamentos 2 dormitórios" (03, 04).
  **Correção da v439:** a faixa estreita do meio da frente não é vão livre —
  o dono, com a planta do folder: *"no meio não é vão livre, os aptos ocupam
  esse espaço"*. A sala de estar do 01 e a do 02 se encontram ali; o núcleo
  (escada, antecâmara e elevadores) fica só entre os fundos e a frente
  (z 35–41). O 01 e o 02 viraram duas caixas cada, e a frente fica inteira de
  apartamentos.
- **Premium Office em 3D (v436).** O dono mandou a fachada principal e a
  lateral (pranchas A11 e A12, 1:100), duas imagens e o folder; as plantas
  são as do 2º e do 3º pavimento que já estavam no sistema (com cotas). Viu os
  4 lados e corrigiu duas vezes antes de aprovar (*"blz, pode aplicar"*):
  1. **do 3º ao 8º, fundos e meio têm 11,70 m** de largura e só a frente
     (salas 01 e 02) chega aos 14,3 m — o canto que sobrava à direita não
     existe (*"essa parte tá errado, veja os mapas"*);
  2. **a sala 05 vai até o canto do prédio** (*"você está terminando a sala
     antes, e ela continua no canto do prédio"*); a faixa ao lado dela na
     planta humanizada **é só a pingadeira**, detalhe de fora, não parede.
  Posições: 02 frente-esquerda, 01 frente-direita, 03 meio-esquerda, 04 e 05
  nos fundos; 2º pavimento com 201 (frente), 202 (atrás dela) e 203 (fundos,
  à direita), e o vão do pergolado aberto na frente à direita; térreo inteiro
  é a 101. Térreo e 2º começam 1,79 m mais à esquerda que a torre. O bloco
  baixo dos fundos entra cinza. `distancia: 1.35` afasta a câmera (prédio
  largo e baixo). Sem WebGL, uma aba "Salas comerciais".
  **Ajustes da v437**, pedidos do dono vendo o 3D no ar, com 4 opções em
  imagem para cada um: (a) a frente à direita do térreo é o **hall de entrada
  com pé direito duplo** — saiu da 101 (que virou um L, duas caixas) e entrou
  como massa **de vidro escrita "Hall de entrada"** (`vidro: true` +
  `rotulo`; opção **4**); (b) a parede do núcleo que dá para a lateral leva o
  **desenho de degraus pintados** (`escada: true`, `pintarEscada`; opção
  **2**), para ninguém procurar sala ali; (c) a **04 e a 05 quase da mesma
  largura**, pela planta do 3º pavimento (*"as salas finais 4 e 5 não são tão
  diferentes assim em largura"*). Unidade com mais de uma caixa: `avulsas` e
  `finais` aceitam uma lista (`caixasDaUnidade`).
- **Evolutti em 3D (v438).** O dono mandou as plantas técnicas (1:75) do
  pavimento 02 (+3,80), 03 (+6,90), 04 (+10,00) e tipo 05 a 08; o 9º ao 13º
  saiu da planta do folder (só 01 e 02, torre mais estreita — o que sobra do
  8º é o terraço do 901/902). **Não veio corte nem fachada do Evolutti**: do
  4º para cima o andar foi contado com 3,10 m, como os de baixo — se chegar o
  corte, acerte as alturas. (Os A14, A15 e A16 que vieram junto são de outro
  prédio, o "Edifício Mult. Residencial / Comercial" da Rua Venâncio Aires.)
  Do 4º ao 8º, 20,90 × 18,05 m: 02 frente-esquerda, 01 frente-direita, 04
  fundos-esquerda, 03 fundos-direita, escada no meio dos fundos (com os
  degraus pintados); a 24 de Janeiro é a frente e a Antônio Vargas a direita.
  Embaixo, as lojas 103, 102 e 101 e as duas garagens. O dono viu os 4 lados,
  pediu uma correção e aprovou (*"agora ta certo, pode meter ficha"*). Sem
  WebGL, as abas "Apartamentos de frente" (02, 01) e "Apartamentos de fundos"
  (04, 03).
  **A correção dele, que vale para os quatro prédios:** unidade feita de
  várias caixas (o apartamento que contorna a escada) escrevia o número só
  num pedaço da parede, e os outros pedaços pareciam andar vazio (*"pq não
  estão preenchidos andares inteiros conforme planta?"*). Agora cada lado da
  unidade leva **um número só, no meio da parede inteira dela** (os pedaços
  no mesmo plano somados). **E sem as linhas verdes da emenda (v440):** o dono
  viu as linhas verticais no meio do 1302 (*"pq essas linhas verdes na
  vertical?"*); o contorno de uma unidade de várias caixas
  (`arestasSemEmenda`) perde o pedaço que encosta numa caixa irmã e fica só o
  de fora. Ele aprovou pela imagem: *"evolutti sem linhas ok, pode arrumar lá"*.
- **Evolutti sem o recorte da frente (v442).** Do 9º ao 13º a sacada da
  planta do folder é mais estreita que a sala, e o desenho fazia um degrau no
  canto da frente. O dono circulou: *"esse recorte no Evolutti não existe"*.
  Viu a imagem sem ele e aprovou (*"deu"*): a parede do 02 e do 01 vai reta
  até a frente (uma caixa de z 8,2 a 18,2 em cada um).
- **Prime em 3D (v442).** Plantas técnicas 1:100 do pavimento 01 (salas e
  salão de festas), 02 e tipo 03 a 10, 3,10 m por andar. Frente na Rua
  Venâncio Aires (+z): as salas 101 a 104 embaixo; na torre, 01 na frente à
  esquerda, 02 na frente à direita e 03 nos fundos. A cobertura 1101 não tem
  planta e entrou com a projeção do andar tipo. Aprovado: *"Sobre o Prime, tá
  certo, pode aplicar"*. Sem WebGL, abas "Apartamentos de frente" (01, 02) e
  "de fundos" (03).
- **Quality em 3D (v442).** Dois blocos de 8,40 × 25,90 m, 6,37 m entre eles
  (planta tipo 1:75, térreo e cortes AA/BB); a Carlos Barbosa é a frente,
  bloco B à esquerda e A à direita. Em cada bloco: 03 fundos-esquerda, 04
  fundos-direita, 02 frente-esquerda, 01 frente-direita; o 01 do bloco A
  dobra na frente, embaixo do 02. Os códigos "802A" não dizem o final pelo
  número, então cada unidade mora em `avulsas`. **O 802A fica atrás do 801A**
  e só aparece pelo vão entre os blocos — o dono não o achou e disse *"pode
  aplicar como está agora; se tiver que fazer algum ajuste, depois a gente
  faz"*. Sem WebGL, as abas **"Bloco A"** e **"Bloco B"** (`bloco` na aba
  filtra pela letra do fim do código, em `renderMapaDoPredio`).
- **Personalité em 3D (v443).** O primeiro rascunho saiu *"bem errado"*
  (palavra do dono): sem planta do andar, os finais tinham sido chutados. O
  dono mandou a planta do final 02 com o **mapinha do andar** no canto, e é ele
  que decide: **02 nos fundos, 04 à esquerda (recuado da frente), 03 na frente
  e 01 na esquina** da Ernesto Alves (frente, +z) com a Alexandre da Motta
  (direita, +x); o núcleo fica no meio. Torre de 31,8 × 28,4 m, andar de
  3,12 m, o 3º a +9,25 (fachadas e cortes 10 a 17). O 03 vai só até o 11º; no
  12º e no 13º o lugar dele é terraço. No 3º, o lugar do 304 é o salão de
  festas. As áreas do desenho fecham com as do cadastro. Ele viu os 4 lados e
  mandou publicar: *"ok, publica assim q vou ver como fica"*. Sem WebGL, as
  abas "Apartamentos de frente" (03, 01) e "de fundos" (04, 02).
- **Alugado em azul claro, modelo 2 (v444).** Pedido do dono, com o print do
  Quality: os alugados (que seguem à venda para investidor) apareciam brancos,
  iguais aos disponíveis — *"coloque em vez de vendido uma outra cor e na
  legenda alugado, venda para investidor"*. Viu quatro modelos e escolheu o
  **2**: parede **azul claro com contorno azul**, o número e **"ALUGADO"**
  embaixo (`placaAlugada`, `COR_3D.alugado`), e a linha **"Alugado · venda para
  investidor"** na legenda — **só no prédio que tem alugado** (hoje, só o
  Quality). O toque abre a ficha como no disponível.
- **Personalité: o lugar do 03 no 12º e no 13º em cinza (v445).** O dono, com
  o mapinha e o print da vista de cima: *"tem um aí branco em cima, e se tá
  vendido tem que ficar cinza como os demais"*. O terraço claro virou massa
  **`vendido: true`** (cinza escuro com "VENDIDO", sem ficha), que vale para
  qualquer prédio: parte vendida sem número no cadastro.
- **A segunda rua nos prédios de esquina (v445).** O dono circulou o lado
  sem rua no Prime, no Evolutti e no Personalité: *"falta a rua cinza… pois
  ambos são de esquina"*. `maquete.ruaLateral` (`"esquerda"` ou `"direita"`)
  desenha a rua do lado: Prime à esquerda (Pedro Vargas), Evolutti à direita
  (Antônio Vargas), Personalité à direita (Alexandre da Motta).
- **Renaissance pelas pranchas A05 a A10, e o terraço do 504 (v446).** O dono:
  *"apto 504 do Renaissance não está aparecendo a área do terraço"*, recusou
  três tentativas (*"continua fazendo errado, veja com atenção novamente nas
  plantas"*) e mandou as pranchas. O erro de fundo era o prédio: **do 5º ao
  12º os fundos (03 e 04) são ~3 m mais estreitos que a frente** (x 26,3–36,3
  e 39,4–49,4), e o **lazer do 4º** tem essa mesma largura. O **terraço do
  504** ("varanda social / terraço", 61,56 m², prancha A06) sai reto para trás
  da parede lateral do 504 (x 42–49,4, z 41,8–48,9), na cor do apartamento,
  feito de **piso + guarda-corpo de 1,10 m** (aberto em cima); embaixo dele, a
  **sala de academia** do 4º (A05), um pouco mais estreita. Ele viu a planta ao
  lado do 3D e os 4 lados e mandou: *"atualiza lá, vamos ver no 3D como fica"*.
  A cobertura de vidro da piscina térmica (ao lado da torre, A07–A10) não foi
  desenhada — não foi pedida.
  **Sem a escada nos fundos (v447).** O dono circulou a faixa cinza do núcleo
  entre o 03 e o 04 (*"pq esse espaço aí no meio"*) e, com a imagem dos fundos
  do prédio, mandou: *"não mostre a escada então"*. O núcleo saiu das massas e
  o 03 e o 04 do 5º ao 12º se encontram no meio (x 37,85, como o 01 e o 02).
  Ele viu o vídeo do 3D girando e aprovou: *"ok, publica essa versão"*.
- **O tamanho embaixo do nome, na ficha do prédio (v441).** Pedido do dono,
  com o print da ficha do Premium: *"aqui eu quero tamanho da sala, m² global
  e privativo, como está nas listas — e em todos empreendimentos esse
  padrão"*. Viu quatro opções e escolheu a **4**, *"que tá verdinho, só não
  precisa ser negrito"*: logo embaixo de "Sala comercial · final 01" sai
  **"115 m² global · 65 m² privativo"** na cor da marca, letra normal
  (`.predio-ficha-areas`). As linhas "Área global" e "Área privativa" da ficha
  ficaram até a v451, quando o dono mandou tirar a lista inteira.
- **A garagem embaixo do tamanho, com os carrinhos (v449).** Pedido do dono,
  com o print da ficha do 504: *"preciso q conste os box de garagem na
  descrição do mapa tb, ate gostaria q colocasse o icone dos carrinhos igual
  colocamos no painel adm"*. Viu quatro modelos (A na linha verde, B etiqueta
  do painel, C quadro ao lado do valor, D só na linha "Garagem") e escolheu o
  **B**: logo embaixo dos m² sai a **etiqueta azul-clara do painel** com **um
  carrinho por vaga** (box simples = 1, box duplo = 2, a regra da v357) e o
  texto da garagem — "🚗 1 box simples", "🚗🚗🚗 1 box duplo + 1 box simples"
  (`.predio-ficha-garagem`, `vagasDaGaragem`, `ICONE_CARRO` no `app.js`).
  Unidade sem garagem (as salas do térreo) fica sem etiqueta. O cliente
  também vê. É o **tipo** de box, não o número: a unidade à venda ainda não
  tem box com número ligado a ela. Teste: *"a ficha do prédio traz a garagem
  na etiqueta, com um carrinho por vaga"*.
- **"1 box de garagem" e sem a linha "Garagem" na ficha (v450).** O dono, com
  o print da ficha do 904: *"nesse caso onde o apto tem somente 1 box de
  garagem, quero q fique escrito apenas '1 box de garagem' (sem a palavra
  simples) porem quando ele é composto, como: '1 box duplo + 1 box simples'
  (dai pode deixar assim)"*. Perguntado, respondeu **em todo o site**
  (etiqueta, ficha da unidade, lista, PDF, mensagem e a prévia do link nas
  pontes) e que **"1 box duplo" sozinho continua "1 box duplo"**. Quem troca
  é `textoDaGaragem` (`app.js`, dentro de `garagemDaUnidade`) e a função de
  mesmo nome em `tools/gerar-pontes.js`; só o texto exato "1 box simples"
  muda. O painel não mudou (não é o site). Na mesma rodada: *"pode tirar a
  linha garagem da ficha pois ja tem ali em cima essa info"* — a linha
  "Garagem" saiu da **ficha do mapa do prédio** (`fichaDoPredio`); a ficha do
  link de uma unidade (`?u=`) continua com a dela. Teste: *"o box simples
  sozinho diz \"1 box de garagem\" na lista, sem o \"simples\""*.
- **A ficha do mapa sem a lista de baixo (v451).** O dono riscou no print do
  703 as quatro linhas que sobravam — **Andar, Área global, Área privativa e
  Situação** — e mandou: *"nao precisa ter nada disso q risquei, pois as infos
  ja constam ali em cima"*. A lista (`dl.predio-ficha-dados`) saiu inteira da
  `fichaDoPredio`, e o CSS dela junto. A ficha fica: nome, tipologia e final,
  m², a etiqueta da garagem, o valor, a planta, a planta técnica e os botões.
  O andar está no número do apartamento; a situação, na cor do prédio (só abre
  ficha quem não está vendido). A ficha do link de uma unidade (`?u=`) não
  mudou. O teste da etiqueta confere que a ficha do mapa não tem mais lista.
- **A planta e a planta técnica lado a lado, opção 4 (v452).** O dono, com o
  print do "Ver planta" e do "Planta técnica em PDF": *"nessas imagens de
  planta, em vez da imagem de pdf, quero imagem da planta preto e branco, tipo
  a de cima q é a planta humanizada"*. Viu quatro modelos (A igual ao "Ver
  planta", B com selo PDF, C lado a lado, D faixa larga), escolheu o **C com
  os quadrados menores**, viu quatro tamanhos e escolheu a **opção 4**: os dois
  quadros **lado a lado** (`.predio-ficha-plantas`), cada um com a
  **miniatura de 64 px à esquerda e o nome à direita** — "Ver planta" com o
  tipo embaixo ("Planta humanizada", tirado da legenda da planta; legenda que
  diz só "Planta" fica sem a segunda linha) e "Planta técnica em PDF" com o
  andar. A miniatura da técnica é **a própria prancha em preto e branco**,
  recortada do PDF: `assets/renaissance/plantas-tecnicas/<prancha>-miniatura.webp`,
  ligada pelo campo **`miniatura`** de `mapaPredio.plantasTecnicas`; sem ele,
  volta o ícone de PDF. Com uma planta só (salas do térreo, prédios sem
  planta técnica), o quadro ocupa a largura toda. `tools/validar.js` confere o
  PDF e a miniatura de cada prancha. **Ao trocar uma prancha, refaça a
  miniatura dela** (pdftoppm a 100 dpi, recorte da torre, cinza, 192 px).
- **Sem os botões Frente · Lateral · Fundos · De cima, modelo B (v453).** O
  dono circulou os botões no print do 1101: *"nao quero esses botoes ai em cima
  do mapa... quero alguma outra informação mostrando para girar o predio, tipo
  uma seta em circulo no canto da tela"*. Viu quatro modelos (A selo 360°, B
  seta + frase, C seta curva no meio, D duas setas que giram) e escolheu o
  **B**: no canto de baixo à esquerda do prédio, um selo branco com **a seta em
  círculo e "Arraste para girar"** (`.predio-3d-giro`, `ICONE_GIRO`). **Só
  avisa, não é botão** — o giro é no arrastar, como já era. O prédio continua
  abrindo de frente (`FRENTE`, em `criarPredio3d`). Testes: *"o Renaissance
  abre o prédio em 3D…"* confere o aviso e que os botões não voltaram; *"no 3D,
  o vendido não abre ficha e arrastar gira o prédio"* gira arrastando.
- O mapa 2D que fiz para os três (Boulevard aprovado, Evolutti em 3 abas,
  Premium modelo A com mapinha) **não foi publicado** — saiu da branch, e
  está nos commits 29fe260…519868a se ele quiser de volta.

Código: `montarPredio3d` e `criarPredio3d`, no `app.js` (bloco "v434"); CSS no
bloco "v434" do fim do `styles.css`.

> **REGRA ANTIGA em parte — substituída pela de cima:** no Renaissance o "Ver
> no prédio" abria nas duas abas do mapa 2D (v431). Elas ficaram só como
> reserva para o aparelho que não desenha o 3D.

## "Voltar empreendimentos" no topo (v444)

Pedido do dono, com o print e o lugar marcado em vermelho ao lado do
Compartilhar: *"aqui quero botão 'voltar empreendimentos' … em todos
empreendimentos é claro"*. Dentro de **qualquer** empreendimento, o topo ganha
**"← Voltar empreendimentos"** (`#voltar-empreendimentos`, mesmo feitio do
Compartilhar), que leva de volta à vitrine; na vitrine ele some. **Só no modo
corretor** — no `?cliente` o botão sai do HTML. No celular ele cai numa
segunda linha do topo; por isso a ficha do prédio, ao descer até ela, mede a
altura do topo antes de parar (`mostrarFichaDoPredio`). O "← Voltar ao
portfólio" de cima da foto continua lá (não foi pedido tirar).

## O mapa do prédio no Renaissance: "Ver no prédio" (v429)

Pedido do dono (16/10/2026), depois de mostrar o mapa antigo de
disponibilidade do Renaissance (`construtora-senger.github.io/renaissancedisponibilidades`):
*"vc viu q joia q da pra clicar na unidade no apto e abrir mais infos?"* e
*"teria como colocarmos esse mapa de escolha dentro do sistema novo tb?"*.
Viu o desenho do prédio inteiro com a ficha ao lado, pediu que os dos fundos
ficassem diferentes, recusou os quatro modelos que separavam frente e fundos
(*"nao gostei, prefiro como era antes"*) e escolheu o primeiro desenho com
uma mudança: *"so deixa os de fundos num cinzinha mais claro"*.

- **Os preços do mapa antigo não valem** — palavra dele: *"os q valem hoje é
  os q estao no portfolio"*. Aquele mapa ficou com a tabela de agosto. O
  desenho daqui lê preço, situação, área, garagem e planta do `data.js`.
- Em "Unidades e valores" entram **Ver no prédio** (abre assim) e **Ver em
  lista** (a lista e as abas de sempre). O prédio sai andar por andar; tocar no
  apartamento abre a ficha **ao lado** no computador e **embaixo** no celular
  (a tela desce até ela): tipologia e final, valor, andar, áreas, garagem,
  situação, a planta e os botões **Compartilhar** e **Selecionar** de sempre.
  **REGRA ANTIGA em parte — substituída pela v451:** andar, áreas em linha e
  situação saíram da ficha; o tamanho e a garagem ficam embaixo do nome.
- **Duas abas, como no mapa antigo (v431).** O prédio inteiro numa grade só,
  com os fundos num cinza mais claro (v429), **ficou confuso** para o dono:
  *"ficou confuso, prefiro assim, veja a diferença na aba para ver os de frente
  e os de fundos, porém no Renaissance vamos falar em 2 suítes os de fundos"*,
  com os prints das duas abas do mapa antigo. Ficaram **"Apartamentos 3
  suítes"** (a frente, finais 02 · 01) e **"Apartamentos 2 suítes"** (os
  fundos, finais 03 · 04). O andar sem apartamento da aba fica com o
  **quadradinho vazio** (tracejado), para o prédio manter o desenho; o térreo
  com as salas aparece nas duas. Ele **pediu as duas imagens para aprovar
  antes de publicar** (*"mande aqui as 2 artes pra aprovação antes de
  atualizar"*) e aprovou: *"blz, agora ta como quero, pode aplicar"*. Não
  publique mudança desta tela sem mostrar antes. Vendido aparece **"Vendido"**, em cinza, sem ficha.
- O desenho sai das unidades do cadastro (andar e final pelo número). O que o
  número não diz fica em **`mapaPredio`** no `data.js`: as **`abas`** (nome e
  finais de cada uma, na ordem da esquerda para a direita) e a ordem das salas
  do térreo. Andar com uma unidade só (o 18º) ocupa a largura da torre. Só tem
  mapa quem tem `mapaPredio` — hoje, só o Renaissance.

> **REGRA ANTIGA — substituída pela de cima:** a v429 mostrava os quatro finais
> lado a lado (03 · 02 · 01 · 04) numa grade só, com os fundos num cinza mais
> claro. Não volte a ela.
- **O cliente também vê o mapa (v432)**, igual ao do corretor, com as vendidas
  escritas "Vendido". Ordem do dono (19/10/2026): *"claro que o cliente tem que
  ver o mapa, na verdade ele tem que ver tudo que eu vejo (com exceção do
  painel administrativo que é custo, estoque etc)"*. Na ficha do cliente só
  não vão o **Compartilhar** e o **Selecionar** (ferramentas da equipe, que não
  existem na tela dele). Aparece no link do empreendimento; o link de uma
  unidade só (`?u=`) e o da seleção (`?sel=`) seguem como eram — o alcance do
  "tudo que eu vejo" fora do mapa ficou para o dono decidir.

> **REGRA ANTIGA — substituída pela de cima:** a v429 deixava o mapa só no
> modo corretor, porque o cliente não via vendidas nem quanto sobrou.
- Funções no `app.js`: `renderMapaDoPredio`, `fichaDoPredio`,
  `escolherNoPredio`, `mostrarVistaDeUnidades`, `mostrarAbaDoPredio`; `abrirGaveta` passa para a
  lista quando a linha procurada está nela. Bloco "v429" no fim do `styles.css`.

**A planta técnica do andar, em PDF (v430).** Pedido do dono (18/10/2026),
com o print da ficha do mapa antigo: *"veja que tem uma planta humanizada, eu
quero também as plantas técnicas como tem nesse link"*. Na ficha, logo embaixo
do "Ver planta", entra **"Planta técnica em PDF"** com o andar escrito
embaixo; abre o PDF em outra aba. São **as mesmas pranchas do mapa antigo**
(A05 a A09, copiadas sem mexer para `assets/renaissance/plantas-tecnicas/`),
conferidas pelo carimbo de cada uma: 4º pavimento (401, 402), 5º (501–504),
6º ao 12º, 13º (1301, 1302) e 14º ao 17º. Quem liga andar e prancha é
`mapaPredio.plantasTecnicas` no `data.js` (`de`/`ate`, `pdf`, `legenda`);
`botaoDaPlantaTecnica`, no `app.js`. As salas do térreo e o 18º não têm
prancha (no mapa antigo também não). Só na ficha do mapa — a lista e a seção
"Imagens e planta" não mudaram. **Desde a v452** o ícone de PDF deu lugar à miniatura
da prancha em preto e branco, lado a lado com o "Ver planta" (ver a v452, no
alto).

Testes: *"o Renaissance abre no prédio, e o toque no apartamento abre a ficha
dele"*, *"o prédio tem a aba dos 3 suítes (frente) e a dos 2 suítes
(fundos)"*, *"a ficha do prédio traz a planta técnica do andar, em PDF"*, *"no celular a ficha abre embaixo do prédio e a tela desce até ela"* e
*"o cliente vê o mapa do prédio, sem os botões da equipe na ficha"*. Os testes que mexem na lista do
Renaissance tocam antes em "Ver em lista" (`verEmLista`).

## Nova Vila Rica I & II: os vendidos do mapa entram na conta (v433)

Pergunta do dono (19/10/2026), com o print do painel ("10 de 11 disponíveis ·
Vendidos 1"): *"pq nao aparece todos vendidos aqui?"*. O cadastro só tinha os
10 lotes à venda e o 77/51. Ele mandou o mapa do loteamento, com os vendidos
escritos, e decidiu: *"nao precisa cadastar os vendidos, apenas conte na imagem
quantos tem escrito vendidos e acrescente a contagem, so isso"*.

- **Contagem no mapa: 76 lotes com "VENDIDO"** — quadra 77 de cima 19 (um com
  o "VEND" coberto pelo número da quadra), 144: 3, 145 de cima 8, 145 de baixo
  7, 146 de cima 9, 146 de baixo 9, 147: 10, quadra 77 de baixo 11 (os dois
  últimos cortados na borda da imagem). Recontado a pedido do dono separando
  cada lote escuro por computador: os mesmos 76 (o resto que aparece escuro é
  o nome "Rua Acácia" e uma sombra). Os três pedaços escuros sem escrita da
  quadra 145 são o fundo dos três lotes "VENDIDO" de cima, sem linha entre
  eles — não são lotes à parte. Os 10 lotes com número no mapa são os 10 à
  venda do cadastro.
- Um dos 76 é o **77/51**, que já está em `terrenos`. Por isso o `data.js` tem
  **`vendidosSemCadastro: 75`** no Nova Vila Rica I & II.
- **Só o painel lê esse número** (`vendidosSemCadastro`, no
  `admin/index.html`): ele soma nos vendidos e no total de `resumoDoEmp`
  (placar, detalhe e faixa dos loteamentos) e no Estoque / unidades
  ("10 de 86 disponíveis", Vendidos 76, Todos 86, com uma linha na aba
  Vendidos dizendo que 75 vieram do mapa). **Não vira linha de lote**, não
  entra em Preços e margem e **não cobra nome de comprador** em Clientes.
  O site não mostra.

Teste: *"os vendidos contados no mapa do loteamento entram na conta do painel"*.

## As abas das tipologias em destaque: modelo A (v428)

Pedido do dono (14/10/2026), com o print do Quality e as abas circuladas:
*"destaque todas abas para vermos melhor, pois muitos não têm percebido onde
ver as demais opções… me mande 4 modelos"*. Viu quatro (A botões redondos com
"Escolha a tipologia:", B barra larga dividida, C cartões com o "a partir de",
D faixa colorida com aviso) e respondeu **"A"**.

- Cada aba é um **botão redondo com contorno na cor da marca**; a escolhida
  fica **pintada**, com sombra. Na frente, **"Escolha a tipologia:"**
  (`::before` de `.abas-tipologia`). No celular o rótulo fica numa linha e os
  botões quebram linha embaixo — nenhum some de lado.
- Só o visual mudou: as abas, a ordem e o que cada uma mostra são os da v407.
  Bloco "v428" no fim do `styles.css`.

Teste: *"as abas são botões redondos, com \"Escolha a tipologia\" na frente"*.

## Plantas do Boulevard pelo painel: o defeito do nome repetido (v427)

**O que aconteceu (14/10/2026).** O dono trocou as quatro plantas do Boulevard
pelo painel, pelas do Gamma dele (com o mapinha "Final 1…4"), e reclamou:
*"aptos 3 suítes puxa a mesma ambos os finais 1 e 2… diz que aceitou, publica,
mas nada… continua a mesma"*. Ele tinha razão — **o defeito era do painel**:

1. `caminhoDaPlanta` dava ao arquivo o **nome da tipologia**, não o do envio.
   O final 01 e o final 02 se chamam os dois "3 suítes + lavabo", então os dois
   envios gravaram em `assets/boulevard/plantas/3-suites-lavabo.png`: um apagou
   o outro e os dois finais ficaram com a mesma planta (v423 a v426).
2. Com o endereço sempre igual, o navegador seguia mostrando a imagem antiga.
3. `serializarGaleria` regravava a galeria **sem a `secao`** — a planta do
   lazer e a prancha do andar voltaram a aparecer no link de uma unidade
   (regra da v301).

**Conserto (v427):** o arquivo de planta ganha carimbo de hora e o final no
nome (`<carimbo>-3-suites-lavabo-final-02.png`); a `secao` passa pela
regravação e pela troca de planta; e, se outra tipologia ainda usa a planta
antiga, a nova entra ao lado em vez de tomar o lugar dela. As duas versões que
o dono enviou estavam no histórico: a do Final 1 virou
`3-suites-lavabo-final-01.png` e a do Final 2, `3-suites-lavabo-final-02.png`.
As de 2 suítes (Final 4) e 2 dormitórios (Final 3) já estavam certas.

**O painel diz o final de cada planta** — pedido do dono: *"não sei quais os
finais dos aptos no painel… quero escrito 'final tal'"*. Toda linha termina com
o final ("Tipologia — 3 suítes + lavabo · final 01", "Unidade 604 — 2 suítes ·
final 04"), pela regra do site: os dois últimos dígitos do apartamento com
andar; grupo cujo `sufixo` já diz "final" usa o sufixo; vários finais viram
"finais 01 e 02" (`finalDoApto`, `textoDosFinais`). A legenda gravada na troca
leva o final junto.

**Sem "tipo" nas legendas do Boulevard** — *"tipo é outra coisa, é o
pavimento, não o final do apto"*. As quatro são "Planta — 3 suítes + lavabo ·
final 01/02", "Planta — 2 dormitórios (1 suíte) · final 03" e "Planta — 2
suítes + lavabo · final 04". **"Pavimento tipo"** (a prancha do andar) fica:
ali "tipo" é o pavimento.

Testes: *"no Boulevard o final 01 e o final 02 abrem plantas diferentes"*,
*"plantas de finais diferentes vão para arquivos diferentes, e a galeria guarda
a seção"* e *"no painel, cada planta diz o final dela"*.

## Renaissance: cada final com a sua planta (v421)

Pergunta do dono ao ver a miniatura da planta na linha (13/10/2026): *"como
você vai ligar a planta ao apto? sabe qual é qual?"*. A ligação é a do cadastro
(`planta` no grupo ou na unidade, feita no painel em Materiais → Plantas) —
e no Renaissance ela estava errada em dois lugares. Ordem dele: *"final 04 é
final 04 e ponto final… 3 suítes final 01 é de um lado e final 02 é de outro
lado (não tudo na direita)"*.

**Quem decide qual é qual é o desenho do andar que vem no canto de cada
planta** (os quatro finais, com o do apartamento pintado) — o mesmo do folder
(`assets/renaissance/folder.pdf`, páginas 6 e 7):

| tipologia | final | planta |
|---|---|---|
| 3 suítes frente | 01 | `ren-planta-3s-frente-dir` (a do grupo) |
| 3 suítes frente | **02** | **`ren-planta-3s-frente-esq`** — na unidade |
| 2 suítes | 03 | **`ren-planta-2suites-03`** (a do grupo) — a planta que o dono mandou |
| 2 suítes | **04** | **`ren-planta-604`** — na unidade |
| 3 suítes superiores | 01 | `ren-planta-3s-superior` (a do grupo) |
| 3 suítes superiores | **02** | **`ren-planta-3s-superior-02`** — na unidade |
| casas suspensas | 401, 402, 1301, 1302, 504 | cada uma com a sua (já estavam certas) |

Antes os finais 02 mostravam a planta da direita e os finais 04 a do final 03,
com as plantas certas paradas na galeria sem ligação. Vale para a miniatura da
linha, a ficha da unidade e a planta da seleção. Só entrou o campo `planta` nas
unidades; preço e situação não foram tocados.

**A 3 suítes superior do final 02 não existia como arquivo** — só a do 01.
Na revisão que o dono pediu antes de publicar (*"revise as demais tb se estão
certas nos lugares certos"*), os 1402, 1502, 1602 e 1702 mostravam a do 01.
A planta do 02 é a da **página 8 do folder** ("Final 01 / 02", com o 02
pintado), tirada do próprio PDF sem redesenhar: `ren-planta-3s-superior-02.webp`,
546 × 546 px — legível, mas menor que as outras. Se o dono mandar o original em
alta, é só trocar o arquivo pelo mesmo nome. O retrato (`tools/materiais.json`)
subiu só as plantas do Renaissance (9 → 28).

**A 2 suítes do final 03 é a planta do dono (v421).** Na planta técnica do andar tipo (prancha A06, que o
dono mandou) o 03 é o **espelho exato** do 04 — as mesmas medidas, suítes à
esquerda e cozinha junto da escada. O dono mandou a planta humanizada pronta,
espelhada e com o 03 pintado no mapinha: *"coloque essa planta em todos os
apartamentos duas suítes final 03"*. Entrou como está
(`ren-planta-2suites-03.webp`, 1600 × 1600 px) e virou a `planta` do grupo
"2 suítes" — os finais 04 seguem com a deles na unidade. Na lista de plantas
ela tomou o lugar da antiga "2 suítes" (outro estilo de desenho, sem o
mapinha) com o nome **"2 suítes (final 03)"**, como o do 04 — pedido dele com
os dois circulados no print. O arquivo antigo (`ren-planta-2suites.webp`)
ficou em `assets/`, sem uso.

**Conferidas na mesma revisão, e certas:** Evolutti (as plantas mostram o
andar com cada final escrito), Premium Office (pavimento tipo, 2º e 3º
pavimento), Boulevard (um tipo por final, v301), Quality (o desenho dos blocos
no canto bate: 57 m² = final 2 do bloco A, 69 m² = final 1 do bloco B,
3 dormitórios = final 1 do bloco A). Personalité e Prime têm uma planta só,
sem desenho do andar.

**501 e 502: a metragem da tipologia (v421).** Os dois tinham metragem própria
(179 m² global, contra 180 da tipologia), e o 502 saía em destaque na linha.
Ordem do dono: *"1 m² a mais ou a menos não precisa diferenciar dos demais"*.
O `areaUnit` dos dois saiu do `data.js`; mostram 180 m² global · 117 m²
privativo, como os outros. **É exceção pedida por ele** à regra de nunca
anunciar área maior que a real — não "corrija" de volta.

**O dono conferiu as 11, uma por uma (13/10/2026).** Pediu: *"me manda a
planta aqui e pergunta: essa planta é de tal apartamento? … uma de cada vez"*.
Recebeu cada planta da tabela de cima com os apartamentos dela e respondeu
**"sim"** às 11. **Assunto encerrado — não religue planta do Renaissance sem
ordem dele.**

**Ao cadastrar planta nova, olhe o final pintado no canto dela** antes de
ligar — não ligue pela legenda.

Testes: *"no Renaissance a planta da linha é a do final do apartamento"* e
*"no Renaissance o 501 e o 502 têm a metragem da tipologia, sem destaque"*.

## Os botões da linha: WhatsApp e caixinha de marcar, modelo C (v421)

Pedido do dono (13/10/2026), com o print da v420 no PC: *"o ícone
'compartilhar' quero que bote símbolo do whats, e o selecionar um 'v' tipo
certinho de marcado… assim fica tudo padrão com a planta… mande-me 4 modelos"*.
Viu quatro (A quadrados com ícone em cima, B quadrados coloridos, C botões
deitados, D só ícones) e respondeu **"c"**.

- Na linha de cada unidade, lote e imóvel avulso, os dois botões ficam
  **deitados, da mesma altura**, com ícone e nome lado a lado: **símbolo do
  WhatsApp + "Compartilhar"** e **caixinha de marcar + "Selecionar"** (marcado:
  botão azul, caixinha com ✓ e "Selecionado"). No computador a planta vira um
  botão deitado igual (miniatura menor + "Ver planta"); no celular ela continua
  à esquerda do cartão e os dois botões dividem a linha.
- **O que cada botão faz não mudou**: o WhatsApp abre a mesma escolha de envio
  de sempre, e a caixinha marca para a seleção. `botaoCompartilharDaLinha` e
  `botaoSelecionarDaLinha`, no `app.js`; ao marcar, `toggleSelection` troca só o
  nome (`.rotulo-selecao`), para a caixinha não sumir.
- **A tabela da página passou a medir pelo conteúdo** (`table-layout: auto`
  em `#unidades .units-table`, coluna dos botões do tamanho deles). Com as
  larguras fixas da v251 os botões passavam por cima do preço em computador
  menor e na tabela dos lotes — já acontecia em 1024 px antes da v421. Em
  tablet em pé (até 960 px) os botões quebram em duas linhas. O PDF não mudou.
- Bloco "v421" no fim do `styles.css`.

Teste (`tools/testar-navegador.js`): *"os botões da linha têm WhatsApp e
caixinha, e não cobrem o preço"* (apartamentos em 1024 e 800 px, lotes em
1280 px, marcar e desmarcar).

## A planta na linha da unidade: modelo D (v420)

Pedido do dono (13/10/2026), com o print do Renaissance no PC e "PLANTAS"
escrito ao lado do Compartilhar: *"quero um link pra ver a planta ao lado da
desc do apto… qualquer dúvida me mande 4 modelos que escolho… pois todas juntas
lá embaixo tá ruim de ideia"*. Viu quatro modelos (A link escrito, B botão com
ícone, C link embaixo do nome, D miniatura da planta) e respondeu **"d"**.

- Cada linha de unidade (tabela do computador e cartão do celular) traz uma
  **miniatura da planta daquela unidade** com "Ver planta" embaixo; o toque
  abre a planta em tela cheia no visor de sempre, com a legenda
  "Apto 503 — Planta humanizada — 2 suítes" (`miniaturaDaPlanta`,
  `plantaDaUnidade` e `abrirPlantaDaUnidade`, no `app.js`).
- No computador ela fica antes do Compartilhar; no celular, à esquerda do
  cartão.
- **O cliente também vê.** A miniatura fica **fora** da caixa dos botões da
  equipe (`.unit-actions`/`.mobile-unit-actions`, que o modo cliente esconde),
  dentro de `.unit-linha-fim`.
- Só aparece quando a unidade aponta (`planta`, na unidade ou no grupo) para
  uma planta **em imagem** que existe na galeria; lote e imóvel avulso não
  têm. Hoje todos os apartamentos e salas à venda têm.
- **O que não mudou:** a seção "Imagens e planta" continua com as plantas
  (não foi pedido tirar), e o PDF não leva miniatura. Bloco "v420" no fim do
  `styles.css`.

Teste (`tools/testar-navegador.js`): *"a linha da unidade traz a miniatura da
planta e abre a planta dela"*, no modo corretor e no modo cliente.

## A vitrine e o PDF da home: do prédio mais barato ao mais caro (v419)

Pedido do dono (13/10/2026), com o print da home em "Menor preço" e um X nos
dois loteamentos e em "Outros Imóveis": *"quero que a lista de pdf gerada na
home, de todos empreendimentos, seja apresentada na ordem de preço crescente
(exceto terrenos e outros)… os que fiz x ficam por último… a apresentação dos
itens na home pode alterar para essa forma também"*.

- A **ordem de abertura** (opção "Destaques", que é a que vem marcada) passou
  a ser: **os prédios do mais barato para o mais caro**, pelo "a partir de";
  depois **os loteamentos** (também pelo valor); e **"Outros Imóveis"** por
  último. Hoje: Quality · Premium Office · Evolutti · Renaissance · Boulevard
  · Prime · Personalité · Nova Vila Rica III · Nova Vila Rica I & II · Outros.
- Vale para a **vitrine** e para o **PDF da home** ("Gerar PDF"), que sai na
  mesma ordem da vitrine (`portfolioList` → `filteredEnterprises`). Quem decide
  é `blocoDaOrdem` (0 prédio, 1 loteamento, 2 outros) e depois o `minPrice`.
- O campo `destaque` do `data.js` **deixou de mexer na ordem**. Antes a ordem
  era a do cadastro, com os marcados como destaque na frente.
- **O que não mudou** (não foi pedido): as opções "Menor preço", "Maior preço"
  e "Nome" do menu continuam ordenando como antes — no "Menor preço" os
  loteamentos seguem no começo. A lista que o cliente recebe com vários
  empreendimentos usa a mesma vitrine, então também abre nesta ordem.

Teste (`tools/testar-navegador.js`): *"a vitrine e o PDF da home vão do
prédio mais barato ao mais caro, loteamentos e outros no fim"*.

## Compartilhar, no topo: o link do sistema para outro corretor (v418)

Pedido do dono (13/10/2026), com o print da vitrine no app instalado: *"não
consigo enviar o link do sistema para os corretores de imóvel. Eu abro o
aplicativo e não aparece ali, porque eu não estou no navegador web… bota aí em
cima, no cabeçalho, uma opção compartilhar. E daí ele vai enviar por WhatsApp o
link com uma imagem bonita, os empreendimentos"*.

- **Botão "Compartilhar"** no topo, logo depois do "Meu contato"
  (`#compartilhar-sistema`, com o ícone de compartilhar). **Só no modo
  corretor**: no `?cliente` ele sai do HTML (`.remove()`, regra da v301) e o
  CSS é a segunda barreira. Cabe na mesma linha até em tela de 360 px.
- **O que vai** (`compartilharSistema`, no `app.js`): texto curto + o link
  **`l/portfolio/`**, pelo `sendShare` de sempre — no celular
  `navigator.share({ text })`, **sem arquivo** (regra da v333); no computador,
  a janela de copiar com o texto e a imagem.
- **Só a frase do link + o link (v448).** A mensagem é apenas
  "👇 Clique no link abaixo para abrir:" e o link. O título ("Construtora
  Senger — Portfólio de empreendimentos") e a frase "Fotos, plantas, valores e
  disponibilidade…" saíram: já vêm no quadro da prévia e apareciam duplicados.
  Pedido do dono, com print (21/10/2026): viu três simulações e escolheu o
  "modelo 2: sem a repetição". Os outros envios não mudaram.
- **A foto vem pela prévia do link.** A ponte `l/portfolio/` (gerada por
  `tools/gerar-pontes.js`) tem como `og:image` a
  **`assets/preview/portfolio.jpg`**: as fachadas dos **7 prédios**
  (loteamentos e "Outros Imóveis" ficam fora da imagem), no estilo da montagem
  da seleção, com "Portfólio de empreendimentos". Quem desenha é
  `desenharPortfolio`, em `tools/gerar-montagens.js` — **não** o
  `montarMosaicoLista`, para a montagem da seleção continuar idêntica.
- **A ponte abre o sistema no modo corretor** — sem `?cliente` e sem os dados
  de "Meu contato" no link: quem recebe é corretor e usa o sistema inteiro.
- **Ao trocar a capa de um prédio, ou acrescentar um:**
  `node tools/gerar-montagens.js --tudo` regrava também a prévia do portfólio;
  depois `node tools/gerar-pontes.js`. O `tools/validar.js` exige a imagem e a
  ponte. (A prévia do próprio empreendimento, `assets/preview/<id>.jpg`, o
  painel refaz sozinho desde a v456 — ver no alto.)

Testes (`tools/testar-navegador.js`): *"o Compartilhar do topo manda o link do
sistema, só texto"* e *"a ponte do portfólio mostra a montagem dos prédios e
abre o sistema no modo corretor"*; o botão entrou na lista do que o cliente não
pode ver.

## Renaissance: "Tipologias exclusivas" sem o duplex e "2 piscinas" (v409)

Pedido do dono (10/10/2026), com o print do "Sobre o empreendimento": o
**duplex de 4 suítes foi vendido** e é projeto personalizado — não está à
venda. A característica "Tipologias exclusivas" passou a dizer só **"Plantas
personalizáveis."**. Na mesma rodada, a pedido dele, "Lazer aquático"
virou **"2 piscinas: Ambas aquecidas, uma na área externa e outra interna."**
Só essas duas mudaram; a frase do prédio (`tagline`) não estava no
print e não foi mexida.

## Sem folder, sem botão — e o que falta aparece no painel (v445)

O dono clicou em "Baixar folder" no Personalité e *"nada acontece"*: o arquivo
cadastrado como folder (`assets/personalite/folder.pdf`, enviado pelo painel
em 08/10) era **só a planta do final 02**, num PDF de uma página. Regra dele,
para todos: *"se não tem folder cadastrado não pode ter o botão… e os que
faltam devem constar no painel de controle para ser colocado"*. O `folder` do
Personalité ficou vazio (o arquivo continua em `assets/`, sem uso) e o
retrato de materiais foi regravado. O site já só mostra o botão com `folder`
preenchido; o painel lista **"sem folder em PDF"** em O que falta (hoje
Personalité, Prime e os dois loteamentos). Teste: *"sem folder cadastrado não
há botão de folder"*.

## Até 50 fotos na galeria do empreendimento (v408)

Pedido do dono (10/10/2026), depois de perguntar se havia limite de fotos:
*"vamos deixar liberado pra mais fotos então, até 50 fotos na galeria"*. A
página do empreendimento mostrava **só as 12 primeiras** (a capa contava como
a primeira — **REGRA ANTIGA, substituída pela v462:** a capa fica só no alto
da página e a grade é só a galeria) — o Premium Office tinha 19 e perdia 7. Agora são **até 50**
(`photoMedia`, no `app.js`). Passando de 50, ficam as primeiras na ordem do
painel.

O que **não** mudou (não foi pedido): o **PDF do empreendimento** continua com
**até 8 fotos**, e o painel continua sem limite de quantidade.

**Na mesma rodada, o visor em tela cheia (v408).** Print do dono no PC:
*"quando clico pra ver a planta, ela abre grande demais"*. A grade do visor
(`.lightbox-stage`) crescia com a imagem: a planta quadrada saía com 1888 px
de altura numa tela de 740, e era preciso rolar. As fotos também passavam da
altura. Agora a imagem inteira cabe na tela; o **Aproximar** continua igual. No
celular já estava certo. Bloco "v408" no fim do `styles.css`.

## Unidades e valores em abas, com o "a partir de" (v407)

Pedido do dono (9/10/2026), com o print do Renaissance no PC: *"vamos mudar a
ordenação dos produtos"* — a lista de tipologias uma embaixo da outra *"ficou
ruim de se achar"*. Ele quis os grupos separados (2 suítes, 3 suítes frente,
3 suítes superior e salas comerciais por último), viu quatro modelos (A
títulos, B abas, C colunas, D blocos com atalhos) e escolheu o **B**, para
**todos os empreendimentos**. Aprovou as imagens antes de publicar.

- **Abas.** Cada grupo do `data.js` diz a sua aba no campo **`aba`**; só a aba
  escolhida fica na tela (`abasDeTipologia`, no `app.js`). Hoje:
  Renaissance (2 suítes · 3 suítes frente · 3 suítes superiores · Salas
  comerciais — cada casa suspensa vai com o apartamento de mesma suíte e
  posição), Evolutti e Quality (2 dormitórios · 3 dormitórios), Boulevard
  (2 dormitórios · 3 suítes), Premium Office (3º ao 8º pavimento · 2º
  pavimento — a aba se chamava "Demais pavimentos" e o dono mandou trocar na
  v437: *"'demais pavimentos' NÃO, coloque 3º ao 8º pavimento"*). Ordem: da aba mais barata para a mais cara, **sala e loja sempre
  por último**; dentro da aba segue a v321 (do mais barato ao mais caro).
- **Sem abas** quando nenhum grupo tem `aba` (Personalité, Prime — uma
  tipologia só à venda), quando sobra uma aba só (link do cliente com unidades
  de um grupo só) e nos loteamentos. Tipologia nova sem `aba` num prédio que
  tem abas cai numa aba com o próprio nome — **ao cadastrar grupo, preencha
  `aba`**.
- **"a partir de R$ …"** de volta no cabeçalho de cada tipologia e de cada
  quadra, **à esquerda do "Ver unidades"/"Ver lotes"** (print do dono com o
  lugar marcado: *"só aqui"*). Em todos os empreendimentos. O PDF, o resumo e a
  mensagem continuam sem — não foi pedido.
- No celular a fileira de abas desliza de lado. Link que abre uma unidade
  ativa a aba dela antes de abrir a gaveta (`abrirGaveta`).

Bloco "v407" no fim do `styles.css`.

> **REGRA ANTIGA — substituída pela de cima:** a v383/v384 tiraram o "a partir
> de" do cabeçalho da tipologia e da quadra.

## Os botões da equipe no empreendimento, no modelo C (v401)

Pedido do dono (8/10/2026), com o print do Renaissance no PC: *"esses botões
dava pra padronizar"*. O "WhatsApp com preços" era cheio, na cor da marca e com
brilho; os outros três, escuros. Mostrei quatro modelos (A escuros, B cor da
marca, C escuros com ícone, D brancos) e ele escolheu o **C**: os quatro
**iguais**, escuros com contorno, **do mesmo tamanho**, cantos menos
arredondados e **um ícone em cada um** (WhatsApp, corrente para o link, folha
para o PDF). Nenhum se destaca.

**Disposição A (v402).** No PC do dono a largura fixa de 205 px não segurou:
os dois de WhatsApp saíam mais largos e a fileira acabava no meio dos
quadradinhos — *"no pc não tá legal ainda… só as disposições dos botões e
ícones, o resto tá bom"*. Entre quatro disposições ele escolheu a **A**: no
computador, **os quatro numa fileira só, em quatro colunas iguais**, do começo
do texto até o fim dos quadradinhos. No celular seguem dois por linha.
Bloco "v401" no fim do `styles.css`; os ícones moram em `ICONES_DA_EQUIPE`,
no `app.js`. O cliente continua sem ver esses botões.

## Sem o "WhatsApp sem preços" no empreendimento (v406)

Pedido do dono (8/10/2026), com o print da página do Personalité no celular:
*"WhatsApp sem preços não interessa, pode excluir isso também"*. O botão
**saiu da página do empreendimento**; ficam **WhatsApp com preços**, **Enviar
link** e **Gerar PDF**. No computador, os três numa fileira de três colunas
iguais; no celular, o "WhatsApp com preços" na linha de cima e os outros dois
dividindo a de baixo. **Não recrie o botão** sem o dono pedir.

O que **não** mudou (não foi pedido): o botão **Enviar** do cartão na
vitrine, a escolha com/sem preço da **unidade** e o envio da **seleção**.

## Sem o alternador Prédios/Unidades (v405)

Pedido do dono (8/10/2026), com o print da v404 no celular: *"por que
unidades ali? tem que entrar no empreendimento pra ver as unidades"* — e,
depois da explicação do que o botão fazia, *"não tem sentido isso"*. O
alternador **saiu da vitrine, no celular e no computador**. A vitrine é
**sempre por prédio**, e as unidades se veem entrando no empreendimento.

- `state.view` nasce sempre `"predios"`: quem tinha deixado "Unidades" guardado
  no aparelho (`senger-view`) não fica preso numa lista sem botão de volta;
- no celular, Gerar PDF e Enviar lista dividem a fileira meio a meio;
- o código da lista de unidades (`renderUnitResults`) ficou no `app.js`, só
  sem caminho até ele. **Não recrie o botão** sem o dono pedir;
- o teste do envio da seleção selecionava pela lista de unidades; agora entra
  em dois empreendimentos e seleciona lá dentro, como o corretor faz.

## O topo da vitrine no celular, no modelo B (v404)

Pedido do dono (8/10/2026), com o print da página inicial no Android: *"tu não
tá vendo como tá feio, desproporcional no celular?"*. Ele confirmou os cinco
problemas — tabela e INCC em dois selos, um embaixo do outro; o texto da busca
cortado ("…cida"); os filtros saindo da tela pela direita; o "Enviar lista"
caindo sozinho numa linha; e a faixa escura alta demais. Mostrei quatro
modelos (A tudo à mostra, B filtros num botão, C tabela na faixa escura, D
botões em blocos) e ele escolheu o **B**.

**A v403 publicou o C por engano.** A imagem de comparação tinha cinco colunas
— a primeira era "Como está hoje" — e ele respondeu "C" contando a terceira
imagem, que era a B. Com o C no ar ele mandou o print: *"não foi isso que
escolhi"*, com a B aberta. **Regra que fica:** quando mostrar opções em imagem
com a tela atual junto, a letra tem de ficar **grudada em cada desenho** e a
tela atual não pode ser contada como opção — e, se a resposta for só uma
letra, confirme qual desenho é antes de publicar.

**Como ficou, só no celular (até 720 px):**
- tabela e INCC continuam no topo branco, **numa linha só** (selos menores);
- a busca divide a linha com o botão **"Filtros"** (`#botao-filtros`), e o
  texto dela vira **"Buscar nome, unidade"**, que cabe (no computador continua
  o de antes);
- os filtros ficam **guardados** e abrem/fecham no botão. Abertos, são botões
  redondos que quebram linha — nenhum sai da tela;
- com algum filtro ligado o botão mostra **quantos** (bolinha com o número),
  porque fechado ninguém vê por que a lista encolheu;
- Prédios/Unidades, Gerar PDF e Enviar lista numa fileira só (o alternador
  saiu na v405; ficam Gerar PDF e Enviar lista).

**No computador nada mudou** — o botão "Filtros" nem aparece. Bloco "v404" no
fim do `styles.css`.

> **REGRA ANTIGA — substituída pela de cima:** a v403 pôs a tabela e o INCC
> dentro da faixa escura e os filtros sempre à mostra (modelo C). Não era o
> que o dono escolheu.

## A vitrine no modelo D (v400)

Pedido do dono (8/10/2026), com os prints da página inicial no PC: *"o que
você percebe nesse layout que poderia melhorar?"*. Mostrei quatro modelos
desenhados (A limpo, B 5 por fileira, C lista, D faixa escura); ele escolheu o
**D**, viu a versão de celular e mandou aplicar.

**O que saiu:** o banner "Encontre o imóvel certo" (com "10 empreendimentos ·
4 categorias" e o "Gerar PDF / imprimir" dele), a faixa da tabela que só
aparecia no celular (`trust-strip`), o título "Portfólio / Empreendimentos e
oportunidades", a etiqueta **Cidades** do topo (repetia o filtro), o botão
preto "Ver empreendimento" (o cartão inteiro já abre) e a frase do prédio no
cartão.

**Como ficou:**
- uma **faixa escura** (`.vitrine-faixa`) com "Empreendimentos", a contagem,
  Prédios/Unidades, Gerar PDF, Enviar lista e, embaixo, a busca e os cinco
  filtros numa linha só. Os rótulos dos filtros ficam só para o leitor de
  tela; o próprio campo diz o que é ("Todas as etapas", "Dormitórios",
  "Faixa de valor"). **"Limpar filtros" só aparece com algum filtro ligado**;
- o **cartão é quase só foto**: cidade, nome e "a partir de" escritos sobre
  ela; embaixo, etapa, tipo e o botão **Enviar** (o antigo "↗", agora com o
  aviãozinho). O "+ Lista" continua no canto da foto;
- **"Outros imóveis" é uma faixa larga no fim da lista**, com a foto e cada
  imóvel com o seu valor — sempre por último, qualquer que seja a ordenação;
- no **celular**, a tabela e o INCC voltam, numa segunda linha do topo, e os
  filtros viram botões redondos que deslizam de lado. **REGRA ANTIGA —
  substituída por "O topo da vitrine no celular, no modelo B (v404)":** os
  filtros ficam guardados no botão "Filtros", ao lado da busca.

A lista que o cliente recebe usa os mesmos cartões, sem os botões da equipe.
Toda a regra visual mora no **fim do `styles.css`** (bloco "v400").

## Empreendimento não tem logo (v399)

Pedido do dono (8/10/2026), com o print da vitrine no computador: a logo do
Renaissance aparecia por cima da foto do cartão, e o painel tinha onde anexar
logo — *"isso não precisa, retire tudo que diz respeito a logo"*. Saíram: o
campo `logo` do `data.js` (e os arquivos `ren-logo.webp` e `nvr3-logo.webp`),
a logo do cartão e da faixa escura do empreendimento no `app.js`/`styles.css`,
e no painel o campo "Logo do empreendimento", o padrão de arquivo e o "e logo"
do menu (agora **Capa**). A guarda de material e o `tools/validar.js` não
conferem mais logo. **Não recrie.** A logo da Senger (topo, rodapé, PDF) não
é logo de empreendimento e ficou.

## Área global dos box livres do Personalité e do Quality (v393)

O dono mandou as tabelas de vendas (8/10/2026): *"já mandei plantas de box e
planilhas com metragens em outros momentos"*. A **área global** dos box nunca
tinha entrado no cadastro desses dois prédios; entrou agora, **só nos box que
não estão vendidos** (regra da v390): Personalité 111, 130, 134, 136 e 213;
Quality 01, 12, 32, 40, 42, 51, 52, 57, 59 e 60. Do arquivo saiu só a
metragem — nome, CPF, telefone e valor de venda ficaram de fora.

**Vale o que está na tabela de vendas (v394)** — o dono respondeu *"bota o
que está nas planilhas"*. A área privativa dos box livres que divergiam foi
trocada pela da tabela: Personalité 111 (25,52), 134 (17,93), 136 (25,50) e
213 (25,52); Prime 112 (28,05). Os vendidos não foram mexidos (v390). No
Quality as duas fontes já batiam.

**Prime (v394):** a tabela veio depois; o box 112 (o único livre) ficou com
32,19 m² global e 28,05 m² privativa, como na tabela.
**Renaissance · box 203 (v394):** o cadastro tinha 52,03 / 41,13 m² (os
números do box 319, copiados); passou a 75,84 / 56,66, como na tabela.

## Folder em PDF também embaixo das plantas (v392)

Pedido do dono (8/10/2026), com o print do Premium Office no computador: um
link para baixar o folder em PDF logo abaixo da lista de plantas. Virou o
grupo **"Folder"** no fim da lista do visor de plantas ("Baixar folder em
PDF" no modo corretor, "Ver apresentação completa" no modo cliente, como o
link da faixa escura). Só aparece quando o empreendimento tem `folder`
cadastrado — **o Premium Office ainda não tem**: o PDF entra pelo painel, em
Materiais > Folder e vídeo.

## Box vendido não é conferido — nem área, nem para quem (v390)

Pedido do dono (8/10/2026), com o print do Personalité ("65 box sem área
global"): *"box vendidos não interessa tamanho nem pra quem, já era, passou…
o que importa são os disponíveis"*. Em `pendenciasDeBox`:

- **área privativa e global** só são cobradas do box que **não** está
  vendido (e nunca da vaga PNE). No Personalité o aviso caiu de 65 para os
  **5 box ainda livres**; no Prime fica 1 e no Quality 10;
- **"box sem a unidade que o levou"** e **"unidade sem box vinculado"** não
  olham mais o vendido — só o **alugado**, que segue na oferta, e o texto
  passou a dizer "alugado".

Nada foi apagado do `data.js`.

## Tipologia toda vendida não é conferida; vaga PNE não precisa de área (v388)

Pedido do dono (8/10/2026), com o print do Premium Office: *"sala térrea já foi
vendida, então deixe sem a opção de ver a planta, nem metragens, nem nada —
o que vende sai do sistema"*. Em `pendenciasDoEmp`, a tipologia **sem nenhuma
unidade fora de `vendido`** não entra mais na conferência de planta, metragem
e garagem. Nada foi apagado do `data.js`.

A **vaga PNE** (`pne: true`) saiu da conta de "box sem área privativa" —
*"não vai ser vendida, então não interessa área"*. A de área global já a
deixava de fora.

Na mesma rodada: **box 07 do Premium Office vendido com a sala 705**, a
pedido do dono (era a "1 sala vendida sem box vinculado").

## Box e unidade vendida não guardam custo (v387)

Pedido do dono (8/10/2026), na revisão dos custos: *"por que guardados? por que
cofre? não mantenha coisa errada à toa"*. O cofre tinha **97 custos de box**
(65 do Renaissance, 26 do Boulevard, 5 do Personalité, 1 do Prime) — sobra de
quando o box era venda separada, que acabou na v246 — e o custo da **sala 705
do Premium Office**, já vendida. Foram apagados do cofre.

Para não voltarem de um aparelho com a cópia velha, o painel apaga sozinho
(`limparCustosSemUso`) todo custo, margem e móveis de **box** e de **unidade
vendida** (status publicado no `data.js`): ao abrir, depois de juntar com o
cofre e antes de cada gravação. Na linha da unidade vendida, em Preços e
margem, o custo virou texto (como no box) e o "+ móveis" sumiu. **Se uma venda
for desfeita, o custo tem de ser lançado de novo.**

## O topo da página do empreendimento é mais baixo no computador (v387)

Pedido do dono, com o print do Evolutti no PC: *"não tá meio grande esse
cabeçalho?"*. Foto de 420 px para 280 px, faixa escura mais justa, nome um
pouco menor e menos espaço até "Unidades e valores" — as primeiras tipologias
já aparecem sem rolar. Bloco "v387" no fim do `styles.css`, só acima de 720 px;
o celular não mudou.

## A página do empreendimento no modelo E (v385)

Pedido do dono (8/10/2026), com o print do Personalité no celular: *"será que
conseguimos melhorar essa abertura, início, composição, andamento das infos?"*.
Mostrei quatro modelos desenhados (A limpo, B cartão, C compacto, D premium); ele
gostou do C e do D, pediu uma mistura dos dois — o **modelo E** — viu também a
versão de computador e mandou aplicar em todos os empreendimentos.

**Ordem da página (link do empreendimento e da seleção, corretor e cliente):**

1. **foto sozinha** no topo (230 px no celular, 280 no computador desde a v387), só com o
   "← Voltar" quando há para onde voltar;
2. **faixa escura** (`.detail-faixa`): categoria, nome, frase do prédio, os
   links "Ver localização →", vídeo e folder, e **três quadradinhos** — etapa
   (`statusLabel`), pagamento (`condicoesDe`) e bairro + cidade (v386: o campo
   `bairro` do `data.js`, "Centro" no Renaissance, Evolutti, Personalité,
   Prime e Quality, a pedido do dono; quem não tem bairro mostra só a cidade). No computador o texto
   fica à esquerda e os quadradinhos à direita. Os botões da equipe (WhatsApp,
   enviar link, PDF) ficam embaixo, na mesma faixa, e só no modo corretor;
3. **Unidades e valores**, em lista sóbria: nome da tipologia com as medidas,
   uma linha escura embaixo e as unidades em linhas finas, valor em preto;
4. **Imagens e planta** numa seção só: grade de miniaturas (cada uma abre o
   visor em tela cheia) e a planta ao lado no computador, embaixo no celular;
5. **Sobre o empreendimento**: o texto e as características em lista com ✓
   (uma coluna no celular, duas no computador);
6. vídeo, quando houver;
7. **o RI no rodapé**, em letra pequena (`.detail-legal`).

**Saíram:** o quadro "Resumo comercial" (a etapa foi para os quadradinhos e o
RI para o rodapé), a nota de pagamento dentro do "Sobre", a foto grande com
faixa de miniaturas e o ícone por palavra de cada característica
(`iconeDeDiferencial` foi apagado — agora é o ✓ verde do modelo).

**A ficha de uma unidade (`?u=`) mantém a ordem da v301** (ficha, planta da
unidade, fotos, sobre, vídeo) e ganhou o mesmo topo, **sem os quadradinhos e
sem o RI no rodapé** — a ficha já diz entrega, pagamento e registro. O
"Localização" do desenho era uma das fotos da galeria; no site a localização
segue sendo o link do Google Maps, na faixa escura.

Toda a regra visual mora no **fim do `styles.css`** (bloco "v385"), depois dos
dois `@media 720px` de cima, de propósito.

## Sem "a partir de" nem "Preço inicial" na página do empreendimento (v383, v384)

> **REGRA ANTIGA em parte — substituída por "Unidades e valores em abas, com
> o \"a partir de\" (v407)":** o "a partir de" voltou ao cabeçalho da
> tipologia e da quadra. O "Preço inicial" do resumo e o PDF seguem sem.

Pedido do dono (8/10/2026), com o print do celular: o cabeçalho de cada
tipologia trazia "A partir de R$ …" e logo embaixo vinham as unidades com o
preço de cada uma — o mesmo valor duas vezes, e ficava confuso. **O valor fica
só nas unidades (e nos lotes), cada um com o seu.** Celular e computador.

- **v383** — saiu o "a partir de" do cabeçalho da tipologia.
- **v384** — ele mandou tirar o resto: *"esses a cima não quero mais que
  exista"*, sobre a lista do que tinha ficado. Saíram
  1. o quadro **"Preço inicial"** do Resumo comercial (ficam Etapa e Registro;
     o quadro "Valores" de quando o link traz unidades escolhidas continua);
  2. o **"· A partir de R$ …"** do cabeçalho do **PDF do empreendimento**
     (o PDF continua, com a tabela de unidades e valores);
  3. o "a partir de" do cabeçalho de cada **quadra** do loteamento.

`cantoDaGaveta()` agora só desenha a setinha. **Não ficou de fora:** o "a
partir de" do cartão do prédio na vitrine do corretor e a linha "Valores a
partir de" da mensagem de WhatsApp — não foram pedidos, e a mensagem tem regra
própria (v328).

A ordem dos quadros continua pelo menor valor (v321); o teste que confere isso
lê o menor preço das linhas da tabela, não mais o cabeçalho.

## Maiúsculas: só a primeira letra do título (v382)

Escolha do dono (6/10/2026), entre quatro modelos em imagem: **modelo B**.
Todo título (tipologia, diferencial, legenda, nome de imóvel avulso, menu do
painel) leva **só a primeira letra maiúscula**; o que vem depois do "·" ou do
"—" segue em **minúscula** ("Casa suspensa (3 suítes) · frente · final 01",
"Pronto para morar · financiável"). Nomes próprios e siglas ficam como são
(Renaissance, Vila Aurora, Centro, Rua Cipriano da Luz, IPTU, LED, MCMV). As
etiquetas pequenas que o CSS põe em letra de forma ("A PARTIR DE", cabeçalho das
tabelas) **continuam assim**. "Sunset lounge", "Espaço care" e "Wellness
Renaissance experience" seguem a regra, como estavam na imagem escolhida.

Dois avulsos mudaram de nome ("Terreno bairro Vila Aurora", "Terreno loteamento
Jardim América"): o `?u=` e o `?sel=` comparam sem diferença de maiúscula, para
link já enviado seguir abrindo, e o painel traduz a chave antiga do cofre
(`CHAVES_RENOMEADAS`), para custo e ficha não ficarem sem dono.

## Um quadro por final, em todo empreendimento (v381)

Pedido do dono (6/10/2026), com o PDF na mão: o Boulevard saía com um quadro
por final e o Renaissance misturava os finais (03 e 04 no "2 suítes", 01 e 02
no "3 suítes — frente"). Ele escolheu: **todos seguem a regra do Boulevard**,
no PDF **e** na vitrine do site.

`blocosDeTipologia` (no `app.js`) separa cada quadro pelos dois últimos dígitos
do apartamento e escreve "final 0X" ao lado do nome. Só conta como final o
número com andar (3 dígitos ou mais) — a "Sala 04" do térreo fica sem. Grupo
que já traz "final" no `sufixo` não é mexido. **Isto substitui a junção da
v213** para finais diferentes: tipologias iguais só se juntam se forem do mesmo
final.

## Até 3 vídeos por empreendimento, sempre centralizados (v378)

Pedido do dono (1/10/2026): o vídeo vertical aparecia como tira estreita entre
duas faixas pretas no PC, e ele quis poder pôr mais de um vídeo por
empreendimento, **no máximo 3, lado a lado**.

- Campos no `data.js`: `video` (o oficial), `video2` e `video3` — todos opcionais
  e do mesmo formato (MP4/WebM/Ogg ou YouTube/Vimeo). O painel (Materiais) tem os
  três campos, com **Remover**; a gravação é a mesma edição textual
  (`aplicarMaterial`).
- **Sempre centralizados**: com 1, 2 ou 3 vídeos o grupo fica no meio da página
  (`.video-lista`, flex centralizado) — nada de grade de 3 colunas com vão onde
  não há vídeo. No celular ficam um embaixo do outro.
- **Vídeo vertical no computador** ganha player na proporção 9:16 (classe
  `vertical`, posta pelo `app.js` ao ler o tamanho do vídeo); horizontal segue
  16:9; no celular nada mudou.

## A faixa da Visão geral não conta os lotes dos loteamentos nem o Campos Elísios (v335)

Dois pedidos do dono em 22/09/2026, com o print da Visão geral na mão:

1. *"tire os terrenos do loteamento desse total de 183 tb"* — a faixa de cima
   ("O estoque da Senger") passou a somar **só os prédios e os imóveis
   avulsos**: os lotes do Nova Vila Rica III e do Nova Vila Rica I & II ficam
   **fora** dos três números e da barra. `ehLoteamento(emp)` decide
   (empreendimento com `terrenos`); os dois terrenos avulsos de "Outros
   Imóveis" **não** são loteamento e seguem na conta.
2. *"retire o Campos Elísios da conta tb, pois é de um dos sócios da Senger,
   particular — deixe na lista de venda, só não contabilize ele nem em
   unidades à venda nem em valor"* — o Edifício Campos Elísios tem
   `foraDaConta: true` no `data.js`. Ele **continua na vitrine do site, nas
   mensagens e no PDF**, e continua listado em Estoque / Unidades e em Preços
   e margem; só **não conta** — nem como à venda, nem como alugado, nem no
   total do cadastro — e a faixa diz por extenso quem ficou de fora. Quando o
   dono pedir o **valor em estoque**, ele fica fora da soma também.

Com o cadastro de hoje a faixa mostra **105 à venda** (5 alugados), **199
vendidos**, **304 no cadastro, em 7 empreendimentos**, 65% vendido — antes
eram 183 · 216 · 399 · 54%. **Os loteamentos não sumiram do painel**: cada um
continua no seu quadro do placar (67 e 10 lotes à venda). O quadro de "Outros
Imóveis" passou a dizer 3 à venda.

`foraDaConta` vale para qualquer item (unidade, lote ou avulso): `itensDoEmp`
lê a marca e `resumoDoEmp` aplica — é ele que alimenta a faixa, o placar e o
detalhe. A edição textual do painel (`aplicarStatus`, `aplicarPreco`) acha o
item pelo `nome:` e mexe só na linha do campo, então a marca não a atrapalha.

Testes que guardam isto (`tools/testar-navegador.js`): *"a faixa de cima soma
os empreendimentos, sem os lotes dos loteamentos"* e *"o item marcado como fora
da conta fica na vitrine, mas fora da faixa"*.

## Só a frase do link mudou (v328) — a mensagem é a de sempre

Pedido do dono, com o print e o círculo em volta de **uma frase só**:

> *"ta muito grande a msg. Deixe a parte lá de baixo apenas (clique no link
> abaixo para mais informações)"*

O que ele mandou era **trocar a frase do fim da mensagem**, que era longa —
*"Clique no link abaixo para ver fotos, planta, valores e todas as informações
desta unidade:"* — pela curta: **"👇 Clique no link abaixo para mais
informações:"**. Só isso.

**A v327 entendeu errado e cortou a mensagem inteira** — endereço, prazo,
características, forma de pagamento e a linha da tabela. O dono corrigiu duas
vezes: *"tirou mais coisas q mandei"* e *"só essa parte, o resto não mandei
mexer"*. Na v328 `itemMessage`, `enterpriseMessage` e `selectedMessage` voltaram
**byte a byte** ao que eram na v326; a única diferença no `app.js` são as três
linhas da frase.

**Regra que fica:** *"deixe apenas a parte de baixo"* dito em cima de um print
**com um trecho circulado** fala daquele trecho, não de cortar o resto. Quando a
ordem for sobre um texto que ele mostrou, **mexa só no pedaço que ele apontou** —
e, se restar dúvida sobre o alcance, pergunte antes; refazer texto que ele não
mandou mexer custou duas rodadas.

## O envio vai como TEXTO, e a foto vem pela prévia do link — com a montagem pronta (v333, ampliada na v334)

**Regra atual. Substitui a v329 e a v330.** Vale para todos os envios.

**O que o dono quer, desde sempre:** *imagem + descrição (ou imagem + link) num
balão só*; com vários empreendimentos, *a montagem das fachadas em cima e o
resto embaixo*. Prints dele de 6/8 e 23/8 mostram exatamente isso.

**O que aconteceu:** desde ~19/09/2026 o WhatsApp/Chrome do celular dele
**descarta a legenda sempre que vai foto anexada**. Chega só a foto — seja a
descrição, seja o link. **Provado em 21/09**: o site *exato de 17/08*
(`agosto.html`, commit 8d77563, com as fotos daquela época) foi posto no ar e,
no celular dele, também chegou só a foto. **Não é o site.** Nenhuma versão do
site resolve isso anexando arquivo.

**A v330 estava errada** ao apontar o `title` como culpado: o código de agosto
também mandava `title` e funcionava. O `title` continua fora do envio, mas
não era ele.

**O que vale agora:**

| envio | o que o site manda | o que o cliente vê |
|---|---|---|
| unidade (com/sem preço) | texto: descrição + frase curta + **link da unidade** (`l/<emp>/u/<n>/`) | foto da unidade em cima, descrição embaixo, um balão |
| empreendimento | texto: resumo + **link do prédio** (`l/<emp>/`) | capa em cima, resumo embaixo |
| enviar link | texto curto + link | capa em cima, texto embaixo |
| seleção de 1 empreendimento | texto + `l/<emp>/?sel=…` | capa em cima |
| **seleção de 2 a 10 empreendimentos** | texto + **`l/sel/<ids>/?s=…`** (link curto, v336) | **a montagem das fachadas** em cima (até 6 fachadas; com mais, a última vira "+N"), o descritivo (ou a lista com link) embaixo |
| Compartilhar do topo (o sistema, para outro corretor — v418) | texto curto + **`l/portfolio/`** | as fachadas dos 7 prédios em cima, o texto embaixo |

**Nenhum envio leva arquivo anexado.** No celular, `sendShare` chama
`navigator.share({ text })` — só texto, sem `title`, sem `files`. No
computador (`aparelhoMovel()` falso) **não há envio nativo**: abre a janela de
copiar/baixar com o texto (que já leva o link) e as fotos. **Nunca mais um
`navigator.share` só com texto no PC** — era o *"só vai o texto e não vai a
imagem"* da primeira reclamação.

**A montagem é gerada antes, porque o robô da prévia não roda JavaScript.**
`tools/gerar-montagens.js` abre o site no Chromium, chama o próprio
`montarMosaicoLista` do `app.js` (exposto em `window.__montarMosaicoLista`
só para isso) e grava `assets/preview/sel/<ids>.jpg` — **1.013 combinações**,
toda seleção possível de 2 a 10 empreendimentos (v334; a v333 ia até 4, e o
dono mandou ampliar: *"e se quiser mais?"*), 1000 px, ~87 MB. A chave são os ids em **ordem
alfabética, separados por `_`** (`chaveDaMontagem` no `app.js`); os painéis
dentro da imagem seguem a ordem do cadastro. `tools/gerar-pontes.js` cria a
ponte `l/sel/<ids>/` para cada montagem existente, com a montagem como
`og:image` e redirecionamento para `?cliente&<o que veio>` sem `#emp-`.
`tools/validar.js` exige as 1.013 montagens e as 1.013 pontes.

**O link da montagem é curto (v336).** Pedido do dono (*"pode encurtar"*),
depois de ver que o link não pode sumir — sem ele não há foto. Os
empreendimentos já estão no caminho, então vai só `?s=504_802A`: um bloco por
empreendimento, na ordem alfabética da chave, separados por `_`, e as
unidades do mesmo empreendimento por `.` (`selCurta`, no `app.js`). A ponte
`l/sel/` traduz de volta para o `?sel=emp~cod` de sempre (`destinoDaSelecao`,
gerada por `tools/gerar-pontes.js`); link antigo com `?sel=` continua abrindo.
Um empreendimento só segue com `l/<emp>/?sel=…`, como antes.

**Quando trocar a capa de um empreendimento, ou acrescentar/remover um:**
`node tools/gerar-montagens.js --tudo` (ou sem `--tudo`, para só o que falta)
e depois `node tools/gerar-pontes.js`. Sem isso a prévia da seleção mostra a
montagem velha, ou a marca. A prévia do empreendimento sozinho
(`assets/preview/<id>.jpg`) é a capa, pela regra da v456 — o painel a refaz ao
trocar a capa; fora do painel, `node tools/gerar-previas.js`.

**Testes que guardam isto** (`tools/testar-navegador.js`):
- *"no celular, a seleção vai como texto com o link da montagem — sem arquivo"*;
- *"no computador, abre a janela com o texto (com link) e as fotos"*;
- *"a ponte da montagem aponta para a imagem certa e redireciona para o portfólio"*.

**O dono confirmou em 21/09/2026 que voltou a funcionar** (*"agora deu certo
de novo, não mexa mais em nada que quebre esse funcionamento"*). **Não volte a
anexar arquivo** enquanto ele não pedir, com essas palavras; e **não mexa no
`sendShare`, no `linkDaSelecao`, na `chaveDaMontagem` nem nas pontes `l/sel/`**
sem ordem dele. E **não proponha "segundo toque"**
(foto num balão, texto no outro): ele recusou em 21/09 — *"não tem nada de
segundo toque, tem que ir num só como ia antes"*.

> **REGRA ANTIGA — substituída pela de cima:** a v329 mandava a foto anexada
> (como agosto) e a v330 tirava o `title` achando que resolvia. As duas
> chegavam só com a foto no celular do dono.

## Como era o envio até a v325 (histórico)
### O envio por WhatsApp é como sempre foi — não mexa (v324)

**Cada botão manda o que o nome dele diz, com a foto da capa anexada:**

| botão | o que vai |
|---|---|
| Mensagem com foto e preço | capa do empreendimento + a descrição da unidade, com o valor |
| WhatsApp com preços / sem preços (o "sem preços" saiu na v406) | capa + o resumo do prédio |
| Enviar link (prédio ou unidade) | capa + o texto curto com o link |
| Seleção, com e sem preços | a montagem das fachadas + a descrição de cada imóvel |

**Nenhuma dessas mensagens leva link enfiado dentro.** O link é o que o botão de
link manda; a mensagem com descrição é outra coisa. Decisão do dono, 19/09/2026:
*"quero como era antes, foto da capa do empreendimento e a descrição, ou o link,
depende qual escolhido"*.

> **A v323 tentou o contrário e foi desfeita no mesmo dia.** Ela tirou a foto
> anexada de todos os envios e pôs o link dentro de toda mensagem, para a foto
> voltar pela prévia do link. O dono não quis: *"só quero que volte a funcionar
> como era, só isso"*. O `app.js` foi restaurado byte a byte ao que era na v322.
>
> **Não refaça isso.** Se um envio parecer estar chegando sem a descrição, o
> caminho é **pedir o print do que chegou ao cliente** antes de mudar qualquer
> coisa — não trocar o formato da mensagem por conta própria.

### A mensagem também fica copiada no aparelho (v325) — continua valendo

**O WhatsApp entrega a foto e joga a descrição fora.** Em 20/09/2026 o dono
mandou os prints: a montagem da seleção chegou sozinha, sem uma linha de texto,
e ele conferiu **no WhatsApp comum e no Business** — nos dois igual.

**O site não tem culpa e nada no site pode obrigar o WhatsApp a guardar o
texto.** Medido no Chromium, com o `navigator.share` interceptado: o envio de
"Mensagem com fotos e preços" entrega, no mesmo compartilhamento, a montagem
(`selecao-senger.jpg`) **e** os 452 caracteres da descrição. O texto sai daqui;
quem o descarta é o aplicativo do outro lado.

Por isso a rede de segurança: **`copiarTextoDoEnvio` põe a mensagem na memória
do aparelho na hora de cada envio** e avisa na tela — *"Mensagem copiada. Se
chegar só a foto, é só colar no WhatsApp."* Se o texto sumir, o corretor segura
o campo do WhatsApp e cola; nada se perde. Vale para os quatro caminhos de
envio (`sendShare`, `sharePortfolio`, `shareClientLink` e `shareUnitLink`).

**O formato do envio não mudou** — continua a foto da capa com a descrição, como
manda a v324. Não confunda uma coisa com a outra: **isto não é a v323**, que
tirava a foto e enfiava link em toda mensagem. Aqui não se mexeu em uma vírgula
do que é enviado.

## Dinheiro: custo, preço e arredondamento (v301)

**O custo é sempre EXATO — nunca arredondado.** Vale para o custo digitado, o
custo importado de backup e o custo corrigido pelo INCC. Duas casas decimais,
ponto final.

**Quem é arredondado é o PREÇO DE VENDA**, e só ele: a venda desejada vira o
preço do site arredondada para os **R$ 100 mais próximos** (padrão; o seletor na
tela do INCC oferece outras opções). A função é `precoDeVenda()`, e
`vendaVaiParaOSite()` usa a mesma conta — a faixa amarela da linha e o botão
"Publicar no site" nunca podem discordar.

Trava herdada da v207: **o arredondamento jamais pode deixar o preço abaixo do
custo.** Se encostar, sobe para o degrau seguinte.

> **REGRA ANTIGA — substituída pela de cima:** a v254 arredondava *o custo e a
> margem* e deixava o preço sair redondo por consequência. Foi invertido a
> pedido do dono em 14/09/2026: *"quando importar a tabela com os custos, devem
> ser exatas, e não arredondado — arredondar somente 100,00 mais próximos no
> preço de venda, não custo."*

**Desfazer custo digitado por engano (v301).** O rascunho do financeiro é
gravado a cada tecla, então recarregar a página não desfaz nada. O **Descartar**
agora volta custo, móveis e margem ao último valor **guardado**
(`descartarFinanceiro`), e o botão aparece mesmo quando não há preço na fila —
antes, mexer só num custo deixava o dono sem nenhum botão para clicar.

## Garagem do Renaissance (v246, reafirmada na v301)

**Os boxes do Renaissance estão incluídos no valor dos apartamentos, conforme a
composição de garagem de cada unidade.** O box nunca é apresentado ao cliente
como valor adicional. Ele continua no cadastro (`emp.boxes`) apenas para
controle interno: vínculo com o apartamento, conferência de vagas e área.

`boxSeparado` **não existe mais** em empreendimento nenhum, e `tools/validar.js`
falha se alguém recriar a marca.

> **REGRA ANTIGA — substituída pela de cima:** até a v245 o Renaissance era o
> único com `boxSeparado: true`, box com preço próprio e venda à parte. Todo
> texto que ainda disser "venda separada" ou "valor próprio" para o Renaissance
> é resquício e está errado.

## O prédio inteiro está no cadastro — inclusive o vendido (v306)

**O cadastro é o prédio inteiro, não só a vitrine.** Até a v305 o Prime tinha
**1** apartamento cadastrado, o Personalité **2** e o Quality **10** — só os que
estavam à venda. As vendas não existiam em lugar nenhum, então o painel mostrava
"0 vendidos · 0% vendido" nos três, e o dono, com razão, achou que o sistema
estava errado. O sistema estava certo; o cadastro é que estava pela metade.

Na v306 entraram, pelas **tabelas de vendas do dono** (setembro/2026):

| prédio | antes | agora | vendidos que entraram |
|---|---|---|---|
| Prime | 1 | 32 | 27 apartamentos + 4 salas |
| Personalité | 2 | 50 | 39 apartamentos + 9 salas |
| Quality Residence | 10 | 60 | 50 apartamentos (blocos A e B) |

Os grupos criados para essas unidades **só têm vendidas**, e o site omite o
grupo que fica sem nenhuma disponível — **nada disso aparece para o cliente**.
Eles existem para o painel contar o prédio inteiro. Cada um traz `plantaNota`
(não há planta cadastrada para unidade vendida) e a `garagem` que a tabela do
dono informa; onde a tabela não informa, vale a composição predominante das
plantas de box que já estavam no cadastro.

**Ao acrescentar unidade, rode `node tools/gerar-pontes.js`** — foram 124 pontes
novas nesta rodada.

## O cadastro de compradores mora no cofre, nunca no site (v306)

Quem comprou cada unidade — **nome, telefone, e-mail, data e valor da venda,
corretor, contrato** — fica no **cofre privado** (`senger-financeiro`,
`financeiro.json`), na chave `compradores`, ao lado dos custos.

**O CPF não é guardado (v311)**, por decisão do dono: *"cpf do cliente não é
necessário"*. O campo **não está** na lista de `mapaDeFichas`, de propósito —
arquivo que traga `cpf` perde o campo na leitura, e a gravação seguinte limpa o
cofre sozinha. **Não recoloque**: documento de terceiro é o dado mais pesado de
se ter por perto sem necessidade.

**Tem menu próprio: "Clientes" (v310)**, a pedido do dono — *"faça um menu então
só de clientes; isso não precisa tá em margens"*. É de lá que se importa
(**Importar clientes**) e exporta, e é lá que fica a lista completa. O nome
continua aparecendo também embaixo da unidade em **Estoque / Unidades** e na
linha de **Preços e margem**, que é onde o dono está quando pensa naquela
unidade. Tudo só para quem tem a chave do GitHub.

**A tela mostra as duas metades:** quem já tem cliente e, embaixo de cada
empreendimento, **quantas vendidas ainda estão sem nome**. Sem esse segundo
número a pergunta *"cadê os compradores?"* não tem resposta na tela — as
planilhas do dono só trazem nome em parte das vendas (o Premium Office e o
Renaissance têm coluna de comprador; os outros só anotação solta). **O box fica
fora dessa conta**: ele vai junto com o apartamento, e o nome é o do
apartamento; só aparece o box alugado direto a alguém, como o 59 do Quality.

**Isto jamais pode entrar no `data.js` nem em nenhum arquivo do repositório do
site — ele é público.** Publicar o nome de um comprador não tem volta: fica no
histórico do git e nos buscadores. A regra é a mesma da v287, quando a tabela
dos lotes entrou e só o valor passou.

Cuidados que o código já tem, e que não podem se perder:

- **o `compradores` vai junto em toda gravação no cofre.** O cofre é um arquivo
  só: mandar o pacote sem eles apagaria o cadastro inteiro lá dentro;
- **`Apagar tudo` não encosta neles.** Aquele botão fala de custo e margem;
- **nem todo nome é de comprador.** Há apartamentos alugados em que o nome é do
  **inquilino** — daí o campo `papel`. Mas, **regra do dono (v312): "inquilino
  só serve quando ainda estiver à venda"**. O apartamento de investimento,
  vendido com o inquilino dentro, é **vendido**, e quem vale ali é o comprador;
  o inquilino não aparece. Por isso `papelDaFicha` só escreve o papel quando a
  unidade está como `alugado` — que é o status do que continua na oferta;
- o **Exportar backup** leva os compradores junto, então **o arquivo exportado
  tem dado pessoal**: ele é cópia de segurança, não coisa de mandar em grupo.

## Registro de incorporação

- Renaissance: **RI nº 11-47.935** (cadastrado na v301).
- Evolutti: **RI nº 11-47.935** — o **mesmo número**, confirmado pelo dono em
  14/09/2026. **Não "corrija" nenhum dos dois** por achar que é engano.
- Boulevard Residence: **RI nº 1-50.267** — já estava certo, não mexer.

## Materiais comerciais: o que existe de verdade (auditado na v301)

Varredura completa do histórico do git (`--diff-filter=A` em todos os commits de
todas as branches): **o único PDF que já existiu no repositório é
`assets/folder-evolutti.pdf`**, e **nenhum vídeo ou URL de vídeo jamais esteve
no `data.js`**. Os campos vazios não são perda — nunca foram preenchidos.

`assets/bv-folder.webp` é a **capa** do folder impresso do Boulevard (uma página
de marca, sem conteúdo), não o folder em PDF.

**Não invente folder, não invente URL de vídeo, não substitua material que falta
por conteúdo genérico.** Falta de folder/vídeo é *material complementar*, não
erro de cadastro (ver a hierarquia de pendências abaixo).

**Guarda contra regressão (v301).** Uma publicação que apague `hero`,
`folder`, `video`, `mapa`, fotos da galeria, diferenciais, vínculos de planta ou
o RI que já estavam no ar **pede confirmação nominal** antes de gravar
(`perdasDeMaterial`, em `admin/index.html`). O `tools/validar.js` faz a mesma
conferência contra o retrato em `tools/materiais.json`.

## Plantas do Boulevard por final (v301)

A prancha `assets/bv-planta.webp` mostra os quatro tipos de uma vez. Quem recebe
o link do apartamento 501 não pode ver a planta dos outros três junto. Então:

| final | tipo da prancha | produto | arquivo |
|---|---|---|---|
| 01 | Tipo 1 | 3 suítes, 150 m² priv. | `bv-planta-tipo1.webp` |
| 02 | Tipo 2 | 3 suítes, 150 m² priv. (espelhado) | `bv-planta-tipo2.webp` |
| 03 | Tipo 3 | 2 dorm. (1 suíte), 91 m² priv. | `bv-planta-tipo3.webp` |
| 04 | Tipo 4 | 2 suítes, 93 m² priv. | `bv-planta-tipo4.webp` |

Os quatro arquivos são **recortes da própria prancha** — nada foi redesenhado.
Os originais separados **não existem em nenhuma versão do repositório**
(histórico varrido). Se o dono mandar os originais em alta, é só trocar os
arquivos: os nomes e os vínculos ficam.

Os grupos do `data.js` ganharam `sufixo: "final 01"`…`"final 04"`. **O sufixo é
obrigatório aqui**: sem ele, a junção de tipologias iguais (v213) fundiria os
finais 01 e 02 num quadro só e a planta espelhada se perderia.

A prancha completa e a planta do lazer continuam na apresentação geral, cada uma
na sua seção (`secao: "pavimento"` e `secao: "lazer"` no item da galeria). **A
planta do lazer nunca aparece como planta da unidade.**

## A ficha da unidade no link do cliente (v301)

`?cliente&u=<código>` deixou de ser "a ficha do prédio com uma linha destacada"
e passou a ser **a ficha daquela unidade**. A ordem do conteúdo muda:

1. identificação (nome do empreendimento + unidade, no hero);
2. **ficha** — tipologia, dormitórios/suítes, área privativa, área global,
   garagem, andar, entrega, pagamento, RI, características especiais e o valor
   em destaque (`fichaDaUnidade`, no `app.js`);
3. planta **daquela** unidade;
4. fotos;
5. diferenciais;
6. vídeo e folder, se existirem;
7. CTA "Falar com o corretor" (fixo).

A tabela de unidades **sai** quando é uma unidade só — com uma linha ela repetia
o que a ficha diz melhor. Link de empreendimento e link de seleção continuam
exploratórios, com a vitrine de sempre.

**Nada é inventado:** cada linha da ficha só aparece se o campo existir no
cadastro. Sem área global, não há linha de área global.

## Modo cliente: o que nunca pode vazar

Os botões da equipe **não são mais escritos no HTML** no modo cliente — antes
eram sempre escritos e escondidos pelo CSS (`.client-mode`), o que deixava a
ferramenta interna alcançável por teclado e por leitor de tela, e à vista se a
folha de estilo falhasse. O CSS continua como segunda barreira.

O lead não vê: compartilhar, selecionar, gerar PDF, enviar link, versão do site,
"Meu contato", painel, dado financeiro, nem unidade vendida — **exceto no mapa
do prédio (v432)**, onde o dono mandou o cliente ver tudo como ele, com as
vendidas escritas "Vendido".

## Hierarquia das pendências do painel (v301)

Três níveis, nesta ordem, e **folder/vídeo não são nível 1**:

1. **Dado comercial** (`NIVEL.critico`) — se estiver errado, o corretor vende
   errado: unidade à venda sem preço, vendida ainda com preço de tabela,
   tipologia sem metragem, sem garagem informada, sem RI, sem foto de capa,
   folder cadastrado que não é PDF, box vendido sem a unidade que o levou.
2. **Atenção** (`NIVEL.atencao`) — informação incompleta ou genérica: planta
   genérica no lugar da específica, tipologia sem regra de box, box sem área.
3. **Material complementar** (`NIVEL.material`) — falta material, nada do que
   existe está errado: folder, vídeo, fotos adicionais.

## Publicação em um commit só (v301)

`publicarEmUmCommit()` monta blobs → árvore → commit → move a branch uma vez.
`data.js`, `index.html`, `sw.js` e os arquivos anexados entram **juntos**: ou
tudo, ou nada. Antes eram três PUT separados e uma queda no meio deixava o site
com preço novo e versão velha. O caminho antigo continua como **plano B**, para
a conta que não alcance a API de dados do git; chave recusada (401) não tenta o
plano B, porque o problema é permissão, não método.

## Segurança: o que protege e o que não protege

- **A senha do painel não é segurança de verdade.** É uma página estática no
  GitHub Pages: a comparação de hash roda no navegador do visitante. Ela esconde
  a tela de quem abrir o endereço por acaso, e só. **Não construa autenticação
  falsa por cima disso**; resolver de verdade exigiria um backend, que este
  projeto não tem.
- **Quem protege é a chave do GitHub.** Sem ela ninguém publica nem abre o cofre
  dos custos. Ela fica no `localStorage` **daquele aparelho**, nunca no
  `data.js`, nunca numa URL, nunca em log, nunca no HTML que o cliente recebe —
  e `tools/validar.js` falha se isso mudar.
- **A chave precisa dos DOIS repositórios:** `materialsengercorretores` (o site)
  e `senger-financeiro` (o cofre privado dos custos). Chave só com o primeiro
  publica mas nunca guarda custo. Permissão necessária: **Contents: Read and
  write**, nada além disso.
- **Validade de 90 dias, não "No expiration".** Chave sem vencimento vale para
  sempre mesmo se o aparelho se perder. O painel avisa aos 75 dias e oferece
  **Apagar a chave deste aparelho**.

## Validação e testes (v301)

Dois comandos, sem dependência nenhuma de instalar:

```
node tools/validar.js          # cadastro, arquivos, pontes, segredos, versões
node tools/testar-navegador.js # site, modo cliente, painel e PWA no Chromium
node tools/gerar-pontes.js     # depois de acrescentar/remover unidade
```

`tools/validar.js --gravar-retrato` atualiza `tools/materiais.json`, que é a
referência da guarda de regressão de materiais. **Rode os dois antes de
publicar.**

## Os clientes vieram das tabelas do Word (v312)

O dono mandou **cinco `TABELA DE CLIENTES`** em `.doc` — Prime, Personalité,
Evolutti, Boulevard e Quality — e delas saíram **171 fichas**, que somadas ao
que já havia (Premium Office e Renaissance, que não têm `.doc`) fecham **203**.
De 168 vendidas sem nome sobraram **19**: 17 lotes do Nova Vila Rica e dois
apartamentos do Quality.

**Os dois do Quality eram erro de leitura, não falta de nome (16/09/2026).** O
dono mandou a foto da tabela e lá estão os dois: **104-A · LAIRTON HARNISCH** e
**202-A · DANIEL WEBER LIMA**. Com eles, ficam **205 fichas** e **17 vendidas
sem nome** — todas lotes do Nova Vila Rica. É a **quarta armadilha** do formato,
depois das três de cima: **duas linhas seguidas podem sair da leitura sem nenhum
aviso**, e a conta de "quantas ficaram sem nome" não acusa nada, porque o lugar
delas fica vazio do mesmo jeito. **Quando o dono disser que um nome existe, a
tabela dele vence a leitura** — foi ele quem achou as duas.

Os `.doc` são Word binário antigo (OLE2). O texto sai pela **piece table** do
stream `1Table`, não por `strings`. **A primeira leitura saiu errada em 13
nomes** e o dono pegou: três armadilhas, todas do formato.

1. **O nome riscado.** Ele risca o dono antigo e escreve o novo do lado. O
   riscado é o `sprmCFStrike` (**0x0837**, não o 0x0801 do Word 6) nos CHPX do
   `1Table`. Sem ler isso, o nome que saía era o antigo, ou os dois grudados.
2. **A tabela é uma grade de 4 células por linha** — unidade, box, nome e a
   célula vazia que fecha a linha. Procurar "o que parece unidade" não serve:
   *o Prime tem apto 201 e box 201*. Anda-se de 4 em 4 a partir do cabeçalho,
   e a linha de seção ("BLOCO A"), que tem 2 células, anda 2.
3. **Célula inteira riscada apagava a própria marca de fim de célula**, juntando
   duas células e desalinhando a tabela daí para baixo.

O script rodou fora do repositório — é leitura de arquivo do dono, não parte do
site; entra em `tools/` só se ele pedir.

**Nada do que está na célula se perde (v314).** A ficha guarda `riscado` (o dono
anterior) e `anotacao` (a célula inteira, como ele escreveu), e o painel mostra
os dois atrás de um **📝 obs** que abre no toque — pedido dele: *"nem que deixe
um ícone de obs pra clicar e abrir nesses casos que tem mais coisas além do
nome"*. **O CPF é retirado de todo campo**, inclusive de dentro da anotação.

**Quando a tabela de clientes discorda da planilha de vendas, vale a tabela de
clientes** — ela é a fonte direta. Foi assim que o Quality 403-A passou a ser do
**João Carlos Santos** (o Márcio Schenatto é o inquilino) e as salas do Prime
viraram **Rafael** e **Fabrício Bau Branda**.

**Nada disso apaga decisão que o dono já deu por escrito:** o Personalité 1202
segue **Cristian Kirinus** mesmo com a tabela registrando Everson Alceu Walber e
a volta para a Senger em 02/2025.

## O apartamento de investimento é vendido, não alugado (v312)

O **Quality 601-B** estava como `alugado` — portanto na vitrine. O dono
explicou: *"vendemos para a Doroti porque é apto de investimento; vendido
mantenha vendido e esquece inquilino"*. Ele passou a `vendido`, sem preço, e o
**box 32** foi junto.

`alugado` continua significando **o que ainda está à venda com o inquilino
dentro** — o produto pronto para o investidor. Assim que esse investidor compra,
vira `vendido` e sai da vitrine.

## Contar por tipo de imóvel, não pela categoria do prédio (v310)

A gaveta de vendidos dizia **"6 apartamentos vendidos"** no Renaissance com
**três salas do térreo** dentro. O nome saía de `nomes(emp)`, que olha só a
`categoria` do empreendimento — e o Renaissance é residencial. O mesmo acontecia
no Evolutti (3 lojas), no Personalité (9 salas) e no Prime (4 salas).

Agora quem manda é o **rótulo de cada item**, não o prédio (`dizerVendidos`):
"3 apartamentos e 3 salas vendidos", "16 apartamentos e 3 lojas vendidos",
"25 salas vendidas". O produto do prédio vem primeiro — a sala do térreo é o
acessório, não o assunto —, e o plural feminino ("vendidas") só aparece quando
tudo o que está ali é palavra feminina.

**Regra geral:** todo texto que conte itens de um empreendimento tem de olhar o
item, não a `categoria`. Quase todo prédio residencial da Senger tem sala ou
loja no térreo.

## O que mudou na v301 (rodada de 14/09/2026)

Uma rodada de correção, melhoria e testes pedida pelo dono. O que entrou:

**Corrigido de verdade (bugs que existiam):**
- **o custo digitado por engano não voltava atrás.** O rascunho é gravado a cada
  tecla, o "Descartar" só limpava as alterações de site, e com apenas um custo
  mexido o botão nem aparecia. Agora o Descartar devolve custo, móveis e margem
  ao último valor guardado, e aparece sempre que há algo a desfazer.
- **a publicação podia ficar pela metade** — três PUT separados. Agora é um
  commit só.
- **a planta do lazer do Boulevard** ficava junto das plantas de apartamento,
  como se fosse a planta da unidade enviada.
- **o Renaissance estava sem RI** no cadastro; a ficha e o PDF saíam com
  "Não informado".
- **`boxSeparado` continuava vivo no código** (`semValor: !emp.boxSeparado`)
  depois de a regra ter acabado na v246 — convite a ressuscitá-la.
- **o cabeçalho do `data.js` dizia "Julho / 2026"** com o META em setembro, e o
  comentário do topo do `admin/index.html` anunciava "v173" com o painel na
  v264. Os dois foram corrigidos para apontar para a fonte certa.
- **voltar da ficha jogava o corretor para o topo da lista**, mesmo tendo rolado
  até o fim da vitrine.
- **os botões da equipe iam para o HTML do cliente** e eram só escondidos pelo
  CSS.

**Mudanças de regra pedidas pelo dono nesta rodada:**
- custo sempre exato; arredondamento só no preço de venda (ver REGRAS ATUAIS);
- boxes do Renaissance inclusos no valor do apartamento — correção documental;
- RI nº 11-47.935 no Renaissance, sem tocar no Evolutti.

**UX:**
- *cliente*: a ficha da unidade (item próprio em REGRAS ATUAIS);
- *corretor*: a posição na lista volta como estava; as quatro plantas do
  Boulevard separadas por final;
- *painel*: Visão geral > Estoque geral refeita, pendências em três níveis,
  "← Voltar" em toda tela, guarda de regressão de material na publicação.

**Limitações conhecidas, que ficam:**
- as quatro plantas do Boulevard são recortes de uma prancha de 800 px — ficam
  legíveis, mas os originais em alta resolução dariam melhor. Trocar os arquivos
  pelos mesmos nomes resolve, sem mexer em código;
- folder e vídeo continuam faltando em nove de dez empreendimentos: **não
  existem no repositório e nunca existiram** (histórico varrido). Só o dono pode
  fornecê-los;
- a senha do painel não é segurança de verdade e não tem como ser, sem backend;
- divergências de cadastro deixadas **de propósito**, por falta de fonte
  conclusiva: o lote 98 da quadra 77 (348 m² no cadastro, 290 m² na tabela do
  dono), o lote 77/50 (342 m² × 340 m²) e as ruas trocadas dos lotes 145/10 e
  145/18 do Nova Vila Rica I & II. **Não resolver no chute** — são rua e área, o
  que o cliente lê.

---

# HISTÓRICO — leia com a seção acima na mão

O que vem abaixo é o registro das decisões, versão a versão. É útil para
entender *por que* as coisas são como são. **Não é a especificação do estado
atual** — quando divergir da seção "REGRAS ATUAIS", a de cima vale.

## Como o dono trabalha

- **Publique sempre ao terminar, sem perguntar.** Ao final de uma tarefa: commit
  na branch de trabalho, abre o pull request e faz o merge na `main`. Não pare
  para pedir autorização de publicação.
- **Toda alteração sobe a versão.** Antes de publicar, incremente o número em
  `index.html` (todos os `?v=`) e em `sw.js` (o `CACHE` e os `?v=` do `CORE`),
  com a data do dia no nome do cache:
  `const CACHE = "senger-portfolio-v117-20260813"`. Vale para qualquer mudança,
  inclusive as que só afetam o painel — o número é o registro do que está no ar,
  e é por ele que o dono confere se recebeu a atualização.
- Ele acompanha pelo resultado na tela, não pelo código. Explique o que mudou em
  linguagem de leigo, sem jargão de programação.

## Estrutura

- `index.html` + `app.js` + `styles.css` — o site público.
- `data.js` — a fonte de todos os dados: `META` (INCC, mês da tabela) e
  `EMPREENDIMENTOS`.
- `admin/index.html` — o painel administrativo, uma página só, sem build. Lê e
  grava o `data.js` direto pela API do GitHub, na branch `main`.
  A interface usa navegação lateral em acordeão/colapsável (v173), com módulos separados e a paleta original do painel. Preços e margem é um módulo próprio desde a v210. Configurações não é um módulo: a chave do GitHub fica recolhida em Publicação > Acesso técnico.
- `sw.js` — service worker. Navegação e arquivos do site são buscados da rede
  primeiro, então o painel nunca fica preso em cache.
- `tools/validar.js` — confere o cadastro, os arquivos, as pontes, os segredos e
  as versões. **Rode antes de publicar.**
- `tools/testar-navegador.js` — abre o Chromium e exercita o site, o modo
  cliente, o painel e o PWA. **Rode antes de publicar.**
- `tools/materiais.json` — o retrato dos materiais de cada empreendimento. É a
  referência da guarda de regressão; atualize com
  `node tools/validar.js --gravar-retrato` depois de acrescentar material.
- `tools/gerar-previas.js` — refaz `assets/preview/<id>.jpg` (a foto que o
  WhatsApp mostra ao lado do link) a partir da capa de cada empreendimento e
  grava `assets/preview/capas.json` (v456). O painel faz o mesmo sozinho ao
  trocar a capa.
- `l/` — as **páginas-ponte**, geradas por `tools/gerar-pontes.js`. Uma por
  empreendimento (`l/renaissance/`) e uma por unidade (`l/renaissance/u/501/`).
  Existem porque o robô do WhatsApp não roda JavaScript: sem elas a prévia de
  qualquer link seria sempre a mesma foto genérica. Cada ponte redireciona na
  hora para o portfólio, levando junto o que veio no endereço.

## data.js

Cada empreendimento usa uma destas formas de estoque, lidas pelo `app.js`:
`grupos` (unidades por tipologia), `terrenos` ou `outros`.

**Os materiais comerciais também ficam no `data.js`.** Cada empreendimento real deve ter `folder` (PDF) e `video` (YouTube, Vimeo ou arquivo MP4/WebM/Ogg). Capa (`hero`), galeria (`galeria`) e vínculos de planta (`planta`) também são administráveis pelo painel. O site lê esses campos; `boxes` continua sendo exclusivamente interno do painel.

Status válidos: `disponivel`, `vendido`, `alugado`. **Não existe "reservado"** —
a construtora não reserva unidades. `alugado` **continua na oferta**: é o
produto pronto para o investidor, que compra com o inquilino dentro. Só o
`vendido` sai da vitrine.

**Ao acrescentar ou remover unidade no `data.js`, rode
`node tools/gerar-pontes.js` e faça commit do que ele gerar.** Sem isso a
unidade nova fica sem ponte e o link enviado ao cliente cai em página
inexistente. Só mudar status não precisa: a ponte é gerada para toda unidade do
cadastro, inclusive a vendida, justamente para o painel poder desfazer uma
venda sem quebrar link.

O estoque cadastrado é o prédio inteiro, não só o que está à venda: unidade
vendida fica no `data.js` com `status: "vendido"`, **sem `preco`** (o valor de
tabela não vale mais) e **sem número de dormitórios** (o comprador costuma
modificar a planta). O site esconde as vendidas e omite o grupo que ficar sem
nenhuma disponível; se a venda for desfeita, o preço aparece como "Sob consulta"
até alguém informar o novo valor.


### Tipologia sem nada em estoque não vira linha (v322)

Na tabela **Garagem por apartamento** (Estoque / Unidades > Box de garagem)
saía uma linha em cinza para toda tipologia da regra de box, **inclusive as que
não têm nenhum apartamento em estoque**: nome, `0`, o que ela levaria e um
travessão. O dono circulou a do **"9º pavimento"** do Evolutti e perguntou por
que estava ali *"sem mostrar nada"*.

Eram **12 linhas assim** no painel — "18º pavimento" (Renaissance), "9º
pavimento" (Evolutti), "Sala térreo" (Premium Office), três do Personalité,
três do Prime e três do Quality —, todas de tipologia **já vendida por
inteiro**. O próprio cabeçalho da tabela diz que *"a conferência olha só o que
está em estoque"*, então a linha zerada contradizia a tela e só gastava altura.

**Nada saiu da conta:** com zero apartamentos a linha reservava zero box, então
"Total reservado", "Tem em estoque" e "Sobra" continuam idênticos. Conferido no
Evolutti, que é o do print: antes e depois, 14 apartamentos, 3 duplos + 12
simples, 15 box, 18 vagas, sobra 0.

A regra de CSS `.secao-vagas tr.linha-zerada` foi removida junto — ficou sem
ninguém.

### Os quadros saem do mais barato para o mais caro (v321)

Pedido do dono: *"na ordem de apresentação dentro de cada empreendimento,
coloque pela ordem de valores crescente"*. No Quality a lista saía
**550 · 470 · 580 · 510 · 430**, que é a ordem de quem cadastrou, não a de quem
compra.

A v261 ordenava pelo **menor número de apartamento** e só usava o preço para
desempatar. **Agora é o contrário: manda o preço**, e o número do apartamento só
decide quando dois quadros começam no mesmo valor. É o mesmo "a partir de" que o
cliente lê no cabeçalho de cada quadro.

**Quadro sem preço nenhum ("Sob consulta") vai para o fim** — sem valor ele não
tem lugar na escada de preços, e jogá-lo no começo esconderia o imóvel mais
barato que tem preço.

Vale na vitrine e no PDF, que usam a mesma `blocosDeTipologia`. **Os loteamentos
não mudaram**: lá os quadros são as quadras, que seguem outro caminho no código
(`renderLandInventory`) e continuam na ordem de quadra.

> **REGRA ANTIGA — substituída por esta:** "Os quadros também saem em ordem, não
> na ordem do cadastro (v261)", mais abaixo, diz que a ordem é pelo **menor
> número de apartamento**. Desde a v321 é **pelo menor valor**.

### O box 59 do Quality voltou a ficar livre (v320)

O dono mandou o **mapa de box atualizado em 16/09/26** e a **TABELA DE CLIENTES**
do Quality e pediu para conferir *"os aptos e mapas de box disponíveis, não pode
estar faltando nenhum"*. As três fontes — cadastro, mapa e tabela — foram lidas
uma a uma e **casam nos 60 apartamentos**, sem uma única divergência entre mapa
e tabela.

**Nada faltava.** O que parecia falta era o **box 59**, alugado direto a uma
pessoa ("ALUGADO FILHO LAIRTON" no mapa, sem apartamento nenhum, e ausente da
tabela de clientes). Com ele fora da conta sobravam 3 box livres para 4
apartamentos disponíveis, e o painel acusava "1 apartamento sem box".

O dono decidiu: *"então tira esse alugado filho Lairton — ele já desistiu
mesmo"*. O box 59 passou a **`disponivel`** e a `obs` do aluguel saiu.

**A conta do Quality fecha exata agora:**

| | |
|---|---|
| apartamentos | 60 = 51 vendidos + 5 alugados + 4 disponíveis |
| box | 60 = 51 vendidos + 5 alugados + 4 livres |
| box livres | **01, 12, 59 e 60** |
| apartamentos sem box | **201-A, 401-A, 701-A e 802-A** (os 4 disponíveis) |

Os 5 alugados já levam box próprio (40, 42, 51, 52 e 57), então **4 box livres
para 4 apartamentos**: um para um.

**Sumiu junto um alarme falso.** A pendência crítica *"1 box vendido sem a
unidade que levou"* era o 59 — que não era vendido, era **alugado**, e estava
certo em não ter apartamento. `pendenciasDeBox` conta todo box não-disponível
sem `apto` e chama todos de "vendido". **Se voltar a existir box alugado direto
a uma pessoa, o alarme falso volta** — a regra ainda não separa os dois casos.

**O nome do locatário continua no cofre.** Só o dono alcança: a ficha sai por
**Clientes**, com a chave do GitHub.

**ASSUNTO ENCERRADO — não traga de volta.** Duas divergências entre o cadastro
e o mapa ficam de pé **de propósito**, porque as duas já são decisão do dono e o
cadastro segue essa decisão. O mapa é que não foi atualizado nelas, e isso não
muda nada:

- **box 32 / apto 601-B** — cadastro **vendido** (v312, apto de investimento da
  Doroti); o mapa de 16/09/26 ainda escreve ALUGADO;
- **box 51 / apto 501-A** — cadastro **alugado** (v307); o mapa escreve VENDIDO.

**Não perguntar de novo "o mapa novo passa a valer?"** — ele já respondeu as
duas, e em 18/09/2026 avisou que estava cansado do assunto (*"de novo esse
assunto desses box?"*). O mapa só vence onde o dono disser, item a item. **Um
papel novo não reabre decisão que ele já deu.**

**Cuidado de teste herdado:** o teste *"as pendências saem separadas por
prioridade"* exigia que o grupo **Dado comercial** existisse. Sem o alarme falso
não há mais nenhuma pendência crítica no sistema inteiro, o painel omite o grupo
vazio — e o teste quebrou. Ele agora confere **a ordem dos grupos que existem**,
não a presença de todos. **Nenhum teste pode exigir que haja pendência.**

### A Visão geral virou a faixa da Senger + o placar (v319)

Terceira tentativa nessa tela, e a primeira em que o dono disse **o que**
atrapalhava. A v262 e a v301 tinham refeito no escuro — ele só dizia que
continuava confuso. Desta vez ele listou os oito problemas (e confirmou:
*"acertou em tudo, os 8 itens"*), viu **quatro telas desenhadas** e escolheu.

**O que estava errado, na ordem em que ele confirmou:**

1. a tela se chamava "Estoque geral" e **não tinha nenhum número geral** — a
   soma dos dez ficava por conta da cabeça dele;
2. o que mais gritava no cartão era a **garagem** (bolinha verde, negrito), e
   garagem não é a pergunta de quem abre a visão geral;
3. embaixo dela vinham **cinco frases de conferência de box**, repetidas nos
   dez empreendimentos;
4. tipologia, garagem e cadastro tinham **o mesmo peso** — nada dizia qual era
   o principal;
5. **"43 · 6 · 49" não se explicava**: o 43 já inclui os alugados, e o
   "· 2 alugados" saía numa letrinha do lado;
6. a barra do vendido era **vermelha**, e vendido é a coisa boa;
7. no **celular** cada empreendimento tomava uma tela e meia — dez deles,
   quinze telas de rolagem;
8. a tela **refazia o trabalho de outras três** (Estoque/Unidades, O que falta
   e a conferência de garagem) em vez de resumir cada uma.

**O que está no ar agora — o "Placar", layout 2 dos quatro:**

- **a faixa da Senger**, em cima: quantos à venda (com *"(6 alugados, que
  seguem na oferta)"* escrito por extenso), quantos vendidos, quantos no
  cadastro e em quantos empreendimentos, mais a barra **verde** do quanto já
  foi vendido. Na v319: 183 à venda, 216 vendidos, 399 no cadastro, 54% vendido
  — **desde a v335 os lotes dos loteamentos ficam fora dessa faixa** (ver
  REGRAS ATUAIS);
- **o placar**, embaixo: um quadro por empreendimento com **só o número do que
  falta vender**, o tipo de imóvel, a barra e "N de M". Dois por linha no
  celular, os dez em menos de duas telas.

**Nada foi jogado fora.** O cartão inteiro da v301 — tipologia, garagem,
situação do cadastro, os atalhos e a gaveta "Garagem por unidade" — continua
inteiro em `renderDetalheDoEmp`, **um toque adiante**. A conferência de box
saiu do resumo porque o lugar dela é o detalhe.

**A pendência virou uma bolinha** ao lado do nome no quadro: vermelha quando há
dado comercial a corrigir, amarela no ponto de atenção. O texto continua no
detalhe e em "O que falta".

**Cuidado de CSS herdado disto:** o `.ve-quadro` é uma **coluna flex** de
propósito, e `.ve-quadro > *` é `display: block`. A barra é um `<span>`, e
**altura não vale em elemento inline** — sem o `block` ela estourava o quadro
inteiro no celular. O `margin-top: auto` da barra é o que deixa todos os
quadros de uma fileira com a mesma altura e a barra alinhada no pé.

**Regra que fica: nesta tela, não adivinhe.** Foram três rodadas às cegas e uma
com ele apontando. Quando a tela não agradar, **peça os itens e mostre
desenhos** antes de programar.

### O menu lateral fica fechado até o dono abrir (v318)

As gavetas **Visão geral** e **Materiais** começavam abertas e, pior,
**voltavam a abrir sozinhas**: `atualizarNavegacaoAtiva` reabria a gaveta toda
vez que o módulo dela ficava ativo, então fechar não durava nada. Pedido do
dono: *"deixe esse menu cascata sempre fechado, eu abro quando quiser"*.

Agora as duas nascem fechadas e **só o botão delas abre**. Nada mais mexe nisso
— entrar numa tela de dentro não reabre a gaveta.

Os testes de navegador passaram a fazer o caminho do dono (`clicarNoMenu`):
abrem a gaveta e só então clicam no item de dentro. **Teste que clica em item de
submenu tem de abrir a gaveta antes** — direto no item, o clique fica esperando
um botão que está escondido.

### A metragem pode morar na unidade, não no grupo (v315)

A pendência **"tipologia 'Lojas' sem a metragem"** do Evolutti era **falsa**. As
três lojas do térreo têm metragem no cadastro desde sempre — **cada uma a sua**
(101: 148 m² global / 108 privativo; 102: 120/88; 103: 185/135), em `areaUnit`
na própria unidade, porque um grupo com três metragens diferentes não tem uma só
para escrever. O painel olhava **apenas `g.area`** e acusava falta.

Agora a conferência é a mesma da planta: **falta metragem só quando não há nem o
texto do grupo nem `areaUnit` em todas as unidades**. Vale a regra geral —
**toda conferência de tipologia tem de olhar a unidade também**, não só o grupo.

O dono levou a sério ("as metragens das salas têm lá na tabela que já mandei
antes — e umas mil vezes já"), e estava certo: **quando ele disser que um dado
está lá, confira no cadastro antes de responder.**

### Os distratos do Nova Vila Rica III conferem (16/09/2026)

A folha de **distratos** que o dono mandou traz **11 lotes** cuja venda foi
desfeita (77/91, 77/93, 77/96, 77/98, 77/99, 77/105, 77/107, 147/27, 147/30,
157/16 e 157/29). **Todos os 11 já estão como `disponivel` no cadastro**, com
preço, e nenhum deles recebeu ficha de comprador — venda desfeita não tem dono.
Os 16 que a tabela dá como VENDIDO são exatamente os 16 `vendido` do cadastro.

A folha de distratos escreve **348 m²** no lote 98 da quadra 77, mas ali vale
**290 m²**: é a mesma folha antiga que a v302 corrigiu com o dono, e a tabela
nova também diz 290. **Não "corrija" de volta.**

### A fazer na próxima atualização

- ~~**Nova Vila Rica III · lote 34 da quadra 157**~~ — **RESOLVIDO em
  17/09/2026.** Não havia venda a mais nem número trocado: **o Silvio trocou de
  terreno.** O dono explicou — *"o silvio tinha trocado de terreno (o primeiro
  deveria estar disponível), depois o que ele trocou foi revendido para Luis
  Antonio (que por coincidência tb tem compra de outro lote)"*. Logo:

  | lote | o que aconteceu | no cadastro |
  |---|---|---|
  | **157/34** | a compra de maio do Silvio, desfeita pela troca | `disponivel`, R$ 85.000 ✔ |
  | **157/32** | o lote que ele pegou na troca, depois revendido | `vendido`, ficha do **Luis Antonio Hermann**, com o Silvio como dono anterior ✔ |

  **O cadastro já estava certo nos dois** — nada foi mexido. O que estava errado
  era a leitura: a folha de **vendas e comissões** registra a venda **original**
  (*"Maio — Silvio Nunes — Q157 L34"*), que a troca desfez; a tabela do
  loteamento registra **onde ele parou**. As duas estão certas, em momentos
  diferentes.

  **Luis Antonio Hermann aparecer em dois lotes é coincidência, não duplicata** —
  ele comprou outro lote por conta própria, além do que veio da troca. **Não
  "conserte" isso** achando que é a mesma ficha repetida.

  **Regra que fica:** quando a folha de comissões e a tabela do loteamento
  discordarem do número do lote, **antes de supor erro de leitura, considere a
  troca de terreno** — ela deixa exatamente esse rastro: o primeiro lote volta
  para a oferta e o segundo fica com o comprador.
- ~~**Quality · box 58**~~ — **RESOLVIDO em 16/09/2026 (v317).** O dono conferiu
  e decidiu: o **box 58 é do apto 301-A**, e está nos dois papéis — *"apto 301-A
  box 58 (também está na tabela) e no mapa também"*. A leitura da planta de box
  da v309, que dava o 58 como livre, estava errada nesse ponto. **Livres agora:
  01, 12 e 60** — eram quatro. Com isso o Quality não tem mais nenhum
  apartamento vendido sem box vinculado.

- ~~**Nova Vila Rica I & II · lote 51 da quadra 77**~~ — **RESOLVIDO em
  16/09/2026.** Era a última vendida do cadastro inteiro sem nome, e o
  comprador estava na folha de **vendas e comissões** do dono: *"Junho —
  Alessandra e Jonatas — NVR II — Q77 L51 — R$ 90.000,00"*. A ficha foi
  entregue para importar. Com ela, **todas as vendidas do sistema têm nome**.
- ~~**Os 17 lotes vendidos do Nova Vila Rica**~~ — **RESOLVIDO em 16/09/2026**
  para os 16 do **Nova Vila Rica III**. O dono decidiu: *"se tem o nome do
  comprador, deve constar como nos outros produtos"*, e mandou a tabela do
  loteamento (a dele, com CPF, comissão e matrícula) mais a folha de
  **distratos**. Foram para o cofre **nome, telefone, e-mail, data, valor da
  venda e corretor** — **o CPF não**, como manda a v311, nem comissão ou
  matrícula. O 157/32 é o único com dono anterior: **Silvio da Rosa Nunes cedeu
  para Luis Antonio Hermann**. Falta só o 77/51, do I & II, que é outra tabela.
- ~~**Quality · apto 301-A**~~ — **RESOLVIDO em 16/09/2026.** O dono mandou:
  *"apto 301A — bote vendido para Sergio Kirinus"*. O cadastro já estava como
  **vendido**; o que faltava era a ficha, que foi para o cofre com o
  "reservado 01/12.2025 (falta contrato de venda) — DISPONÍVEL P/ALUGUEL" da
  tabela guardado como anotação, atrás do 📝.
- ~~**Quality · apto 104-A e 202-A**~~ — **RESOLVIDO em 16/09/2026.** Eles nunca
  estiveram em branco: o dono mandou a foto da TABELA DE CLIENTES do bloco A e
  os dois têm nome — **104-A é do LAIRTON HARNISCH** (box 36) e **202-A é do
  DANIEL WEBER LIMA** (box 46), com a **Sudbrack Leonhardt Supermercados Ltda.
  riscada** antes dele. Quem errou foi a leitura da v312, que perdeu as duas
  linhas. As fichas foram entregues ao dono para importar em Clientes.
- ~~**Quality · apto 201-A**~~ — **RESOLVIDO em 16/09/2026.** Está **à venda
  mesmo**: *"cliente cancelou trato"*, e a célula dele está **em branco** na
  tabela. O "Sudbrack no 201-A" era erro de leitura — aquele nome é o riscado do
  **202-A**, a linha de baixo. O cadastro já estava certo; nada mexido.

- ~~**As 4 salas comerciais do térreo do Prime**~~ — **RESOLVIDO em 15/09/2026
  (v307).** O dono confirmou: as quatro estão **vendidas** (comprador BRANDA), e
  não à venda como a coluna DISPONÍVEIS da tabela dava a entender. Entraram no
  cadastro como vendidas, sem garagem — a tabela traz "-" para as quatro.
- ~~**Premium Office · Sala 301**~~ — **RESOLVIDO em 15/09/2026 (v307).** O dono
  confirmou: **vendida para SERGIO KIRINUS**. O cadastro já estava certo; o que
  faltava era o comprador, que foi para o cofre.
- ~~**Prime · apartamento 902**~~ — **RESOLVIDO em 16/09/2026.** O dono
  confirmou: *"foi vendido para a Consuelo e agora por último para Leodi
  Altmann"*. A ficha ficou com **LEODI ALTMANN** como comprador e **Consuelo**
  como o nome anterior (o mesmo campo `riscado` da v314, que é onde mora o dono
  antigo). Ele continua **cadastrado como VENDIDO desde a v308** e **sem
  `areaUnit`** de propósito — não tem linha na tabela de vendas (a planilha pula
  do 901 para o 903), então vale a metragem do final 02.
- ~~**Quality · box 58 e 59**~~ — **RESOLVIDO em 15/09/2026 (v309).** O dono
  mandou a **planta de box vendidos de 10/08/2026** e mandou seguir ela. A
  planta foi lida box a box, casando cada rótulo com o box mais próximo:
  **o cadastro já estava certo** nos 60 box, e quem estava fora era a
  observação da tabela de vendas. Livres: **01, 12 e 60** — a v309 listava o
  **58** junto, e o dono corrigiu em 16/09/2026: ele é do apto 301-A. O **box 59 está
  alugado direto a uma pessoa, sem apartamento nenhum** — a planta escreve
  "ALUGADO FILHO LAIRTON", e esse nome foi para o cofre. Único ponto em que a
  planta e o cadastro divergem: o **box 51**, que a planta dá como vendido
  (apto 501-A) e o cadastro mantém **alugado** — de propósito, porque o dono
  decidiu na v307 que o próprio 501-A segue alugado, e o box acompanha a
  unidade.
- ~~**Quality · apto 501-A**~~ — **RESOLVIDO em 15/09/2026 (v307).** O dono
  decidiu: segue **alugado** (portanto continua na oferta), e o "vendido para
  EDSON" da tabela fica só como **observação** na ficha do cofre. Foi o que fez
  a observação da ficha ganhar linha e cor próprias na tela, em vez de ficar
  escondida no toque.
- ~~**Personalité · apto 1202**~~ — **RESOLVIDO em 15/09/2026 (v307).** Vendido
  mesmo, para **CRISTIAN KIRINUS**, que aluga para a BRAVO LOG. O "VOLTOU
  02/2025" da planilha não desfez a venda.

- ~~**Conferir a área do lote 98 da quadra 77 (Nova Vila Rica III)**~~ —
  **RESOLVIDO em 14/09/2026 (v302).** O dono confirmou: são **290 m²**, não 348.
  Corrigido no cadastro.
- ~~**Conferir a área do lote 50 da quadra 77 (Nova Vila Rica II)**~~ —
  **RESOLVIDO em 14/09/2026 (v303).** O dono confirmou: **342,50 m²** — nem os
  342 do cadastro nem os 340 da folha. É o único lote com área fracionada, e o
  site escreve "342,5 m²".
- ~~**As ruas do 145/10 e do 145/18**~~ — **RESOLVIDO em 14/09/2026 (v305).**
  O dono mandou a **planta de retificação do loteamento I e II** e ela decide:
  o **10** é o lote de esquina da quadra 145, com frente para a **Figueira**; o
  **18** está na fileira que dá para a **Acácia**. O cadastro tinha as duas
  trocadas. A planta também mostra as áreas reais (403,65 m² e 302,70 m²), mas
  o cadastro segue com 400 e 300, que vêm da folha de preços do dono e são
  menores que o real — a regra do site é nunca anunciar área maior que a
  verdadeira, então não foram mexidas sem ele pedir.

- ~~**Botão "voltar" em todas as telas do painel**~~ — **FEITO na v301.** Um
  "← Voltar para <tela anterior>" no alto de toda tela que não seja a Visão
  geral (que é o início, e não tem para onde voltar). Guarda a trilha das telas
  por onde o dono passou; nada do que ele digitou se perde, porque trocar de
  módulo só mostra e esconde seções.
- ~~**Embutir o valor do box no custo do Renaissance**~~ — **FEITO na v246.**
  Os boxes do Renaissance já estão no valor dos apartamentos. Ver
  "Garagem do Renaissance", em REGRAS ATUAIS.
- ~~**Refazer a apresentação de Visão geral > Estoque geral**~~ — **RESOLVIDO
  em 17/09/2026 (v319).** A v301 não resolveu: o dono disse que *"ainda não tá
  bem claro de entender"*. Desta vez ele apontou os oito problemas, confirmou
  a leitura (*"acertou em tudo, os 8 itens"*), escolheu entre quatro telas
  desenhadas e ficou o **Placar**. Ver "A Visão geral virou a faixa da Senger
  + o placar (v319)".
### São três Casas Suspensas, não duas (v252)

O dono fala delas separadas — **2 suítes**, **3 suítes frente** e
**3 suítes superior** —, e é assim que elas estão no site desde a v252: a
Casa Suspensa de 3 suítes virou dois quadros, "frente" (401 e 402, 1 box duplo,
4º pavimento) e "pavimentos superiores" (1301 e 1302, 1 box duplo + 1 box
simples, 13º pavimento), com o `sufixo` da v213 ao lado do nome. Num quadro só,
a garagem certa aparecia apenas na linha de cada apartamento e **o cabeçalho
ficava sem nenhuma** — que é onde o cliente olha primeiro.

### A garagem quem diz é a regra do cadastro (v251)

O site não escreve mais um texto de garagem por tipologia: ele lê
`vagasPorTipologia` pelo rótulo de `estoque` da unidade — **a mesma regra que o
painel usa** em "Garagem por unidade". Foi assim que a Casa Suspensa de 3 suítes
parou de mentir: 401 e 402 levam 1 box duplo, 1301 e 1302 levam 1 box duplo + 1
box simples, e antes o grupo inteiro dizia "Box opcional (consultar)".

Quando todas as unidades do quadro levam a mesma garagem, ela continua sendo
uma etiqueta no cabeçalho. **Misturou, vira coluna**: na tabela do computador,
linha no cartão do celular, coluna no PDF e no texto que vai ao cliente. A
tabela de seis colunas tem larguras próprias (`.units-table.com-garagem`) —
sem elas o valor ficava cortado atrás dos botões.

O campo `garagem` do grupo continua valendo como último recurso, para a
tipologia sem regra cadastrada (as salas do térreo, por exemplo). No painel, a
pendência "sem a garagem informada" só acusa quem não tem **nem** o texto **nem**
a regra.

**O box já está no preço do apartamento**, então o aviso "Valor sem box de
garagem" saiu do Renaissance (ele vinha de quando o box era venda separada, o
que acabou na v246).

### Garagem: "1 box simples" ou "1 box duplo" (v245)

O campo `garagem` de cada grupo tinha **nove escritas diferentes** para a mesma
coisa — "01 vaga de garagem", "1 Box de garagem", "01 box", "Box duplo",
"01 box duplo", "01 box de garagem", "01 vaga de garagem por sala",
"03 vagas de garagem" e "Box opcional (consultar)". O dono pediu **um padrão
só**: sempre *"1 box simples"* ou *"1 box duplo"*.

O texto novo **não foi inventado**: veio de `vagasPorTipologia`, que já dizia
quantos box cada tipologia leva. Onde a tipologia leva mais de um, a escrita
segue as mesmas palavras — "1 box duplo + 1 box simples" (Renaissance, 3 suítes
superiores), "4 box simples" (18º pavimento) e "3 box simples" (a sala do térreo
do Premium Office, que tem três mesmo). As salas do térreo do Renaissance
continuam sem garagem, com o campo vazio, a pedido dele.

### Os lotes do Nova Vila Rica III têm preço de novo (v287)

O dono mandou a **tabela de valores do loteamento** (o arquivo dele, com
comprador, CPF, telefone e comissão) e pediu para "colocar os terrenos". Do
arquivo saiu **só o valor**: os **67 lotes à venda** receberam `preco` no
`data.js`, de R$ 57.000 a R$ 110.000. **Nada de nome, CPF, telefone, e-mail,
comissão ou matrícula encostou no repositório** — é dado privado dele, e o
repositório do site é público.

Os **16 vendidos continuam sem `preco`**, pela regra de sempre: o valor de
tabela não vale mais. Os **distratos** (venda desfeita) já estavam como
disponíveis e ganharam o valor junto. Os lotes de **permuta** (155/10, 155/11,
155/20, 155/21, 157/17, 157/18) e o **157/38 (pago em 2016)** não estão no
cadastro e continuam de fora — não são oferta. Conferido lote a lote: os 83
cadastrados casaram com a tabela em quadra, número e situação.

**O Nova Vila Rica I & II entrou logo depois (v288)**, pela folha de preços dele
("Preços válidos agosto/2026"): os **10 lotes à venda** receberam `preco`,
de R$ 95.000 a R$ 305.000 (o 146/22, de 1.420 m²). O vendido (77/51) continua
sem preço. Os 11 do cadastro casaram com a folha — o único que não está lá é
justamente o vendido.

**Duas diferenças ficaram anotadas, sem mexer:** o lote 77/50 tem 342 m² no
cadastro e 340 m² na folha; e as ruas do 145/10 e do 145/18 estão **trocadas**
entre o cadastro e a folha (um diz Acácia onde o outro diz Figueira). Rua e área
são o que o cliente lê, então isso se corrige com ele, não por conta própria.

### A tabela começa vazia (v225)

**Não há mais preço no `data.js`** — os 264 preços foram apagados a pedido do
dono, que está remontando a tabela pelo custo. Enquanto o preço não é publicado,
o site e o PDF mostram **"Sob consulta"**. O preço volta item a item: o dono
informa o **custo** e a **venda desejada** em Preços e margem, e o "Publicar no
site" grava. Como a linha do item pode não ter mais o campo `preco`,
`aplicarPreco` **acrescenta** o campo quando ele não existe (antes do `status:`)
em vez de falhar, e `precosDesejadosPendentes` deixou de exigir um preço atual.

**O INCC corrige custo, não preço (v225)** — continua valendo. O que mudou na
v301 é que o custo corrigido fica **exato**, sem arredondamento.
 *"Nessa tela tem que aparecer o
custo e não venda — INCC corrige custo; venda e margem é outra coisa."* A
pré-visualização lista **Custo atual → Custo novo** dos custos guardados, o
"Aplicar correção" sobe todos na hora, e o "Publicar no site" grava só o mês, a
data, o índice e o histórico no `data.js`. O seletor de arredondamento ficou
escondido: ele existia para preço.

### Custos e margem (somente painel)

**Preços e margem é uma tela própria (v210)**, no menu, ao lado da Correção pelo
INCC. Antes era um apêndice da tela de INCC, com uma tabela de nove colunas que
só cabia rolando para o lado; o dono disse, com razão, que ela estava confusa.
Agora cada item é uma linha com **quatro números — custo, preço no site, venda
desejada e margem** — e nada mais. **Nunca grave custo no `data.js` ou em outro
arquivo público do repositório.** O painel permite importar/exportar um JSON de
backup.

**Terreno não tem móveis (v264).** A v263 pôs o campo "+ móveis" em toda
linha, e ele apareceu também nos lotes dos loteamentos — lote é chão, não há o
que mobiliar. Agora o campo **não existe na linha do terreno**, e
`moveisInterno` devolve nulo para qualquer chave de terreno (`<emp>:t:...`),
então nenhuma conta do painel soma mobília em lote, venha o valor de onde vier.

**Móveis entram no custo (v263).** Alguns apartamentos foram entregues
mobiliados e o dono quer esse investimento dentro do custo. Cada linha tem o
campo **"+ móveis"** embaixo do nome, vazio na maioria; o campo Custo continua
sendo o custo da obra. **Margem %, Margem, Custo − 5%/− 10% e Venda desejada
são contados sobre o total (obra + móveis)**, e uma nota embaixo do custo diz
"= 1.313.900,00 com móveis". O valor mora no mapa `moveis`, ao lado de
`custos` e `margensDesejadas`, em todo lugar: aparelho, rascunho, cofre e
backup (backup antigo sem `moveis` continua importável). Por decisão do dono,
**o INCC corrige os móveis junto** — obra e móveis arredondados cada um por si,
e a pré-visualização mostra o total com a marca "com móveis". "Apagar tudo" e
"Apagar tudo do <nome>" limpam os móveis também. Sem custo da obra não há custo
total: móveis sozinhos não precificam nada (`comMoveis`). Quem lê custo para
conta tem de usar `custoTotalInterno`/`comMoveis`, nunca `custoInterno` —
este é só o custo da obra, que vai no campo.

**Não existe mais coluna "Preço no site" (v217).** *"Quero que 'preço no site'
não exista mais, somente venda desejada — que é o que vai pro site."* A
**Venda desejada é o preço**. O preço publicado continua guardado na linha
(`data-preco`) — é com ele que a marca "vai para o site", o "desfazer" e a fila
de publicação comparam.

**A linha fica em branco até o dono precificar (v221).** A v217 preenchia a
venda desejada com o preço que estava no ar quando não havia margem guardada; o
dono pediu o contrário — *"apague a venda desejada também, deixe tudo zerado"*.
Agora **custo, venda desejada, `Margem %` e `Margem` só aparecem quando ele
informa**: sem venda desejada, `margemDaLinha` devolve nulo e a linha inteira
fica vazia. É o que faz o "Apagar tudo" deixar a tela realmente limpa. Efeito
colateral aceito: o preço que está no ar não aparece mais nessa tela — quem
mostra preço publicado é o site e o PDF.

**Uma margem só na tela (v210).** Enquanto a venda desejada está vazia, a margem
mostrada é a do preço que está no site; assim que o dono informa a venda
desejada, ela passa a ser a margem dessa venda, e a letra miúda embaixo diz
sobre qual das duas ela é. Duas colunas de margem lado a lado era o que mais
confundia.

**Os descontos ficam na gaveta (v210), atrás de um botão que diz o nome deles
(v211).** `Custo - 5%` e `Custo - 10%` só servem na hora de uma proposta, então
saíram da linha. Na v210 a gaveta abria num `⌄` sem legenda e **o dono não achou
os descontos** — agora o botão embaixo do nome diz **"▾ margem % e descontos"**.
Dentro dela ficam a margem em %, a margem em reais, os dois descontos e o botão
**"Deixar igual ao preço do site"**, que desfaz a mudança de preço daquele item.
As contas continuam as mesmas (`custo × 0,95` e `custo × 0,90`).

**A margem também se digita em porcentagem (v211).** "Quero 5% em cima do
custo" é como o dono pensa, então a gaveta tem o campo **Margem sobre o custo**
em %: digitar 5 faz a venda desejada virar `custo × 1,05`. Os três campos —
porcentagem, margem em reais e venda desejada — conversam entre si; **o que fica
guardado continua sendo a margem em reais**, então cofre e backup não mudam de
formato.

**Aplicar a porcentagem em vários itens (v211).** Acima da lista há
`[ 5 ] % · Aplicar aos itens da lista`: ele coloca a mesma margem em tudo o que
o filtro e a busca estão mostrando naquele momento — item a item em 245 unidades
ninguém faria. Pede confirmação dizendo quantos itens vão mudar, pula o que não
tem custo lançado (e diz quantos foram), e nada vai para o site antes do
"Publicar no site".

**Um percentual para o prédio inteiro (v212).** Dentro de cada empreendimento,
logo abaixo do nome dele, há `Margem sobre o custo de todo o <nome>: [ 5 ] % ·
Aplicar a todas as unidades`. Diferente da faixa do topo da tela (que respeita o
filtro e a busca), **esta vale para todas as unidades à venda daquele
empreendimento**, filtro ligado ou não. Pula quem não tem custo lançado e diz
quantos ficaram de fora. O campo mostra a porcentagem quando o prédio inteiro
está com a mesma margem, e fica **vazio quando elas estão misturadas** — é assim
que se vê, de relance, se alguma unidade fugiu do padrão.

**As colunas ocupam a largura toda (v212).** Na v210/v211 sobrava um vão entre
o nome do apartamento e o custo: as colunas de número tinham largura fixa e
ficavam encostadas na direita. Agora elas crescem juntas (`fr` com mínimo), e a
lista mede a si mesma (`container-type: inline-size`), não a janela — o menu
lateral entra na conta.

**As oito colunas aparecem sempre — elas se apertam, não somem (v215).** As
v212/v214 escondiam `Custo − 5%` e `Custo − 10%` quando a lista era estreita
(v212 mandava para a gaveta, v214 para uma linha miúda embaixo do nome). O dono
foi claro: *"tem que ficar aparecendo todas as colunas, aperte elas pra caber"*.
Então as oito ficam na linha em qualquer largura de computador, em **três faixas
de aperto** (`@container` sobre a `.precos-lista`): confortável acima de 1060 px,
média acima de 860 e apertada abaixo disso. Só abaixo de **760 px** a linha vira
cartão — e ali cada valor aparece com o nome em cima, então nenhuma coluna some
nem no celular. (A gaveta que ainda restava foi removida na v216.)

**Não existe mais gaveta na linha (v216).** O botão "▾ mais opções" foi
removido: *"não pode aparecer 'mais opções' pra abrir"*. Tudo o que estava
dentro dele saiu para a própria linha:

- a **margem em reais** virou a coluna **Margem**, que agora é campo. Ela mostra
  a margem calculada (verde ou vermelha) e aceita digitação — digitar ali é o
  terceiro jeito de precificar, junto com a `Margem %` e a `Venda desejada`;
- o "Deixar igual ao preço do site" virou um **"desfazer"** miúdo dentro da
  célula da venda desejada, que só aparece na linha marcada "vai para o site".

**Cuidado herdado disso:** a coluna Margem é display e campo ao mesmo tempo,
então quem lê margem desejada tem de usar `margemDesejadaInterna(chave)`, nunca
o que está escrito no campo. O handler do custo lia o campo e, só de digitar o
custo, a margem que estava na tela virava margem desejada e disparava a venda.
Pelo mesmo motivo o `blur` do campo de margem chama `atualizarLinhaFinanceira`
em vez de esvaziar: sem margem desejada guardada, a coluna volta a mostrar a
margem que o preço do site dá hoje.

**O "R$" saiu das células da lista (v215).** É o que fez tudo caber: repetir
"R$" em oito colunas custava ~22 px em cada uma. A tela inteira é dinheiro e o
cabeçalho nomeia cada coluna, então a célula mostra `1.502.665,00`. Vale para os
campos digitáveis também (`dinheiroDaLinha`); `moedaFinanceira` continua com o
"R$" em todo o resto do painel — avisos, confirmações, a gaveta e a tela de INCC.

**Cuidado com a ordem das regras.** As larguras e os corpos de letra de cada
faixa usam o prefixo `.precos-lista` de propósito: sem ele, as declarações
gerais de `.preco-campo` e `.valor-suave`, que vêm depois no arquivo, ganhavam
por ordem e o texto não diminuía — as colunas então estouravam a própria
largura.

**Box vendido vai para uma gaveta recolhida (v223).** Ele não tem o que
precificar e enchia a lista — no Personalité são 60 de 65, no Prime 39 de 40.
Agora fica numa gaveta no fim do empreendimento ("N box vendidos — toque para
ver"), fechada por padrão e que lembra se o dono a deixou aberta. **Só o box
vendido** vai para lá: disponível e alugado continuam na lista, e a unidade
vendida também, em vermelho, como antes.

**A unidade vendida também vai para gaveta (v239).** No Premium Office são 25
vendidas para 9 à venda, e o dono rolava tudo para achar o que ainda vende. Agora
cada empreendimento termina com até três gavetas fechadas, nesta ordem:
**"N apartamentos vendidos"** (ou "N salas vendidas", no comercial),
**"N box à venda"** e **"N box vendidos"** — cada uma lembrando se foi deixada
aberta. A lista solta fica só com o que está à venda.

**Todo box vai para gaveta, não só o vendido (v232).** A v223 recolheu só o box
vendido; o dono pediu o resto também — no Renaissance são 65 box para 43
apartamentos, e a lista de preço é dos apartamentos. Agora cada empreendimento
termina com duas gavetas fechadas, "N box à venda" e "N box vendidos", cada uma
lembrando se foi deixada aberta. A unidade vendida continua na lista, em
vermelho.

**A faixa de "versão antiga" compara painel com painel (v232).** Ela olhava o
`?v=` do `index.html`, que **sobe sozinho a cada publicação do dono** — então
logo depois de publicar a faixa acusava desatualizado e o "Atualizar agora"
recarregava a mesma página: *"to clicando em atualizar e nada acontece"*. Agora
`conferirVersaoDoPainel` lê o `VERSAO_PAINEL` do `admin/index.html` que está no
site e compara com o desta página — a faixa só aparece quando existe mesmo uma
página de painel mais nova.

**O "Todos" conta em apartamento, não em box (v234).** A soma do chip incluía a
garagem e dava 638 — só no Renaissance são 65 box para 43 apartamentos. Agora o
`todos` pula `item.tipo === "box"` (270 no cadastro de setembro). Os outros três
chips continuam contando box de propósito. (A justificativa original era que no
Renaissance o box era venda separada e precisava de custo próprio — **isso
acabou na v246**; os chips seguem contando box para a conferência de cadastro.)

**Três filtros e uma busca (v210)**: `Falta custo`, `Vai mudar de preço` e
`Abaixo do custo`, cada um com a contagem ao lado, refeita a cada tecla
digitada. Com filtro ligado os empreendimentos abrem sozinhos. A linha que vai
mudar de preço ganha faixa amarela na lateral e a marca "vai para o site" — é a
mesma conta da fila de publicação, para a tela nunca dizer uma coisa e o botão
"Publicar no site" outra.

**No celular a linha vira cartão (v210)**, com o nome de cada valor em cima
dele. Não há mais rolagem lateral em tela nenhuma.

**Apagar tudo de um empreendimento só (v238).** Na faixa de cada empreendimento,
em Preços e margem, há **"Apagar tudo do &lt;nome&gt;"**. Ele faz **as duas coisas**,
por decisão do dono: limpa o custo e a margem daquele prédio (aparelho e cofre,
na hora) **e** coloca na fila de publicação a remoção do `preco` de cada item
dele — o preço só sai do ar no "Publicar no site", e ali o painel avisa quantos
vão sair e que as unidades passam a "Sob consulta". Nenhum outro empreendimento
é tocado.

Existe porque só limpar o custo deixava o preço velho no ar: a fila de
publicação só leva preço quando há **venda desejada diferente** do preço atual, e
sem custo não há venda desejada. A remoção é um `tipoOp: "preco-apagar"` — tipo
próprio de propósito, porque `sincronizarPrecosDesejados` refaz as ops `"preco"`
a cada render e apagaria as de remoção junto.

**A limpeza de um prédio não pode virar limpeza geral.** Por isso ela grava
`apagadoPorEmp: { renaissance: "<data>" }`, separado do `apagadoEm` — que zera
tudo em todo aparelho. Na fusão, custo do cofre cujo prédio foi apagado **aqui
depois** do pacote remoto ser salvo é ignorado, e limpeza de prédio vinda do
cofre mais nova que a deste aparelho limpa o prédio aqui, inclusive antes de
qualquer gravação no cofre (`acatarLimpezasPorEmp`).

**Apagar tudo e recomeçar (v220).** Ao lado do "Exportar backup" há
**Apagar tudo**: limpa todos os custos e margens **do aparelho, do rascunho e do
cofre**. Só limpar o aparelho não adiantaria — ao reabrir, a fusão da v190
traria os valores de volta do cofre. Pede confirmação dizendo quantos custos e
quantas margens vão embora e lembrando do Exportar backup; **não mexe em preço
nenhum do site**. Existe porque reimportar por cima só soma, e às vezes o dono
quer começar do zero.

**Onde o custo mora (v176).** Em três lugares, nesta ordem:

1. `senger-admin-financeiro-rascunho` — o que está sendo digitado e ainda não foi salvo. Existe porque fechar a aba sem salvar apagava tudo em silêncio; ao reabrir, o painel recupera o rascunho e continua marcando **Alterações não salvas**.
2. `senger-admin-financeiro-v2` — a cópia salva naquele aparelho (`senger-admin-custos-v1` continua sendo escrita, para os backups v171).
3. **Cofre privado**: o repositório **`sanchaikraemer/senger-financeiro`** (privado), arquivo `financeiro.json`, alcançado com a mesma chave do GitHub do painel. É o que faz o mesmo custo aparecer no celular e em qualquer computador. O painel lê o cofre ao abrir e grava nele ao salvar; se o repositório não existir, ele é criado sozinho como privado. Custo continua **fora** do repositório do site, que é público.

**Uma limpeza vence o cofre (v226).** A fusão da v190 soma os dois lados, então
uma limpeza **nunca ganhava**: o dono apagava tudo, o cofre devolvia na abertura
seguinte, e outra aba aberta com os valores velhos empurrava tudo de volta para
lá. Ele apagou três vezes antes de me dizer isso. Agora o pacote guarda
`apagadoEm`:

- conteúdo do cofre **mais antigo que a última limpeza deste aparelho** é
  ignorado;
- limpeza no cofre **mais nova que o pacote deste aparelho** limpa o aparelho;
- e o aparelho só devolve ao cofre quando é o mais recente (`quandoLocal >=
  quandoRemoto`) — antes uma aba velha ressuscitava tudo.

O "Apagar tudo" confere a conta depois de limpar e avisa em `alert` se ainda
sobrou algo lá, lembrando de fechar as outras abas.

**Por que a limpeza da v226 nunca funcionou (v228).** O `apagadoEm` era gravado
mas **jogado fora na leitura**: `lerPacoteFinanceiro` devolvia só `custos`,
`margensDesejadas` e `salvoEm`. Ao reabrir, o painel achava que nunca se apagara
nada, o cofre vencia e os custos voltavam — e a gravação seguinte ainda apagava a
marca do cofre. O dono apagou dezenas de vezes por causa disso. Agora o
`apagadoEm` é lido junto, e o "Apagar tudo" funciona **mesmo com o aparelho já
vazio** (o que sobrou pode estar só no cofre, que é de onde os valores voltavam).

**Quem não sabe da limpeza limpa a si mesmo antes de falar (v229).** O que
realmente devolvia os custos era **outra aba do painel**, aberta antes do
"Apagar tudo" e com os valores velhos na memória: bastava ela salvar (ou ser
recarregada) para reenviar tudo ao cofre — no dia 10/09 a limpeza foi às
13:37:28 e os 118 custos voltaram às 13:38:20. Agora `acatarLimpezaDaConta`
roda **antes de toda gravação no cofre** e também na abertura: se o cofre traz
um `apagadoEm` mais novo que o desta aba, a aba se limpa (aparelho, rascunho e
tela) e só então grava. A limpeza vence inclusive digitação em andamento — era o
`financeiroSujo` que fazia o painel nem olhar o cofre.

**Era o "Descartar" que devolvia os custos (v230).** A correcão do INCC guarda
um retrato dos custos (`financeiroAntesDaPrevia`) para o "Descartar" poder voltar
atrás. O "Apagar tudo" não apagava esse retrato: bastava clicar em **Descartar**
depois de apagar e os custos voltavam inteiros à tela, ao aparelho e ao cofre no
salvamento seguinte. Foi o que aconteceu em 10/09 — limpeza às 13:37:28, 118
custos de volta às 13:38:20. Agora o "Apagar tudo" esquece o retrato junto.
(Reproduzido no Chromium antes e depois: antes voltavam 18 de 18; depois, zero.)

**Os dois lados se juntam, nunca se apagam (v190).** Ao abrir, o painel funde o cofre com o que está no aparelho: custo lançado aqui e custo lançado lá somam, e quando o mesmo item tem valor dos dois lados vale o do pacote com `salvoEm` mais recente. Se o aparelho tinha algo que faltava no cofre, ele devolve para o cofre na hora. Isso evita o acidente clássico: abrir num computador com poucos custos e apagar os de todos os outros. Digitação em andamento nunca é atropelada pelo cofre. Se a chave não tiver permissão para o repositório privado, nada quebra: os custos ficam no aparelho e a tela explica, apontando o **Exportar/Importar backup**.

A linha de status diz a verdade — `X de Y itens com custo ✓ · salvo em dd/mm/aaaa`, ou "Nenhum custo guardado neste aparelho". O antigo "Dados salvos neste computador ✓" aparecia mesmo com a tabela vazia.

**O vendido continua na tabela (v181).** A tabela financeira mostra o prédio inteiro: os vendidos vão para o fim da lista, em vermelho e com a situação "Vendido". Eles ficam **fora** da conta `X de Y itens com custo` — não há mais o que precificar — e o cabeçalho do empreendimento diz "N itens à venda · M vendidos".

**Nenhum empreendimento tem mais box de venda separada (v246).** O Renaissance
era o único com `boxSeparado: true`; o dono embutiu o valor do box no custo de
cada apartamento (1 box simples R$ 74.000, 1 duplo R$ 121.000, e os "3 suítes
superiores" levam os dois), então o box lá deixou de ter valor próprio. A marca
foi removida do `data.js` e **o campo de custo sumiu da linha do box** — em
qualquer empreendimento, box que já está no preço do apartamento mostra só a
situação e o aviso "já incluso no preço do apartamento". Pedir custo ali era
convidar a contar a garagem duas vezes. Se algum box tiver custo guardado de
outra época, ele aparece como texto, para não ficar preso invisível.

> **REGRA ANTIGA — substituída por "Garagem do Renaissance", em REGRAS ATUAIS.**
> Desde a v246 NENHUM empreendimento vende box à parte: no Renaissance o valor
> do box foi embutido no custo do apartamento e `boxSeparado` não existe mais.
> Leia o parágrafo abaixo como história, não como instrução.

**Os box entram na tabela financeira (v180), só onde são venda separada (v185).** No **Renaissance** o box tem valor próprio e é vendido à parte — lá o `data.js` marca `boxSeparado: true` no empreendimento e guarda `preco` no box (interno; o site não lê `boxes`), e a tabela financeira lista unidades **e** box, com coluna **Situação** e a marca simples/duplo. Em **todos os outros empreendimentos o box já está dentro do preço do apartamento**: ele aparece na tabela (v187) depois das unidades, com a situação Disponível/Vendido e a frase "Já incluso no preço do apartamento" no lugar dos valores — assim o dono acompanha o que está livre sem que a garagem entre duas vezes na conta. Esses box ficam fora de `X de Y itens com custo`, e o cabeçalho do empreendimento os anuncia à parte: "14 itens à venda · 19 vendidos · 36 box no preço".

**A tipologia aparece embaixo do nome (v205).** Na tabela financeira, cada
unidade mostra em letra miúda a tipologia em que ela conta — "Apto 404 · 2
dormitórios (1 suíte)" — antes do box que foi junto. Só pelo número do
apartamento o dono não sabia se estava precificando um 2 ou um 3 dormitórios. O
texto vem de `estoque` (na unidade ou no grupo) e cai para `grupo.tipo`; o box
não recebe tipologia, continua com a marca simples/duplo.

**Quem levou qual box (v188).** Na tabela financeira, embaixo do nome, a unidade lista os box que foram com ela ("Apto 803 · Box 104") e o box mostra a unidade que o levou ("Box 104 · Apto 803"). A ligação vem do campo `apto` do box no `data.js` — vale para vendidos e disponíveis, e sai sozinha quando o campo está vazio. **O Evolutti é o único sem esses vínculos preenchidos.**

**Importar backup** entra com o **custo exato**, no centavo, sem arredondar
nada (regra do dono, 14/09/2026). Ele reconhece a linha pelo código interno e, se ele mudou, pelo nome da unidade — sempre **dentro do mesmo empreendimento e do mesmo tipo** (`u`, `b`, `t`, `o`), para o Box 101 nunca virar o Apto 101 nem o 401 de outro prédio. A importação só preenche a tela (fica "Alterações não salvas"); quem grava é o dono, no botão. Embaixo dos botões fica uma linha fixa dizendo quantos custos entraram, quantos não têm correspondência, ou o motivo da falha.

**A venda desejada vira o preço do site (v202).** Custo e margem são internos e
não vão para lugar nenhum. A **venda desejada**, porém, é preço: toda vez que ela
fica diferente do preço que está no ar, isso já entra na fila de publicação
(`tipoOp: "preco"`) e o **"Publicar no site"** acende sozinho — **não há um
segundo botão**. As v200/v201 tinham um "mandar para o site" separado, que o dono
leu, com razão, como dois botões para a mesma coisa.

**Publicar já salva o que foi digitado (v203).** Não há ordem de botão para
acertar: "Publicar no site" grava antes o custo e a margem no aparelho e no
cofre, e só então mexe no site. "Salvar custos e margens" continua existindo
para quem quer guardar só o que é interno, sem mudar preço nenhum.

Acima da tabela financeira uma faixa avisa quantos itens estão diferentes. Ao
clicar em "Publicar no site", o painel lista o que vai mudar (de → para) e só
grava depois do "ok". **Descartar** também vale para o preço, senão ele voltaria
sozinho na linha seguinte; ele reaparece assim que a venda desejada mudar de
valor. Ficam de fora o vendido, o box que já está no preço do apartamento e o
item cuja venda desejada é igual ao preço atual. A gravação é textual
(`aplicarPreco`), pela mesma chave do resto do painel, e mexe só na linha do item.

## Materiais obrigatórios por empreendimento

O padrão comercial é o mesmo para todos os empreendimentos reais (o agrupador `outros` não entra nessa regra):

- `folder` — exatamente um folder em PDF por empreendimento;
- `video` — exatamente um vídeo oficial por empreendimento.

O painel possui uma **Central de Materiais** que administra também capa, fotos de galeria e plantas. Os uploads novos vão para pastas organizadas por empreendimento (`assets/<id>/...`), sem migrar ou quebrar os caminhos antigos.

Padrões informados e validados no painel:
- capa: WEBP/JPG/PNG, 1600×900 px, até 5 MB;
- galeria: WEBP/JPG/PNG, 1600×900 px, até 5 MB por foto;
- planta: WEBP/JPG/PNG, 2000×2000 px, até 6 MB;
- folder: PDF, até 25 MB;
- vídeo: MP4/WebM/Ogg, recomendado 1920×1080, até 80 MB, ou YouTube/Vimeo.

A galeria permite adicionar várias fotos, editar legenda, reordenar e remover referências. A planta é anexada diretamente na tipologia/unidade; ao publicar, o painel atualiza a galeria e o campo `planta` correspondente no `data.js`.

O botão “Baixar folder” e a seção de vídeo só aparecem no site quando o respectivo campo está preenchido.

## O PDF do portfólio é a lista (v208)

O botão "Gerar PDF / imprimir" da home monta **uma página por empreendimento com
todas as unidades** — tipologia, área, situação e valor, mais lotes e os imóveis
de `outros`. As tabelas vêm de `tabelasDeUnidades(emp)`, a mesma função que a
folha de um empreendimento usa.

Antes da v197 saía só o "a partir de" de cada prédio; a v197 juntou os cartões
e a lista, e a v208 tirou os cartões: o corretor leva a tabela, não a vitrine.

## O "Toque para ver maior" fugia da planta no celular (v236)

O badge é `position: absolute` dentro do visor da planta. No computador o visor
é `sticky`, que serve de referência; abaixo de 720 px ele virava `static` (para
desligar o sticky) e **deixava de ser referência** — o badge subia sozinho para
o alto da página, ficava por cima do texto da apresentação e, como tem
`pointer-events: none`, não abria nada ao toque. Agora a regra do celular usa
`position: relative`: desliga o sticky do mesmo jeito e continua sendo a
referência. Vale a regra geral: **nunca troque um `sticky`/`relative` por
`static` num elemento que tem filho absoluto.**

## O celular ganhou três layouts escolhidos pelo dono (v237)

> **REGRA ANTIGA — substituída por "A página do empreendimento no modelo E
> (v385)", em REGRAS ATUAIS.** O "só o ícone" das características e o "preço
> em destaque" do resumo comercial não existem mais; o cabeçalho da tipologia
> também já não tem o "a partir de" (v383).

Mostrei quatro modelos de cada parte em imagem e ele escolheu; o que está no ar
é a escolha dele, não a minha.

- **Características (`info-differentials`)** — modelo "só o ícone": ícone verde
  (`--verde: #2fb39a`) à esquerda, título e frase à direita, sem quadro nenhum, e
  **duas colunas no celular** (antes virava coluna única). O ícone sai de
  `iconeDeDiferencial()`, que escolhe **por palavra do título**, nunca por lista
  fixa: são 34 títulos no `data.js` e o dono inventa outros, então título novo
  cai numa estrela e nada quebra.
- **Resumo comercial (`fact-grid`)** — modelo "preço em destaque": no celular a
  grade vira uma coluna, o quadro do preço (`.fact-card.destaque`, marcado no
  `app.js`) sobe para o topo (`order: -1`) num bloco `--brand-soft` com o valor
  grande, e Etapa e Registro viram linhas rótulo→valor.
- **Unidades e valores (`unit-group-header`)** — modelo "uma linha só": no
  celular o cabeçalho deixa de ser a faixa colorida e vira cartão branco, as
  etiquetas de metragem viram texto miúdo separado por "·", o "a partir de" fica
  à direita e o "Ver unidades" escrito dá lugar só à setinha. Cabem cinco
  tipologias numa tela, contra uma e meia.

**O `nowrap` das medidas quase estragou tudo (v249).** Para "1 box simples" não
quebrar no meio, cada medida ficou `white-space: nowrap` — mas o separador "·"
mora dentro do próprio span, então **não sobrava nenhum ponto de quebra na
linha**: ela virava uma palavra só, estourava a caixa e o texto passava por cima
do preço no celular. O conserto é deixar só o separador fora do nowrap
(`span + span::before { white-space: normal }`).

**Cuidado: há dois `@media (max-width: 720px)` no `styles.css`.** O segundo (o
que vem depois de `.unit-result-foot`) é o que manda nas regras repetidas — foi
ele que continuou empilhando o cabeçalho depois da primeira tentativa.

## Fotos

As fotos ficam em **webp** (`assets/`), que é bem mais leve no 4G do corretor na
rua. Duas exceções, de propósito:

- `assets/preview/*.jpg` continua **JPEG** — é a imagem que o robô de prévia do
  WhatsApp e do Facebook lê, e ele não trata webp de forma confiável.
- Toda foto que **sai** do site para o cliente (compartilhar, "Baixar") é
  reconvertida em JPEG na hora, pelo `comoJpeg()`. O WhatsApp trata webp como
  **figurinha**: a foto do empreendimento chegaria como sticker.

## As duas visões do portfólio

> **REGRA ANTIGA — substituída por "Sem o alternador Prédios/Unidades
> (v405)":** o alternador saiu a pedido do dono; a vitrine é sempre por prédio.

O cliente pergunta em apartamento; a vitrine responde em prédio. Por isso o
corretor tem um alternador **Prédios / Unidades** na barra de resultados:

- **Prédios** — a vitrine de sempre. Com filtro de unidade ligado, o cartão diz
  quantas unidades combinam e o "a partir de" passa a ser o menor preço
  **entre elas**, não do prédio inteiro.
- **Unidades** — os apartamentos de vários empreendimentos numa lista só.

Os filtros de dormitórios, faixa de valor e busca são conferidos **na mesma
unidade**: antes bastava existir alguma de 2 dormitórios e alguma na faixa de
preço, ainda que fossem unidades diferentes.

No link do cliente a visão é sempre a de empreendimentos, do jeito que ele
recebeu.

## Tipologias iguais viram um quadro só (v213)

Quando dois grupos do `data.js` têm **o mesmo tipo, a mesma metragem, a mesma
garagem e a mesma observação**, a vitrine mostra **um quadro só**, com o "a
partir de" sendo o menor preço entre todas as unidades dos dois. É o caso do
**Evolutti**, onde a coluna do final 3 e a do final 4 são grupos separados mas o
mesmo produto: o cliente via "2 dormitórios (1 suíte)" duas vezes seguidas, com
preços diferentes, como se fossem apartamentos distintos.

A junção é **só na hora de mostrar** (`blocosDeTipologia`, no `app.js`), e vale
para a vitrine e para o PDF. O `data.js` continua com os grupos separados de
propósito: é por eles que o painel confere a garagem de cada coluna, e cada
unidade guarda a sua própria planta e a sua própria área. No quadro que juntou,
as unidades saem em ordem de número (503, 504, 603, 604…) em vez de uma coluna
inteira depois da outra.

> **REGRA ANTIGA — substituída por "Os quadros saem do mais barato para o mais
> caro (v321)".** Desde a v321 quem manda é **o valor**, e o número do
> apartamento só desempata. Leia o parágrafo abaixo como história.

**Os quadros também saem em ordem, não na ordem do cadastro (v261).** Antes
eles seguiam a ordem dos grupos no `data.js` — a ordem em que o dono cadastrou,
não a que o cliente espera ler. No Renaissance isso fazia a Casa Suspensa de
3 suítes superiores (1301, 1302) aparecer logo depois da de 3 suítes frente
(401, 402), porque são os dois primeiros grupos do cadastro. Os quadros passaram
a sair pelo **menor número de apartamento** de cada um, crescente, e só quando
empatar decidia o **menor valor**.

**O sufixo diz de qual final é a tipologia (v213).** O campo `sufixo` do grupo
aparece ao lado do nome, em letra mais leve: "Sala comercial · final 01".
No **Premium Office** havia cinco "Sala comercial" seguidas e só pela metragem
não se sabia de qual coluna do prédio cada uma era; lá o segundo pavimento
também é anunciado ("Salas comerciais · 2º pavimento"). O sufixo entra na
assinatura da junção — duas tipologias com sufixos diferentes nunca se juntam.

## O quadro de unidades é uma gaveta

Cada tipologia (e, no loteamento, cada quadra) é um `<details>` que abre ao
toque. O Renaissance tem sete tipologias e 49 apartamentos: numa lista só, achar
o que o cliente pediu era rolar sem fim. Fechadas, as tipologias cabem numa
tela — 51% menos rolagem no Renaissance, 74% no loteamento.

O cabeçalho mostra a tipologia, as áreas e **a partir de quanto** — nunca
quantas unidades há, que a v107 tirou do site de propósito.

Já abre aberta quando há **uma tipologia só** (não há o que escolher) ou no
**link do cliente** (ele recebeu unidades escolhidas, não um catálogo). Link de
unidade (`?u=`) e unidade aberta pela lista abrem a gaveta certa antes de rolar
até ela — sem isso a linha não tem posição na tela. O PDF sai sempre completo:
a folha é montada à parte, fora do quadro.

## O corretor dentro do link

Os dados de "Meu contato" ficam no aparelho do corretor; a página que o cliente
abre é a mesma, rodando no aparelho **dele**, que não sabe quem enviou. Então
nome, WhatsApp e CRECI viajam no próprio endereço (`c=`, `w=`, `cr=`) e viram o
botão verde **"Falar com…"** fixo na página do cliente. Sem `w=` no link, o
botão não aparece.

## Movimento do portfólio

O site **anota sozinho e não mostra nada**: cada empreendimento aberto, imóvel
enviado ao cliente e PDF gerado soma na chave `senger-uso` do aparelho
(`registrar()`, no `app.js`). Quem **mostra** é o painel administrativo, e só
ele — o portfólio é página aberta, e movimento de venda não se expõe. Painel e
site vivem no mesmo endereço, então o painel lê a mesma chave.

A conta é sempre **daquele aparelho**: não há servidor no meio, e o que os
corretores fazem fica no celular de cada um.

## Metragens no site

Sempre **truncadas**, nunca arredondadas para cima: 99,6188 m² vira "99 m²", e
73,665 m² vira "73 m²". O site nunca anuncia área maior que a real.

## Antes de publicar: nunca passe por cima do painel

O dono publica correções de INCC e de preço pelo próprio painel, direto na
`main`. Uma branch de trabalho aberta antes disso carrega um `data.js` velho, e
um merge desatento devolve a tabela antiga ao ar — foi o que aconteceu na v197,
que trouxe agosto de volta depois de setembro já publicado, deixando os preços
abaixo do custo.

Então, **em todo merge e em toda publicação**, antes de mandar para a `main`:

1. `git fetch origin main` e comparar o `data.js` do trabalho com o da `main`:
   `git diff origin/main -- data.js`.
2. Se aparecer diferença em `META` (mês da tabela, INCC, histórico) ou em
   `preco` sem que a tarefa fosse mexer nisso, **a versão certa é a da `main`** —
   é publicação do dono. Traga a dela (`git checkout origin/main -- data.js`) e
   refaça só o que a tarefa pedia.
3. Depois do merge, conferir de novo no que ficou na `main`: mês da tabela,
   valor do INCC, tamanho do `historicoIncc` e um preço conhecido.
4. Resolver conflito com `--ours`/`--theirs` sem olhar é proibido; sempre
   `grep -c "<<<<<<<" ` nos arquivos tocados e ler o `data.js` resultante.

Custo e preço vivem separados: o custo corrigido pelo INCC continua no cofre
mesmo quando o preço volta atrás, e é isso que faz a margem aparecer negativa.
Margem negativa depois de uma publicação é sinal de tabela errada no ar, não de
custo errado.

## O painel diz a própria versão (v227)

O número no alto do painel vinha do `index.html` lido pela API — ou seja, **do
site**, não da página aberta. Uma cópia velha guardada pelo navegador se
anunciava como nova, e o dono passou horas mexendo numa tela antiga achando que
o sistema não obedecia ("apaguei três vezes e não apaga").

Agora `admin/index.html` traz **`VERSAO_PAINEL`**, que é o que aparece no
cabeçalho e no rodapé. Quando o site está numa versão maior que a da página,
uma faixa amarela avisa e oferece **Atualizar agora** (recarrega com
`?atualizar=<hora>`, que obriga o navegador a buscar a página nova).

**O botão confere o site antes de recarregar (v235).** A faixa lê o repositório
pela API, que muda na hora; a página vem do GitHub Pages, que leva 1 a 2 minutos
para subir. Nesse intervalo o dono clicava, a mesma página voltava e a faixa
reaparecia — *"clico em atualizar e nada acontece"*. Agora o botão busca a
própria página no site (`?conferir=<hora>`, `no-store`), lê o `VERSAO_PAINEL`
dela e só recarrega quando a nova chegou; enquanto não chegou, a faixa diz que o
site ainda está publicando e para esperar.

**Ao publicar qualquer mudança no painel, suba o `VERSAO_PAINEL` junto com o
`?v=` do `index.html` e o `CACHE` do `sw.js`.** Se esquecer, a faixa passa a
acusar desatualizado sem motivo.

## Painel administrativo

- A senha é comparada por hash SHA-256; o token do GitHub fica no `localStorage`
  do aparelho.
- As alterações ficam pendentes (`estado.ops`) e só vão para o `data.js` quando
  o dono clica em "Publicar no site". Arquivos novos são enviados ao GitHub primeiro e o `data.js` só passa a apontar para eles depois do upload.
- A gravação é **edição textual** do `data.js`, não regravação do objeto, para
  preservar comentários e formatação. Ver `aplicarStatus`.
- Ao publicar pelo painel, a versão do cache (`?v=` no `index.html` e o `CACHE`
  do `sw.js`) sobe sozinha — ele lê o número atual e soma 1. Alteração feita
  direto no repositório precisa subir o número à mão, antes do merge.
- Cada empreendimento tem abas Disponíveis / Vendidos / Alugados / Todos, que
  filtram unidades e box juntos.
- **Em Estoque / Unidades, "Todos os empreendimentos" mostra todos (v247).**
  Antes ele escondia os dez e deixava na tela só a frase "toque em um
  empreendimento acima" — sem nada acima para tocar: a tela ficava vazia e sem
  serventia. Agora "Todos" lista os dez fechados e o dono abre o que quiser;
  escolher um no seletor continua mostrando só ele, já aberto.
- O cartão mostra o estoque por tipologia. O rótulo vem de `estoque` (na
  unidade ou no grupo) e cai para `grupo.tipo` quando não há — é assim que as
  Casas Suspensas do Renaissance contam junto com o andar delas.
- `vagasPorTipologia` liga cada rótulo de estoque aos box que a unidade leva, e
  o painel confere se a garagem fecha. **A conta é em box, não em vagas**: um
  box duplo tem as duas vagas uma atrás da outra e vai inteiro para um
  apartamento só — nunca se reparte entre dois. Somar vagas soltas dá um número
  que parece fechar sem fechar.
- A aba dos box mostra, quando há, o que **falta preencher no cadastro**: box
  vendido sem a unidade que o levou, unidade vendida sem box vinculado, box sem
  área. É por aí que se vê o que ainda precisa de planta ou tabela.
- A troca vale **dos dois lados**, decisão do dono: faltando box duplo, dois
  simples fazem o lugar dele; faltando box simples, um duplo faz o lugar dele
  (passa uma vaga, mas o apartamento sai com garagem). **Só falta garagem quando
  acaba o box** — box duplo sobrando nunca é falta.

## Testar o painel

> **REGRA ANTIGA — substituída por "Validação e testes", em REGRAS ATUAIS.**
> Desde a v301 há, sim, duas suítes: `node tools/validar.js` e
> `node tools/testar-navegador.js`. O parágrafo abaixo descreve o arranjo
> manual que elas automatizaram — continua útil para entender como o painel é
> exercitado sem token de verdade.

Não havia suíte de testes. Para exercitar o painel sem token de verdade, carregue
`admin/index.html` no Chromium (Playwright) interceptando `https://api.github.com/**`
e devolvendo os arquivos locais em base64, com
`sessionStorage["senger-admin-ok"]="1"` e um token qualquer no `localStorage`.

Vale sempre conferir duas coisas: que a rotina de publicação altera o item certo
sem tocar nos vizinhos, e que o site público continua sem mostrar o que é só do
painel.

### Financeiro interno (v173)
- Em Correção pelo INCC, custos e margens desejadas são dados privados do painel e não entram no `data.js`/site público.
- O usuário edita custo e margem extra desejada por item; antes de gravar, o painel mostra **Alterações não salvas** e alerta ao fechar a aba.
- **Não existe mais o botão "Salvar custos e margens" (v260).** Ele e o "Publicar
  no site" faziam quase a mesma coisa — o dono chamou isso de dobrar trabalho à
  toa. Agora só **Publicar no site**: ele grava o custo e a margem digitados e,
  se a venda desejada mudou, publica o preço novo também. Antes o botão ficava
  desabilitado quando só havia custo editado (sem preço novo na fila), o que
  obrigava usar o "Salvar" — agora ele acende também quando há alteração
  financeira sem preço pendente. Publicar sem nenhum preço na fila **não sobe
  versão no site**: só guarda o financeiro, para não gastar um número de versão
  à toa.
- `Margem extra atual = preço de venda atual - custo`; `Venda desejada = custo + margem extra desejada`.
- **Margem desejada e venda desejada são os dois editáveis (v192)** e conversam entre si: digitar a venda calcula a margem (`venda − custo`), digitar a margem calcula a venda. O que fica guardado é sempre a **margem** — backup e cofre não mudam de formato. Venda abaixo do custo grava margem negativa, de propósito; sem custo lançado, o painel avisa em vez de adivinhar.
- **A correção aparece no painel na hora (v224).** Antes, "Aplicar correção" só
  anotava: preços e custos continuavam os antigos na tela até publicar, e o dono
  reclamou com razão — *"tem que corrigir no sistema primeiro"*. Agora, ao
  aplicar, o painel já mostra tudo corrigido: os preços a partir de um retrato
  do que veio do arquivo (`precosOriginais`) e os custos e margens a partir de
  um retrato do que estava guardado (`financeiroAntesDaPrevia`). **Descartar
  desfaz os dois lados.** Publicar continua sendo o único passo que mexe no
  site — e, como a prévia já corrigiu custo e margem, o publicar não corrige de
  novo: ele só grava.
- **A correção do INCC também corrige os custos (v195).** O custo sai da tabela do mês; ao publicar a correção, o painel multiplica `custos` e `margensDesejadas` pela mesma variação, grava no aparelho e manda para o cofre. O aviso diz quantos foram corrigidos. Sem isso a margem apareceria maior sem ninguém ter ganhado nada.
- **Novo INCC e variação são os dois editáveis (v193)** e conversam: informar o novo índice calcula a variação sobre `META.incc.valor`, e informar a variação calcula o novo índice (`anterior × (1 + pct/100)`, arredondado ao centavo). Apagar a variação limpa o novo índice.
- Backups financeiros v2 levam `custos` e `margensDesejadas`; backups/custos legados v171 continuam importáveis.


### INCC e histórico (v173)

> **REGRA ANTIGA — substituída por "Dinheiro: custo, preço e arredondamento",
> em REGRAS ATUAIS.** Os dois itens abaixo descrevem o arredondamento incidindo
> sobre o CUSTO. Desde a v301 é o contrário: **custo sempre exato, e o
> arredondamento vale só para o preço de venda.** Não reviva o comportamento
> antigo.

- **O arredondamento voltou, e o padrão é o R$ 100 mais próximo (v254).** O dono
  pediu de volta ("quero de volta aquele negócio de arredondar para os 100,00
  mais próximo"): o seletor, escondido na v225, reaparece na tela do INCC com
  cinco opções — R$ 100 / R$ 1.000, mais próximo ou para cima, e o valor exato.
  Ele arredonda o **custo e a margem** corrigidos (`arredondarValor`), nunca o
  preço do site: com os dois em valor redondo, a venda desejada também sai
  redonda. **O perigo da v207 não se repete aqui**, porque ali o arredondado era
  o preço enquanto o custo seguia exato — agora a margem é calculada em cima do
  custo já arredondado. A pré-visualização mostra o custo novo já arredondado e
  o resumo diz qual arredondamento está valendo.
- **O arredondamento era sempre para cima (v207, valia para preço)**, em R$ 100 (o padrão) ou R$ 1.000.
  Arredondar para o "mais próximo" jogava o preço para baixo do valor corrigido —
  o custo sobe pelo INCC sem arredondar, então 43 unidades ficaram de R$ 5 a R$ 30
  **abaixo do custo** depois da correção de setembro, e a margem apareceu
  negativa. A correção do mês nunca pode diminuir a margem.
- O painel lembra a escolha do aparelho: antes voltava sozinho para R$ 1.000 a
  cada abertura, mesmo depois do dono ter escolhido outro (v199).
- O campo de novo INCC usa formatação monetária brasileira com duas casas decimais.
- A variação mensal é calculada automaticamente e o painel mostra também a variação anterior.
- A data da tabela usa input de data real; ao publicar, grava dd/mm/aaaa.
- META.historicoIncc guarda mês, data, valor e variação de cada correção publicada.
- A tela de Preços e margem não tem rolagem horizontal: no computador é uma grade de sete colunas em qualquer largura, e abaixo de 760 px um cartão por item.
