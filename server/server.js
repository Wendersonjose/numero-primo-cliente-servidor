const net = require("net"); // Importa o módulo 'net' nativo do Node.js para criar servidores e clientes  usando socket TCP.

// Define o endereço IP onde o servidor vai "escutar". 
// '0.0.0.0' significa que ele aceitará conexões de todas as interfaces de rede disponíveis na máquina.
const HOST = "0.0.0.0"; 

// Define a porta lógica onde o servidor ficará aguardando conexões. 
// A porta 8080 é frequentemente usada para desenvolvimento web.
const PORT = 8080;

/**
 * Função utilitária para verificar se um número é primo.
 * @param {number} num - O número a ser verificado.
 * @returns {boolean} - Retorna true se for primo, false caso contrário.
 */
function isPRIME(num) {
    // Retorna false se não for inteiro ou menor que 2 (números negativos, 0 e 1 não são primos).
    if (!Number.isInteger(num) || num < 2) return false;
    
    // Retorna true se for 2 (único número par primo).
    if (num === 2) return true;
    
    // Retorna false se for par e diferente de 2.
    if (num % 2 === 0) return false;

    // Otimização: verifica divisores apenas até a raiz quadrada do número.
    const limit = Math.floor(Math.sqrt(num));
    
    // Loop para verificar divisibilidade por ímpares a partir de 3.
    for (let i = 3; i <= limit; i += 2) {
        // Se o resto da divisão for 0, o número não é primo.
        if (num % i === 0) return false;
    }
    
    // Se nenhum divisor foi encontrado, o número é primo.
    return true;
}

// Cria o servidor TCP. A função de callback é executada a cada nova conexão de cliente.
const server = net.createServer((socket) => {

    // Obtém o IP e a porta do cliente conectado para logar.
    const clientIp = socket.remoteAddress;
    const clientPort = socket.remotePort;
    console.log(`\n[CONEXÃO] Cliente conectado: ${clientIp}:${clientPort}`);

    // Configura um evento para receber dados. 
    // 'once' garante que o callback execute apenas uma vez por conexão.
    socket.once("data", (data) => {
        // Converte o buffer de dados recebido para string e remove espaços em branco (trim = remove \n, \r, espaços).
        const recebido = data.toString("utf8").trim();
        console.log(`[RECEBIDO] ${recebido} de ${clientIp}:${clientPort}`);

        let resposta = "";

        try {
            // Tenta converter a string recebida para um número.
            const n = Number(recebido);

            // Valida se a conversão resultou em um número finito e inteiro.
            if (!Number.isFinite(n) || !Number.isInteger(n)) {
                resposta = "ERRO: Envie um número inteiro.";
            } else {
                // Se válido, chama a função de verificação de primo.
                const ehPrimo = isPRIME(n);
                // Formata a resposta. Operador ternário decide entre "é " e "não é ".
                resposta = `OK;${n} ${ehPrimo ? "é " : "não é "} um numero primo.`;
            }
        } catch (error) {
           // Captura erros inesperados e formata uma mensagem de erro segura.
           resposta = `ERRO;${error?.message || "Erro desconhecido."}`;
        }

       // Escreve a resposta de volta no socket do cliente.
       socket.write(resposta, "utf8", () => {
          console.log(`[ENVIADO] "${resposta}"`);
          // Encerra a conexão após enviar a resposta (padrão requisição-resposta única).
          socket.end(); 
    });
  });

  // Loga quando a conexão é encerrada.
  socket.on("end", () => console.log("[INFO] Cliente desconectado."));
  
  // Trata erros de conexão para evitar que o servidor caia.
  socket.on("error", (e) => console.log(`[ERRO SOCKET] ${e.message}`));
});

// Inicia o servidor escutando na porta e host definidos.
server.listen(PORT, HOST, () => {
  console.log(`[SERVIDOR] Escutando em ${HOST}:${PORT}`);
});



// Fluxo do servidor:
// 1. Aguarda conexão TCP.
// 2. Recebe um número enviado pelo cliente.
// 3. Processa a verificação de número primo.
// 4. Retorna o resultado ao cliente.
// 5. Encerra a conexão.