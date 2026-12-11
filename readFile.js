

const fs = require('fs')

fs.readFile('texto.txt', 'utf8', (err, data) => {

    if (err) throw err;

    console.log(data);
})

const texto = fs.readFileSync('texto.txt', 'utf8')

console.log(texto)