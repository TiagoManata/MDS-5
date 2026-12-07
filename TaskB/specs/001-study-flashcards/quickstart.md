# Quickstart: validar os Flashcards

**Abrir**: duplo clique em `TaskB/site/index.html`, ou o URL do Netlify. Não há nada a instalar.

**Testes de unidade** (só precisam do Node):

```bash
cd TaskB && node --test tests/
```

| # | Passos | Resultado esperado | Spec |
|---|---|---|---|
| 1 | Abrir a app | Frente do cartão 1, "Cartão 1 de 8" | US1.1 |
| 2 | Clicar duas vezes no cartão | Mostra o verso e depois a frente | US1.2, US1.3 |
| 3 | Marcar "Sei" sem virar | Passa à frente do cartão 2 | US1.4, US1.5 |
| 4 | "Anterior", escolher "Rever" | Marca "Sei" assinalada; passa a "Rever" e avança | US1.7, US1.8 |
| 5 | "Anterior", "Seguinte" | Avança sem mudar a marca; "Seguinte" inativo no cartão por marcar | US1.9, FR-005 |
| 6 | Marcar 5 "Sei" e 3 "Rever" | Resumo com 5 e 3 | US2.1, US2.3 |
| 7 | "Estudar só os Rever" | "Cartão 1 de 3", sem marcas | US2.4 |
| 8 | Marcar esses 3 como "Sei" | Resumo 3 e 0, sem "Estudar só os Rever" | US2.5 |
| 9 | "Recomeçar" | 8 cartões baralhados, sem marcas | US2.2 |
| 10 | "Baralhar" a meio, 20 vezes | Sempre os 8 cartões, sem repetidos; volta ao cartão 1 | US3, SC-003 |
| 11 | Repetir 1 a 9 só com o teclado | Tudo funciona e o foco não se perde | US1.6, SC-004 |
| 12 | Larguras de 360, 768 e 1280 px, com um texto longo | Sem scroll horizontal nem texto cortado | SC-005 |
| 13 | Ativar movimento reduzido | O cartão vira sem animação | FR-012 |

**Publicar**: no Netlify, *base directory* `TaskB` e *publish directory* `TaskB/site`; ou arrastar a pasta
`TaskB/site` para o Netlify Drop.
