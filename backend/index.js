const express = require('express');        // importa o express
const cors = require('cors');              // importa o cors
const app = express();                     // cria a aplicação

app.use(cors());                          
app.use(express.json());                   

// LISTA DE ANIMAIS
let animais = [];

// LISTA DE CUIDADOS
let cuidados = [];

// ROTAS

// Rota inicial (
app.get('/', (req, res) => {
  res.send('API do zoológico funcionando!');
});

// GET - listar todos os animais
app.get('/animais', (req, res) => {
  res.json(animais);
});

// GET - listar cuidados
app.get('/cuidados', (req, res) => {
  res.json(cuidados);
});

// POST - cadastrar um novo cuidado
app.post('/cuidados', (req, res) => {
  const novoCuidado = {
    id: Date.now(), // cria um ID automático
    ...req.body     // pega os campos enviados
  };

  cuidados.push(novoCuidado);

  res.status(201).json({
    mensagem: 'Cuidado cadastrado!',
    cuidado: novoCuidado
  });
});

// PUT - atualizar um cuidado pelo ID
app.put('/cuidados/:id', (req, res) => {
  const id = Number(req.params.id);
  const index = cuidados.findIndex(c => c.id === id);

  if (index === -1) {
    return res.status(404).json({ mensagem: 'Cuidado não encontrado!' });
  }

  cuidados[index] = { ...cuidados[index], ...req.body };

  res.json({
    mensagem: 'Cuidado atualizado!',
    cuidado: cuidados[index]
  });
});

// DELETE - remover um cuidado pelo ID
app.delete('/cuidados/:id', (req, res) => {
  const id = Number(req.params.id);
  const index = cuidados.findIndex(c => c.id === id);

  if (index === -1) {
    return res.status(404).json({ mensagem: 'Cuidado não encontrado!' });
  }

  cuidados.splice(index, 1);

  res.json({ mensagem: 'Cuidado removido com sucesso!' });
});


// POST - cadastrar um novo animal
app.post('/animais', (req, res) => {
  const novoAnimal = {
    id: Date.now(),  // cria um ID automático
    ...req.body      // espalha os dados enviados
  };

  animais.push(novoAnimal);

  res.status(201).json({
    mensagem: 'Animal cadastrado!',
    animal: novoAnimal
  });
});

// PUT - atualizar um animal pelo ID
app.put('/animais/:id', (req, res) => {
  const id = Number(req.params.id);
  const index = animais.findIndex(animal => animal.id === id);

  if (index === -1) {
    return res.status(404).json({ mensagem: 'Animal não encontrado!' });
  }

  animais[index] = { ...animais[index], ...req.body };

  res.json({
    mensagem: 'Animal atualizado!',
    animal: animais[index]
  });
});

// DELETE - remover um animal pelo ID
app.delete('/animais/:id', (req, res) => {
  const id = Number(req.params.id);
  const index = animais.findIndex(animal => animal.id === id);

  if (index === -1) {
    return res.status(404).json({ mensagem: 'Animal não encontrado!' });
  }

  animais.splice(index, 1);

  res.json({ mensagem: 'Animal removido com sucesso!' });
});

// LISTEN -
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
});
