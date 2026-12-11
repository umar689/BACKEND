const express=require("express")
const router=express.Router()
const createNotes=require("../controllers/notes.contorller")

router.post('/create',createNotes)

module.exports=router
