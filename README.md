# Tao Meditation

PWA pessoal de meditação guiada (em inglês) para depois do treino: 12 sessões curtas (3, 4 ou 5 min) de tipos variados (respiração, corpo, atenção, gentileza, verso do Tao), e um cartão **surprise** que sorteia uma sessão que não está entre as 4 últimas feitas. Os trechos do Tao Te Ching vêm da versão de Ursula K. Le Guin.

**O livro nunca entra no repositório.** O app lê o EPUB que você carrega no próprio aparelho e guarda os capítulos no IndexedDB do navegador. O `.gitignore` bloqueia `*.epub`.

## Publicar
1. Suba esta pasta para um repositório no GitHub.
2. Ative o GitHub Pages (Settings → Pages → branch `main`, pasta `/`).
3. No Android, abra o link no Chrome → menu → *Instalar app*.
4. No app, toque em **Load EPUB** (ou **Replace EPUB**) e escolha o EPUB da Le Guin (Shambhala, 1997). O importador lê o sumário (`toc.ncx`) e pega só os poemas: os comentários dela depois dos capítulos ficam de fora.

## Estrutura
- `sessions/*.json`: roteiros (liste novos em `sessions/index.json`); `sessions/pools.json`: bancos de frases compartilhados (ex.: as intros do pós-treino)
- `js/player.js`: executa os roteiros e distribui o tempo dos passos `fill`
- `js/speech.js`: voz do navegador (Web Speech API), ou a voz natural quando escolhida
- `js/neural.js`, `js/piper-worker.js`, `js/piper-core.js`: as duas vozes (Jenny e Alan), Piper rodando no aparelho; o modelo é baixado uma vez do Hugging Face. O ajuste de cada voz (andamento, ritmo, tom, pausa, sala) fica em `NEURAL_VOICES`. Motor em `vendor/` (veja `vendor/README.md`)
- `js/audio.js`: sino e sons de respiração (Web Audio API)
- `js/journal.js`: diário só no aparelho (localStorage): sessões, minutos, humor e versos guardados com ♡; também diz ao surprise quais sessões foram feitas por último
- `js/epub.js`, `js/zip.js`: importação do EPUB sem dependências
- `js/store.js`: IndexedDB e preferências

## Formato dos roteiros

Campos do roteiro: `title`, `short` (a palavra do cartão), `description` (aparece embaixo dos cartões), `icon` (`dots`, `square`, `wave`, `tide`, `body`, `enso`, `pulse`, `release`, `leaf`, `squeeze`, `drop`, `ear`, `heart`; desenhos em `ICONS` no `js/app.js`), `durations` (sempre dentro de 3 a 5), `closing` (tema do trecho que aparece no fim; `none` para nenhum; sem ele, um tema ao acaso).

| tipo | campos |
|---|---|
| `speak` | `text`, **ou** `variants` (lista), **ou** `pool` (nome em `pools.json`): com lista, uma frase por dia, girando pela semana |
| `pause` | `seconds` **ou** `fill` (peso) |
| `bell` | `strikes` |
| `tao` | `theme` (stillness / softness / letting-go / nature) e `maxLines`, **ou** `chapter` + `stanzas` fixos; `lineGap` (s entre versos) |
| `breath` | `pattern` `{inhale, inhale2?, hold?, exhale, holdOut?}` (`inhale2`: segunda inspiração curta, o suspiro fisiológico), `count` `{to, voiced: none/first-round/all}`, `cues` (nº de respirações com "In/Hold/Out" falado), `seconds` **ou** `fill` |

Qualquer passo aceita `minMinutes` / `maxMinutes`: ele só entra quando a duração escolhida está nesse intervalo. Assim o mesmo roteiro serve de 3 a 5 min.

Os passos com `fill` dividem o tempo que sobra até a duração escolhida, em proporção aos pesos.

Com `theme`, o app sorteia um capítulo do tema e uma estrofe curta, evitando os 30 capítulos lidos mais recentemente (temas em `js/tao.js`).

## Testar
Adicione `?fast=20` ao endereço para rodar 20× mais rápido, sem voz.
Ao alterar arquivos, aumente `VERSION` em `sw.js`.
