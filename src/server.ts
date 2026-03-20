import express from "express";
import { env } from 'node:process'

const app = express();

app.get("/", (req, res) => {
    res.json({
        msg: "Hello, World! \nThis is going to be better, I swear."
    })
})

app.listen(env.PORT, () => console.log(`App listening on port ${env.PORT}`))