const { contextBridge, ipcRenderer } = require("electron"); // Importa ferramentas do Electron para ponte de comunicação.

/**
 * Preload Script: Roda antes da página web ser carregada.
 * Ele serve como uma ponte segura entre o Frontend (HTML/JS) e o Backend do Electron (Node.js).
 * 
 * 'contextBridge.exposeInMainWorld' expõe uma API segura para o objeto 'window' do navegador.
 * Isso permite que o frontend chame funções do Node.js sem ter acesso direto a todo o ambiente Node (segurança).
 */
contextBridge.exposeInMainWorld("api", {
  /**
   * Função 'verificarPrimo' que será chamada no index.html.
   * Ela envia uma mensagem via IPC (Inter-Process Communication) para o processo principal (main.js).
   * 
   * @param {string|number} numero - O número digitado pelo usuário.
   * @returns {Promise<string>} - Retorna a resposta do servidor TCP.
   */
  verificarPrimo: (numero) => ipcRenderer.invoke("verificar-primo", String(numero ?? "").trim())
});


