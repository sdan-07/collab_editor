import express, { type Application, type Request, type Response } from "express"
import { createServer } from "http"
import { Server } from "socket.io"
import { YSocketIO } from "y-socket.io/dist/server"

const app:Application = express()
const port = 8080

const httpServer = createServer(app)

const io = new Server(httpServer, {
    cors: {
        origin: "*",
        methods: ["GET", "POST"]
    }
})

const ySocketIO = new YSocketIO(io)
ySocketIO.initialize()


//health check route
app.get("/health", (_: Request, res:Response) => {
    res.status(200).json({
        message: "Server running",
        status: "success"
    })
})


const start = () => {
    httpServer.listen(port, ()=>{
        console.log(`Server running on port ${port}`);
    })
}

start()