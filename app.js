require('dotenv').config()
const express = require('express')
const app = express()
const connectDB = require('./db/connect')
const taskRouter = require('./routes/tasks')
const notFound = require('./middleware/notfound')
const authRouter = require('./routes/auth')
const authMiddleware = require('./middleware/authMiddleware')



const cors = require('cors')
app.use(cors())

app.use(express.json())
app.use('/tasks', authMiddleware, taskRouter)
app.use('/auth', authRouter)
app.use(notFound)

const port = process.env.PORT || 3000

const start = async () => {
    try {
        await connectDB(process.env.MONGO_URI)
        app.listen(port, () => {
            console.log(`Server is listening on port ${port}`)
        })
    } catch (error) {
        console.log(error)
    }
}

start()