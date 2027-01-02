# Troca 13 por 13

Gerado por `node src/build/troca13.mjs`. Contagem antes: 92 regulares + 8 secretas = 100. Contagem agora: 92 + 8 = 100.
Cada personagem nova ficou no mesmo ID, na mesma coleção e com a mesma forma de obtenção. Quem já tinha a antiga abre o jogo com a nova.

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
| Space Entity | Measured Advance: deslize curto e exato, tronco imóvel, a mão da frente já pedindo passagem | Crossed Out | Please Hold the Handrail |
| Block Man Hard | Knuckle Gallop: corre apoiado nos punhos: os dois braços batem no chão e as pernas passam por baixo | Knuckle Sandwich | Best of One |
| Plan Y | Orbit Drift: levita inclinado, sobe e desce devagar, punhos pesados atrasam o corpo | Plan Z | Plans A to X |
| Martian Guy | Rubber Leg Skip: pernas de borracha, quadril solto, a cabeça comprida chega sempre atrasada | Elastic Limit | Take Me to Your Leader |
| Bigdino | Tail Whip Trot: passada pesada com o quadril jogando a cauda de um lado para o outro | Hatchling | Green Belt |
| Pure Fire | Root March: finca e arranca os pés do chão como raiz, galhos balançando com atraso | Golden Brown | Root of the Problem |
| Rover Rider | Thruster Stride: passo industrial amortecido: pisa, afunda no amortecedor e o reator empurra | Soil Sample | Return to Orbit |
| Alien Virus | Liquid Lunge: passadas longas e elásticas, o corpo estica e assenta, a cabeça corta o ar | Handle With Goo | Mind the Puddle |
| Bubblerob | Cartwheel Shuffle: estrela herdada do Ace of Clubs, sem mudança de movimento | Zip It | Delicate Cycle |
| Tough Bat | Siege Charge: ombro na frente, passo que racha o chão e a marreta balançando atrás | Right on the Nail | High Striker |
| Keymaster | Clockwork Scurry: passinho de corda em degraus, corpo balança de lado e a chave gira no topo | Locked Out | The Claw |
| Cannonball | Wrecking Roll: dois trancos, recolhe braços e pernas e vira bola | Human Cannonball | Equal and Opposite |
| Soundmaster | Bass Skate: patina no compasso: dois deslizes longos e uma batida, sempre no tempo | Mute Button | Karaoke Night |

## Lista de conferência por estado

Número: semelhança de movimento com a skin mais parecida do catálogo (distância medida nos ossos; zero seria cópia). "sim" em arquivos quer dizer que o arquivo existe na página montada.

| Skin | idle | enter | power | prank | win | brake | fin | corrida | completo | leve | token | golpe |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Space Entity | 0.126 | 0.281 | 0.174 | 0.16 | 0.299 | 0.231 | 0.169 | própria | sim | sim | sim | sim |
| Block Man Hard | 0.293 | 0.397 | 0.357 | 0.342 | 0.373 | 0.312 | 0.332 | própria | sim | sim | sim | sim |
| Plan Y | 0.202 | 0.333 | 0.395 | 0.265 | 0.392 | 0.349 | 0.272 | própria | sim | sim | sim | sim |
| Martian Guy | 0.146 | 0.31 | 0.176 | 0.182 | 0.283 | 0.192 | 0.173 | própria | sim | sim | sim | sim |
| Bigdino | 0.145 | 0.421 | 0.207 | 0.43 | 0.249 | 0.151 | 0.157 | própria | sim | sim | sim | sim |
| Pure Fire | 0.21 | 0.336 | 0.233 | 0.266 | 0.313 | 0.182 | 0.188 | própria | sim | sim | sim | sim |
| Rover Rider | 0.137 | 0.31 | 0.177 | 0.226 | 0.296 | 0.147 | 0.165 | própria | sim | sim | sim | sim |
| Alien Virus | 0.192 | 0.304 | 0.263 | 0.252 | 0.261 | 0.229 | 0.208 | própria | sim | sim | sim | sim |
| Bubblerob | 0.126 | 0.463 | 0.174 | 0.16 | 0.444 | 0.369 | 0.169 | própria | sim | sim | sim | sim |
| Tough Bat | 0.137 | 0.279 | 0.256 | 0.222 | 0.249 | 0.147 | 0.189 | própria | sim | sim | sim | sim |
| Keymaster | 0.145 | 0.25 | 0.177 | 0.22 | 0.442 | 0.15 | 0.157 | própria | sim | sim | sim | sim |
| Cannonball | 0.251 | 0.677 | 0.425 | 0.399 | 0.401 | 0.255 | 0.355 | própria | sim | sim | sim | sim |
| Soundmaster | 0.174 | 0.364 | 0.215 | 0.233 | 0.234 | 0.226 | 0.179 | própria | sim | sim | sim | sim |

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
