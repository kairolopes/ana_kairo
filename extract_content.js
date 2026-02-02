const officeParser = require('officeparser');

const files = [
    'Seções EDC_2026.01.10.docx',
    'Definições e Proposta de Projeto.pptx'
];

function extract() {
    files.forEach(file => {
        console.log(`\n--- START OF FILE: ${file} ---\n`);
        officeParser.parseOffice(file, function(data, err) {
            if (err) {
                console.error(`Error parsing ${file}:`, err);
            } else {
                // Se existe uma função toText, chame-a. Caso contrário, tente converter o conteúdo manualmente ou imprima como string.
                // Na versão antiga/atual do officeparser, o resultado 'data' pode ser uma string direta se configurado,
                // mas aqui retornou um objeto. O log mostrou 'toText: [Function: toText]'.
                if (typeof data === 'object' && typeof data.toText === 'function') {
                     // toText() pode ser assíncrona ou síncrona, mas geralmente é helper. 
                     // No entanto, officeParser geralmente retorna texto puro como callback se não pedir o objeto.
                     // Vou tentar acessar o texto de outra forma se possível, ou apenas imprimir o dump completo como JSON stringify
                     // para garantir que pego tudo, pois toText() pode não estar documentado claramente para mim agora.
                     // Mas o log mostrou 'toText: [Function: toText]'. Vou tentar chamar.
                     try {
                        console.log(data.toText()); 
                     } catch (e) {
                         console.log("toText falhou, dump full object");
                         console.log(JSON.stringify(data, null, 2));
                     }
                } else {
                    console.log(data);
                }
            }
            console.log(`\n--- END OF FILE: ${file} ---\n`);
        });
    });
}

extract();
