# Resumo do polimento, 94 skins

Documento histórico, de antes da troca de 26 skins (`TROCA-26.md`): os nomes trocados aparecem aqui como eram. Rodada de 01/01/2027, pedida no prompt de polimento da Secret CK e das animações.

## Testado em todas as 94

- **Estados:** parada, entrada, corrida, freada, poder, travessura, vitória e impacto, vistos em três quadros cada um.
- **Cena final em tela cheia:** fase 1-1 vencida na página do jogo, oito instantes da cena e a volta ao tabuleiro, todas sem erro (`filme.mjs`).
- **Tabuleiro:** corrida nas quatro direções com a câmera do celular (`quatro.mjs`), dois instantes por direção, e quatro nas secretas 87, 88, 89, 90 e 93.
- **Troca de skin:** as 94 equipadas em grupos de dez a doze seguidas na mesma página, e a fase 1-1 vencida com cada uma (`filme.mjs`, `elenco.mjs`).
- **Números:** varredura dos movimentos sem posição inválida, sem inimigo esquecido em cena e sem pé abaixo do piso (`varre.mjs`).

Na coluna "Clips próprios" estão, nesta ordem, a corrida, a finalização e a cena final de cada skin.

## Ajustes gerais, que corrigiram várias skins

1. **Boca presa ao rosto (75 skins).** A boca esticava em linha reta e descolava de cabeças redondas. Agora cada ponto desliza sobre a superfície da cabeça. Nas bocas largas, a abertura encolhe se o contorno fosse afundar ou saltar.
2. **Capas de personagens espelhados (87, 88 e 93).** A física lia o corpo invertido e amassava o tecido. Corrigida também nos demais panos dessas skins.
3. **Caimento das capas (10 skins).** O pano tem peso, não vira tábua na arrancada, não atravessa pernas e pés e não entra no piso.
4. **Forro das capas (6 skins regulares, mais Oracle e Bong).** Pano e forro têm uma face só cada um, então um não aparece mais através do outro.
5. **Encerramento das cenas finais (8 skins).** O herói fica visível na pose de vitória.
6. **Arquivos.** Versões leves, animações gravadas, miniaturas e tokens refeitos com os modelos atuais.

## Skin por skin

