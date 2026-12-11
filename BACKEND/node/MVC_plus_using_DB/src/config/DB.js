const mongoose=require('mongoose')
const connectDB=async()=>{
    try {
        await mongoose.connect('mongodb://localhost:27017/Notes')
        console.log("DB connected")    
    } catch (error) {
        console.log("DB ERROR : ",error)
    }
}
module.exports = connectDB