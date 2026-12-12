const mongoose=require('mongoose')
const connectDB=async()=>{
    try {
        await mongoose.connect(process.env.DB_CONNECTION)
        console.log("DB connected")    
    } catch (error) {
        console.log("DB ERROR : ",error)
    }
}
module.exports = connectDB