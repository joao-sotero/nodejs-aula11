// Exemplos de Validação com Joi

console.log('╔════════════════════════════════════════════════════════════╗');
console.log('║          EXEMPLOS DE VALIDAÇÃO COM JOI                    ║');
console.log('╚════════════════════════════════════════════════════════════╝\n');

// Importa e executa cada exemplo
//await import('./01-basic-validations.js');
// await import('./02-object-validations.js');
// await import('./03-array-validations.js');
// await import('./04-conditional-validations.js');
// await import('./05-custom-validations.js');
// await import('./06-transform-validations.js');
 await import('./07-advanced-patterns.js');

console.log('\n╔════════════════════════════════════════════════════════════╗');
console.log('║          EXEMPLOS FINALIZADOS                             ║');
console.log('╚════════════════════════════════════════════════════════════╝');


req.body
req.params

FROM node:22-alpine
ENTRYPOINT ["node"]
CMD ["index.js"]