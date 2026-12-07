# Task B: Flashcards de Estudo (Spec-Driven)

Aplicação de flashcards de cultura geral, feita com GitHub Spec Kit e Claude. É um site estático,
sem backend e sem passo de build.

## Funcionalidades

- 8 cartões com frente e verso (`site/cards.js`).
- Clicar no cartão (ou Enter ou Espaço) vira-o.
- Marcar cada cartão como "Sei" ou "Rever". "Anterior" permite voltar atrás e mudar a marca.
- "Baralhar" dá uma nova ordem e recomeça a sessão.
- Progresso "Cartão k de N" com barra.
- Resumo final com "Recomeçar" (baralho todo, baralhado) e "Estudar só os Rever".
- Responsivo de 360 px a desktop, utilizável só com o teclado e respeita o movimento reduzido.

## Abrir

Faz duplo clique em `site/index.html`. Não há nada a instalar.

## Testes

Os testes de unidade da lógica só precisam do Node (18 ou mais recente):

```bash
cd TaskB && node --test tests/
```

Os cenários manuais de validação estão em `specs/001-study-flashcards/quickstart.md`.

## Publicar no Netlify

- Pelo repositório: *base directory* `TaskB`. O `netlify.toml` já indica a pasta `site` para publicar.
- Ou arrastar a pasta `TaskB/site` para o Netlify Drop.

## Estrutura

| Caminho | Conteúdo |
|---|---|
| `site/index.html` | Página: ecrã de estudo e ecrã de resumo |
| `site/style.css` | Estilos, animação de virar e responsivo |
| `site/cards.js` | Os 8 cartões |
| `site/app.js` | Lógica da sessão (funções puras) e ligação à página |
| `tests/logic.test.js` | Testes de unidade (`node --test`) |
| `specs/001-study-flashcards/` | Spec, clarificações, plano, tarefas e quickstart |
| `.specify/memory/constitution.md` | Princípios do projeto |
| `TELEMETRIA.md` | Registo de tempo, prompts, retrabalho e defeitos |
