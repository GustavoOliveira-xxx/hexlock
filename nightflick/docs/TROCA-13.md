# Troca 13 por 13

Gerado por `node src/build/troca13.mjs`. Contagem antes: 92 regulares + 8 secretas = 100. Contagem agora: 92 + 8 = 100.
Cada personagem nova ficou no mesmo ID, na mesma coleção e com a mesma forma de obtenção. Quem já tinha a antiga abre o jogo com a nova.

Revisão artística posterior: `REVISAO-13.md`.
Imagens: `trocas/troca-13-referencias.jpg` (modelo integrado ao lado da referência) e `trocas/corrida-ace-bubblerob.jpg`.

| ID | Saiu | Entrou | Coleção | Obtenção | Situação |
|---|---|---|---|---|---|
| 1 | Crimson | Space Entity | Iris Cinema | MorphPop | integrada, aguarda aprovação |
| 7 | Polygon | Block Man Hard | Circuit | MorphPop | integrada, aguarda aprovação |
| 2 | Astral | Plan Y | Iris Cinema | MorphPop | integrada, aguarda aprovação |
| 18 | Kitsune | Martian Guy | Blades | MorphPop | integrada, aguarda aprovação |
| 17 | Imperial Dragon | Bigdino | Blades | MorphPop | integrada, aguarda aprovação |
| 42 | Frost | Pure Fire | Patchwork | MorphPop | integrada, aguarda aprovação |
| 51 | Anubis | Rover Rider | Old Lands | MorphPop | integrada, aguarda aprovação |
| 53 | Obsidian | Alien Virus | Old Lands | MorphPop | integrada, aguarda aprovação |
| 55 | Ace of Clubs | Bubblerob | Stage | MorphPop | integrada, aguarda aprovação |
| 63 | The Count | Tough Bat | Midnight | Campanha 7-06 | integrada, aguarda aprovação |
| 70 | Blacksmith | Keymaster | Elements | Campanha 2-06 | integrada, aguarda aprovação |
| 77 | Frosting | Cannonball | Metamorphoses I | MorphPop | integrada, aguarda aprovação |
| 66 | Moth | Soundmaster | Bestiary | Campanha 3-06 | integrada, aguarda aprovação |

## O que é próprio de cada uma

| Skin | Corrida | Golpe final | Final Cut |
|---|---|---|---|
| Space Entity | Stellar Glide: levita de corpo quase reto, pernas juntas para trás, uma mão abre caminho e a outra fecha a órbita | Zero Gravity | Please Hold the Handrail |
| Block Man Hard | Knuckle Gallop: corre apoiado nos punhos: os dois braços batem no chão e as pernas passam por baixo | Knuckle Sandwich | Best of One |
| Plan Y | Orbit Drift: levita inclinado, sobe e desce devagar, punhos pesados atrasam o corpo | Plan Z | Plans A to X |
| Martian Guy | Rubber Leg Skip: pernas de borracha, quadril solto, a cabeça comprida chega sempre atrasada | Elastic Limit | Take Me to Your Leader |
| Bigdino | Tail Whip Trot: passada pesada com o quadril jogando a cauda de um lado para o outro | Hatchling | Green Belt |
| Pure Fire | Root March: finca e arranca os pés do chão como raiz, galhos balançando com atraso | Golden Brown | Root of the Problem |
| Rover Rider | Thruster Flight: decola, deita o corpo no jato e corrige o rumo no ar com braços e pernas | Landing Zone | Return to Orbit |
| Alien Virus | Liquid Lunge: passadas longas e elásticas, o corpo estica e assenta, a cabeça corta o ar | Handle With Goo | Mind the Puddle |
| Bubblerob | Cartwheel Shuffle: estrela herdada do Ace of Clubs, sem mudança de movimento | Pop Quiz | Delicate Cycle |
| Tough Bat | Siege Charge: ombro na frente, passo que racha o chão e a marreta balançando atrás | Right on the Nail | High Striker |
| Keymaster | Clockwork Scurry: passinho de corda em degraus, corpo balança de lado e a chave gira no topo | Locked Out | The Claw |
| Cannonball | Wrecking Roll: dois trancos, recolhe braços e pernas e vira bola | Steamroller | Equal and Opposite |
| Soundmaster | Bass Skate: patina no compasso: dois deslizes longos e uma batida, sempre no tempo | Front Row Seat | Karaoke Night |

