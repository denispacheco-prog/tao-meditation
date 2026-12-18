# Tao Meditation

PWA pessoal de meditação guiada (em inglês) para depois do treino na academia:
sessões curtas (3 a 5 min) de tipos variados, com trechos do Tao Te Ching na
versão de Ursula K. Le Guin, publicado no GitHub Pages
(https://denispacheco-prog.github.io/tao-meditation/). HTML + CSS + JS puro,
sem framework, sem dependências e sem etapa de build. Estrutura e formato dos
roteiros estão no `README.md`.

## Regras

- **Só pós-treino.** O dono usa o app apenas depois da academia, sem tempo
  para sessões longas. Em 18/12/2026 saíram os modos practice, journey e
  timer; sessão nova deve caber em 3 a 5 min.
- **O livro nunca entra no repositório (público).** A versão de Le Guin tem
  direitos autorais: o app lê o EPUB no aparelho e guarda os capítulos no
  IndexedDB. Nada de `.epub`, nem trechos do livro copiados para o código, os
  roteiros ou os testes. O `.gitignore` bloqueia `*.epub`; não o afrouxe.
- **Toda mudança de arquivo pede `VERSION` nova em `sw.js`**, senão
  o app instalado continua servindo a versão antiga do cache. Arquivo novo
  (um roteiro em `sessions/`, um script em `js/`) também precisa entrar na
  lista `FILES` do `sw.js`, ou não funciona offline.
- **Roteiro novo:** crie o `.json` em `sessions/`, liste em
  `sessions/index.json` e no `FILES` do `sw.js`.
- **Bibliotecas só em `vendor/`, com versão fixa na pasta; nada de CDN.** O
  site divide a origem com o artigos, que guarda um token no localStorage.
  Origem e licenças em `vendor/README.md`.
- **Teste rápido:** abra com `?fast=20` (20× mais rápido, sem voz).
- **O projeto é editado em mais de uma máquina.** Rode `git pull` antes de
  mexer.
- **Pergunte antes de commitar ou dar push.** O dono confirma cada um.
