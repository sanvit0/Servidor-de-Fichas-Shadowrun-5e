# **Servidor de Fichas Shadowrun 5e**

Este projeto é um servidor web completo para criar, gerenciar e automatizar fichas de personagens para **Shadowrun 5th Edition**. Ele foi projetado para ser leve, fácil de instalar e perfeito para grupos que jogam online ou presencialmente com suporte digital.

##  **Funcionalidades**

* **Ficha Digital Interativa:** Salva automaticamente e calcula atributos, limites e monitores de dano.  
* **Rolador de Dados Integrado:** Com suporte a Glitch (Falha Crítica) e Limites.  
* **Enciclopédia de Regras:** Abas com tabelas de referência rápida para Combate, Matrix, Magia e Modificadores.  
* **Banco de Dados de Equipamentos:** Presets para armas, armaduras e veículos com estatísticas oficiais.  
* **Painel do Narrador (GM):** Permite ao mestre visualizar e monitorar as fichas de todos os jogadores em tempo real.  
* **Sistema de Login:** Contas individuais seguras.

##  **Pré-requisitos**

Antes de começar, você precisará ter instalado em sua máquina:

1. **Node.js** (Versão 14 ou superior) \- [Baixar Node.js](https://nodejs.org/)  
2. **Git** (Opcional, para clonar o repositório) \- [Baixar Git](https://git-scm.com/)

##  **Instalação Passo a Passo**

### **1\. Baixar o Projeto**

Abra seu terminal (Prompt de Comando, PowerShell ou Terminal Linux) e execute:

git clone \[https://github.com/SEU\_USUARIO/shadowrun-server.git\](https://github.com/SEU\_USUARIO/shadowrun-server.git)  
cd shadowrun-server

*Se você baixou o arquivo ZIP, extraia-o e abra o terminal dentro da pasta extraída.*

### **2\. Instalar Dependências**

Instale as bibliotecas necessárias (Express, SQLite3, Bcrypt, etc.):

npm install

### **3\. Inicializar o Banco de Dados**

O sistema usa **SQLite**, o que significa que o banco de dados é apenas um arquivo local (shadowrun.db). Você não precisa instalar nenhum software de banco de dados pesado.

Execute o script de inicialização para criar as tabelas:

npm run initdb

*Você deve ver mensagens confirmando a criação das tabelas users, characters e campaign\_notes.*

### **4\. Iniciar o Servidor**

Agora, inicie o servidor:

npm start

Se tudo estiver correto, você verá: Servidor rodando na porta 10000\.

##  **Como Usar**

1. Acesse http://localhost:10000 no seu navegador.  
2. **Crie uma Conta:** Clique em "Registrar" e crie seu usuário.  
3. **Faça Login:** Entre com suas credenciais.

###  **Painel do Narrador (Admin)**

Para ver as fichas dos outros jogadores, você precisa promover seu usuário a Administrador. Isso é feito diretamente no banco de dados por segurança.

**Opção 1: Usando DB Browser for SQLite (Interface Gráfica \- Recomendado)**

1. Baixe e instale o [DB Browser for SQLite](https://sqlitebrowser.org/).  
2. Abra o arquivo shadowrun.db na pasta do projeto.  
3. Vá na aba **"Navegar Dados"** e selecione a tabela users.  
4. Encontre seu usuário e mude o valor da coluna is\_admin de 0 para 1\.  
5. Clique em **"Escrever Modificações"** (Write Changes).  
6. Faça logout e login novamente no site. Um botão **"NARRADOR"** aparecerá no topo.

**Opção 2: Via Linha de Comando (Linux/Mac)**

sqlite3 shadowrun.db "UPDATE users SET is\_admin \= 1 WHERE username \= 'SEU\_USUARIO';"

##  **Configurações Avançadas**

### **Alterar a Porta (Ex: 80 ou 443\)**

Por padrão, o servidor roda na porta 10000\. Para mudar, edite o arquivo server.js:

// server.js \- Linha \~7  
const port \= process.env.PORT || 10000; // Mude 10000 para a porta desejada

*Nota: Portas abaixo de 1024 (como 80\) podem exigir permissões de administrador (sudo) no Linux.*

### **Habilitar HTTPS**

Para usar HTTPS (essencial para alguns recursos móveis ou acesso seguro), a maneira mais fácil e recomendada é usar um **Proxy Reverso** ou um **Túnel**. O Node.js puro pode gerenciar certificados SSL, mas é complexo.

Método Fácil (ngrok \- Para Jogos Rápidos):  
O ngrok cria um túnel seguro temporário para o seu computador.

1. Instale o ngrok.  
2. Rode o servidor (npm start).  
3. Em outro terminal, rode: ngrok http 10000  
4. Envie o link https gerado para seus jogadores.

Método Robusto (Linux/Servidor Dedicado):  
Use Nginx como proxy reverso com Certbot (Let's Encrypt).

1. Instale Nginx e Certbot.  
2. Configure um domínio apontando para seu servidor.  
3. Configure o Nginx para redirecionar o tráfego da porta 443 para a 10000 (localhost).

### **Criar um Serviço (Linux Systemd)**

Para que o servidor inicie automaticamente com o sistema e reinicie se cair:

1. Crie o arquivo de serviço:  
   sudo nano /etc/systemd/system/shadowrun-server.service

2. Cole o seguinte conteúdo (ajuste os caminhos e usuário):  
   \[Unit\]  
   Description=Shadowrun 5e Character Sheet Server  
   After=network.target

   \[Service\]  
   \# Substitua 'seu\_usuario' pelo seu usuário Linux  
   User=seu\_usuario  
   \# Substitua pelo caminho onde você baixou o projeto  
   WorkingDirectory=/home/seu\_usuario/shadowrun-server  
   \# Caminho para o executável do node (descubra com 'which node')  
   ExecStart=/usr/bin/node server.js  
   Restart=always

   \[Install\]  
   WantedBy=multi-user.target

3. Ative e inicie o serviço:  
   sudo systemctl daemon-reload  
   sudo systemctl enable shadowrun-server  
   sudo systemctl start shadowrun-server

##  **Estrutura do Repositório (O que enviar para o GitHub)**

**NUNCA envie o arquivo shadowrun.db ou a pasta node\_modules para o GitHub.** O banco contém senhas e dados dos seus jogadores.

Crie um arquivo .gitignore na raiz do projeto com o seguinte conteúdo:

node\_modules/  
shadowrun.db  
.env  
.DS\_Store

**Arquivos essenciais para enviar:**

* server.js  
* database.js  
* package.json  
* package-lock.json  
* public/ (pasta com html, css, js)  
* README.md

##  **Licença**

Este projeto é de uso pessoal, gratuito e de código aberto (MIT). Baseado nas regras de Shadowrun 5th Edition. Shadowrun é uma marca registrada da The Topps Company, Inc.
