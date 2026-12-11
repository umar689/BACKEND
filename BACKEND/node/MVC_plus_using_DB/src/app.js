const express=require("express")
const app=express()

app.use(express.json())

const connectDB=require("../src/config/DB.js")

connectDB()
const router=require("./routes/notes.route.js")
app.use('/notes',router)

module.exports=app