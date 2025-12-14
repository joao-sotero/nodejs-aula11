import Joi from 'joi';

console.log('\n=== 5. VALIDAÇÕES CUSTOMIZADAS ===\n');

// Validação customizada simples
const evenNumberSchema = Joi.number().custom((value, helpers) => {
    if (value % 2 !== 0) {
        return helpers.error('number.even');
    }
    return value;
}).messages({
    'number.even': 'O número deve ser par'
});

console.log('Número par:', evenNumberSchema.validate(10).error ? 'Erro' : 'OK');
console.log('Número ímpar:', evenNumberSchema.validate(9).error?.message);

// Validação de CPF customizada
const cpfSchema = Joi.string().custom((value, helpers) => {
    const cpf = value.replace(/\D/g, '');
    
    if (cpf.length !== 11) {
        return helpers.error('cpf.invalid');
    }
    
    // Verifica se todos os dígitos são iguais
    if (/^(\d)\1{10}$/.test(cpf)) {
        return helpers.error('cpf.invalid');
    }
    
    // Validação dos dígitos verificadores (simplificada)
    return cpf;
}).messages({
    'cpf.invalid': 'CPF inválido'
});

console.log('\nCPF válido:', cpfSchema.validate('123.456.789-01').error ? 'Erro' : 'OK');
console.log('CPF com dígitos iguais:', cpfSchema.validate('111.111.111-11').error?.message);

// Validação customizada com múltiplos campos
const ageSchema = Joi.object({
    birthDate: Joi.date().max('now').required(),
    age: Joi.number().integer().min(0).max(130)
}).custom((value, helpers) => {
    const { birthDate, age } = value;
    
    if (age) {
        const calculatedAge = Math.floor((Date.now() - new Date(birthDate).getTime()) / (365.25 * 24 * 60 * 60 * 1000));
        
        if (Math.abs(calculatedAge - age) > 1) {
            return helpers.error('age.mismatch');
        }
    }
    
    return value;
}).messages({
    'age.mismatch': 'A idade não corresponde à data de nascimento'
});

console.log('\nIdade compatível:', ageSchema.validate({ birthDate: '2000-01-01', age: 24 }).error ? 'Erro' : 'OK');
console.log('Idade incompatível:', ageSchema.validate({ birthDate: '2000-01-01', age: 50 }).error?.message);

// Extensão de tipo customizada
const customJoi = Joi.extend({
    type: 'string',
    base: Joi.string(),
    messages: {
        'string.strongPassword': 'A senha deve conter pelo menos uma letra maiúscula, uma minúscula, um número e um caractere especial'
    },
    rules: {
        strongPassword: {
            validate(value, helpers) {
                const hasUpper = /[A-Z]/.test(value);
                const hasLower = /[a-z]/.test(value);
                const hasNumber = /[0-9]/.test(value);
                const hasSpecial = /[!@#$%^&*(),.?":{}|<>]/.test(value);
                
                if (!hasUpper || !hasLower || !hasNumber || !hasSpecial) {
                    return helpers.error('string.strongPassword');
                }
                
                return value;
            }
        }
    }
});

const strongPasswordSchema = customJoi.string().min(8).strongPassword();

console.log('\nSenha forte:', strongPasswordSchema.validate('Abc123!@').error ? 'Erro' : 'OK');
console.log('Senha fraca:', strongPasswordSchema.validate('abc123').error?.message);
