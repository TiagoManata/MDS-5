// Baralho de cultura geral (data-model.md, entidade Cartão: id, front, back).
// Nenhuma pergunta repete as do quiz da Task A.
const CARDS = [
  { id: 1, front: "Quem escreveu \"Os Lusíadas\"?", back: "Luís de Camões" },
  { id: 2, front: "Em que ano foi a Revolução dos Cravos?", back: "1974" },
  { id: 3, front: "Qual é o maior órgão do corpo humano?", back: "A pele" },
  { id: 4, front: "Quem pintou \"Guernica\"?", back: "Pablo Picasso" },
  { id: 5, front: "Qual é o maior deserto quente do mundo?", back: "O Saara" },
  { id: 6, front: "Quantos ossos tem, em regra, um adulto?", back: "206" },
  { id: 7, front: "Quem formulou a teoria da relatividade?", back: "Albert Einstein" },
  { id: 8, front: "Que país ofereceu a Estátua da Liberdade aos EUA?", back: "França" },
];

// No browser este ficheiro é um script normal; no Node (testes) exporta os dados.
if (typeof module !== "undefined") module.exports = { CARDS };
