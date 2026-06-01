import express from "express"   //Importei a bliblioteca express do jejto novo

const app = express()   //Coloquei a bliblioteca dentro da const app (Normalmente usam esse nome 'app' mas poderia chamar de qualquer outro nome)
app.use(express.json()) //Serve para conseguir ver o bory quando tiver usando o thunder client para teste

const users = []

// app.get('/usuarios/:abacate', (req, res) => {
//     console.log(req)

//     res.send("Olá, rota acessada com sucesso!")
// })

app.get('/usuarios', (req, res) => {

    res.status(200).json(users)
})

app.post('/usuarios', (req, res) => {
    users.push(req.body)

    res.status(201).json({message: "Usuário criado com sucesso"})
})

// app.post('/usuarios', (req, res) => {
//     console.log(req)
//     res.send("Olá")
// })

// app.listen(3001)    //Estou usando a porta 3000 do meu computador como servidor.
                    //http://localhost:3000/usuarios Para acessar a porta que estamos usando nesse exemplo
                    //Ctrl + c no terminal ele para de rodar o servidor
    //req - requisição
    //res - resposta  
    
    //node --watch server.js ->--watch serve para ficar rodando o servidor e reiniciar
    //automático toda vez que eu salvo o arquivo