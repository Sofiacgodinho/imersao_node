import fastify from 'fastify'; // importar a dependência que baixamos no terminal

const server = fastify ();

server.get('/usuarios', () =>{ // server aqui é o objeto, .get ele ta representando o método que o objeto ta executando ou seja ele está get, buscando os usuários, o método get espera duas informações, o que ele busca e uma ação.
    return 'ola mundo!' // essa função faz ele printar um olá mundo na terra
}) 

server.post('/usuarios', (request, replay) =>{ //
    return 'ola mundo!' // essa função faz ele printar um olá mundo na terra
}) 

server.listen({ // de novo objeto que executa ação a ação de vizualizar em tela
   port:2303 // define a porta do navegador
})


