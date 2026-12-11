const express=require("express")
const app=express()

app.use(express.json())

const connectDB=require("../src/config/DB.js")

connectDB()
const notesRouter=require("./routes/notes.route.js")
 
app.use('/notes',notesRouter)

module.exports=app