const Notes=require('../models/notes.model.js')
const createNotes=async(req,res)=>{
    try {    
        const {name,description}=req.body
        const obj=await Notes.create({
            name,description
        })
        res.status(201).send(obj)
    } catch (error) {
        console.log("creation mai error : ",error.errors.description)
    }
}

module.exports=createNotes