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

## Conteúdo do livro (privado, com senha)

Figuras e trechos do livro de referência (Misch, 3ª ed.) são de uso pessoal de
estudo e **não ficam em claro no repositório**: `assets/livro/*.bin` são
cifrados (AES-256-GCM, chave derivada da senha com PBKDF2) e só abrem no site
depois de digitar a senha. A fonte em claro fica numa pasta local fora do repo.

Para regenerar depois de mudar a pasta privada:

```
LIVRO_SENHA='...' node tools/build-livro.mjs ../livro-privado
```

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
