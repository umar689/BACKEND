const express=require("express")
const app=express()

app.use(express.json())

const connectDB=require("../src/config/DB.js")

connectDB()
const createNotes=require("./controllers/notes.contorller.js")
app.post('/create',createNotes)

module.exports=app