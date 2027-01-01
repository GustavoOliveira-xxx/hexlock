# Auditoria das 94 skins

Gerada por `node src/build/auditoria.mjs` a partir das medições. IDs 0 a 93, sem repetição de ID nem de endereço.

Além dos números, todas foram vistas em cinco vistas (`fichas/detalhes-*.jpg`) e em nove estados (`fichas/estados-*.jpg`), abriram na ficha, venceram a fase 1-01 equipadas e rodaram a finalização e a cena final até o fim.

- **Modelo:** arquivo completo / versão leve do tabuleiro.
- **Inválidos:** posições sem valor durante as animações.
- **Pé:** quanto a referência do pé desce abaixo do piso, em unidades (a altura de um boneco é perto de 2,5).
- **Item no corpo:** maior contato do item com o volume aproximado do corpo.
- **Punho:** maior dobra em um quadro. Acima de 115° é forte, e nesses casos dura menos de 0,1 s.

| ID | Skin | Coleção | Modelo | Token | Inválidos | Pé | Item no corpo | Punho | Observação |
|---:|---|---|---|---|---:|---:|---:|---:|---|
| 0 | Emerald | Iris Cinema | 543 / 182 KB | sim | 0 | 0 | 0 | 90° | Sem observação. |
| 1 | Crimson | Iris Cinema | 813 / 495 KB | sim | 0 | 0 | 0.003 | 87° | Sem observação. |
| 2 | Astral | Iris Cinema | 458 / 224 KB | sim | 0 | 0 | 0 | 82° | Sem observação. |
| 3 | Vintage | Iris Cinema | 398 / 182 KB | sim | 0 | 0 | 0 | 85° | Sem observação. |
| 4 | Puppet | Iris Cinema | 411 / 186 KB | sim | 0 | 0 | 0.003 | 92° | Sem observação. |
| 5 | Asphalt | Circuit | 449 / 175 KB | sim | 0 | 0 | 0 | 89° | Sem observação. |
| 6 | Overclock | Circuit | 289 / 172 KB | sim | 0 | 0 | 0.06 | 85° | Sem observação. |
| 7 | Polygon | Circuit | 354 / 374 KB | sim | 0 | 0 | 0 | 97° | Sem observação. |
| 8 | Cyber Pharaoh | Circuit | 587 / 224 KB | sim | 0 | 0 | 0.001 | 85° | Sem observação. |
| 9 | Arcade | Circuit | 323 / 170 KB | sim | 0 | 0 | 0 | 90° | Sem observação. |
| 10 | Abyssal | Deep Sea | 465 / 206 KB | sim | 0 | 0 | 0 | 82° | Na entrada, encolhida, os braços cruzam a cabeça por um instante. |
| 11 | Kraken | Deep Sea | 412 / 197 KB | sim | 0 | 0 | 0 | 84° | Na entrada, achatado no chão, os braços tocam o corpo por um instante. |
| 12 | Corsair | Deep Sea | 536 / 207 KB | sim | 0 | -0.002 | 0 | 89° | Sem observação. |
| 13 | Coral | Deep Sea | 478 / 213 KB | sim | 0 | 0 | 0 | 84° | Sem observação. |
| 14 | Tsunami | Deep Sea | 448 / 210 KB | sim | 0 | 0 | 0 | 82° | Sem observação. |
| 15 | Ronin | Blades | 662 / 215 KB | sim | 0 | 0 | 0 | 170° | Sem observação. |
| 16 | Shogun | Blades | 568 / 220 KB | sim | 0 | 0 | 0.018 | 87° | Sem observação. |
| 17 | Imperial Dragon | Blades | 529 / 203 KB | sim | 0 | 0 | 0 | 94° | Sem observação. |
| 18 | Kitsune | Blades | 568 / 222 KB | sim | 0 | -0.04 | 0 | 84° | Sem observação. |
| 19 | Tempest | Blades | 431 / 206 KB | sim | 0 | 0 | 0.001 | 83° | Sem observação. |
| 20 | Eclipse | Cosmos | 350 / 201 KB | sim | 0 | 0 | 0 | 83° | Sem observação. |
| 21 | Solaris | Cosmos | 524 / 246 KB | sim | 0 | 0 | 0.009 | 84° | Sem observação. |
| 22 | Astronaut | Cosmos | 454 / 188 KB | sim | 0 | 0 | 0 | 84° | Sem observação. |
| 23 | Singularity | Cosmos | 309 / 173 KB | sim | 0 | 0 | 0 | 82° | Sem observação. |
| 24 | Comet | Cosmos | 350 / 191 KB | sim | 0 | -0.002 | 0.036 | 146° | Na freada a mão com o item encosta de leve no tronco. |
| 25 | Basalt | Relics | 310 / 329 KB | sim | 0 | 0 | 0.038 | 93° | Sem observação. |
| 26 | Cobalt | Relics | 449 / 172 KB | sim | 0 | 0 | 0 | 83° | Sem observação. |
| 27 | Clockwork | Relics | 443 / 189 KB | sim | 0 | 0 | 0 | 138° | Sem observação. |
| 28 | Monarch | Relics | 535 / 201 KB | sim | 0 | 0 | 0 | 67° | Sem observação. |
| 29 | Divinity | Relics | 653 / 334 KB | sim | 0 | 0 | 0 | 80° | Na vitória o cetro passa rente à cabeça por um instante. |
| 30 | Poppy | Greenhouse | 634 / 305 KB | sim | 0 | 0 | 0 | 88° | Sem observação. |
| 31 | Carnivora | Greenhouse | 623 / 273 KB | sim | 0 | 0 | 0.012 | 88° | Sem observação. |
| 32 | Mycelium | Greenhouse | 382 / 214 KB | sim | 0 | -0.04 | 0 | 80° | Sem observação. |
| 33 | Drought | Greenhouse | 499 / 203 KB | sim | 0 | 0 | 0 | 86° | Sem observação. |
| 34 | Toxic | Greenhouse | 426 / 178 KB | sim | 0 | -0.04 | 0 | 107° | Sem observação. |
| 35 | Tuner | Frequency | 349 / 171 KB | sim | 0 | 0 | 0 | 85° | Sem observação. |
| 36 | Disco | Frequency | 385 / 196 KB | sim | 0 | 0 | 0 | 86° | Sem observação. |
| 37 | New Moon | Frequency | 274 / 194 KB | sim | 0 | 0 | 0 | 84° | Sem observação. |
| 38 | Maestro | Frequency | 415 / 193 KB | sim | 0 | 0 | 0 | 82° | Sem observação. |
| 39 | Squeezebox | Frequency | 399 / 175 KB | sim | 0 | 0 | 0 | 80° | Sem observação. |
| 40 | Cross-Stitch | Patchwork | 485 / 205 KB | sim | 0 | 0 | 0 | 92° | Sem observação. |
| 41 | Harvest | Patchwork | 425 / 182 KB | sim | 0 | 0 | 0.043 | 83° | Sem observação. |
| 42 | Frost | Patchwork | 593 / 202 KB | sim | 0 | 0 | 0 | 104° | Sem observação. |
| 43 | Absolute Zero | Patchwork | 296 / 314 KB | sim | 0 | 0 | 0 | 82° | Sem observação. |
| 44 | Revenant | Patchwork | 454 / 228 KB | sim | 0 | 0 | 0 | 64° | Sem observação. |
| 45 | Inkborn | Atelier | 380 / 202 KB | sim | 0 | -0.04 | 0 | 131° | Sem observação. |
| 46 | Sketch | Atelier | 512 / 181 KB | sim | 0 | 0 | 0.029 | 116° | Sem observação. |
| 47 | Toybox | Atelier | 353 / 178 KB | sim | 0 | 0 | 0.019 | 134° | Sem observação. |
| 48 | Origami | Atelier | 107 / 113 KB | sim | 0 | 0 | 0.003 | 89° | Sem observação. |
| 49 | Pixel | Atelier | 271 / 278 KB | sim | 0 | -0.04 | 0 | 91° | Sem observação. |
| 50 | Wild West | Old Lands | 489 / 187 KB | sim | 0 | 0 | 0 | 84° | Sem observação. |
| 51 | Anubis | Old Lands | 456 / 235 KB | sim | 0 | 0 | 0 | 80° | Sem observação. |
| 52 | Extinction | Old Lands | 606 / 224 KB | sim | 0 | 0 | 0 | 84° | Sem observação. |
| 53 | Obsidian | Old Lands | 200 / 198 KB | sim | 0 | -0.001 | 0.013 | 101° | Sem observação. |
| 54 | Scarab | Old Lands | 453 / 195 KB | sim | 0 | 0 | 0 | 95° | Na vitória o cajado passa rente à cabeça por um instante. |
| 55 | Ace of Clubs | Stage | 397 / 186 KB | sim | 0 | 0 | 0 | 89° | Sem observação. |
| 56 | Opera | Stage | 581 / 248 KB | sim | 0 | 0 | 0 | 142° | Sem observação. |
| 57 | Void | Stage | 464 / 195 KB | sim | 0 | -0.003 | 0 | 81° | Na finalização o cetro passa rente ao quadril por um instante. |
| 58 | Jester | Stage | 425 / 194 KB | sim | 0 | 0 | 0.002 | 81° | Sem observação. |
| 59 | Dice | Stage | 498 / 187 KB | sim | 0 | 0 | 0 | 83° | Sem observação. |
| 60 | Specter | Midnight | 268 / 184 KB | sim | 0 | 0 | 0 | 83° | Sem observação. |
| 61 | Plague | Midnight | 403 / 214 KB | sim | 0 | 0 | 0.007 | 145° | Sem observação. |
| 62 | Gargoyle | Midnight | 361 / 204 KB | sim | 0 | 0 | 0 | 107° | Sem observação. |
| 63 | The Count | Midnight | 420 / 204 KB | sim | 0 | 0 | 0.007 | 77° | Sem observação. |
| 64 | Lightkeeper | Midnight | 540 / 198 KB | sim | 0 | 0 | 0 | 80° | Sem observação. |
| 65 | Lionheart | Bestiary | 663 / 188 KB | sim | 0 | 0 | 0 | 115° | Sem observação. |
| 66 | Moth | Bestiary | 445 / 194 KB | sim | 0 | 0 | 0 | 85° | Sem observação. |
| 67 | Taurus | Bestiary | 442 / 196 KB | sim | 0 | 0 | 0 | 86° | Sem observação. |
| 68 | Phoenix | Bestiary | 764 / 546 KB | sim | 0 | 0 | 0 | 94° | Sem observação. |
| 69 | Serpent | Bestiary | 370 / 190 KB | sim | 0 | 0 | 0 | 95° | Na entrada, ao se erguer, a mão passa pela frente do rosto. |
| 70 | Blacksmith | Elements | 424 / 182 KB | sim | 0 | 0 | 0 | 118° | Sem observação. |
| 71 | Volcano | Elements | 561 / 540 KB | sim | 0 | 0 | 0 | 97° | Sem observação. |
| 72 | Alchemist | Elements | 409 / 194 KB | sim | 0 | 0 | 0 | 101° | Sem observação. |
| 73 | Aurora | Elements | 429 / 255 KB | sim | 0 | 0 | 0 | 84° | Sem observação. |
| 74 | Architect | Elements | 229 / 175 KB | sim | 0 | 0 | 0 | 82° | Sem observação. |
| 75 | Original | The Five | 392 / 183 KB | sim | 0 | 0 | 0 | 172° | Sem observação. |
| 76 | Sharkfin | Metamorphoses I | 430 / 196 KB | sim | 0 | -0.003 | 0.005 | 136° | Sem observação. |
| 77 | Frosting | Metamorphoses I | 494 / 199 KB | sim | 0 | 0 | 0 | 85° | Sem observação. |
| 78 | Stinger | Metamorphoses I | 322 / 174 KB | sim | 0 | -0.008 | 0.024 | 96° | Sem observação. |
| 79 | Stained Glass | Metamorphoses I | 468 / 326 KB | sim | 0 | 0 | 0 | 83° | Sem observação. |
| 80 | Wrecker | Metamorphoses I | 268 / 175 KB | sim | 0 | 0 | 0 | 85° | Sem observação. |
| 81 | Pumpkin | Metamorphoses II | 561 / 270 KB | sim | 0 | 0 | 0.044 | 103° | Na entrada, encolhida, a mão toca a abóbora por um instante. |
| 82 | Reverb | Metamorphoses II | 385 / 189 KB | sim | 0 | -0.018 | 0 | 88° | Sem observação. |
| 83 | Blossom | Metamorphoses II | 796 / 528 KB | sim | 0 | 0 | 0 | 85° | Sem observação. |
| 84 | Ivory | Metamorphoses II | 504 / 232 KB | sim | 0 | 0 | 0 | 110° | Sem observação. |
| 85 | Mirage | Metamorphoses II | 458 / 202 KB | sim | 0 | 0 | 0 | 81° | Sem observação. |
| 86 | Sentinela CK | CK Secret Skins | 790 / 211 KB | sim | 0 | 0 | 0 | 89° | Personagem original do Gustavo, com nome definitivo. |
| 87 | Oracle CK | CK Secret Skins | 751 / 192 KB | sim | 0 | -0.004 | 0 | 74° | O cajado brota do piso ao lado da mão e só depois é segurado. |
| 88 | Bong | CK Secret Skins | 592 / 213 KB | sim | 0 | 0 | 0 | 81° | Na finalização a mão passa rente ao quadril por um instante. |
| 89 | ZolaCK | CK Secret Skins | 507 / 182 KB | sim | 0 | -0.001 | 0 | 83° | Sem observação. |
| 90 | Senhor ConneCK | CK Secret Skins | 761 / 196 KB | sim | 0 | 0 | 0 | 82° | Sem observação. |
| 91 | Kairo | CK Secret Skins | 526 / 243 KB | sim | 0 | 0 | 0 | 77° | Sem observação. |
| 92 | italiCK | CK Secret Skins | 369 / 191 KB | sim | 0 | 0 | 0 | 80° | Sem observação. |
| 93 | Baron CK | CK Secret Skins | 762 / 181 KB | sim | 0 | -0.006 | 0.009 | 88° | Sem observação. |
