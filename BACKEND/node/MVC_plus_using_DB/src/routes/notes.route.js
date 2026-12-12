const express=require("express")
const router=express.Router()
const {createNotes,showNotes,showOneNote,updateNotes,deleteNote}=require("../controllers/notes.contorller")

//CREATE
router.post('/create',createNotes)
//READ
router.get('/show',showNotes)
//READONE
router.get('/show/:id',showOneNote)
//UPDATE    
router.put('/update/:id',updateNotes)
//DELETE
router.delete('/delete/:id',deleteNote)

module.exports=router
