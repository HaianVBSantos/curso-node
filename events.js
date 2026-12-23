const {EventEmitter}= require('events');

class Evento extends EventEmitter {}

const meuEvento = new Evento(); 

// Assinante - Subscriber
meuEvento.on('segurança',  (x , y) => {

console.log(`O usuário ${x} está tentando acessar o sistema com a senha ${y}`);

})
// Emissor - Emitter
meuEvento.emit('segurança', 'admin', '123456');


meuEvento.on('encerrar',(dados) => {
    console.log('Evento de encerramento recebido:', dados);
});


meuEvento.emit('encerrar', { motivo: 'Sistema encerrado pelo usuário', timestamp: new Date() });