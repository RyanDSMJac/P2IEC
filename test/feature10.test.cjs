// Testes de referência – Feature 10
// Execute com: node --test test/feature10.test.js
const test = require('node:test');
const assert = require('node:assert/strict');
const feature = require('../src/features/feature10.cjs');
test('conta palavras em texto comum', () => {
 assert.equal(feature.execute({ texto: 'Integração e Entrega Contínua' }).quantidade, 4);
});
test('ignora espaços repetidos, tabs e quebras de linha', () => {
 assert.equal(feature.execute({ texto: ' uma duas ' }).quantidade, 2);
 assert.equal(feature.execute({ texto: 'uma\tduas\ntrês' }).quantidade, 3);
});
test('texto vazio ou só espaços retorna zero', () => {
 assert.equal(feature.execute({ texto: '' }).quantidade, 0);
 assert.equal(feature.execute({ texto: ' ' }).quantidade, 0);
});
test('rejeita entrada que não seja string', () => {
 assert.throws(() => feature.execute({ texto: null }), { name: 'Error' });
});