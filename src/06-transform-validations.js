import Joi from 'joi';

console.log('\n=== 6. TRANSFORMAÇÕES E DEFAULTS ===\n');

// Transformação automática com .trim()
const nameSchema = Joi.string().trim().min(3).required();

const result1 = nameSchema.validate('  João  ');
console.log('Nome com espaços:', result1.error ? 'Erro' : 'OK');
console.log('Valor transformado:', `"${result1.value}"`);

// Transformação com .lowercase() e .uppercase()
const emailSchema = Joi.string().email().lowercase().required();

const result2 = emailSchema.validate('JOAO@EXAMPLE.COM');
console.log('\nEmail maiúsculo:', result2.error ? 'Erro' : 'OK');
console.log('Valor transformado:', result2.value);

// Valores padrão com .default()
const configSchema = Joi.object({
    host: Joi.string().default('localhost'),
    port: Joi.number().default(3000),
    ssl: Joi.boolean().default(false),
    timeout: Joi.number().default(5000)
});

const result3 = configSchema.validate({ port: 8080 });
console.log('\nConfig com defaults:', result3.error ? 'Erro' : 'OK');
console.log('Valor com defaults aplicados:', result3.value);

// Transformação com .replace()
const phoneSchema = Joi.string()
    .replace(/\D/g, '')
    .length(11)
    .pattern(/^\d{11}$/)
    .required();

const result4 = phoneSchema.validate('(11) 99999-9999');
console.log('\nTelefone formatado:', result4.error ? 'Erro' : 'OK');
console.log('Valor transformado:', result4.value);

// Transformação com .convert()
const strictNumberSchema = Joi.number().strict();
const flexibleNumberSchema = Joi.number();

console.log('\nNumber estrito com string "123":', strictNumberSchema.validate('123').error ? 'Erro' : 'OK');
console.log('Number flexível com string "123":', flexibleNumberSchema.validate('123').error ? 'Erro' : 'OK');
console.log('Valor convertido:', flexibleNumberSchema.validate('123').value);

// Remoção de campos desconhecidos com stripUnknown
const userSchema = Joi.object({
    name: Joi.string().required(),
    email: Joi.string().email().required()
});

const userData = {
    name: 'João',
    email: 'joao@test.com',
    password: '123456',
    age: 25
};

const result5 = userSchema.validate(userData, { stripUnknown: true }); //unknown
console.log('\nUsuário com campos extras (stripUnknown):', result5.error ? 'Erro' : 'OK');
console.log('Campos após validação:', result5.value);
