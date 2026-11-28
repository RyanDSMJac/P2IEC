// Registra os 40 módulos independentes.
const modules = [
  require("./feature10.cjs"),
];

// Retorna apenas os metadados públicos dos módulos.
function list() {
  return modules.map(({ id, name, description, implemented }) => ({ id, name, description, implemented }));
}

// Localiza um módulo pelo identificador.
function get(id) {
  return modules.find((feature) => feature.id === id);
}

module.exports = { list, get };
