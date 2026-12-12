require('dotenv').config()
const app=require("./src/app.js")


app.listen(8080,()=>{
    console.log("Server is listening to port : ",process.env.PORT || 8000)
})