# Matriz das 86 skins

Gerada de `dist/manifesto.json` por `src/build/matriz.mjs`. Animações na ordem: lobby idle, entrada, poder, travessura, vitória, impacto, finalização. Cada skin tem a própria partitura nos sete estados e na corrida: `idle-NN`, `enter-NN` e assim por diante pertencem só à skin NN; a finalização de cada skin, com adereços e inimigo, está em `src/web/finais-*.js`. Todas têm encaixes `handL`, `handR` e `power`; `item` existe quando há objeto na mão.

| ID | Skin | Coleção | Poder | Item (mão) | Triângulos | Ossos | KB | Movimentos |
|---|---|---|---|---|---|---|---|---|
| 0 | Esmeralda | Cine Íris | Ás fantasma | Bengala do ás (esquerda) | 79780 | 48 | 855 | lobby-00, enter-00, poder-00, prank-00, win-00, brake-00, corta |
| 1 | Carmesim | Cine Íris | Rosa de veludo | Rosa de espinhos (esquerda) | 95417 | 41 | 1125 | lobby-01, enter-01, poder-01, prank-01, win-01, brake-01, queima |
| 2 | Astral | Cine Íris | Espiral celeste | Astrolábio (esquerda) | 67193 | 44 | 779 | lobby-02, enter-02, poder-02, prank-02, win-02, brake-02, some |
| 3 | Vintage | Cine Íris | Filme mudo | Rolo de cinema (esquerda) | 63074 | 40 | 718 | lobby-03, enter-03, poder-03, prank-03, win-03, brake-03, laco |
| 4 | Puppet | Cine Íris | Fios invisíveis | Cruz de marionete (esquerda) | 60932 | 39 | 696 | lobby-04, enter-04, poder-04, prank-04, win-04, brake-04, laco |
| 5 | Asfalto | Circuito | Pneu em brasa | Chave de pista (esquerda) | 72966 | 38 | 716 | lobby-05, enter-05, poder-05, prank-05, win-05, brake-05, voa |
| 6 | Overclock | Circuito | Canhão de íons | mãos livres | 43498 | 32 | 525 | lobby-06, enter-06, poder-06, prank-06, win-06, brake-06, voa |
| 7 | Poligonal | Circuito | Prisma | Lança prismática (esquerda) | 14966 | 37 | 571 | lobby-07, enter-07, poder-07, prank-07, win-07, brake-07, corta |
| 8 | Faraó Digital | Circuito | Olho de néon | Cajado do Nilo (esquerda) | 86564 | 43 | 896 | lobby-08, enter-08, poder-08, prank-08, win-08, brake-08, congela |
| 9 | Arcade | Circuito | Ficha extra | Joystick (esquerda) | 50330 | 39 | 587 | lobby-09, enter-09, poder-09, prank-09, win-09, brake-09, voa |
| 10 | Abissal | Mar profundo | Pressão zero | mãos livres | 73641 | 59 | 1155 | lobby-10, enter-10, poder-10, prank-10, win-10, brake-10, some |
| 11 | Kraken | Mar profundo | Redemoinho | mãos livres | 61583 | 80 | 1335 | lobby-11, enter-11, poder-11, prank-11, win-11, brake-11, engole |
| 12 | Corsário | Mar profundo | Tesouro maldito | Sabre de abordagem (esquerda) | 77972 | 48 | 911 | lobby-12, enter-12, poder-12, prank-12, win-12, brake-12, corta |
| 13 | Coral | Mar profundo | Maré viva | Tridente de coral (esquerda) | 70562 | 39 | 731 | lobby-13, enter-13, poder-13, prank-13, win-13, brake-13, congela |
| 14 | Tsunami | Mar profundo | Onda gigante | mãos livres | 64717 | 35 | 744 | lobby-14, enter-14, poder-14, prank-14, win-14, brake-14, voa |
| 15 | Ronin | Lâminas | Lua de aço | Katana lunar (esquerda) | 100064 | 39 | 913 | lobby-15, enter-15, poder-15, prank-15, win-15, brake-15, corta |
| 16 | Xogum | Lâminas | Sol partido | Naginata (esquerda) | 86030 | 43 | 874 | lobby-16, enter-16, poder-16, prank-16, win-16, brake-16, esmaga |
| 17 | Dragão Imperial | Lâminas | Pérola do céu | Pérola do dragão (esquerda) | 82039 | 51 | 1015 | lobby-17, enter-17, poder-17, prank-17, win-17, brake-17, queima |
| 18 | Kitsune | Lâminas | Fogo de raposa | Sino de raposa (esquerda) | 81688 | 63 | 1117 | lobby-18, enter-18, poder-18, prank-18, win-18, brake-18, queima |
| 19 | Tempestade | Lâminas | Corte de raio | Para-raios (esquerda) | 64532 | 47 | 802 | lobby-19, enter-19, poder-19, prank-19, win-19, brake-19, congela |
| 20 | Eclipse | Cosmos | Lua negra | mãos livres | 49709 | 36 | 619 | lobby-20, enter-20, poder-20, prank-20, win-20, brake-20, some |
| 21 | Solaris | Cosmos | Labareda | Disco solar (esquerda) | 74174 | 40 | 809 | lobby-21, enter-21, poder-21, prank-21, win-21, brake-21, queima |
| 22 | Astronauta | Cosmos | Órbita baixa | Antena orbital (esquerda) | 68371 | 39 | 714 | lobby-22, enter-22, poder-22, prank-22, win-22, brake-22, voa |
| 23 | Singularidade | Cosmos | Dobra espacial | mãos livres | 46066 | 74 | 1095 | lobby-23, enter-23, poder-23, prank-23, win-23, brake-23, some |
| 24 | Cometa | Cosmos | Chuva de luz | Estrela cadente (esquerda) | 52932 | 67 | 975 | lobby-24, enter-24, poder-24, prank-24, win-24, brake-24, voa |
| 25 | Basalto | Relíquias | Falha sísmica | Machado de basalto (esquerda) | 16871 | 39 | 575 | lobby-25, enter-25, poder-25, prank-25, win-25, brake-25, esmaga |
| 26 | Cobalto | Relíquias | Louça fina | Porcelana azul (esquerda) | 73719 | 41 | 736 | lobby-26, enter-26, poder-26, prank-26, win-26, brake-26, esmaga |
| 27 | Relógio | Relíquias | Tempo roubado | Relógio de bolso (esquerda) | 67024 | 54 | 814 | lobby-27, enter-27, poder-27, prank-27, win-27, brake-27, congela |
| 28 | Monarca | Relíquias | Decreto real | Cetro real (esquerda) | 84258 | 45 | 868 | lobby-28, enter-28, poder-28, prank-28, win-28, brake-28, esmaga |
| 29 | Divindade | Relíquias | Ascensão | Bastão de serafim (esquerda) | 85161 | 42 | 946 | lobby-29, enter-29, poder-29, prank-29, win-29, brake-29, some |
| 30 | Papoula | Estufa | Flor carnívora | Papoula (esquerda) | 80265 | 41 | 913 | lobby-30, enter-30, poder-30, prank-30, win-30, brake-30, engole |
| 31 | Carnívora | Estufa | Bote venenoso | Planta carnívora (esquerda) | 83806 | 42 | 893 | lobby-31, enter-31, poder-31, prank-31, win-31, brake-31, engole |
| 32 | Micélio | Estufa | Esporos | Cogumelo (esquerda) | 54822 | 41 | 647 | lobby-32, enter-32, poder-32, prank-32, win-32, brake-32, esmaga |
| 33 | Estiagem | Estufa | Sol a pino | Mandacaru (esquerda) | 78176 | 41 | 791 | lobby-33, enter-33, poder-33, prank-33, win-33, brake-33, queima |
| 34 | Toxic | Estufa | Fuga química | Reator químico (esquerda) | 66168 | 38 | 655 | lobby-34, enter-34, poder-34, prank-34, win-34, brake-34, engole |
| 35 | Sintonia | Frequência | Grave máximo | Diapasão (esquerda) | 58060 | 41 | 619 | lobby-35, enter-35, poder-35, prank-35, win-35, brake-35, voa |
| 36 | Discoteca | Frequência | Globo espelhado | Disco de luz (esquerda) | 57531 | 40 | 654 | lobby-36, enter-36, poder-36, prank-36, win-36, brake-36, voa |
| 37 | Lua nova | Frequência | Som da lua | mãos livres | 39325 | 40 | 637 | lobby-37, enter-37, poder-37, prank-37, win-37, brake-37, some |
| 38 | Maestro | Frequência | Acorde final | Batuta (esquerda) | 62607 | 47 | 755 | lobby-38, enter-38, poder-38, prank-38, win-38, brake-38, voa |
| 39 | Fole | Frequência | Valsa torta | Clave de fole (esquerda) | 63176 | 40 | 661 | lobby-39, enter-39, poder-39, prank-39, win-39, brake-39, voa |
| 40 | Ponto X | Retalhos | Arremate | Agulha e linha (esquerda) | 69887 | 39 | 741 | lobby-40, enter-40, poder-40, prank-40, win-40, brake-40, laco |
| 41 | Colheita | Retalhos | Fogo-fátuo | Foice de trigo (esquerda) | 69218 | 39 | 686 | lobby-41, enter-41, poder-41, prank-41, win-41, brake-41, corta |
| 42 | Geada | Retalhos | Renda fria | Floco de inverno (esquerda) | 92434 | 43 | 863 | lobby-42, enter-42, poder-42, prank-42, win-42, brake-42, congela |
| 43 | Zero Absoluto | Retalhos | Núcleo polar | mãos livres | 20438 | 35 | 577 | lobby-43, enter-43, poder-43, prank-43, win-43, brake-43, congela |
| 44 | Revenant | Retalhos | Alma penada | Relicário (esquerda) | 67398 | 45 | 777 | lobby-44, enter-44, poder-44, prank-44, win-44, brake-44, some |
| 45 | Inkborn | Ateliê | Mancha viva | Pena de tinta (esquerda) | 55288 | 39 | 649 | lobby-45, enter-45, poder-45, prank-45, win-45, brake-45, engole |
| 46 | Sketch | Ateliê | Risco livre | Lápis (esquerda) | 83831 | 39 | 764 | lobby-46, enter-46, poder-46, prank-46, win-46, brake-46, some |
| 47 | Toybox | Ateliê | Cubo mágico | Chave de corda (esquerda) | 54891 | 42 | 622 | lobby-47, enter-47, poder-47, prank-47, win-47, brake-47, esmaga |
| 48 | Origami | Ateliê | Dobra secreta | Leque de papel (esquerda) | 8115 | 28 | 337 | lobby-48, enter-48, poder-48, prank-48, win-48, brake-48, some |
| 49 | Pixel | Ateliê | Falha de cor | Martelo de pixel (esquerda) | 13402 | 33 | 550 | lobby-49, enter-49, poder-49, prank-49, win-49, brake-49, esmaga |
| 50 | Wild West | Terras antigas | Laço de ouro | Estrela do xerife (esquerda) | 76183 | 41 | 772 | lobby-50, enter-50, poder-50, prank-50, win-50, brake-50, laco |
| 51 | Anúbis | Terras antigas | Juízo das almas | Chave da vida (esquerda) | 65126 | 38 | 716 | lobby-51, enter-51, poder-51, prank-51, win-51, brake-51, some |
| 52 | Extinção | Terras antigas | Ruptura | mãos livres | 88168 | 38 | 819 | lobby-52, enter-52, poder-52, prank-52, win-52, brake-52, queima |
| 53 | Obsidiana | Terras antigas | Vidro de lava | Adaga de vidro (esquerda) | 26794 | 39 | 457 | lobby-53, enter-53, poder-53, prank-53, win-53, brake-53, corta |
| 54 | Escaravelho | Terras antigas | Asas de jade | Escaravelho (esquerda) | 71366 | 49 | 807 | lobby-54, enter-54, poder-54, prank-54, win-54, brake-54, esmaga |
| 55 | Ás de paus | Palco | Carta marcada | Cetro de paus (esquerda) | 60997 | 41 | 658 | lobby-55, enter-55, poder-55, prank-55, win-55, brake-55, corta |
| 56 | Ópera | Palco | Cai o pano | Máscara de ópera (esquerda) | 85295 | 43 | 923 | lobby-56, enter-56, poder-56, prank-56, win-56, brake-56, some |
| 57 | Vazio | Palco | Truque infinito | Anel do vazio (esquerda) | 71516 | 40 | 734 | lobby-57, enter-57, poder-57, prank-57, win-57, brake-57, engole |
| 58 | Bufão | Palco | Riso dobrado | Guizo duplo (esquerda) | 63265 | 51 | 858 | lobby-58, enter-58, poder-58, prank-58, win-58, brake-58, voa |
| 59 | Dados | Palco | Dupla sorte | mãos livres | 81294 | 39 | 752 | lobby-59, enter-59, poder-59, prank-59, win-59, brake-59, esmaga |
| 60 | Espectro | Meia-noite | Luz da cripta | mãos livres | 38872 | 42 | 684 | lobby-60, enter-60, poder-60, prank-60, win-60, brake-60, some |
| 61 | Peste | Meia-noite | Último elixir | Frasco da peste (esquerda) | 57110 | 37 | 641 | lobby-61, enter-61, poder-61, prank-61, win-61, brake-61, engole |
| 62 | Gárgula | Meia-noite | Voo de pedra | Alabarda (esquerda) | 52838 | 46 | 707 | lobby-62, enter-62, poder-62, prank-62, win-62, brake-62, esmaga |
| 63 | Conde | Meia-noite | Baile noturno | Asas da noite (esquerda) | 64047 | 45 | 772 | lobby-63, enter-63, poder-63, prank-63, win-63, brake-63, some |
| 64 | Faroleiro | Meia-noite | Facho perdido | Lanterna (esquerda) | 82686 | 40 | 790 | lobby-64, enter-64, poder-64, prank-64, win-64, brake-64, queima |
| 65 | Leão | Bestiário | Grande rugido | Juba real (esquerda) | 110264 | 43 | 1021 | lobby-65, enter-65, poder-65, prank-65, win-65, brake-65, voa |
| 66 | Mariposa | Bestiário | Pó das asas | mãos livres | 70196 | 45 | 892 | lobby-66, enter-66, poder-66, prank-66, win-66, brake-66, some |
| 67 | Touro | Bestiário | Investida | Chifres de bronze (esquerda) | 67480 | 42 | 731 | lobby-67, enter-67, poder-67, prank-67, win-67, brake-67, voa |
| 68 | Fênix | Bestiário | Renascimento | mãos livres | 84743 | 48 | 1284 | lobby-68, enter-68, poder-68, prank-68, win-68, brake-68, queima |
| 69 | Serpente | Bestiário | Hipnose | mãos livres | 57110 | 35 | 688 | lobby-69, enter-69, poder-69, prank-69, win-69, brake-69, laco |
| 70 | Ferreiro | Elementos | Martelo solar | Malho de forja (esquerda) | 68350 | 44 | 779 | lobby-70, enter-70, poder-70, prank-70, win-70, brake-70, esmaga |
| 71 | Vulcão | Elementos | Erupção | Pedreira de lava (esquerda) | 33152 | 41 | 871 | lobby-71, enter-71, poder-71, prank-71, win-71, brake-71, queima |
| 72 | Alquimista | Elementos | Transmutação | Elixir (esquerda) | 62571 | 39 | 687 | lobby-72, enter-72, poder-72, prank-72, win-72, brake-72, congela |
| 73 | Aurora | Elementos | Luzes do norte | Laços de aurora (esquerda) | 56309 | 45 | 838 | lobby-73, enter-73, poder-73, prank-73, win-73, brake-73, laco |
| 74 | Arquiteto | Elementos | Labirinto | Chave do labirinto (esquerda) | 33272 | 39 | 475 | lobby-74, enter-74, poder-74, prank-74, win-74, brake-74, some |
| 75 | Original | Os cinco | Pulso solar | mãos livres | 48448 | 42 | 639 | lobby-75, enter-75, poder-75, prank-75, win-75, brake-75, voa |
| 76 | Barbatana | Metamorfoses I | Mordida da maré | Âncora (esquerda) | 66937 | 42 | 783 | lobby-76, enter-76, poder-76, prank-76, win-76, brake-76, engole |
| 77 | Glacê | Metamorfoses I | Chuva de confeitos | Pirulito (esquerda) | 74864 | 39 | 759 | lobby-77, enter-77, poder-77, prank-77, win-77, brake-77, some |
| 78 | Ferrão | Metamorfoses I | Picada real | mãos livres | 53151 | 29 | 629 | lobby-78, enter-78, poder-78, prank-78, win-78, brake-78, some |
| 79 | Vitral | Metamorfoses I | Prisma celeste | mãos livres | 40122 | 34 | 683 | lobby-79, enter-79, poder-79, prank-79, win-79, brake-79, queima |
| 80 | Demolidor | Metamorfoses I | Prensa hidráulica | mãos livres | 37700 | 23 | 444 | lobby-80, enter-80, poder-80, prank-80, win-80, brake-80, esmaga |
| 81 | Abóbora | Metamorfoses II | Ceifa da colheita | Foice de abóbora (esquerda) | 78048 | 42 | 935 | lobby-81, enter-81, poder-81, prank-81, win-81, brake-81, corta |
| 82 | Reverb | Metamorfoses II | Solo supersônico | Guitarra (esquerda) | 61439 | 39 | 679 | lobby-82, enter-82, poder-82, prank-82, win-82, brake-82, voa |
| 83 | Florada | Metamorfoses II | Vendaval de pétalas | mãos livres | 89668 | 36 | 1125 | lobby-83, enter-83, poder-83, prank-83, win-83, brake-83, voa |
| 84 | Marfim | Metamorfoses II | Avalanche | Martelo de gelo (esquerda) | 71271 | 42 | 814 | lobby-84, enter-84, poder-84, prank-84, win-84, brake-84, congela |
| 85 | Miragem | Metamorfoses II | Selo dos desejos | Lâmpada (esquerda) | 71144 | 51 | 986 | lobby-85, enter-85, poder-85, prank-85, win-85, brake-85, engole |
