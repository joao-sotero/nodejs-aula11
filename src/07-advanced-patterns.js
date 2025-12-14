import Joi from 'joi';

console.log('\n=== 7. PADRÕES AVANÇADOS ===\n');

// Regex patterns
const usernameSchema = Joi.string()
    .pattern(/^[a-zA-Z0-9_]{3,20}$/)
    .message('Username deve conter apenas letras, números e underscore, com 3 a 20 caracteres');

console.log('Username válido:', usernameSchema.validate('joao_123').error ? 'Erro' : 'OK');
console.log('Username inválido:', usernameSchema.validate('joão-123').error?.message);

// Múltiplos patterns
const passwordSchema = Joi.string()
    .min(8)
    .pattern(/[A-Z]/, 'uppercase')
    .pattern(/[a-z]/, 'lowercase')
    .pattern(/[0-9]/, 'number')
    .pattern(/[!@#$%^&*]/, 'special')
    .messages({
        'string.pattern.name': 'Password deve conter pelo menos um caractere {{#name}}'
    });

console.log('\nPassword forte:', passwordSchema.validate('Abc123!@').error ? 'Erro' : 'OK');
console.log('Password sem maiúscula:', passwordSchema.validate('abc123!@').error?.message);

// Validação com .allow() e .valid()
const statusSchema = Joi.string().valid('pending', 'approved', 'rejected', 'cancelled');

console.log('\nStatus válido:', statusSchema.validate('approved').error ? 'Erro' : 'OK');
console.log('Status inválido:', statusSchema.validate('unknown').error?.message);

// Permitir valores nulos ou vazios
const optionalFieldSchema = Joi.string().allow(null, '').optional();

console.log('\nCampo null:', optionalFieldSchema.validate(null).error ? 'Erro' : 'OK');
console.log('Campo vazio:', optionalFieldSchema.validate('').error ? 'Erro' : 'OK');
console.log('Campo undefined:', optionalFieldSchema.validate(undefined).error ? 'Erro' : 'OK');

// Validação com .any()
const flexibleSchema = Joi.object({
    data: Joi.any().required()
});

console.log('\nData como string:', flexibleSchema.validate({ data: 'texto' }).error ? 'Erro' : 'OK');
console.log('Data como number:', flexibleSchema.validate({ data: 123 }).error ? 'Erro' : 'OK');
console.log('Data como object:', flexibleSchema.validate({ data: { key: 'value' } }).error ? 'Erro' : 'OK');

// Validação de enumeração
const roleSchema = Joi.string().valid('admin', 'user', 'guest').default('guest');

console.log('\nRole admin:', roleSchema.validate('admin').error ? 'Erro' : 'OK');
console.log('Role com default:', roleSchema.validate(undefined).value);

// Validação com .forbidden()
const createUserSchema = Joi.object({
    name: Joi.string().required(),
    email: Joi.string().email().required(),
    password: Joi.string().min(8).required(),
    id: Joi.forbidden(),
    createdAt: Joi.forbidden()
});

console.log('\nCriação sem campos proibidos:', createUserSchema.validate({ 
    name: 'João', 
    email: 'joao@test.com', 
    password: '12345678' 
}).error ? 'Erro' : 'OK');

console.log('Criação com campo proibido:', createUserSchema.validate({ 
    name: 'João', 
    email: 'joao@test.com', 
    password: '12345678',
    id: 1 
}).error?.message);

// Validação com .prefs() - preferências globais
const schema = Joi.object({
    name: Joi.string().required(),
    age: Joi.number().required()
}).prefs({ abortEarly: false, stripUnknown: true });

const invalidData = {
    name: '',
    age: 'invalid',
    extraField: 'remove'
};

const result = schema.validate(invalidData);
console.log('\nErros múltiplos:');
result.error?.details.forEach(detail => {
    console.log(`  - ${detail.message}`);
});
