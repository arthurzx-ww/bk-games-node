import mongoose, { mongo } from "mongoose";

import express from "express";

import cors from "cors";

import dotenv from "dotenv";

dotenv.config();

// Configuração CORS para permitir apenas a URL específica

const app = express();
app.use(express.json());
app.use(
  cors({
    origin: "http://127.0.0.1:5500",
  })
);
// rota de teste
app.get("/minha-primeira-api", (req, res) => {
  res.send("hello world");
});

// rota para criar um novo produto
app.post("/api/produtos", (req, res) => {
  const novoProduto = req.body;
  res.status(201).json({ message: "Produto criado com sucesso", novoProduto });
});

// rota para obter produtos
app.get("/api/produtos", (req, res) => {
  res.json([{ id: 1, nome: "Produto A", preco: 10 }]);
});

// rota para cadastrar guia jogos
app.post("/api/guia-jogos", (req, res) => {
  const novoGuiaJogos = req.body;
  const jogos = new mongoose.model(
    "jogos",
    new mongoose.Schema({
      title: String,
      description: String,
      category: String,
      urlImage: String,
      urlVideo: String,
    })
  );
  jogos.create(novoGuiaJogos);
  res
    .status(201)
    .json({ message: "Guia de jogo criado com sucesso", novoGuiaJogos });
});

// rota para obter guia jogos
app.get("/api/guia-jogos", (req, res) => {
  const jogos = mongoose.models(
    "jogos",
    mongoose.Schema({
      title: String,
      description: String,
      category: String,
      urlImage: String,
      urlVideo: String,
    })
  );
  jogos
    .find()
    .then((jogos) => {
      res.json(jogos);
    })
    .catch((err) => {
      res.status(500).json({ message: "Erro ao obter jogos", error: err });
    });
});

const user = process.env.MONGO_USER;

const password = process.env.MONGO_PASSWORD;

mongoose
  .connect(
    `mongodb+srv://${user}:${password}@cluster0.pfmsxk9.mongodb.net/games?retryWrites=true&w=majority&appName=Cluster0`
  )
  .then(() => {
    console.log("Conexão com o MongoDB estabelecida com sucesso");
  })
  .catch((err) => {
    console.error("Erro ao conectar ao MongoDB:", err);
  });

app.listen(3000, () => {
  console.log("Server is running on port 3000");
});

// servidor rodando na porta 3000 usando express
// para testar, acesse http://localhost:3000 no navegador ou use um cliente HTTP
