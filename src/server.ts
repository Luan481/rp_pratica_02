import express from 'express'
import { refrigerantesRouter } from './routes/refrigerantes.routes.js'

const app = express()
const port = 3000

app.use(express.json())


app.use("/refrigerantes", refrigerantesRouter)


app.listen(port, () => {
    console.log(`Servidor rodando em http://localhost:${port}`)
})
