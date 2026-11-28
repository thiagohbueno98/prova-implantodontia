# Implantodontia — Estudo (2º semestre 2026)

Site estático de estudo para o exame anual de Implantodontia, no mesmo formato do
[site de Microeconomia](https://github.com/thiagohbueno98/prova-microeconomia).

**Acesse:** https://thiagohbueno98.github.io/prova-implantodontia/

## O que tem

- Resumos por aula, laboratórios interativos e jogos (ordenar etapas, classificar)
- Questões comentadas, flashcards, simulado e cronograma

O progresso fica salvo no navegador (localStorage).

## Imagens

As fotos, radiografias e figuras em `assets/img/` vêm do Wikimedia Commons e de
artigos de acesso aberto (licença CC BY, obtidos pelo repositório aberto do PMC).
Autor, licença e link da fonte aparecem na legenda de cada imagem
(lista completa em `assets/imagens.js`).

## Rodar localmente

Abra `index.html` no navegador. Não há build nem dependências.

## Estrutura

```
index.html            layout e estilos
assets/util.js        utilidades e widgets (gráficos SVG, jogos)
assets/labs.js        laboratórios interativos
assets/questoes.js    banco de questões
assets/conteudo.js    resumos (parte 1)
assets/conteudo2.js   resumos (parte 2)
assets/app.js         rotas, questões, flashcards e simulado
```
