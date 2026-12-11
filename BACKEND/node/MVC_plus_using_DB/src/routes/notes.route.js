const express=require("express")
const router=express.Router()
const {createNotes,showNotes}=require("../controllers/notes.contorller")

router.post('/create',createNotes)
router.get('/show',showNotes)

module.exports=router
