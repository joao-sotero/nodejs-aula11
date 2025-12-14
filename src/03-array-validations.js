import Joi from 'joi';

console.log('\n=== 3. VALIDAÇÕES DE ARRAYS ===\n');

// Array de strings
const tagsSchema = Joi.array().items(Joi.string().min(2)).min(1).max(5).required();

console.log('Tags válidas:', tagsSchema.validate(['nodejs', 'typescript', 'joi']).error ? 'Erro' : 'OK');
console.log('Array vazio:', tagsSchema.validate([]).error?.message);
console.log('Array undefined:', tagsSchema.validate(undefined).error?.message);
console.log('Tag curta:', tagsSchema.validate(['a', 'bb']).error?.message);
[
    ["alex1", "bruno","carla"]
    ["alex", "bruno"]
    ["alex", "bruno"]
    ["alex", "bruno"]
]

joi.array().items(
    joi.array().items(
        joi.string().min(5).max(20)
    ).length(2)
).required();

// Array de números
const scoresSchema = Joi.array().items(Joi.number().min(0).max(10)).length(5);

console.log('\nNotas válidas:', scoresSchema.validate([8, 7.5, 9, 6.5, 8.5]).error ? 'Erro' : 'OK');
console.log('Array com tamanho errado:', scoresSchema.validate([8, 9]).error?.message);

// Array de objetos
const productSchema = Joi.object({
    id: Joi.number().required(),
    name: Joi.string().required(),
    price: Joi.number().positive().required()
});

const orderSchema = Joi.object({
    orderId: Joi.string().required(),
    products: Joi.array().items(productSchema).min(1).required()
});

const validOrder = {
    orderId: 'ORD-001',
    products: [
        { id: 1, name: 'Notebook', price: 3500 },
        { id: 2, name: 'Mouse', price: 50 }
    ]
};

console.log('\nPedido válido:', orderSchema.validate(validOrder).error ? 'Erro' : 'OK');

// Array com valores únicos
const uniqueEmailsSchema = Joi.array().items(Joi.string().email()).unique().min(1);

console.log('\nEmails únicos:', uniqueEmailsSchema.validate(['a@test.com', 'b@test.com']).error ? 'Erro' : 'OK');
console.log('Emails duplicados:', uniqueEmailsSchema.validate(['a@test.com', 'a@test.com']).error?.message);
