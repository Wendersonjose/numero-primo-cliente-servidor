const { app, BrowserWindow, ipcMain } = require("electron"); // Módulos do Electron para controlar o app, criar janelas e comunicação entre processos.
const path = require("path"); // Módulo nativo para lidar com caminhos de arquivos.
const net = require("net"); // Módulo nativo 'net' para criar conexões TCP (socket cliente).

// Configuração do servidor TCP
// Define onde o servidor está rodando. '127.0.0.1' é o localhost.
const SERVER_HOST = "127.0.0.1";
// Define a porta para se conectar. Deve ser a mesma que o server.js está escutando.
const SERVER_PORT = 8080; 

/**
 * Função responsável por criar a janela principal da aplicação (GUI).
 */
function createWindow() {
  const win = new BrowserWindow({
    width: 520, // Largura da janela
    height: 420, // Altura da janela
    resizable: false, // Impede que o usuário redimensione a janela
    webPreferences: {
      // Carrega um script de "preload" antes da página web ser carregada.
      preload: path.join(__dirname, "preload.js"),
      // Habilita isolamento de contexto para segurança (recomendado pelo Electron).
      contextIsolation: true, 
      // Desabilita integração direta do Node na página web (segurança).
      nodeIntegration: false  
    }
  });

  // Carrega o arquivo HTML que contém a interface do usuário.
  win.loadFile("index.html");
}

// Quando o Electron estiver pronto (inicializado), chama a função para criar a janela.
app.whenReady().then(createWindow);

/**
 * IPC (Inter-Process Communication): Canal de comunicação entre o processo de renderização (interface) e o processo principal (backend do Electron).
 * 'ipcMain.handle' escuta requisições do canal 'verificar-primo'.
 * 
 * Fluxo a cada clique no botão verificar:
 * 1. A interface chama window.api.verificarPrimo(numero).
 * 2. O preload envia para o processo principal.
 * 3. Esta função cria um Socket TCP.
 * 4. Conecta ao servidor Node.js na porta 8080.
 * 5. Envia o número.
 * 6. Aguarda e retorna a resposta para a interface.
 */
ipcMain.handle("verificar-primo", async (_, numero) => {
  // Retorna uma Promise porque a comunicação socket é assíncrona.
  return new Promise((resolve) => {
    const client = new net.Socket(); // Cria uma nova instância de socket cliente.

    // Define um timeout de 3 segundos para não travar a aplicação se o servidor não responder.
    client.setTimeout(3000);

    // Tenta conectar ao servidor (server.js).
    client.connect(SERVER_PORT, SERVER_HOST, () => {
      // Assim que conectar, envia o número como string para o servidor.
      client.write(numero.toString());
    });

    // Evento acionado quando o servidor envia dados de volta (a resposta).
    client.on("data", (data) => {
      const resposta = data.toString(); // Converte o buffer recebido para string.
      resolve(resposta); // Resolve a promessa enviando a resposta para a interface.
      client.destroy(); // Fecha a conexão imediatamente após receber a resposta.
    });

    // Tratamento de erro: Caso o servidor esteja offline ou a conexão falhe.
    client.on("error", () => {
      resolve("Falha de conexão: O servidor encontra-se indisponível.");
    });

    // Tratamento de timeout: Caso o servidor demore demais para responder.
    client.on("timeout", () => {
      resolve("Tempo de conexão esgotado.");
      client.destroy(); // Encerra a conexão forçadamente.
    });
  });
});