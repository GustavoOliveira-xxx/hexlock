# Auditoria das 101 skins

Gerada por `node src/build/auditoria.mjs` a partir das medições. IDs 0 a 99, sem repetição de ID nem de endereço.

Além dos números, todas foram vistas em cinco vistas (`fichas/detalhes-*.jpg`) e em nove estados (`fichas/estados-*.jpg`), abriram na ficha, venceram a fase 1-01 equipadas e rodaram a finalização e a cena final até o fim.

- **Modelo:** arquivo completo / versão leve do tabuleiro.
- **Inválidos:** posições sem valor durante as animações.
- **Pé:** quanto a referência do pé desce abaixo do piso, em unidades (a altura de um boneco é perto de 2,5).
- **Item no corpo:** maior contato do item com o volume aproximado do corpo.
- **Punho:** maior dobra em um quadro. Acima de 115° é forte, e nesses casos dura menos de 0,1 s.

| ID | Skin | Coleção | Modelo | Token | Inválidos | Pé | Item no corpo | Punho | Observação |
|---:|---|---|---|---|---:|---:|---:|---:|---|
| 0 | Emerald | Iris Cinema | 543 / 182 KB | sim | 0 | 0 | 0 | 90° | Sem observação. |
| 1 | Space Entity | Iris Cinema | 613 / 179 KB | sim | 0 | 0 | 0 | 79° | Sem observação. |
| 2 | Plan Y | Iris Cinema | 418 / 201 KB | sim | 0 | 0 | 0 | 84° | Sem observação. |
| 3 | Vintage | Iris Cinema | 398 / 182 KB | sim | 0 | 0 | 0 | 85° | Sem observação. |
| 4 | Puppet | Iris Cinema | 411 / 186 KB | sim | 0 | 0 | 0.003 | 92° | Sem observação. |
| 5 | Asphalt | Circuit | 449 / 175 KB | sim | 0 | 0 | 0 | 89° | Sem observação. |
| 6 | Overclock | Circuit | 289 / 172 KB | sim | 0 | 0 | 0.06 | 85° | Sem observação. |
| 7 | Block Man Hard | Circuit | 426 / 430 KB | sim | 0 | 0 | 0 | 77° | Sem observação. |
| 8 | Dark Bug | Circuit | 327 / 178 KB | sim | 0 | 0 | 0 | 114° | Sem observação. |
| 9 | Gumball | Circuit | 432 / 179 KB | sim | 0 | 0 | 0 | 85° | Sem observação. |
| 10 | Fears Dream | Deep Sea | 464 / 191 KB | sim | 0 | 0 | 0 | 83° | Na entrada, encolhida, os braços cruzam a cabeça por um instante. |
| 11 | Abyss Diver | Deep Sea | 467 / 181 KB | sim | 0 | 0 | 0 | 84° | Sem observação. |
| 12 | Gondolier | Deep Sea | 533 / 213 KB | sim | 0 | 0 | 0 | 84° | Sem observação. |
| 13 | Shy Ghost | Deep Sea | 231 / 181 KB | sim | 0 | 0 | 0 | 75° | Sem observação. |
| 14 | Lake Wizard | Deep Sea | 426 / 186 KB | sim | 0 | -0.023 | 0 | 90° | Sem observação. |
| 15 | Ronin | Blades | 662 / 215 KB | sim | 0 | 0 | 0 | 170° | Sem observação. |
| 16 | Shogun | Blades | 568 / 220 KB | sim | 0 | 0 | 0.018 | 87° | Sem observação. |
| 17 | Bigdino | Blades | 478 / 184 KB | sim | 0 | 0 | 0 | 85° | Sem observação. |
| 18 | Martian Guy | Blades | 236 / 179 KB | sim | 0 | 0 | 0 | 88° | Sem observação. |
| 19 | Nimbus | Blades | 381 / 185 KB | sim | 0 | 0 | 0 | 84° | Sem observação. |
| 20 | Vesper | Cosmos | 386 / 202 KB | sim | 0 | -0.001 | 0 | 82° | Sem observação. |
| 21 | Orrery | Cosmos | 378 / 181 KB | sim | 0 | 0 | 0 | 85° | Sem observação. |
| 22 | Astronaut | Cosmos | 454 / 188 KB | sim | 0 | 0 | 0 | 84° | Sem observação. |
| 23 | Master Plan Z | Cosmos | 608 / 200 KB | sim | 0 | 0 | 0 | 84° | Sem observação. |
| 24 | Energy Keeper | Cosmos | 546 / 180 KB | sim | 0 | 0 | 0 | 83° | Sem observação. |
| 25 | Rock Bro | Relics | 472 / 183 KB | sim | 0 | 0 | 0 | 84° | Sem observação. |
| 26 | Droid Watcher | Relics | 366 / 173 KB | sim | 0 | 0 | 0 | 83° | Sem observação. |
| 27 | Brass Knight | Relics | 416 / 177 KB | sim | 0 | 0 | 0 | 86° | Sem observação. |
| 28 | Monarch | Relics | 535 / 201 KB | sim | 0 | 0 | 0 | 67° | Sem observação. |
| 29 | Rook | Relics | 416 / 199 KB | sim | 0 | 0 | 0 | 83° | Sem observação. |
| 30 | Genius in a Robot | Greenhouse | 513 / 177 KB | sim | 0 | 0 | 0 | 84° | Sem observação. |
| 31 | Terrarium | Greenhouse | 528 / 238 KB | sim | 0 | 0 | 0 | 84° | Sem observação. |
| 32 | Glacier | Greenhouse | 465 / 183 KB | sim | 0 | 0 | 0 | 85° | Sem observação. |
| 33 | Toxic Beast | Greenhouse | 411 / 186 KB | sim | 0 | 0 | 0 | 82° | Sem observação. |
| 34 | Toxic | Greenhouse | 426 / 178 KB | sim | 0 | -0.04 | 0 | 107° | Sem observação. |
| 35 | Shock Impact | Frequency | 252 / 174 KB | sim | 0 | -0.001 | 0 | 85° | Sem observação. |
| 36 | Vinyl | Frequency | 491 / 181 KB | sim | 0 | 0 | 0 | 85° | Sem observação. |
| 37 | New Moon | Frequency | 274 / 194 KB | sim | 0 | 0 | 0 | 84° | Sem observação. |
| 38 | Ruby Gladiator | Frequency | 443 / 179 KB | sim | 0 | 0 | 0 | 85° | Sem observação. |
| 39 | Gong Knight | Frequency | 489 / 190 KB | sim | 0 | 0 | 0 | 85° | Sem observação. |
| 40 | Cross-Stitch | Patchwork | 485 / 205 KB | sim | 0 | 0 | 0 | 92° | Sem observação. |
| 41 | Harvest | Patchwork | 425 / 182 KB | sim | 0 | 0 | 0.043 | 83° | Sem observação. |
| 42 | Pure Fire | Patchwork | 500 / 171 KB | sim | 0 | 0 | 0 | 82° | Sem observação. |
| 43 | Absolute Zero | Patchwork | 296 / 314 KB | sim | 0 | 0 | 0 | 82° | Sem observação. |
| 44 | Revenant | Patchwork | 454 / 228 KB | sim | 0 | 0 | 0 | 64° | Sem observação. |
| 45 | Porcelain | Atelier | 454 / 224 KB | sim | 0 | 0 | 0 | 83° | Sem observação. |
| 46 | Sketch | Atelier | 512 / 181 KB | sim | 0 | 0 | 0.029 | 116° | Sem observação. |
| 47 | Toybox | Atelier | 353 / 178 KB | sim | 0 | 0 | 0.019 | 134° | Sem observação. |
| 48 | Origami | Atelier | 107 / 113 KB | sim | 0 | 0 | 0.003 | 89° | Sem observação. |
| 49 | Pixel | Atelier | 271 / 278 KB | sim | 0 | -0.04 | 0 | 91° | Sem observação. |
| 50 | Wild West | Old Lands | 489 / 187 KB | sim | 0 | 0 | 0 | 84° | Sem observação. |
| 51 | Rover Rider | Old Lands | 547 / 181 KB | sim | 0 | 0 | 0 | 84° | Sem observação. |
| 52 | Extinction | Old Lands | 606 / 224 KB | sim | 0 | 0 | 0 | 84° | Sem observação. |
| 53 | Alien Virus | Old Lands | 394 / 173 KB | sim | 0 | 0 | 0 | 89° | Sem observação. |
| 54 | Jade Idol | Old Lands | 437 / 176 KB | sim | 0 | 0 | 0 | 80° | Sem observação. |
| 55 | Bubblerob | Stage | 259 / 175 KB | sim | 0 | 0 | 0 | 84° | Sem observação. |
| 56 | Opera | Stage | 581 / 248 KB | sim | 0 | 0 | 0 | 142° | Sem observação. |
| 57 | Void | Stage | 464 / 195 KB | sim | 0 | -0.003 | 0 | 81° | Na finalização o cetro passa rente ao quadril por um instante. |
| 58 | Jester | Stage | 425 / 194 KB | sim | 0 | 0 | 0.002 | 81° | Sem observação. |
| 59 | Dice | Stage | 498 / 187 KB | sim | 0 | 0 | 0 | 83° | Sem observação. |
| 60 | Specter | Midnight | 268 / 184 KB | sim | 0 | 0 | 0 | 83° | Sem observação. |
| 61 | Plague | Midnight | 403 / 214 KB | sim | 0 | 0 | 0.007 | 145° | Sem observação. |
| 62 | Gargoyle | Midnight | 361 / 204 KB | sim | 0 | 0 | 0 | 107° | Sem observação. |
| 63 | Tough Bat | Midnight | 493 / 189 KB | sim | 0 | 0 | 0.002 | 83° | Sem observação. |
| 64 | Lightkeeper | Midnight | 540 / 198 KB | sim | 0 | 0 | 0 | 80° | Sem observação. |
| 65 | Pangolin | Bestiary | 582 / 316 KB | sim | 0 | 0 | 0 | 104° | Sem observação. |
| 66 | Soundmaster | Bestiary | 544 / 170 KB | sim | 0 | 0 | 0 | 85° | Sem observação. |
| 67 | Taurus | Bestiary | 442 / 196 KB | sim | 0 | 0 | 0 | 86° | Sem observação. |
| 68 | Phoenix | Bestiary | 764 / 546 KB | sim | 0 | 0 | 0 | 94° | Sem observação. |
| 69 | Axolotl | Bestiary | 423 / 201 KB | sim | 0 | 0 | 0 | 82° | Sem observação. |
| 70 | Keymaster | Elements | 404 / 172 KB | sim | 0 | 0 | 0 | 84° | Sem observação. |
| 71 | Volcano | Elements | 561 / 540 KB | sim | 0 | 0 | 0 | 97° | Sem observação. |
| 72 | Alchemist | Elements | 409 / 194 KB | sim | 0 | 0 | 0 | 101° | Sem observação. |
| 73 | Aurora | Elements | 544 / 315 KB | sim | 0 | 0 | 0 | 84° | Sem observação. |
| 74 | Architect | Elements | 229 / 175 KB | sim | 0 | 0 | 0 | 82° | Sem observação. |
| 75 | Original | The Five | 392 / 183 KB | sim | 0 | 0 | 0 | 172° | Sem observação. |
| 76 | Sharkfin | Metamorphoses I | 430 / 196 KB | sim | 0 | -0.003 | 0.005 | 136° | Sem observação. |
| 77 | Cannonball | Metamorphoses I | 497 / 173 KB | sim | 0 | -0.04 | 0 | 76° | Sem observação. |
| 78 | Stinger | Metamorphoses I | 322 / 174 KB | sim | 0 | -0.008 | 0.024 | 96° | Sem observação. |
| 79 | Stained Glass | Metamorphoses I | 468 / 326 KB | sim | 0 | 0 | 0 | 83° | Sem observação. |
| 80 | Wrecker | Metamorphoses I | 268 / 175 KB | sim | 0 | 0 | 0 | 85° | Sem observação. |
| 81 | Pumpkin | Metamorphoses II | 561 / 270 KB | sim | 0 | 0 | 0.044 | 103° | Na entrada, encolhida, a mão toca a abóbora por um instante. |
| 82 | Rewind | Metamorphoses II | 491 / 205 KB | sim | 0 | 0 | 0 | 85° | Sem observação. |
| 83 | Bubble | Metamorphoses II | 254 / 167 KB | sim | 0 | 0 | 0 | 81° | Sem observação. |
| 84 | Ivory | Metamorphoses II | 504 / 232 KB | sim | 0 | 0 | 0 | 110° | Sem observação. |
| 85 | Mirage | Metamorphoses II | 458 / 202 KB | sim | 0 | 0 | 0 | 81° | Sem observação. |
| 86 | Sentinela CK | CK Secret Skins | 790 / 211 KB | sim | 0 | 0 | 0 | 89° | Personagem original do Gustavo, com nome definitivo. |
| 87 | Oracle CK | CK Secret Skins | 751 / 192 KB | sim | 0 | -0.004 | 0 | 83° | O cajado brota do piso ao lado da mão e só depois é segurado. |
| 88 | Bong | CK Secret Skins | 592 / 213 KB | sim | 0 | 0 | 0 | 81° | Na finalização a mão passa rente ao quadril por um instante. |
| 89 | ZolaCK | CK Secret Skins | 507 / 182 KB | sim | 0 | 0 | 0 | 83° | Sem observação. |
| 90 | Senhor ConneCK | CK Secret Skins | 761 / 196 KB | sim | 0 | 0 | 0 | 82° | Sem observação. |
| 91 | Kairo | CK Secret Skins | 526 / 243 KB | sim | 0 | 0 | 0 | 77° | Sem observação. |
| 92 | italiCK | CK Secret Skins | 369 / 191 KB | sim | 0 | 0 | 0 | 80° | Sem observação. |
| 93 | Baron CK | CK Secret Skins | 762 / 181 KB | sim | 0 | -0.006 | 0.009 | 90° | Sem observação. |
| 94 | Star Paladin | Cosmos | 504 / 205 KB | sim | 0 | 0 | 0 | 82° | Sem observação. |
| 95 | Mimic | Relics | 335 / 176 KB | sim | 0 | 0 | 0 | 80° | Sem observação. |
| 96 | Gashapon | Circuit | 404 / 183 KB | sim | 0 | 0 | 0 | 85° | Sem observação. |
| 97 | Koi Samurai | Blades | 752 / 236 KB | sim | 0 | 0 | 0.003 | 88° | Sem observação. |
| 98 | Frostbite | Elements | 718 / 462 KB | sim | 0 | -0.008 | 0 | 85° | Sem observação. |
| 99 | Silk Shadow | Blades | 485 / 202 KB | sim | 0 | -0.04 | 0.003 | 83° | Sem observação. |
| 100 | JJ | CK Secret Skins | 452 / 178 KB | sim | 0 | 0 | 0 | 85° | Sem observação. |
