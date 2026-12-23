const carro = ['carro1', 'carro2', 'carro3'];


console.table(carro)

const dados = [
    {nome: 'João', idade: 25, cidade: 'São Paulo'},
    {nome: 'Maria', idade: 30, cidade: 'Rio de Janeiro'},
    {nome: 'Pedro', idade: 28, cidade: 'Belo Horizonte'}
]

console.table(dados)

console.count('Contagem de chamadas')
console.count('Contagem de chamadas')
console.count('Contagem de chamadas')


console.log('Resetando processo')
console.countReset('Contagem de chamadas')

console.count('Contagem de chamadas')


console.time('Tempo de execução')
for (let i = 0; i < 100; i++) {
   // console.log('-')// Código a ser medido
}
console.timeEnd('Tempo de execução')


console.assert(true, 'Faça algumas coisa')

console.assert(false, 'Faça algumas coisa')

//console.clear()