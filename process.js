
require('./sub.js')
console.log('--------------------');
console.log('Nome do arquivo:',__filename)
console.log('Diretorio:',__dirname)
console.log('Parâmetros de execução:',process.cwd())
console.log('Parâmetros de execução:',process.env.USERNAME)
console.log('Parâmetros de execução:',process.env.LANG)
console.log('Parâmetros de execução:',process.env.COMPUTERNAME)

console.log('Ambiente do Servidor:',process.platform)


switch (process.argv[2]  ) {
    case '-a':
        console.log('Você escolheu a opção 1')
        break;  
        case '-b':
        console.log('Você escolheu a opção 2')
        break;
        case '-c':
        console.log('Você escolheu a opção 3')
        process.exit();
        break;
    default:
        console.log('Opção inválida')
        break;
}