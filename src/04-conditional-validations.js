import Joi from 'joi';

console.log('\n=== 4. VALIDAÇÕES CONDICIONAIS ===\n');

// Validação com .when()
const orderSchema = Joi.object({
    type: Joi.string().valid('physical', 'digital').required(),
    shippingAddress: Joi.when('type', {
        is: 'physical',
        then: Joi.string().required(),
        otherwise: Joi.forbidden()//undefined
    }),
    downloadLink: Joi.when('type', {
        is: 'digital',
        then: Joi.string().uri().required(),
        otherwise: Joi.forbidden()
    })
});

const physicalOrder = {
    type: 'physical',
    shippingAddress: 'Rua ABC, 123'
};

const digitalOrder = {
    type: 'digital',
    downloadLink: 'https://download.com/file'
};

console.log('Pedido físico:', orderSchema.validate(physicalOrder).error ? 'Erro' : 'OK');
console.log('Pedido digital:', orderSchema.validate(digitalOrder).error ? 'Erro' : 'OK');

const invalidOrder = {
    type: 'physical',
    downloadLink: 'https://download.com/file'
};

console.log('Pedido inválido:', orderSchema.validate(invalidOrder).error?.message);

// Validação com alternativas (.alternatives())
const documentSchema = Joi.alternatives().try(
    Joi.string().pattern(/^\d{11}$/).label('CPF'),
    Joi.string().pattern(/^\d{14}$/).label('CNPJ')
);

console.log('\nCPF válido:', documentSchema.validate('12345678901').error ? 'Erro' : 'OK');
console.log('CNPJ válido:', documentSchema.validate('12345678901234').error ? 'Erro' : 'OK');
console.log('Documento inválido:', documentSchema.validate('123').error?.message);

// Validação com dependências entre campos
const passwordSchema = Joi.object({
    password: Joi.string().min(8).required(),
    confirmPassword: Joi.string().valid(Joi.ref('password')).required().messages({
        'any.only': 'As senhas devem ser iguais'
    })
});

console.log('\nSenhas iguais:', passwordSchema.validate({ password: '12345678', confirmPassword: '12345678' }).error ? 'Erro' : 'OK');
console.log('Senhas diferentes:', passwordSchema.validate({ password: '12345678', confirmPassword: '87654321' }).error?.message);

// Validação com .xor() (ou exclusivo)
const contactSchema = Joi.object({
    email: Joi.string().email(),
    phone: Joi.string().pattern(/^\d{10,11}$/)
}).xor('email', 'phone');

console.log('\nApenas email:', contactSchema.validate({ email: 'test@test.com' }).error ? 'Erro' : 'OK');
console.log('Apenas telefone:', contactSchema.validate({ phone: '11999999999' }).error ? 'Erro' : 'OK');
console.log('Ambos:', contactSchema.validate({ email: 'test@test.com', phone: '11999999999' }).error?.message);
console.log('Nenhum:', contactSchema.validate({}).error?.message);
