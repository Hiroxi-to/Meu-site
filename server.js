const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.static("public"));
// rota de teste
app.get("/", (req, res) => {
  res.send("Servidor funcionando 🚀");
});

// rota de login
app.post("/login", (req, res) => {
  const { usuario, senha } = req.body;

  if (usuario === "admin" && senha === "123") {
    res.json({ sucesso: true });
  } else {
    res.json({ sucesso: false });
  }
});

app.listen(3000, () => {
  console.log("Servidor rodando em http://localhost:3000");
 
});