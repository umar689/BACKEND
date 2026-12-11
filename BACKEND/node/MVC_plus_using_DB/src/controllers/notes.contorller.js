const Notes=require('../models/notes.model.js')
const createNotes=async(req,res)=>{
    try {    
        const {name,description}=req.body
        const obj=await Notes.create({
            name,description
        })
        res.status(201).json({
            message:"NOTES CREATED",
            data:obj
        })
    } catch (error) {
        console.log("creation mai error : ",error.errors.description)
    }
}

const showNotes=async(req,res)=>{
    try {
        const allNotes=await Notes.find() 
        res.status(200).json({
            message:"ALL NODES ARE HERE",
            data:allNotes
        })  
    } catch (error) {
        console.log("ERROR IN SHOWING NOTES",error.message)
    }
}

module.exports={createNotes,showNotes}