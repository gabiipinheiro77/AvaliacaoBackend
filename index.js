import express from "express"
import bancoDeDados from "./repository/index.js"

const app = express()

app.get("/api/v1/criar", (req, res) => {
  const { nome, raca, idade , id} = req.query
    if (!nome || !raca || !idade) {
      return res.status(400).send({
         message: "Todos os campos são obrigatórios" 
        })
    }

    bancoDeDados.push({ nome, raca, idade })
        return res.status(201).send({
          message: "Cachorro criado com sucesso",
          cachorro: { nome, raca, idade }
        })
})

app.get("/api/v1/listar", (req, res) => {
  return res.status(200).send({
    message: "Lista de cachorros",
    cachorros: bancoDeDados
  })

})

app.get("/api/v1/deletar/:id", (req, res) => {
    const id  = req.params.id
    const cachorro = bancoDeDados.find(c => c.id == id)
    if (!cachorro) {
        return res.status(404).send({
            message: "Falha ao deletar cachorro, id não encontrado"
        })
    }
    bancoDeDados.splice(c => c.id == id, 1)
    return res.send({
        message: "Cachorro deletado com sucesso"
    })
})
app.get("/api/v1/mostrar/:id", (req, res) => {
    const id = req.params.id
    const cachorro = bancoDeDados.find(c => c.id == id)
    if (!cachorro) {
        res.send({ message:"pessoa não encontrada" })
    }
    res.send({ cachorro })
})

app.listen(3000, () => {
  console.log("Servidor rodando na porta 3000");
})