require('dotenv').config();

const express = require('express');
const path = require('path');

const { validarHeadersJson, verificarToken } = require('./src/middlewares/segurancaMiddlewere');
const veiculoRoutes = require('./src/routes/VeiculoRoutes');
const VeiculoView = require('./src/views/VeiculosView');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.static(path.join(__dirname, 'public')));
app.use(express.json());

app.use('/api', validarHeadersJson, verificarToken);
app.use('/api', veiculoRoutes);

app.use((req, res) => {
  res.status(404).json(VeiculoView.erro('Rota não encontrada.', 404));
});

app.use((err, req, res, next) => {
  console.error(err);
  const status = err.status || 500;
  res.status(status).json(VeiculoView.erro('Erro ao processar a requisição.', status));
});

app.listen(PORT, (erro) => {
  if (erro) return console.error('Erro ao iniciar:', erro.message);
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});