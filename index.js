const express = require('express');
const app = express();
const connection = require('./database/database');
const Pergunta = require('./database/Pergunta');
const Resposta = require('./database/Resposta');

// DataBase
connection
    .authenticate()
    .then(() => console.log("Conectado com sucesso"))
    .catch(erro => console.log(`Ocorreu um erro ${erro}`))

// Estou dizendo para o Express usar o EJS como View engine
app.set('view engine', 'ejs');
app.use(express.static('public'));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get("/", (req, res) => {
    Pergunta.findAll({ raw: true, order: [
        ['id', 'DESC']
    ] }).then(listaPerguntas => {
        res.render('index', {
            perguntas: listaPerguntas
        });
    })
});

app.get("/perguntar", (req, res) => {
    res.render('perguntar');
})

app.listen(8080, () => {
    console.log("Servidor rodando");
});

app.post("/salvarpergunta", (req, res) => {
    let titulo = req.body.titulo
    let descricao = req.body.descricao
    Pergunta.create({
        titulo: titulo,
        descricao: descricao
    }).then(() => {
        res.redirect("/");
    })
})

app.get("/pergunta/:id", (req, res) => {
    const id = req.params.id
    Pergunta.findOne({
        where: {id: id}
    }).then(pergunta => {
        if(pergunta != undefined) {
            Resposta.findAll({
                where: {perguntaId: pergunta.id},
                order: [
                    ['id', 'DESC']
                ]
            }).then(respostas => {
                res.render("pergunta", {
                    pergunta: pergunta,
                    resposta: respostas
                })
            })
        } else {
            res.redirect("/")
        }
    })
    
})

app.post("/responder", (req, res) => {
     let corpo = req.body.corpo
     let perguntaId = req.body.pergunta
    Resposta.create({
        corpo: corpo,
        perguntaId: perguntaId
    }).then(() => {
        res.redirect("/pergunta/"+perguntaId);
    })
})




