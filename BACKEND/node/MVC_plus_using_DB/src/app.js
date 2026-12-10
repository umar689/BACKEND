const express=require("express")
const app=express()
const Notes=require("../src/models/notes.model.js")
app.use(express.json())

const connectDB=require("../src/config/DB.js")
connectDB()

app.post('/create',async(req,res)=>{
    try {    
        const {name,description}=req.body
        const obj=await Notes.create({
            name,description
        })
        res.send(obj)
    } catch (error) {
        console.log(error)
    }
})

module.exports=app