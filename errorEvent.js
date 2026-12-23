const {EventEmitter} = require('events');

const emitter = new EventEmitter();

const validaObjeto = (a) => {
    if (typeof a !== 'object') { 
    return emitter.emit('error', new Error('O valor deve ser um objeto'));
    }else{
     return console.log('O objeto é válido:', a);   
    }
}

emitter.addListener('error', (err) => {
    console.error('Ocorreu um erro:', err.message);
});

let dados = {name: 'John', age: 30};

validaObjeto(dados);