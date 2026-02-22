import express from 'express'
import cors from 'cors'
import connection from './db.js'

const app = express()

app.use(cors())
app.use(express.json())

app.get('/produtos', (req, res) => {
  connection.query('SELECT * FROM sophia_produtos', (err, results) => {
    if (err) {
      res.status(500).json(err)
    } else {
      res.json(results)
    }
  })
})

app.post('/produtos', (req, res) => {
  const { nome, preco } = req.body
  connection.query(
    'INSERT INTO sophia_produtos (nome, preco) VALUES (?, ?)',
    [nome, preco],
    (err, result) => {
      if (err) {
        res.status(500).json(err)
      } else {
        res.json({ message: 'Produto cadastrado com sucesso' })
      }
    }
  )
})

app.listen(3000, () => {
  console.log('Servidor rodando na porta 3000')
})