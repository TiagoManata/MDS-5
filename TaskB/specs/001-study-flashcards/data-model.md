# Data Model: Flashcards de Estudo

## Cartão

Guardado em `site/data/cards.json` como uma lista de objetos com estes campos.


| Campo | Tipo | Regra |
|---|---|---|
| `id` | número | único |
| `front` | texto | não vazio |
| `back` | texto | não vazio |

## Sessão

| Campo | Tipo | Regra |
|---|---|---|
| `order` | lista de cartões | todos, ou só os "Rever" da sessão anterior; sem repetidos |
| `position` | número | 0 a `order.length`; igual a `order.length` significa resumo |
| `marks` | mapa `id` → `"known"` ou `"review"` | no máximo uma marca por cartão |
| `flipped` | booleano | volta a `false` sempre que muda o cartão |

O **progresso** (`position + 1` de `order.length`) e o **resumo** (contagem de `marks`) são calculados.

## Transições

| Ação | Condição | Efeito |
|---|---|---|
| Virar | no estudo | inverte `flipped` |
| Marcar | no estudo | grava ou substitui a marca; `position + 1` |
| Anterior | `position > 0`, no estudo | `position - 1` |
| Seguinte | cartão atual marcado | `position + 1` |
| Baralhar | no estudo | baralha `order`; `position = 0`; limpa `marks` |
| Recomeçar | no resumo | baralho todo, baralhado; `position = 0`; limpa `marks` |
| Estudar só os Rever | no resumo, com pelo menos 1 "Rever" | só esses cartões, baralhados; `position = 0`; limpa `marks` |

## Conteúdo proposto (8 cartões)

| `id` | Frente | Verso |
|---|---|---|
| 1 | Quem escreveu "Os Lusíadas"? | Luís de Camões |
| 2 | Em que ano foi a Revolução dos Cravos? | 1974 |
| 3 | Qual é o maior órgão do corpo humano? | A pele |
| 4 | Quem pintou "Guernica"? | Pablo Picasso |
| 5 | Qual é o maior deserto quente do mundo? | O Saara |
| 6 | Quantos ossos tem, em regra, um adulto? | 206 |
| 7 | Quem formulou a teoria da relatividade? | Albert Einstein |
| 8 | Que país ofereceu a Estátua da Liberdade aos EUA? | França |

Nenhuma pergunta repete as do quiz da Task A.
