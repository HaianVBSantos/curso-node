const {writeFile}   = require('fs');

writeFile("arquivo.txt", "Conteúdo do arquivo", (err) => {
    if (err) throw err;
    console.log('Arquivo criado com sucesso!');
});