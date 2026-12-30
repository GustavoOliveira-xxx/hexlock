# Soluções registradas

Gerado por `node src/build/fases.mjs`, que resolve cada fase, repete a sequência nas regras do jogo e confere que ela vence no mínimo de jogadas.

## Fases prontas

| Fase | Nome | Solução normal | Solução com a moeda |
|---|---|---|---|
| 1-01 | Opening Night | ↓ ← → ↑ | ↓ ↑ ← ↓ ← → |
| 1-02 | Boo! | ← ↑ ↓ → ↑ ← | ↑ ↓ ← ↑ ↓ → ↑ ← |
| 1-03 | Corner Seat | → ↓ ↓ ← → ↑ | ↑ ↓ → ↓ ↓ ← → ↑ |
| 1-04 | Crystal Row | ↑ ← ↓ ↑ → ↓ ↑ | ↑ ← ↓ ← ↓ ↑ → ↓ ↑ |
| 1-05 | Popcorn | ↓ ↓ → ← ↓ ↑ | → ↓ ← ↑ ← ↓ ↓ ↑ |
| 1-06 | Pass It On | ↓ → → ↑ ↓ ← ↑ ↑ | ↓ → → ↑ ↑ → ← ↓ ← ↑ ↑ |
| 1-07 | Double Feature | ↓ → ← ↑ → ↑ | ← ↑ ↓ ↓ → ← ↑ → ↓ |
| 1-08 | Usher | → ↑ ← ↓ ↑ ← ↓ → | → ↑ ← ↓ ↓ → ← ↑ ↑ → |
| 1-09 | Bubblegum | → ↓ ← ↓ ← ↑ → ↑ | → ↓ ← ↑ ← ↓ → ↑ → ↑ |
| 1-10 | Trailer | ↓ ← → ↑ ↑ ← ↑ ↓ | ↓ ← → ↑ ↑ ↑ ← → ← ↓ |
| 1-11 | Reel Change | ↑ → ← ↓ → → → ↑ ← ← | ↑ → ← ↓ → → ↑ ↓ → ↑ ← ← |
| 1-12 | The End? | ↓ → → ↓ ← ↑ → ↑ ↓ → → ↑ | ↓ → ↑ → ← ↓ → ← ↑ → ↑ ↓ → → ↑ |
| 2-01 | Last Train | → ↑ ↓ ← ↑ → ← | → ↑ → ← ↓ → ← ↑ → |
| 2-02 | All Aboard | ↑ ← → ↓ ← → ← | ← ↑ ← ← → ↓ ← → ← → |
| 2-03 | Night Watch | ↓ ↑ → ↓ ← → ↓ → | → ↓ ↓ ↓ → ↑ ↓ ← ↑ ↓ → |
| 2-04 | Suitcases | ↓ ↓ → ↓ ↓ → ↑ ← ↑ | ↓ ↓ → ↓ ↓ → ↑ ↑ → ← ↓ |
| 2-05 | Shift Change | ↓ ↓ ↑ → ↓ → ↓ ← ↑ | ↓ ↓ ↑ → ↓ ↓ → ↑ ↑ ← ↓ → |
| 2-06 | Crossing | ← ↓ → ↓ ↓ ← ← ↑ → | ← ↓ ↑ ↓ → ↑ ↓ ↓ ← ← ↑ → |
| 2-07 | Wrong Number | ↓ ↑ ← ↑ → ↓ ↓ ← ↑ | ↓ ↑ ← ↓ ↑ → ↓ ↓ ← ↑ |
| 2-08 | Hold the Line | ↑ ↓ ↑ ← ← ↓ → ↑ ← ↓ | ↓ ← ↑ ↓ → ↑ ← ← ↓ → ↑ ← ↓ |
| 2-09 | Turnstile | ↓ ← ↓ ← ↑ → ↓ → → ↑ | ← ↑ → ↓ ← ↓ ↓ ← ↓ → → ↑ |
| 2-10 | Express | ↑ ↓ ← → ↑ ↑ → ← ↓ ↑ | ↑ ↓ ← → ↑ ← → ↓ ↑ ← ↓ ↑ |
| 2-11 | Party Line | ↓ ← ↑ ↑ ↓ ↑ → ↑ ← ↓ | ↓ ← ↓ ↑ ← → ↓ ← ← ← ↑ ← ↓ |
| 2-12 | Lost Property | ↑ ↓ ← ↑ ↑ ↓ → → → → ↑ ↑ ↓ | ↑ ↓ ← ↑ ↓ → → → → ↑ ↑ ↑ → ↓ ← |
| 3-01 | Loose Vines | ↓ → ↑ ↓ ← ← ← | → ← ↓ → ↑ ↓ ← ← ← |
| 3-02 | Tangled | ← ↑ → ↓ ↓ → → ↑ ↓ | ← ↑ → ↓ ↓ → ↓ → ↑ ↓ |
| 3-03 | Tough Nut | ↑ ← ↑ → ↓ ← ↑ ← ↑ ↓ | ↑ ← → ← ↑ → ↑ → ← ↑ ← ↓ ↑ |
| 3-04 | Sprinkler | ← ↓ → ↑ ↓ ↑ ↓ → ↑ ← | ← ↓ → ↑ ↓ ↑ ← → → ↓ ← ← → |
| 3-05 | Timber! | → ↓ ← ↑ ← ↑ → ↓ → | → ↑ ← → ↓ ← ↑ ← ↑ → ↓ → |
| 3-06 | Bridge | → ↓ ↓ → ↑ ↑ ← → ← ↓ | → ↓ ↓ → ↑ ↑ ← → ← ← ↓ → |
| 3-07 | Snack Time | → ← ↑ ↓ ↑ → → ↓ ↑ | → ← ↑ ↓ ↑ → ← ↓ → ↑ → ↑ |
| 3-08 | Feeding Hour | → ↑ → ↓ ↓ ← ← ↑ ← | → ↑ → ↓ ↓ ← ↑ → ↑ ↓ ← ↑ |
| 3-09 | Pollen | ↓ ← ← ↓ ← ↑ ↑ ← ↑ ↑ → | ↓ ← ← ↑ ↓ ← ↑ ↑ ← ↑ ↑ → |
| 3-10 | Overgrown | → → ↑ ↑ → ← → → ↓ ← | → → ↑ ↑ → ← → → ↓ ↓ ↑ ← |
| 3-11 | Shell Game | → ← ← ↓ ↓ ↓ → ↑ ↑ ↑ ↑ ← | ↓ ↑ ← ↓ → ↑ ↑ ↑ ← ← ↓ ↓ ↑ → |
| 3-12 | Greenhouse Effect | ↑ ↑ ← ← ↓ ↑ ← → ↓ ← ← ↑ | ← → ↑ ← ↑ → ← ← ← → ↓ ← ↑ ↑ |
| 4-01 | Round and Round | ↑ ↓ → ← ← → ↑ | ↑ ↓ → → ← ↑ ↓ → ↑ |
| 4-02 | Hitch a Ride | ← → ← ↓ ↑ ← → ↑ ← | ← → ← ↓ ↑ ← ↓ ↑ → ↑ ← |
| 4-03 | Jack Jump | → ↑ ← ↓ ← ↓ ← ↑ → ↓ | ← → ↑ ← ↑ ↓ ← ↓ ← ↑ → ↓ |
| 4-04 | Balloon | ↑ → ↓ ← ← → ↑ ← | → → ↑ ↓ ← ← ↑ → ↓ ← |
| 4-05 | Counter Spin | → → → ↓ ← ↓ → ↑ → ↓ | → → → ↑ ↓ ← ← ↓ → ↑ → ↓ |
| 4-06 | Ring Toss | ↓ → ↑ ↑ ← ↓ ← ↑ | ↓ → ↑ ↑ ← ↑ ← → ↓ ← ↑ |
| 4-07 | Ferris Wheel | ← → → ← ↓ ↑ ← ↓ ↑ ↑ | ← → → ↓ ↑ ← ↓ ↑ ← ↓ ↑ ↑ |
| 4-08 | Cotton Candy | ↓ → → → ↑ ← ← ↑ → ↓ | ↓ ← ↑ ↓ → → → ↑ ← ← ↑ → ↓ |
| 4-09 | Bumper Cars | → ↓ ← ← ← ↑ → ↑ → ↓ | ↑ → ↓ → ← ↑ ↓ → ↑ ↓ ← |
| 4-10 | Fun House | → ↓ ← ↓ ↑ ← → ↑ → ← ↑ → | ↑ ↓ ↑ → ↓ ↓ ← ↓ ↑ ← → ↑ ← ↑ → |
| 4-11 | Closing Time | ↑ → ↓ ↑ → ↑ ↑ → ↓ → ↑ ← | ↑ → ↓ ↑ → → ↑ → ← ↓ → ↑ ← |
| 4-12 | The Organ Grinder | ↑ ↓ ↑ ← → ↓ ← ↑ ↑ ↓ → ↑ ← → ↓ | ↑ ↓ ↑ ← → ↓ ← ↑ ↑ ← → ↑ ↓ ↑ ← → ↓ |
| T1-01 | Double Exposure | ↓ → ↑ ← ← ↓ ↓ ↓ → ← ↑ | ↓ → ↑ ← ← ↓ ↓ ↓ → → ↑ ↓ ← ↑ |