## Lista de conferência por estado

Número: semelhança de movimento com a skin mais parecida do catálogo (distância medida nos ossos; zero seria cópia). "sim" em arquivos quer dizer que o arquivo existe na página montada.

| Skin | idle | enter | power | prank | win | brake | fin | corrida | completo | leve | token | golpe |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Space Entity | 0.23 | 0.343 | 0.214 | 0.26 | 0.327 | 0.343 | 0.355 | própria | sim | sim | sim | próprio corpo |
| Block Man Hard | 0.304 | 0.4 | 0.358 | 0.344 | 0.365 | 0.314 | 0.327 | própria | sim | sim | sim | sim |
| Plan Y | 0.201 | 0.334 | 0.394 | 0.27 | 0.392 | 0.279 | 0.271 | própria | sim | sim | sim | sim |
| Martian Guy | 0.153 | 0.302 | 0.18 | 0.177 | 0.284 | 0.197 | 0.175 | própria | sim | sim | sim | sim |
| Bigdino | 0.147 | 0.413 | 0.207 | 0.444 | 0.246 | 0.156 | 0.155 | própria | sim | sim | sim | sim |
| Pure Fire | 0.21 | 0.333 | 0.23 | 0.261 | 0.311 | 0.183 | 0.188 | própria | sim | sim | sim | sim |
| Rover Rider | 0.202 | 0.302 | 0.223 | 0.242 | 0.373 | 0.279 | 0.955 | própria | sim | sim | sim | próprio corpo |
| Alien Virus | 0.189 | 0.305 | 0.265 | 0.249 | 0.261 | 0.233 | 0.202 | própria | sim | sim | sim | sim |
| Bubblerob | 0.158 | 0.463 | 0.203 | 0.185 | 0.444 | 0.374 | 0.204 | própria | sim | sim | sim | próprio corpo |
| Tough Bat | 0.184 | 0.278 | 0.259 | 0.218 | 0.246 | 0.156 | 0.205 | própria | sim | sim | sim | sim |
| Keymaster | 0.147 | 0.248 | 0.207 | 0.214 | 0.442 | 0.163 | 0.155 | própria | sim | sim | sim | sim |
| Cannonball | 0.258 | 0.681 | 0.396 | 0.375 | 0.402 | 0.291 | 0.573 | própria | sim | sim | sim | próprio corpo |
| Soundmaster | 0.174 | 0.365 | 0.215 | 0.233 | 0.234 | 0.223 | 0.232 | própria | sim | sim | sim | próprio corpo |

## Defeitos achados e corrigidos

| Onde | Defeito | Correção |
|---|---|---|
| Gong Knight e Star Paladin | escudo solto do braço e mão virada | alça com osso próprio, punho fechado em volta dela, conferido de costas em espera, entrada, poder e brincadeira |
| Keymaster | travava ao animar: garra com uma junta só | motor aceita dedo de uma ou duas juntas |
| Cannonball | braços e mãos para fora da bola na rolagem | braços recolhem ao enrolar e voltam na parada |
| Bubblerob | freada pousava de cabeça para baixo | freada, pernas e ritmo do Ace restaurados |
| Plan Y e Soundmaster | pose de base parecida demais com a de outras | poses refeitas |
| Plan Y, Martian Guy e Keymaster | Final Cut terminava de costas | comemoração sem reinício, termina de frente |
| Block Man Hard | inimigo flutuava no fim da cena | pousa no chão |
| Martian Guy | borda do disco voador cobria a nave | borda refeita |

## Limites

Medido em computador sem placa de vídeo. Não foi testado em iPhone de verdade.
