
const express = require('express')
const app = express()
const cors = require('cors')
app.use(cors())
let todos = [
  { id: 1, text: "Learn Express" },
  { id: 2, text: "Build an API" }
]
app.use(express.json())

app.get('/', (req, res) => {
  res.send('Hello from my server!')
})

app.get('/about', (req, res)=> {
    res.send('About Page!')
})

app.get('/todos', (req, res)=>{
  res.send(todos)
})

app.post('/todos', (req, res) => {
  const newTodo = {
    id: todos.length + 1,
    text: req.body.text
  }
  todos.push(newTodo)
  res.json(todos)
})

app.delete('/todos/:id', (req, res) => {
  let id = req.params.id
  console.log(id)
  todos = todos.filter(todo => todo.id !== Number(id))
  res.json(todos)
})

app.post('/data', (req, res) => {
  console.log(req.body)
  res.json({ received: req.body })
})

app.listen(3000, () => {
  console.log('Server running on port 3000')
})