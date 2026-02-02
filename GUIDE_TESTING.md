# Guia de Instalação e Testes - Mareh Home Management

## 1. Instalação do Ambiente (Windows)

Antes de tudo, você precisa das ferramentas básicas.

1.  **Node.js (O motor do sistema):**
    *   Baixe e instale a versão **LTS** (Long Term Support) em: [nodejs.org](https://nodejs.org/).
    *   Aceite todas as opções padrão durante a instalação.
2.  **VS Code (O editor de código):**
    *   Baixe e instale em: [code.visualstudio.com](https://code.visualstudio.com/).
3.  **Git (Controle de Versão - Opcional mas recomendado):**
    *   Baixe em: [git-scm.com](https://git-scm.com/).

---

## 2. Como Rodar o Sistema no seu PC (`localhost`)

1.  Abra a pasta do projeto (`mareh-app`) no VS Code.
    *   Clique com botão direito na pasta -> "Abrir com Code".
2.  Abra o **Terminal** do VS Code:
    *   Menu superior: `Terminal` -> `New Terminal` (ou `Ctrl + '`).
3.  Instale as dependências (caso não tenha feito):
    ```powershell
    npm install
    ```
4.  Rode o servidor de desenvolvimento:
    ```powershell
    npm run dev
    ```
5.  Acesse no seu navegador:
    *   Abra o Chrome e digite: `http://localhost:3000`
    *   Você verá a tela de Agendamento que criamos!

---

## 3. Como Testar no Celular (Rede Wi-Fi) 📱

Para ver como o app fica na mão do cliente, você pode acessar pelo seu celular conectado na mesma rede Wi-Fi do computador.

1.  **Descubra seu IP Local:**
    *   No terminal do VS Code, digite: `ipconfig`
    *   Procure por `Endereço IPv4` (Geralmente algo como `192.168.0.X` ou `192.168.15.X`).
2.  **Libere o Firewall (se necessário):**
    *   Às vezes o firewall do Windows bloqueia. Se não conectar, permita o Node.js no firewall ou teste desligando-o momentaneamente.
3.  **Acesse no Celular:**
    *   Abra o navegador do celular (Chrome/Safari).
    *   Digite o IP + porta 3000. Exemplo: `http://192.168.0.25:3000`
4.  **Teste a Responsividade:**
    *   Toque nos botões de adicionar cômodos.
    *   Aplique o cupom `PARCEIRO25`.
    *   Veja o preço atualizar em tempo real na palma da mão!

---

> [!TIP]
> **Dica Pro:** Para uma experiência de "App Nativo" (PWA), no Chrome do celular, clique nos 3 pontinhos -> "Adicionar à Tela Inicial". O ícone da Mareh aparecerá como um app!
