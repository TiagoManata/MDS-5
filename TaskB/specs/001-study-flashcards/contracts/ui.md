# Contrato de UI

| Elemento | Ecrã | Comportamento | Requisito |
|---|---|---|---|
| Cartão (botão) | Estudo | Vira com clique, Enter ou Espaço; a face visível é anunciada | FR-002, FR-003 |
| "Sei" e "Rever" | Estudo | Marcam e avançam; a marca já dada fica assinalada (`aria-pressed`) | FR-004, FR-005 |
| "Anterior" | Estudo | Inativo no primeiro cartão | FR-005 |
| "Seguinte" | Estudo | Inativo se o cartão não estiver marcado | FR-005 |
| "Baralhar" | Estudo | Nova ordem e sessão do início | FR-007, FR-008 |
| "Cartão k de N" e barra | Estudo | Acompanham a posição | FR-006 |
| Contagens "Sei" e "Rever" | Resumo | Somam o total da sessão | FR-009 |
| "Recomeçar" | Resumo | Baralho todo, baralhado | FR-010 |
| "Estudar só os Rever" | Resumo | Só aparece se houver cartões "Rever" | FR-010 |

O foco do teclado nunca se perde: vai para o título ao abrir o resumo, e para o cartão ao iniciar uma
sessão ou quando o botão focado fica inativo (FR-011).
