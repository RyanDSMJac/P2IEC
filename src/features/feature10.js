// Funcionalidade 10: Contador de palavras.
// Objetivo: Conta palavras separadas por espaços.
// Exemplo de entrada: { texto: 'Integração e Entrega Contínua' }
// Implemente conforme as regras e critérios do enunciado fornecido pelo professor.

const implemented = true;

// Desenvolva a regra de negócio e valide todos os dados de entrada.
function execute(input) {
  const { texto } = input || {};
  if (typeof texto !== "string") throw new Error("Texto deve ser string.");
  const limpo = texto.trim();
  return { quantidade: limpo ? limpo.split(/\s+/u).length : 0 };
}

// Mantém o contrato de integração utilizado pela API central.
module.exports = {
  id: 10,
  name: "Contador de palavras",
  description: "Conta palavras separadas por espaços.",
  implemented,
  execute,
};
