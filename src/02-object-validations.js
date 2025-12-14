import Joi from 'joi';

console.log('\n=== 2. VALIDAÇÕES DE OBJETOS ===\n');

// Objeto simples
const userSchema = Joi.object({
    name: Joi.string().min(3).required(),
    email: Joi.string().email().required(),
    age: Joi.number().integer().min(18).max(120),
    active: Joi.boolean().default(true),
    // obj: Joi.object({prop1: Joi.string().required()}).required()
});

// .min(1) pelo menos uma prop preenchida
// .unknown(true); props a mais do schema não precisa validar

const validUser = {
    name: 'João Silva',
    email: 'joao@example.com',
    age: 25,
};

const invalidUser = {
    name: 'Jo',
    email: 'invalid-email',
    age: 15,
};

console.log('Usuário válido:', userSchema.validate(validUser).error ? 'Erro' : 'OK');
console.log('Valor após validação:', userSchema.validate(validUser).value);

console.log('\nUsuário inválido:');
const result = userSchema.validate(invalidUser, { abortEarly: false });
result.error?.details.forEach(detail => {
    console.log(`  - ${detail.message}`);
});

// Objeto aninhado
const addressSchema = Joi.object({
    street: Joi.string().required(),
    number: Joi.number().integer().positive().required(),
    city: Joi.string().required(),
    state: Joi.string().length(2).uppercase().required(),
    zipCode: Joi.string().pattern(/^\d{5}-?\d{3}$/).required()
});

const personSchema = Joi.object({
    name: Joi.string().required(),
    address: addressSchema.required(),
});

const validPerson = {
    name: 'Maria',
    address: {
        street: 'Rua ABC',
        number: 123,
        city: 'São Paulo',
        state: 'SP',
        zipCode: '12345-678'
    }
};

console.log('\nPessoa com endereço válido:', personSchema.validate(validPerson).error ? 'Erro' : 'OK');