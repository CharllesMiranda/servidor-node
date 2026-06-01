import express from "express" 
import cors from 'cors'
import { PrismaClient } from "@prisma/client"

const prisma = new PrismaClient()

const app = express()   
app.use(express.json())
app.use(cors())

// Buscando todos os usuarios do meu banco de dados

app.get('/usuarios', async (req, res) => {

    const users = await prisma.user.findMany()

    res.status(200).json(users)
})

// Criando usuários 

app.post('/usuarios', async(req, res) => {

    const user = await prisma.user.create({     //const user serve para quando criar o usuario salvar as informações dentro dessa variavel
        data: {
            email: req.body.email,
            age: req.body.age,
            name: req.body.name
        }
    })

    res.status(201).json(user)      // user é a variavel que esta guardando as informações do usuario que escrou criando.
})

// Fazer alteração nos usuarios (Atualizar algum dado)

app.put('/usuarios/:id', async(req, res) => {

    req.params.id
    const user = await prisma.user.update({ 
        where: {
            id: req.params.id
        },
        data: {
            email: req.body.email,
            age: req.body.age,
            name: req.body.name
        }
    })

    res.status(200).json(user)      // user é a variavel que esta guardando as informações do usuario que escrou criando.
})

// Deletar usuario

app.delete('/usuarios/:id', async (req, res) => {
    await prisma.user.delete({
        where: {
            id: req.params.id
        }
    })
    res.status(200).json({message: "Úsuario Deletado com Sucesso!"})
})

app.listen(3000)   //Estou usando a porta 3000 do meu computador como servidor.
                    //http://localhost:3000/usuarios Para acessar a porta que estamos usando nesse exemplo
                    //Ctrl + c no terminal ele para de rodar o servidor
    //req - requisição
    //res - resposta  

    // npx prisma studio -> Para eu visualizar no navegador
    // DATABASE_URL="mongodb+srv://charlles:miranda@users.l0r45t8.mongodb.net/Users?appName=Users"
    // await -> Utiliso await para que o javascrip espere uma resposta. Toda vez que vou acessar um banco de dados, um servidor.
    // async -> Para usar o await preciso colocar async da minha function.

    /*
    HTTP Métodos

    CRUD => Seria fazer tudo que aprendi nessa aula. Deletar, criar, buscar e editar.

    Get -> Listar
    Post -> Criar
    Put -> Editar
    Patch -> Etitar um
    Delete -> Deletar
    */