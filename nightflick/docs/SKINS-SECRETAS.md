# Skins Secretas CK

Categoria permanente, separada das 86 skins regulares. Hoje tem uma skin jogável. **Nome, pista e enigma são propostas à espera de aprovação.**

## Como funciona

| Regra | Como está no jogo |
|---|---|
| Contagem | 86 regulares e 1 secreta. A secreta tem contador próprio (0 de 1, depois 1 de 1) e não entra no 86/86 |
| MorphPop | A secreta não está no sorteio, não custa moeda e não aparece como repetida |
| Obtenção | Achar a pista, resolver o enigma uma vez. A skin é gravada na hora, para sempre |
| O que não existe | Sorte, compra, prazo, repetição forçada, tempo de reação ou procurar pixel |
| Vantagem | Nenhuma. É só aparência |
| Repetir | O enigma pode ser rejogado. Não entrega nada de novo nem mexe nas moedas |
| Save antigo | Moedas, skins, aberturas e skin equipada continuam iguais. Quem já venceu a 1-12 vê a pista ao abrir |

Antes da 1-12, a coleção mostra só uma silhueta. Não há nome, nem promessa de outras skins.

## Proposta para avaliar

- **Nome provisório:** Sentinela CK.
- **Pista:** depois da 1-12, o projetor na figura do mundo 1, no mapa, continua ligado. A tela de vitória da 1-12 avisa que há algo no mapa. Tocar nele mostra o verso: "Six in the dark, one in the doorway. Do not chase them. Let the V do it." Há uma dica gratuita.
- **Enigma CK-01, "First Light":** sete sombras e quatro cristais em forma de V. Seis caem com a luz refletida pelo V e só a última cai pelo golpe. Usa só peças que o mundo 1 já ensinou.

<details><summary>Solução (estraga a surpresa)</summary>

↓ → ↑ ← ↓ ← ↑, sete jogadas. O buscador provou que é a única solução curta e que, sem os cristais, a fase não tem saída.

</details>

- **Revelação:** silhueta, um V de luz desenhado sobre ela, clarão e entrada da skin. Pode ser pulada. Depois, equipar, ver a ficha ou jogar.

## Acrescentar outra no futuro

1. Um registro novo em `SECRETAS`, em `src/web/secretas.js`, com ID próprio e permanente. O modelo entra em `src/secretas/`.
2. O enigma em `ENIGMAS`, no mesmo arquivo.
3. Movimento em `src/atuacao/s.txt`, golpe em `src/web/finais-s.js`, cena final em `src/web/cenas-s.js` e corrida em `src/web/corridas.js`.
4. Rodar `node src/build/secretas.mjs` (regras e solução) e `node src/build/fluxosec.mjs a` até `e` (o caminho inteiro na página).

Só entra na tela quem tem `estado: 'playable'`. Um ID que o jogo não conhece é preservado no save.
