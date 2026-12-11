const mongoose=require("mongoose")


const Noteschema=new mongoose.Schema({
    name:{
        type:String,
        required:true
    },
    description:{
        type:String,
        required:true,
        minLength:[20,"aur words add kr bhai"]
    }
})

const Notes=mongoose.model('Note',Noteschema)

module.exports=Notes