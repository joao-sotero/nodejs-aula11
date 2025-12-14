# Exemplos de Validação com Joi

Projeto demonstrativo de diversas validações usando a biblioteca Joi em JavaScript puro com ES Modules (ESM).

## Estrutura do Projeto

```
joi-examples/
├── src/
│   ├── 01-basic-validations.js      # Validações básicas (string, number, email, etc)
│   ├── 02-object-validations.js     # Validações de objetos simples e aninhados
│   ├── 03-array-validations.js      # Validações de arrays
│   ├── 04-conditional-validations.js # Validações condicionais (.when, .alternatives)
│   ├── 05-custom-validations.js     # Validações customizadas
│   ├── 06-transform-validations.js  # Transformações e defaults
│   ├── 07-advanced-patterns.js      # Padrões avançados (regex, enums, etc)
│   └── index.js                      # Arquivo principal que executa todos os exemplos
├── package.json
└── README.md
```

## Instalação

```bash
npm install
```

## Executando os Exemplos

```bash
npm start
```

## Exemplos Incluídos

### 1. Validações Básicas
- String (min, max, trim)
- Number (integer, min, max)
- Boolean
- Email
- URL
- Date

### 2. Validações de Objetos
- Objetos simples
- Objetos aninhados
- Validação de múltiplos campos
- Mensagens de erro customizadas

### 3. Validações de Arrays
- Arrays de strings
- Arrays de números
- Arrays de objetos
- Valores únicos
- Tamanho mínimo/máximo

### 4. Validações Condicionais
- `.when()` - validação baseada em outro campo
- `.alternatives()` - aceitar formatos diferentes
- `.ref()` - referência a outro campo
- `.xor()` - ou exclusivo entre campos

### 5. Validações Customizadas
- Função `.custom()` simples
- Validação de CPF
- Validação de múltiplos campos
- Extensão de tipos do Joi

### 6. Transformações
- `.trim()` - remover espaços
- `.lowercase()` / `.uppercase()` - conversão de case
- `.default()` - valores padrão
- `.replace()` - substituição de padrões
- `stripUnknown` - remover campos extras

### 7. Padrões Avançados
- Regex patterns
- Múltiplos patterns
- `.valid()` - enumerações
- `.allow()` - valores permitidos
- `.forbidden()` - campos proibidos
- `.any()` - qualquer tipo
- `.prefs()` - preferências globais

## Principais Métodos do Joi

### String
- `.min(length)` - tamanho mínimo
- `.max(length)` - tamanho máximo
- `.email()` - validação de email
- `.uri()` - validação de URL
- `.trim()` - remove espaços
- `.lowercase()` / `.uppercase()` - conversão
- `.pattern(regex)` - validação com regex

### Number
- `.integer()` - apenas inteiros
- `.min(value)` - valor mínimo
- `.max(value)` - valor máximo
- `.positive()` - apenas positivos
- `.negative()` - apenas negativos

### Array
- `.items(schema)` - tipo dos elementos
- `.min(length)` - tamanho mínimo
- `.max(length)` - tamanho máximo
- `.length(size)` - tamanho exato
- `.unique()` - valores únicos

### Object
- `.keys({ ... })` - definir propriedades
- `.unknown(allow)` - permitir campos extras
- `.xor(key1, key2)` - ou exclusivo
- `.and(keys)` - todos ou nenhum
- `.or(keys)` - pelo menos um

### Geral
- `.required()` - campo obrigatório
- `.optional()` - campo opcional
- `.default(value)` - valor padrão
- `.allow(values)` - valores permitidos
- `.valid(values)` - apenas estes valores
- `.forbidden()` - campo proibido
- `.custom(fn)` - validação customizada
- `.messages(obj)` - mensagens customizadas

## Opções de Validação

```typescript
schema.validate(data, {
    abortEarly: false,    // retorna todos os erros, não apenas o primeiro
    stripUnknown: true,   // remove campos desconhecidos
    convert: true,        // converte tipos automaticamente
    allowUnknown: false   // rejeita campos desconhecidos
});
```

## Tratamento de Erros

```typescript
const { error, value } = schema.validate(data);

if (error) {
    // error.message - mensagem do primeiro erro
    // error.details - array com todos os erros
    error.details.forEach(detail => {
        console.log(detail.message);
        console.log(detail.path);
        console.log(detail.type);
    });
}
```

## Referências

- [Documentação Oficial do Joi](https://joi.dev/api/)
- [Joi no GitHub](https://github.com/sideway/joi)
