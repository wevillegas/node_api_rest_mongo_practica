const express = require ('express')
const mongoose = require ('mongoose')
const bodyParser = require ('body-parser')
const { config } = require ('dotenv')
config()

const bookRoutes = require('./routes/book.routes')

// usamos express para los middlewares
const app = express()
// parseador de bodies
app.use(bodyParser.json())

// acá conectaremos la BD
mongoose.connect(process.env.MONGO_URL, {dbName: process.env.MONGO_DB_NAME})
const db = mongoose.connection

app.use('/books', bookRoutes)

const port = process.env.PORT || 3000

app.listen (port, () => {
    console.log(`servidor iniciado en ${port}`)
})