# Testes do Vale das Cinzas

Cada arquivo abre o jogo em um navegador sem tela, joga uma parte e guarda fotos.

```
npm i playwright && npx playwright install chromium
bash tudo.sh y4 y6 y12 y20 y26 y30 y36 y39
```

- `y*`: telas, combate, mundo, amigos, capítulos
- `x*`, `d*`: partes mais antigas. `d12` procura o herói preso no Labirinto, `d13` joga 6 minutos em cada região
- `on*`: online, com 2 ou 3 jogadores. Precisam da pasta do servidor: `VALE_PC=/caminho/ node on9.js`
- `pf*`, `md*`: medições de desempenho
- `saves.json`: um progresso inventado, só para teste
