Sistema de Gerenciamento de Zoológico

Projeto desenvolvido como desafio prático para o processo de estágio CIEE/PR.

🚀 Tecnologias utilizadas
Frontend

React.js

React Router DOM

CSS Inline

Fetch API

Backend

Node.js

Express.js

CORS

API REST em memória

📁 Estrutura do projeto
/backend
  |- index.js
  |- package.json
  |- node_modules

/frontend
  |- src/
  |- public/
  |- package.json
  |- vite.config.js


▶️ Como rodar o Backend (API)

Abra a pasta backend no terminal:

cd backend


Instale as dependências:

npm install


Inicie o servidor:

node index.js


A API rodará em:

http://localhost:3000

▶️ Como rodar o Frontend (React)

Abra a pasta frontend no terminal:

cd frontend


Instale as dependências:

npm install


Rode o projeto:

npm run dev


A aplicação abrirá em:

http://localhost:5173

📌 Rotas da API
🐾 ANIMAIS
GET /animais

Lista todos os animais.

POST /animais

Cadastra um novo animal.
Campos aceitos:

{
  "nome": "",
  "descricao": "",
  "dataNascimento": "",
  "especie": "",
  "habitat": "",
  "paisOrigem": ""
}

PUT /animais/:id

Atualiza um animal existente.

DELETE /animais/:id

Remove um animal pelo ID.

🩺 CUIDADOS
GET /cuidados

Lista todos os cuidados.

POST /cuidados

Cadastra um novo cuidado.
Campos aceitos:

{
  "nome": "",
  "descricao": "",
  "frequencia": ""
}

PUT /cuidados/:id

Atualiza um cuidado existente.

DELETE /cuidados/:id

Remove um cuidado pelo ID.

📜 Observações importantes

Os dados são armazenados em memória, conforme permitido pelo desafio.

Todas as rotas foram implementadas no backend.

No frontend, foram implementadas as funções de listar, cadastrar e remover.

A atualização (PUT) está presente no backend e pode ser implementada no frontend posteriormente.

✔️ Status do projeto

Concluído e funcional.
Atende aos requisitos obrigatórios do desafio.

📬 Contato

Telefone: (41) 98887-5384
Gmail: Luanktimoteo@gmail.com
Projeto desenvolvido por Luan Timoteo para o processo seletivo CIEE/PR.

    Agradecimentos
Desde ja agradeço pela oportunidade e este é um projeto que vai contribuir muito para meu aprendizado e portfólio!