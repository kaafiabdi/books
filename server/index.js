import dotenv from "dotenv"

dotenv.config({ path: new URL("./.env", import.meta.url) })

import express from "express"
import { dataBase } from "./lib/db.js"
import APP from "./routes/route.js"

const app = express()

dataBase()
const PORT = 7000
app.use(express.json())
app.use('/api', APP )

app.listen(PORT, ()=>{
    console.log("APP running sucessfully");
    
})