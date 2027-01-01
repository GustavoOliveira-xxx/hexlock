# Matriz das 100 skins

Gerada de `dist/manifesto.json` por `src/build/matriz.mjs`. São 92 regulares e 8 secretas (IDs 86, 87, 88, 89, 90, 91, 92, 93). Animações na ordem: lobby idle, entrada, poder, travessura, vitória, freada, finalização. A Sentinela CK tem os dez clipes do contrato dela, em `SENTINELA.md`. Cada skin tem a própria partitura nos sete estados, na corrida e no impacto: `idle-NN`, `enter-NN` e assim por diante pertencem só à skin NN; a finalização de cada skin, com adereços e inimigo, está em `src/web/finais-*.js`. Todas têm encaixes `handL`, `handR` e `power`; `item` existe quando há objeto na mão.

| ID | Skin | Coleção | Poder | Item (mão) | Triângulos | Ossos | KB | Movimentos |
|---|---|---|---|---|---|---|---|---|
| 0 | Esmeralda | Iris Cinema | Phantom Ace | Bengala do ás (esquerda) | 91404 | 48 | 967 | lobby-00, enter-00, poder-00, prank-00, win-00, brake-00, corta |
| 1 | Carmesim | Iris Cinema | Velvet Rose | Rosa de espinhos (esquerda) | 100187 | 41 | 1187 | lobby-01, enter-01, poder-01, prank-01, win-01, brake-01, queima |
| 2 | Astral | Iris Cinema | Heaven Spiral | Astrolábio (esquerda) | 70461 | 44 | 831 | lobby-02, enter-02, poder-02, prank-02, win-02, brake-02, some |
| 3 | Vintage | Iris Cinema | Silent Movie | Rolo de cinema (esquerda) | 65810 | 40 | 762 | lobby-03, enter-03, poder-03, prank-03, win-03, brake-03, laco |
| 4 | Puppet | Iris Cinema | Invisible Strings | Cruz de marionete (esquerda) | 67334 | 39 | 767 | lobby-04, enter-04, poder-04, prank-04, win-04, brake-04, laco |
| 5 | Asfalto | Circuit | Burning Tire | Chave de pista (esquerda) | 77232 | 38 | 767 | lobby-05, enter-05, poder-05, prank-05, win-05, brake-05, voa |
| 6 | Overclock | Circuit | Ion Cannon | mãos livres | 48746 | 35 | 585 | lobby-06, enter-06, poder-06, prank-06, win-06, brake-06, voa |
| 7 | Poligonal | Circuit | Prism | Lança prismática (esquerda) | 15844 | 37 | 613 | lobby-07, enter-07, poder-07, prank-07, win-07, brake-07, corta |
| 8 | Faraó Digital | Circuit | Neon Eye | Cajado do Nilo (esquerda) | 93530 | 43 | 978 | lobby-08, enter-08, poder-08, prank-08, win-08, brake-08, congela |
| 9 | Gumball | Circuit | Sugar Rush | mãos livres | 73406 | 33 | 726 | lobby-09, enter-09, poder-09, prank-09, win-09, brake-09, voa |
| 10 | Abissal | Deep Sea | Zero Pressure | mãos livres | 76337 | 59 | 1200 | lobby-10, enter-10, poder-10, prank-10, win-10, brake-10, some |
| 11 | Abyss Diver | Deep Sea | Crush Depth | mãos livres | 79510 | 35 | 749 | lobby-11, enter-11, poder-11, prank-11, win-11, brake-11, engole |
| 12 | Gondolier | Deep Sea | High Tide | Long Oar (esquerda) | 84104 | 51 | 938 | lobby-12, enter-12, poder-12, prank-12, win-12, brake-12, voa |
| 13 | Pearl | Deep Sea | Full Luster | mãos livres | 85765 | 53 | 1031 | lobby-13, enter-13, poder-13, prank-13, win-13, brake-13, congela |
| 14 | Tsunami | Deep Sea | Giant Wave | mãos livres | 70461 | 35 | 810 | lobby-14, enter-14, poder-14, prank-14, win-14, brake-14, voa |
| 15 | Ronin | Blades | Steel Moon | Katana lunar (esquerda) | 107794 | 39 | 993 | lobby-15, enter-15, poder-15, prank-15, win-15, brake-15, corta |
| 16 | Xogum | Blades | Split Sun | Naginata (esquerda) | 89428 | 43 | 918 | lobby-16, enter-16, poder-16, prank-16, win-16, brake-16, esmaga |
| 17 | Dragão Imperial | Blades | Sky Pearl | Pérola do dragão (esquerda) | 86063 | 51 | 1084 | lobby-17, enter-17, poder-17, prank-17, win-17, brake-17, queima |
| 18 | Kitsune | Blades | Fox Fire | Sino de raposa (esquerda) | 87354 | 63 | 1184 | lobby-18, enter-18, poder-18, prank-18, win-18, brake-18, queima |
| 19 | Nimbus | Blades | Thunder Tantrum | mãos livres | 64236 | 40 | 726 | lobby-19, enter-19, poder-19, prank-19, win-19, brake-19, queima |
| 20 | Vesper | Cosmos | Totality | mãos livres | 61048 | 51 | 840 | lobby-20, enter-20, poder-20, prank-20, win-20, brake-20, some |
| 21 | Orrery | Cosmos | Grand Alignment | mãos livres | 62558 | 46 | 734 | lobby-21, enter-21, poder-21, prank-21, win-21, brake-21, some |
| 22 | Astronauta | Cosmos | Low Orbit | Antena orbital (esquerda) | 75243 | 39 | 790 | lobby-22, enter-22, poder-22, prank-22, win-22, brake-22, voa |
| 23 | Singularidade | Cosmos | Space Fold | mãos livres | 52052 | 75 | 1147 | lobby-23, enter-23, poder-23, prank-23, win-23, brake-23, some |
| 24 | Cometa | Cosmos | Light Shower | Estrela cadente (esquerda) | 70129 | 80 | 1226 | lobby-24, enter-24, poder-24, prank-24, win-24, brake-24, voa |
| 25 | Basalto | Relics | Fault Line | Machado de basalto (esquerda) | 19129 | 39 | 620 | lobby-25, enter-25, poder-25, prank-25, win-25, brake-25, esmaga |
| 26 | Cobalto | Relics | Fine China | Porcelana azul (esquerda) | 76784 | 41 | 788 | lobby-26, enter-26, poder-26, prank-26, win-26, brake-26, esmaga |
| 27 | Brass Knight | Relics | Full Wind | Broadsword (esquerda) | 70064 | 38 | 710 | lobby-27, enter-27, poder-27, prank-27, win-27, brake-27, esmaga |
| 28 | Monarca | Relics | Royal Decree | Cetro real (esquerda) | 87516 | 45 | 912 | lobby-28, enter-28, poder-28, prank-28, win-28, brake-28, esmaga |
| 29 | Rook | Relics | Castling | Tower Scepter (esquerda) | 65811 | 40 | 723 | lobby-29, enter-29, poder-29, prank-29, win-29, brake-29, esmaga |
| 30 | Teatime | Greenhouse | Boiling Point | Good China (esquerda) | 66686 | 43 | 777 | lobby-30, enter-30, poder-30, prank-30, win-30, brake-30, engole |
| 31 | Terrarium | Greenhouse | Overgrowth | Magnifying Glass (esquerda) | 79624 | 48 | 905 | lobby-31, enter-31, poder-31, prank-31, win-31, brake-31, laco |
| 32 | Glacier | Greenhouse | Cold Front | Ice Pick (esquerda) | 78992 | 38 | 800 | lobby-32, enter-32, poder-32, prank-32, win-32, brake-32, congela |
| 33 | Estiagem | Greenhouse | High Sun | Mandacaru (esquerda) | 81412 | 41 | 839 | lobby-33, enter-33, poder-33, prank-33, win-33, brake-33, queima |
| 34 | Toxic | Greenhouse | Chemical Leak | Reator químico (esquerda) | 72476 | 38 | 726 | lobby-34, enter-34, poder-34, prank-34, win-34, brake-34, engole |
| 35 | Sintonia | Frequency | Max Bass | Diapasão (esquerda) | 60638 | 41 | 662 | lobby-35, enter-35, poder-35, prank-35, win-35, brake-35, voa |
| 36 | Vinyl | Frequency | Side A | mãos livres | 84881 | 42 | 854 | lobby-36, enter-36, poder-36, prank-36, win-36, brake-36, voa |
| 37 | Lua nova | Frequency | Moon Sound | mãos livres | 41315 | 40 | 688 | lobby-37, enter-37, poder-37, prank-37, win-37, brake-37, some |
| 38 | Maestro | Frequency | Final Chord | Batuta (esquerda) | 67985 | 47 | 822 | lobby-38, enter-38, poder-38, prank-38, win-38, brake-38, voa |
| 39 | Gong Knight | Frequency | Shockwave | Mallet (esquerda) | 79689 | 45 | 903 | lobby-39, enter-39, poder-39, prank-39, win-39, brake-39, esmaga |
| 40 | Ponto X | Patchwork | Last Stitch | Agulha e linha (esquerda) | 77801 | 39 | 818 | lobby-40, enter-40, poder-40, prank-40, win-40, brake-40, laco |
| 41 | Colheita | Patchwork | Will-o'-Wisp | Foice de trigo (esquerda) | 71392 | 39 | 733 | lobby-41, enter-41, poder-41, prank-41, win-41, brake-41, corta |
| 42 | Geada | Patchwork | Cold Lace | Floco de inverno (esquerda) | 98386 | 43 | 928 | lobby-42, enter-42, poder-42, prank-42, win-42, brake-42, congela |
| 43 | Zero Absoluto | Patchwork | Polar Core | mãos livres | 20366 | 35 | 612 | lobby-43, enter-43, poder-43, prank-43, win-43, brake-43, congela |
| 44 | Revenant | Patchwork | Lost Soul | Relicário (esquerda) | 68992 | 45 | 820 | lobby-44, enter-44, poder-44, prank-44, win-44, brake-44, some |
| 45 | Porcelain | Atelier | Petal Waltz | Painted Fan (esquerda) | 67039 | 56 | 910 | lobby-45, enter-45, poder-45, prank-45, win-45, brake-45, corta |
| 46 | Sketch | Atelier | Free Line | Lápis (esquerda) | 87001 | 39 | 814 | lobby-46, enter-46, poder-46, prank-46, win-46, brake-46, some |
| 47 | Toybox | Atelier | Puzzle Cube | Chave de corda (esquerda) | 58395 | 42 | 672 | lobby-47, enter-47, poder-47, prank-47, win-47, brake-47, esmaga |
| 48 | Origami | Atelier | Secret Fold | Leque de papel (esquerda) | 8129 | 28 | 364 | lobby-48, enter-48, poder-48, prank-48, win-48, brake-48, some |
| 49 | Pixel | Atelier | Color Glitch | Martelo de pixel (esquerda) | 13744 | 33 | 570 | lobby-49, enter-49, poder-49, prank-49, win-49, brake-49, esmaga |
| 50 | Wild West | Old Lands | Golden Lasso | Estrela do xerife (esquerda) | 81905 | 41 | 836 | lobby-50, enter-50, poder-50, prank-50, win-50, brake-50, laco |
| 51 | Anúbis | Old Lands | Judgement of Souls | Chave da vida (esquerda) | 67500 | 38 | 765 | lobby-51, enter-51, poder-51, prank-51, win-51, brake-51, some |
| 52 | Extinção | Old Lands | Rupture | mãos livres | 106390 | 38 | 939 | lobby-52, enter-52, poder-52, prank-52, win-52, brake-52, queima |
| 53 | Obsidiana | Old Lands | Lava Glass | Adaga de vidro (esquerda) | 27212 | 39 | 488 | lobby-53, enter-53, poder-53, prank-53, win-53, brake-53, corta |
| 54 | Jade Idol | Old Lands | Temple Pulse | mãos livres | 75054 | 36 | 714 | lobby-54, enter-54, poder-54, prank-54, win-54, brake-54, esmaga |
| 55 | Ás de paus | Stage | Marked Card | Cetro de paus (esquerda) | 65619 | 41 | 720 | lobby-55, enter-55, poder-55, prank-55, win-55, brake-55, corta |
| 56 | Ópera | Stage | Curtain Fall | Máscara de ópera (esquerda) | 86751 | 43 | 951 | lobby-56, enter-56, poder-56, prank-56, win-56, brake-56, some |
| 57 | Vazio | Stage | Infinite Trick | Anel do vazio (esquerda) | 78378 | 40 | 804 | lobby-57, enter-57, poder-57, prank-57, win-57, brake-57, engole |
| 58 | Bufão | Stage | Double Laugh | Guizo duplo (esquerda) | 68575 | 51 | 921 | lobby-58, enter-58, poder-58, prank-58, win-58, brake-58, voa |
| 59 | Dados | Stage | Double Luck | mãos livres | 84868 | 39 | 793 | lobby-59, enter-59, poder-59, prank-59, win-59, brake-59, esmaga |
| 60 | Espectro | Midnight | Crypt Light | mãos livres | 42686 | 42 | 736 | lobby-60, enter-60, poder-60, prank-60, win-60, brake-60, some |
| 61 | Peste | Midnight | Last Elixir | Frasco da peste (esquerda) | 61306 | 37 | 676 | lobby-61, enter-61, poder-61, prank-61, win-61, brake-61, engole |
| 62 | Gárgula | Midnight | Stone Flight | Alabarda (esquerda) | 55330 | 46 | 751 | lobby-62, enter-62, poder-62, prank-62, win-62, brake-62, esmaga |
| 63 | Conde | Midnight | Midnight Ball | Asas da noite (esquerda) | 66305 | 45 | 810 | lobby-63, enter-63, poder-63, prank-63, win-63, brake-63, some |
| 64 | Faroleiro | Midnight | Lost Beam | Lanterna (esquerda) | 89398 | 40 | 861 | lobby-64, enter-64, poder-64, prank-64, win-64, brake-64, queima |
| 65 | Pangolin | Bestiary | Rolling Thunder | mãos livres | 74405 | 41 | 960 | lobby-65, enter-65, poder-65, prank-65, win-65, brake-65, voa |
| 66 | Mariposa | Bestiary | Wing Dust | mãos livres | 73326 | 45 | 945 | lobby-66, enter-66, poder-66, prank-66, win-66, brake-66, some |
| 67 | Touro | Bestiary | Charge | Chifres de bronze (esquerda) | 71422 | 42 | 785 | lobby-67, enter-67, poder-67, prank-67, win-67, brake-67, voa |
| 68 | Fênix | Bestiary | Rebirth | mãos livres | 86691 | 48 | 1341 | lobby-68, enter-68, poder-68, prank-68, win-68, brake-68, queima |
| 69 | Axolotl | Bestiary | Happy Tide | mãos livres | 64974 | 70 | 1167 | lobby-69, enter-69, poder-69, prank-69, win-69, brake-69, voa |
| 70 | Ferreiro | Elements | Solar Hammer | Malho de forja (esquerda) | 71238 | 44 | 828 | lobby-70, enter-70, poder-70, prank-70, win-70, brake-70, esmaga |
| 71 | Vulcão | Elements | Eruption | Pedreira de lava (esquerda) | 36368 | 41 | 940 | lobby-71, enter-71, poder-71, prank-71, win-71, brake-71, queima |
| 72 | Alquimista | Elements | Transmutation | Elixir (esquerda) | 66109 | 39 | 742 | lobby-72, enter-72, poder-72, prank-72, win-72, brake-72, congela |
| 73 | Aurora | Elements | Northern Lights | mãos livres | 68245 | 88 | 1682 | lobby-73, enter-73, poder-73, prank-73, win-73, brake-73, laco |
| 74 | Arquiteto | Elements | Labyrinth | Chave do labirinto (esquerda) | 36372 | 39 | 525 | lobby-74, enter-74, poder-74, prank-74, win-74, brake-74, some |
| 75 | Original | The Five | Solar Pulse | mãos livres | 64342 | 44 | 783 | lobby-75, enter-75, poder-75, prank-75, win-75, brake-75, voa |
| 76 | Barbatana | Metamorphoses I | Tide Bite | Âncora (esquerda) | 69097 | 42 | 825 | lobby-76, enter-76, poder-76, prank-76, win-76, brake-76, engole |
| 77 | Glacê | Metamorphoses I | Sprinkle Rain | Pirulito (esquerda) | 80086 | 39 | 821 | lobby-77, enter-77, poder-77, prank-77, win-77, brake-77, some |
| 78 | Ferrão | Metamorphoses I | Royal Sting | mãos livres | 54166 | 26 | 592 | lobby-78, enter-78, poder-78, prank-78, win-78, brake-78, some |
| 79 | Vitral | Metamorphoses I | Sky Prism | mãos livres | 53502 | 34 | 804 | lobby-79, enter-79, poder-79, prank-79, win-79, brake-79, queima |
| 80 | Demolidor | Metamorphoses I | Hydraulic Press | mãos livres | 44082 | 28 | 537 | lobby-80, enter-80, poder-80, prank-80, win-80, brake-80, esmaga |
| 81 | Abóbora | Metamorphoses II | Harvest Reap | Foice de abóbora (esquerda) | 79591 | 42 | 966 | lobby-81, enter-81, poder-81, prank-81, win-81, brake-81, corta |
| 82 | Rewind | Metamorphoses II | Director's Cut | mãos livres | 77095 | 58 | 989 | lobby-82, enter-82, poder-82, prank-82, win-82, brake-82, some |
| 83 | Bubble | Metamorphoses II | Soft Armor | mãos livres | 44622 | 24 | 497 | lobby-83, enter-83, poder-83, prank-83, win-83, brake-83, engole |
| 84 | Marfim | Metamorphoses II | Avalanche | Martelo de gelo (esquerda) | 76117 | 42 | 873 | lobby-84, enter-84, poder-84, prank-84, win-84, brake-84, congela |
| 85 | Miragem | Metamorphoses II | Seal of Wishes | Lâmpada (esquerda) | 73658 | 51 | 1038 | lobby-85, enter-85, poder-85, prank-85, win-85, brake-85, engole |
| 86 | Sentinela CK | CK Secret Skins | Flux Cell | mãos livres | 123336 | 45 | 1189 | idle-86, enter-86, power-86, run-86, prank-86, win-86, bump-86, fin-86, run-86, brake-86 |
| 87 | Oracle CK | CK Secret Skins | Orb of Morrow | Verdant Staff (esquerda) | 129781 | 49 | 1075 | lobby-87, enter-87, poder-87, prank-87, win-87, brake-87, cards |
| 88 | Bong | CK Secret Skins | High Noon | mãos livres | 94630 | 59 | 949 | lobby-88, enter-88, poder-88, prank-88, win-88, brake-88, cards |
| 89 | ZolaCK | CK Secret Skins | Hard Reset | mãos livres | 84294 | 52 | 788 | lobby-89, enter-89, poder-89, prank-89, win-89, brake-89, cards |
| 90 | Senhor ConneCK | CK Secret Skins | Eureka Line | mãos livres | 130491 | 46 | 1097 | lobby-90, enter-90, poder-90, prank-90, win-90, brake-90, cards |
| 91 | Kairo | CK Secret Skins | Alignment | mãos livres | 77770 | 52 | 875 | lobby-91, enter-91, poder-91, prank-91, win-91, brake-91, cards |
| 92 | italiCK | CK Secret Skins | Tricolore | mãos livres | 58377 | 53 | 686 | lobby-92, enter-92, poder-92, prank-92, win-92, brake-92, cards |
| 93 | Baron CK | CK Secret Skins | Long Live the Light | Golden Sabre (esquerda) | 132993 | 37 | 1044 | lobby-93, enter-93, poder-93, prank-93, win-93, brake-93, cards |
| 94 | Star Paladin | Cosmos | Guiding Star | Starlight Sword (esquerda) | 79581 | 53 | 989 | lobby-94, enter-94, poder-94, prank-94, win-94, brake-94, corta |
| 95 | Mimic | Relics | Jackpot | mãos livres | 55703 | 38 | 665 | lobby-95, enter-95, poder-95, prank-95, win-95, brake-95, engole |
| 96 | Gashapon | Circuit | Rare Pull | mãos livres | 66200 | 46 | 737 | lobby-96, enter-96, poder-96, prank-96, win-96, brake-96, engole |
| 97 | Koi Samurai | Blades | Upstream | River Katana (esquerda) | 119211 | 59 | 1234 | lobby-97, enter-97, poder-97, prank-97, win-97, brake-97, corta |
| 98 | Frostbite | Elements | Whiteout | mãos livres | 82239 | 35 | 1035 | lobby-98, enter-98, poder-98, prank-98, win-98, brake-98, congela |
| 99 | Silk Shadow | Blades | Hundred Cuts | Twin Blades (esquerda) | 78703 | 54 | 1025 | lobby-99, enter-99, poder-99, prank-99, win-99, brake-99, corta |
