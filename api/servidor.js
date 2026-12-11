// Importa o Express (o framework que cria a API)
import express from "express";
// Cria a aplicação Express e guarda na variável app
let app = express();
// Define a porta em que o servidor vai escutar
let porta = 3000;
// Rota GET / (endereço: http://localhost:3000/)
app.get("/", function (req, res) {
  // Responde ao navegador com um JSON
  res.json({ mensagem: "Hello API funcionando!" });
});
// Rota GET /hello (endereço: http://localhost:3000/hello)
app.get("/hello", function (req, res) {
  // Responde com outro JSON
  res.json({ mensagem: "Hello, aluno!" });
});

// Rota GET /hello (endereço: http://localhost:3000/hello)
app.get("/fernanda", function (req, res) {
  // Responde com outro JSON
  res.json({ titulo: "Hello, fernanda!", mensagem: "Feliz Natal" });
});

// Rota GET/natal/mensagem (endereço: http://localhost:3000/hello)
app.get("/natal/mensagem", function (req, res) {
  // Responde com outro JSON
  res.json({ titulo: "Meu Natal", mensagem: "Feliz Natal" });
});

// Rota GET/natal/ceia (endereço: http://localhost:3000/hello)
app.get("/natal/ceia", function (req, res) {
  // Responde com outro JSON
  res.json({
    pratos: ["Rabanada", "Chester", "Chocotone", "Lombo Assado"],
    Sobremesa: "Chocotone",
    Convidados: 15,
  });
});
// Rota GET/natal/papai-noel (endereço: http://localhost:3000/hello)
app.get("/natal/papai-noel", function (req, res) {
  // Responde com outro JSON
  res.json({
    Nome: "José",
    Idade: 70,
    Moradia: "Polo Norte",
    Renas: 20,
    EntregaPresentes: true,
  });
});
// Rota GET /natal/presentes (endereço: http://localhost:3000/hello)
app.get("/natal/presentes", function (req, res) {
  // Responde com outro JSON
  res.json({
    Nome: "José",
    Idade: 70,
    Moradia: "Polo Norte",
    Renas: 20,
    EntregaPresentes: true,
  });
});
// Rota GET  /natal/contagem (endereço: http://localhost:3000/hello)
app.get("/natal/contagem", function (req, res) {
  // Responde com outro JSON
  res.json({
    Evento: "Natal",
    Data: "25/12",
    DiasRestantes: 16,
    Aviso: "Faltam 16 dias para o Natal",
  });
});
// Rota GET /anonovo/mensagem (endereço: http://localhost:3000/hello)
app.get("/anonovo/mensagem", function (req, res) {
  // Responde com outro JSON
  res.json({
    Titulo: "Ano Novo",
    Mensagem: "Feliz Ano Novo, Boas Festas!",
  });
});

// Rota GET/anonovo/simpatias (endereço: http://localhost:3000/hello)
app.get("/anonovo/simpatias", function (req, res) {
  // Responde com outro JSON
  res.json({
    Simpatias: [
      {
        Nome: "Pular sete ondas",
        Descricao: "Pular sete ondas no mar para atrair boas energias.",
      },
      {
        Nome: "Comer lentilha",
        Descricao: "Comer lentilha na virada para atrair prosperidade.",
      },
      {
        Nome: "Guardar uma folha de louro",
        Descricao:
          "Guardar uma folha de louro na carteira para atrair dinheiro.",
      },
    ],
  });
});
// Rota GET  /anonovo/resolucoes (endereço: http://localhost:3000/hello)
app.get(" /anonovo/resolucoes", function (req, res) {
  // Responde com outro JSON
  res.json({
    aluno: "Fernanda",
    resolucoes: [
      "Aprender JavaScript",
      "Conseguir um estágio",
      "Melhorar meu inglês",
      "Concluir meu curso",
    ],
    totalMetas: 4,
  });
});
// Rota GET /anonovo/reveillon (endereço: http://localhost:3000/hello)
app.get("/anonovo/reveillon", function (req, res) {
  // Responde com outro JSON
  res.json({
    Cidade: "Lavras",
    Horario: "18:00",
    TemFogos: true,
    DuracaoMinutos: 30,
    Atrações: [
      {
        Show: "Banda - Capital Inicial",
      },
      {
        Show: "Banda - Skank",
      },
    ],
  });
});
// Rota GET/anonovo/cores (endereço: http://localhost:3000/hello)
app.get("/anonovo/cores", function (req, res) {
  // Responde com outro JSON
  res.json({
    Cores: [
      {
        Cor: "Branco",
        Significado: "paz, pureza, harmonia, leveza e novos começos.",
      },
      {
        Cor: "Amarelo",
        Significado: "prosperidade, dinheiro, abundância, alegria e otimismo.",
      },
      {
        Cor: "Dourado",
        Significado:
          "sucesso, conquistas, riqueza, brilho pessoal e abundância",
      },
    ],
  });
});

// Liga o servidor na porta definida
app.listen(porta, function () {
  // Mostra no terminal o endereço para testar
  console.log("Servidor rodando em http://localhost:" + porta);
});