## Ensaios, sem moeda

| Fase | Nome | Solução |
|---|---|---|
| 5-01 | Rip Current | ↓ ← ↑ → ↓ ↓ ↓ ↑ |
| 5-03 | Short Fuse | ← ↓ → ← ↓ → ↑ ↑ ← ← |
| 5-04 | Nine Lives | ↑ → ↓ → ↓ ← ↑ → ↑ |
| 6-01 | Thin Ice | ↑ ← ↓ → ← ↓ → ← |
| 6-03 | Cold Shoulder | ↓ ↓ ← ↑ ↓ → ↑ ↑ ↑ → |
| 6-04 | Mind the Gap | ↑ → ↑ ← → ↓ ← ↓ ← |
| 7-01 | Room Service | ↓ → ← → ↑ ← ↓ ← |
| 7-03 | Copycat | ↓ ↑ → ↓ → ↑ ← ↓ → |
| 7-12 | Madame Chandelier | ↑ ↓ → ← ↓ → ↑ ← ↑ → ↓ ← |
| 8-01 | Odd and Even | → ↓ → ↓ ← → ↑ ← |
| 8-03 | Cuckoo | ← ↑ ← → ↓ ← ↑ → ↑ |
| 8-04 | Lights Out | ↓ → ← ↑ → ↓ ← ↓ → ↑ |
| 9-01 | Curtain Call | ↓ ↑ ← ↓ ↓ → ← ↑ |
| 9-03 | Laugh Now, Cry Later | → → ← ↓ ← ↑ → ↑ → ↓ |
| 9-04 | Trapeze | ← ↑ → ↓ ↓ → ↓ ↑ ↓ ↑ |
| 10-01 | The Light Eater | ↓ → ↑ ← ↑ ↓ ← ↑ → |
| 10-02 | Echo | ↑ ← → ↓ ← ↑ ← ↓ ← |
| 10-12 | Penumbra | ↑ ← ↓ → ↑ ← → ← ↑ → ← ↓ ← ↑ ← → |
