const Notes=require('../models/notes.model.js')

const createNotes=async(req,res)=>{
    try {    
        const {name,description}=req.body
        const obj=await Notes.create({
            name,description
        })
        return res.status(201).json({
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
        return res.status(200).json({
            message:"ALL NOTES ARE HERE",
            data:allNotes
        })  
    } catch (error) {
        console.log("ERROR IN SHOWING NOTES",error.message)
    }
}

const showOneNote=async(req,res)=>{
    try {
        const id=req.params.id
        const onenote=await Notes.findById(id)
        return res.status(200).json({
            message :"ONE NOTE IS HERE",
            data : onenote
        })
    } catch (error) {
        console.log("ERROR IN SHOWING NOTE",error.message)
    }
}

const updateNotes=async(req,res)=>{
    try {
        const id=req.params.id
        const updatedNote=await Notes.findByIdAndUpdate(id,{
            name:req.body.name,
            description:req.body.description
        },{
            new:true
        })
        return res.status(200).json({
            message:"NOTE UPDATED",
            data : updatedNote
        })
    } catch (error) {
        console.log("ERROR IN UPDATING NOTE",error.message)
    }
}

const deleteNote=async(req,res)=>{
    try {
        const deletedNote=await Notes.findByIdAndDelete(req.params.id)
        return res.status(200).json({
            message:"NOTE DELETED",
            data : deletedNote
        })
    } catch (error) {
        console.log("ERROR IN DELETING NOTE",error.message)
    }
}

module.exports={createNotes,showNotes,showOneNote,updateNotes,deleteNote}