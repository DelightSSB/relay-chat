import express from 'express'
const app = express();
import cors from 'cors';

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({extended: false}))

app.get("/", (req, res) => {
    res.send("Server is alive and well")
})

export default app;