# 🔢 Sistema Distribuído de Verificação de Números Primos

Este projeto apresenta uma implementação robusta de uma arquitetura Cliente-Servidor utilizando **Sockets TCP/IP**. Desenvolvido como parte da disciplina de **Sistemas Multimídia e Distribuídos**, o sistema demonstra a comunicação eficiente entre uma interface gráfica desktop (construída com Electron) e um servidor de processamento backend (Node.js).

![Preview da Aplicação](./preview.png)

## 🎯 Objetivo do Projeto

O objetivo principal é demonstrar na prática os conceitos fundamentais de sistemas distribuídos:
- Separação de responsabilidades (Frontend vs Backend).
- Comunicação inter-processos via rede.
- Tratamento de conexões, timeouts e erros em tempo real.
- Processamento assíncrono de requisições.

## 🏛️ Arquitetura do Sistema

O sistema opera em um modelo estrito de **Requisição-Resposta**:

1. **Cliente (Electron):** Captura a entrada do usuário e inicia uma conexão TCP.
2. **Transporte:** Os dados trafegam via protocolo TCP para o servidor.
3. **Servidor (Node.js):**
   - Aceita a conexão.
   - Recebe e sanitiza o payload (número).
   - Executa o algoritmo de verificação.
   - Retorna o resultado.
   - Encerra a conexão (Stateless connection handling).

### Fluxo de Dados
`GUI (Cliente) -> IPC Main -> Socket TCP -> Servidor -> Algoritmo -> Resposta TCP -> IPC Renderer -> GUI`

## 🧠 Conceitos Demonstrados

- **Programação Assíncrona:** Uso de Promises e async/await para evitar bloqueio da interface.
- **IPC (Inter-Process Communication):** Comunicação segura entre o processo de renderização e o processo principal do Electron.
- **Socket Programming:** Manipulação direta de streams TCP usando o módulo `net` do Node.js.
- **Otimização Logarítmica:** Implementação de cálculo matemático eficiente.

## 🧮 Algoritmo de Verificação

O servidor implementa uma verificação de primalidade otimizada:
1. Elimina casos triviais (números < 2, pares > 2).
2. Itera apenas por números ímpares.
3. Limita a verificação à raiz quadrada do número ($\sqrt{N}$), reduzindo drasticamente a complexidade computacional de $O(N)$ para $O(\sqrt{N})$.

## 🛠️ Tecnologias

- **Backend:** Node.js (Módulo `net` nativo)
- **Frontend:** Electron, HTML5, JavaScript
- **Styling:** Tailwind CSS (via CDN)

## 📂 Estrutura do Projeto

```
/
├── client/      # Aplicação desktop (Frontend + Electron)
│   ├── index.html
│   ├── main.js
│   ├── preload.js
│   └── package.json
│
└── server/      # Servidor de processamento (Backend)
    ├── server.js
    └── package.json
```

## 📋 Pré-requisitos

- [Node.js](https://nodejs.org/) (v14 ou superior)
- Gerenciador de pacotes `npm`

## 🚀 Instalação e Execução

### 1. Configurar e Iniciar o Servidor
O backend deve ser o primeiro a ser iniciado para ouvir as requisições.

```bash
cd server
node server.js
# Output esperado:
# [SERVIDOR] Escutando em 0.0.0.0:8080
```

### 2. Configurar e Iniciar o Cliente
Em um novo terminal, inicie a interface gráfica.

```bash
cd client
npm install  # Instala as dependências do Electron (apenas na 1ª vez)
npm start    # Inicia a aplicação
```

## 🧪 Como Testar

Após iniciar ambas as aplicações, utilize os seguintes casos de teste para validar o funcionamento:

| Entrada | Resultado Esperado | Descrição |
|---------|-------------------|-----------|
| `17`    | **É primo**       | Teste de número primo padrão. |
| `15`    | **Não é primo**   | Teste de número composto ímpar. |
| `2`     | **É primo**       | Único primo par. |
| `1`     | **Não é primo**   | Caso de borda (menor que 2). |
| `-5`    | **Não é primo**   | Números negativos. |
| `abc`   | **Erro**          | Validação de entrada inválida. |

---

**Autor:** Wenderson José  
**Disciplina:** Sistemas Multimídia e Distribuídos  

🔗 **Links:**
- [Repositório GitHub](https://github.com/Wendersonjose/numero-primo-cliente-servidor)
- [LinkedIn](https://www.linkedin.com/in/wenderson-jose)

