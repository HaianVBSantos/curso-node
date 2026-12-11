const EventEmitter = require('events');

class Evento extends EventEmitter {}

const meuEvento = new Evento(); 


meuEvento.on('segurança',  (x , y) => {

console.log(`O usuário ${x} está tentando acessar o sistema com a senha ${y}`);

})

meuEvento.emit('segurança', 'admin', '123456');