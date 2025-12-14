import Joi from 'joi';

console.log('=== 1. VALIDAÇÕES BÁSICAS ===\n');

// String
const stringSchema = Joi.string().min(3).max(20).required();

console.log('String válida:', stringSchema.validate('João').error ? 'Erro' : 'OK');
console.log('String muito curta:', stringSchema.validate('ab').error?.message);
console.log('String vazia:', stringSchema.validate('').error?.message);

// // Number
const numberSchema = Joi.number().integer().min(0).max(100);

console.log('\nNumber válido:', numberSchema.validate(50).error ? 'Erro' : 'OK');
console.log('Number negativo:', numberSchema.validate(-5).error?.message);
console.log('Number decimal:', numberSchema.validate(50.5).error?.message);

// Boolean
const booleanSchema = Joi.boolean().required();

console.log('\nBoolean válido:', booleanSchema.validate(true).error ? 'Erro' : 'OK');
console.log('Boolean string:', booleanSchema.validate('true').error?.message);

// Email
const emailSchema = Joi.string().email().required();

console.log('\nEmail válido:', emailSchema.validate('joao@example.com').error ? 'Erro' : 'OK');
console.log('Email inválido:', emailSchema.validate('joao@').error?.message);

// URL
const urlSchema = Joi.string().uri().required();

console.log('\nURL válida:', urlSchema.validate('https://example.com').error ? 'Erro' : 'OK');
console.log('URL inválida:', urlSchema.validate('not-a-url').error?.message);

// Date
const dateSchema = Joi.date().min('2020-01-01').max('now');

console.log('\nData válida:', dateSchema.validate('2023-06-15').error ? 'Erro' : 'OK');
console.log('Data futura:', dateSchema.validate('2030-01-01').error?.message);
console.log('Data errada:', dateSchema.validate('invalid-date').error?.message);