| ID | Skin | O que estava incorreto | O que foi corrigido | Clips próprios | Limitações |
|---:|---|---|---|---|---|
| 0 | Emerald | Na cena final em tela cheia a boca se separava do rosto: o contorno laranja afundava na cabeça e os dentes saltavam quando ela abria. | A boca agora desliza sobre a superfície medida da cabeça e para antes de descolar. Cena repetida no celular (fase 1-1) e no computador (fase 1-2), com volta ao tabuleiro. | Tap Dash; Up the Sleeve; Sawn in Half | Nenhum. |
| 1 | Crimson | Nenhum defeito próprio visto. | Recebeu o ajuste geral: boca presa à superfície do rosto. | Runway Strut; Kiss of Roses; Last Tango | Nenhum. |
| 2 | Astral | No encerramento da cena final a estrela tampava o herói. | Câmera do encerramento refeita, com o herói inteiro à vista. Recebeu o ajuste geral: boca presa à superfície do rosto. | Star Glide; New Constellation; Wish Granted | Nenhum. |
| 3 | Vintage | Nenhum defeito próprio visto. | Recebeu o ajuste geral: boca presa à superfície do rosto. | Silent Chase; The End; The 12:15 Express | Nenhum. |
| 4 | Puppet | Nenhum defeito próprio visto. | Recebeu o ajuste geral: boca presa à superfície do rosto. | Pulled by Strings; Cut the Strings; Punch Line | Nenhum. |
| 5 | Asphalt | Nenhum defeito próprio visto. | Nada a corrigir. | Burnout; Paved Over; Pole Position | Nenhum. |
| 6 | Overclock | Nenhum defeito próprio visto. | Recebeu o ajuste geral: boca presa à superfície do rosto. | Eureka Panic; Overload; It's Alive! (Barely) | Nenhum. |
| 7 | Polygon | Nenhum defeito próprio visto. | Nada a corrigir. | Tumble Block; Decomposed; Low Poly | Nenhum. |
| 8 | Cyber Pharaoh | Nenhum defeito próprio visto. | Recebeu o ajuste geral: boca presa à superfície do rosto. | Hieroglyph Walk; HD Mummy; Pyramid Scheme | Nenhum. |
| 9 | Arcade | Nenhum defeito próprio visto. | Recebeu o ajuste geral: boca presa à superfície do rosto. | 8-Bit Hop; Claw Prize; New High Score | Nenhum. |
| 10 | Abyssal | No encerramento da cena final o corte fechado cortava o herói. | Câmera do encerramento refeita, com o herói inteiro à vista. Recebeu o ajuste geral: boca presa à superfície do rosto. | Jelly Pulse; Jellyfish Ride; Follow the Light | Na entrada, encolhida, os braços cruzam a cabeça por um instante. |
| 11 | Kraken | Nenhum defeito próprio visto. | Nada a corrigir. | Tentacle Crawl; Hug from Below; Ship in a Bottleneck | Na entrada, achatado no chão, os braços tocam o corpo por um instante. |
| 12 | Corsair | Nenhum defeito próprio visto. | Recebeu o ajuste geral: boca presa à superfície do rosto. | Sea Legs; Captain's Loot; Walk the Plank | Nenhum. |
| 13 | Coral | Nenhum defeito próprio visto. | Recebeu o ajuste geral: boca presa à superfície do rosto. | Crab Scuttle; New Reef; Pearl of the Deep | Nenhum. |
| 14 | Tsunami | No encerramento da cena final o corte baixo cortava o herói. | Câmera do encerramento refeita, com o herói inteiro à vista. Recebeu o ajuste geral: boca presa à superfície do rosto. | Surf's Up; Message in a Bottle; Wipeout | Nenhum. |
| 15 | Ronin | Nenhum defeito próprio visto. | Recebeu o ajuste geral: boca presa à superfície do rosto. | Shadow Step; One Cut, Seven Silences; Bamboo Haiku | Nenhum. |
| 16 | Shogun | O forro da capa aparecia através do pano. | Pano e forro refeitos em faces únicas. Recebeu o ajuste geral: boca presa à superfície do rosto e capa com peso e colisão nas pernas. | War March; Clan Seal; Ten Thousand Arrows | Nenhum. |
| 17 | Imperial Dragon | Nenhum defeito próprio visto. | Nada a corrigir. | Cloud Dragon; Sky Lantern; Year of the Dragon | Nenhum. |
| 18 | Kitsune | No encerramento da cena final o bule tampava o herói. | Câmera do encerramento refeita, com o herói inteiro à vista. Recebeu o ajuste geral: boca presa à superfície do rosto. | Fox Gallop; Stone Guardian; Tea Time | Nenhum. |
| 19 | Tempest | Nenhum defeito próprio visto. | Recebeu o ajuste geral: boca presa à superfície do rosto. | Twister; X-Ray; Severe Weather Warning | Nenhum. |
| 20 | Eclipse | Nenhum defeito próprio visto. | Recebeu o ajuste geral: boca presa à superfície do rosto. | Dark Orbit; Shadow Without Light; Totality | Nenhum. |
| 21 | Solaris | Nenhum defeito próprio visto. | Recebeu o ajuste geral: boca presa à superfície do rosto. | Sun Soar; High Noon Lens; Sunny Side Up | Nenhum. |
| 22 | Astronaut | Nenhum defeito próprio visto. | Recebeu o ajuste geral: boca presa à superfície do rosto. | Moon Bounce; One-Way Ticket; Moon Golf | Nenhum. |
| 23 | Singularity | Nenhum defeito próprio visto. | Nada a corrigir. | Warp Fold; Event Horizon; Pocket Universe | Nenhum. |
| 24 | Comet | Nenhum defeito próprio visto. | Recebeu o ajuste geral: boca presa à superfície do rosto. | Shooting Star; Shooting Ride; Cosmic Pinball | Na freada a mão com o item encosta de leve no tronco. |
| 25 | Basalt | Nenhum defeito próprio visto. | Recebeu o ajuste geral: boca presa à superfície do rosto. | Boulder Roll; Basalt Bed; Skipping Stone | Nenhum. |
| 26 | Cobalt | Nenhum defeito próprio visto. | Recebeu o ajuste geral: boca presa à superfície do rosto. | Fragile Tiptoe; Collector's China; Spinning Plates | Nenhum. |
| 27 | Clockwork | Nenhum defeito próprio visto. | Recebeu o ajuste geral: boca presa à superfície do rosto. | Tick Tock March; Wind It Back; Twelve O’Clock | Nenhum. |
| 28 | Monarch | O forro da capa aparecia através do pano. | Pano e forro refeitos em faces únicas. Recebeu o ajuste geral: boca presa à superfície do rosto e capa com peso e colisão nas pernas. | Royal Prance; Royal Seal; Checkmate | Nenhum. |
| 29 | Divinity | Nenhum defeito próprio visto. | Recebeu o ajuste geral: boca presa à superfície do rosto. | Slow Ascension; Absolution; Wrong Cloud | Na vitória o cetro passa rente à cabeça por um instante. |
| 30 | Poppy | Nenhum defeito próprio visto. | Recebeu o ajuste geral: boca presa à superfície do rosto. | Garden Skip; Poppy Nap; She Loves Me Not | Nenhum. |
| 31 | Carnivora | Nenhum defeito próprio visto. | Recebeu o ajuste geral: boca presa à superfície do rosto. | Snap Lunge; Snack Time; Yo-Yo Vine | Nenhum. |
| 32 | Mycelium | No encerramento da cena final o cogumelo tampava o herói. | Câmera do encerramento refeita, com o herói inteiro à vista. Recebeu o ajuste geral: boca presa à superfície do rosto. | Spore Bounce; Fairy Ring; Bounce House | Nenhum. |
| 33 | Drought | Nenhum defeito próprio visto. | Recebeu o ajuste geral: boca presa à superfície do rosto. | Dune Trudge; A Thousand Dry Years; Oasis | Nenhum. |
| 34 | Toxic | Nenhum defeito próprio visto. | Nada a corrigir. | Meltdown Slosh; Safe Disposal; Bubble Trouble | Nenhum. |
| 35 | Tuner | Nenhum defeito próprio visto. | Recebeu o ajuste geral: boca presa à superfície do rosto. | Vibrato; Bass Drop; This One Goes to Eleven | Nenhum. |
| 36 | Disco | Nenhum defeito próprio visto. | Recebeu o ajuste geral: boca presa à superfície do rosto. | Moonwalk; Star of the Floor; Dance Battle | Nenhum. |
| 37 | New Moon | No poder e na vitória a lua cheia passava na frente e tampava o rosto. | A lua nasce atrás da cabeça, como um halo, e volta para a mão pelo lado. Recebeu o ajuste geral: boca presa à superfície do rosto. | Tiptoe Sneak; Moonlight Hammock; Lights Out | Nenhum. |
| 38 | Maestro | No encerramento da cena final o inimigo tampava o herói. | Câmera do encerramento refeita, com o herói inteiro à vista. Recebeu o ajuste geral: boca presa à superfície do rosto. | Allegro; Final Note; Crescendo | Nenhum. |
| 39 | Squeezebox | Nenhum defeito próprio visto. | Recebeu o ajuste geral: boca presa à superfície do rosto. | Polka Kick; Shadow Accordion; Polka Bump | Nenhum. |
| 40 | Cross-Stitch | Nenhum defeito próprio visto. | Recebeu o ajuste geral: boca presa à superfície do rosto. | Running Stitch; Unstitched; Patch Job | Nenhum. |
| 41 | Harvest | Nenhum defeito próprio visto. | Recebeu o ajuste geral: boca presa à superfície do rosto. | Scarecrow Flop; Harvest of the Week; Scarecrow Duty | Nenhum. |
| 42 | Frost | Nenhum defeito próprio visto. | Recebeu o ajuste geral: boca presa à superfície do rosto. | Ice Skate; Cruel Spring; Snow Globe | Nenhum. |
| 43 | Absolute Zero | Nenhum defeito próprio visto. | Recebeu o ajuste geral: boca presa à superfície do rosto. | Frozen Stiff; On the Rocks; Curling Gold | Nenhum. |
| 44 | Revenant | O forro da capa aparecia através do pano. | Pano e forro refeitos em faces únicas. Recebeu o ajuste geral: boca presa à superfície do rosto e capa com peso e colisão nas pernas. | Undead Sprint; Here Lies, More or Less; Group Hug | Nenhum. |
| 45 | Inkborn | Nenhum defeito próprio visto. | Recebeu o ajuste geral: boca presa à superfície do rosto. | Ink Dive; What Do You See?; Portable Hole | Nenhum. |
| 46 | Sketch | Nenhum defeito próprio visto. | Recebeu o ajuste geral: boca presa à superfície do rosto. | Flipbook; Drafting Error; Flip Book | Nenhum. |
| 47 | Toybox | Nenhum defeito próprio visto. | Recebeu o ajuste geral: boca presa à superfície do rosto. | Wind-Up Waddle; Jack-in-the-Box; Wind-Up | Nenhum. |
| 48 | Origami | Nenhum defeito próprio visto. | Nada a corrigir. | Paper Plane; A Thousand Folds; Paper Plane | Nenhum. |
| 49 | Pixel | Nenhum defeito próprio visto. | Recebeu o ajuste geral: capa com peso e colisão nas pernas. | Lag Spike; Line Clear; Continue? | Nenhum. |
| 50 | Wild West | Nenhum defeito próprio visto. | Recebeu o ajuste geral: boca presa à superfície do rosto. | Invisible Horse; Wanted, Dead or Napping; High Noon | Nenhum. |
| 51 | Anubis | Nenhum defeito próprio visto. | Nada a corrigir. | Jackal Stride; Weight of the Feather; Walk Like a Hieroglyph | Nenhum. |
| 52 | Extinction | Nenhum defeito próprio visto. | Recebeu o ajuste geral: boca presa à superfície do rosto. | Impact Leap; Extinction Event; Fossil Record | Nenhum. |
| 53 | Obsidian | Nenhum defeito próprio visto. | Recebeu o ajuste geral: boca presa à superfície do rosto. | Knife Zigzag; Black Glass Garden; Seven Mirrors | Nenhum. |
| 54 | Scarab | Nenhum defeito próprio visto. | Recebeu o ajuste geral: boca presa à superfície do rosto. | Dung Beetle Push; Golden Ball; Carried Away | Na vitória o cajado passa rente à cabeça por um instante. |
| 55 | Ace of Clubs | Nenhum defeito próprio visto. | Recebeu o ajuste geral: boca presa à superfície do rosto. | Cartwheel Shuffle; House of Cards; 52 Pickup | Nenhum. |
| 56 | Opera | O forro da capa aparecia através do pano. | Pano e forro refeitos em faces únicas. Recebeu o ajuste geral: boca presa à superfície do rosto e capa com peso e colisão nas pernas. | Phantom Creep; Final Act; High C | Nenhum. |
| 57 | Void | Nenhum defeito próprio visto. | Recebeu o ajuste geral: boca presa à superfície do rosto. | Trapdoor Hop; Endless Fall; It Looked Back | Na finalização o cetro passa rente ao quadril por um instante. |
| 58 | Jester | Nenhum defeito próprio visto. | Recebeu o ajuste geral: boca presa à superfície do rosto. | Backflip Fool; Spring-loaded Joke; Ba Dum Tss | Nenhum. |
| 59 | Dice | Nenhum defeito próprio visto. | Recebeu o ajuste geral: boca presa à superfície do rosto. | Lucky Tumble; Lucky Twelve; Go to Jail | Nenhum. |
| 60 | Specter | Nenhum defeito próprio visto. | Recebeu o ajuste geral: boca presa à superfície do rosto. | Ghost Drift; Soul Lamp; Scared Out of His Skin | Nenhum. |
| 61 | Plague | Nenhum defeito próprio visto. | Recebeu o ajuste geral: boca presa à superfície do rosto. | Crow Hop; Side Effects; Say Aaah | Nenhum. |
| 62 | Gargoyle | Nenhum defeito próprio visto. | Nada a corrigir. | Perch Leap; Garden Piece; Dead Weight | Nenhum. |
| 63 | The Count | O forro da capa aparecia através do pano. | Pano e forro refeitos em faces únicas. Recebeu o ajuste geral: boca presa à superfície do rosto e capa com peso e colisão nas pernas. | Coffin Slide; Invitation to Sleep; Dinner Is Served | A capa junta por um instante no giro do poder. |
| 64 | Lightkeeper | Nenhum defeito próprio visto. | Nada a corrigir. | Storm Watch; Beam Me Home; Right of Way | Nenhum. |
| 65 | Lionheart | Nenhum defeito próprio visto. | Recebeu o ajuste geral: boca presa à superfície do rosto. | Lion Bound; Ladies and Gentlemen; Human Cannonball | Nenhum. |
| 66 | Moth | Nenhum defeito próprio visto. | Recebeu o ajuste geral: boca presa à superfície do rosto. | Lost Flutter; Second Chance; Bug Zapper | Nenhum. |
| 67 | Taurus | Nenhum defeito próprio visto. | Recebeu o ajuste geral: boca presa à superfície do rosto. | Bull Rush; Exit Through the Fence; Olé! | Nenhum. |
| 68 | Phoenix | Nenhum defeito próprio visto. | Recebeu o ajuste geral: boca presa à superfície do rosto. | Fire Swoop; Ashes to Chick; Reborn | Nenhum. |
| 69 | Serpent | No encerramento da cena final a serpente tampava o herói. | Câmera do encerramento refeita, com o herói inteiro à vista. Recebeu o ajuste geral: boca presa à superfície do rosto. | Slither; Charmed, I'm Sure; Knot Today | Na entrada, ao se erguer, a mão passa pela frente do rosto. |
| 70 | Blacksmith | Nenhum defeito próprio visto. | Recebeu o ajuste geral: boca presa à superfície do rosto. | Heavy Haul; Lucky Strike; Forged | Nenhum. |
| 71 | Volcano | Nenhum defeito próprio visto. | Recebeu o ajuste geral: boca presa à superfície do rosto. | Pressure Pop; Science Fair; Hot Potato | Nenhum. |
| 72 | Alchemist | Nenhum defeito próprio visto. | Recebeu o ajuste geral: boca presa à superfície do rosto. | Do Not Spill; All That Glitters; Bottoms Up | Nenhum. |
| 73 | Aurora | Nenhum defeito próprio visto. | Recebeu o ajuste geral: boca presa à superfície do rosto. | Ribbon Leap; Gift from the North; Northern Slide | Nenhum. |
| 74 | Architect | Nenhum defeito próprio visto. | Recebeu o ajuste geral: boca presa à superfície do rosto. | Right Angles; Floor Plan; Load Bearing | Nenhum. |
| 75 | Original | Nenhum defeito próprio visto. | Recebeu o ajuste geral: boca presa à superfície do rosto e capa com peso e colisão nas pernas. | First Flight; Double Spread; Splash Page | Nenhum. |
| 76 | Sharkfin | Nenhum defeito próprio visto. | Recebeu o ajuste geral: boca presa à superfície do rosto. | Fin Swim; Ankle Deep; A Bigger Boat | Nenhum. |
| 77 | Frosting | Nenhum defeito próprio visto. | Recebeu o ajuste geral: boca presa à superfície do rosto. | Sugar Rush; Cherry on Top; Make a Wish | Nenhum. |
| 78 | Stinger | No encerramento da cena final o pote tampava o herói. | Câmera do encerramento refeita, com o herói inteiro à vista. Recebeu o ajuste geral: boca presa à superfície do rosto. | Desert Skitter; Hot Air; Honey Trap | Nenhum. |
| 79 | Stained Glass | Nenhum defeito próprio visto. | Recebeu o ajuste geral: boca presa à superfície do rosto. | Kaleidoscope Turn; Holy Light; Kaleidoscope | Nenhum. |
| 80 | Wrecker | Nenhum defeito próprio visto. | Recebeu o ajuste geral: boca presa à superfície do rosto. | Piston Stomp; Heavy Recycling; Wrecking Ball | Nenhum. |
| 81 | Pumpkin | O forro da capa aparecia através do pano. | Pano e forro refeitos em faces únicas. Recebeu o ajuste geral: capa com peso e colisão nas pernas. | Loose Head Bounce; October Home; Trick or Treat | Na entrada, encolhida, a mão toca a abóbora por um instante. |
| 82 | Reverb | Nenhum defeito próprio visto. | Recebeu o ajuste geral: boca presa à superfície do rosto. | Knee Slide Solo; B-Side; Stage Dive | Nenhum. |
| 83 | Blossom | Nenhum defeito próprio visto. | Nada a corrigir. | Petal Waltz; Planted; Ripe | Nenhum. |
| 84 | Ivory | Nenhum defeito próprio visto. | Nada a corrigir. | Shoulder Avalanche; Snowball Effect; New World Record | Nenhum. |
| 85 | Mirage | Nenhum defeito próprio visto. | Recebeu o ajuste geral: boca presa à superfície do rosto. | Magic Seat; Three Wishes Denied; Time’s Up | Nenhum. |
| 86 | Sentinela CK | Íris castanha, e o pedido é azul. | Íris azul em todos os estados e telas. Rosto, cabelo e barba não mudaram. A armadura viva foi revista em entrada, parada, freada e travessura, e segue contínua. Recebeu o ajuste geral: boca presa à superfície do rosto. | Flux Glide; Pocket Size; Good Night, City | Personagem original do Gustavo, com nome definitivo. |
| 87 | Oracle CK | Máscara, capuz e capa com pouca leitura, parada genérica e parecida com a do Kairo. | Máscara facetada e capuz refeitos, capa com forro verde e física corrigida, brilho contido. Parada nova, em que ela consulta o orbe e bate o cajado no chão, e corrida nova com o cajado plantando a cada duas passadas. | Prophet Stride; Checked Out; Any Door You Like | O cajado brota do piso ao lado da mão e só depois é segurado. Em um instante do poder a ponta da bota aparece ao lado da capa. |
| 88 | Bong | A capa vermelha se amassava e mostrava o avesso. | Capa refeita em faces únicas, com peso, caimento e colisão nas pernas. Vista de costas, na cena final e nas quatro direções. Recebeu o ajuste geral: boca presa à superfície do rosto. | Bell Charge; Lunch Bell; Domino Hour | Na finalização a mão passa rente ao quadril por um instante. |
| 89 | ZolaCK | Andar genérico, sem peso de máquina. | Trote pesado refeito pelo vídeo de referência, Heavy Firmware: passada longa que paira no ar, calcanhar esticado à frente, tronco reto e antebraços na altura da cintura. A freada planta os dois pés bem abertos. Os dois rostos seguem voltados para a frente. | Heavy Firmware; Recycle Bin; Are You Sure? | Nenhum. |
| 90 | Senhor ConneCK | Cabelo diferente do logotipo e corrida estranha. | Cabelo refeito a partir do logotipo. A corrida virou levitação, Office Hours, escolhida depois de comparada com uma versão no chão. É só visual e não muda a regra. Recebeu o ajuste geral: boca presa à superfície do rosto. | Office Hours; Graduation Day; Extra Credit | Nenhum. |
| 91 | Kairo | Nenhum defeito próprio visto. | Nada a corrigir. | Low Orbit; In Sync; Constellation | Nenhum. |
| 92 | italiCK | Nenhum defeito próprio visto. | Nada a corrigir. | Espresso Delivery; Uno, Due, Pizza; La Via Della Pizza | Nenhum. |
| 93 | Baron CK | A corrida não lembrava um ninja. | Corrida nova, Gilded Shinobi: corpo baixo, passo curto, sabre firme atrás e rastro dourado e violeta. | Gilded Shinobi; The Golden Line; Long Live The Light | O caminho até o Baron depende das 200 fases, e 49 existem. Testado com save completo. |

## Limites desta rodada

- Tudo foi visto em quadros parados, em sequência, num navegador sem placa de vídeo. Nada foi testado em iPhone.
- O vídeo do andar do Zola mostra cerca de um segundo de corrida, sempre de três quartos; as vistas de costas e de frente são interpretação.
- Não há som no jogo.
- A aprovação artística final é do Gustavo.
