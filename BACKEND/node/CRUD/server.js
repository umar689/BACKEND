const express=require('express')

const app=express()

let users=[]

app.use(express.json())

//create
app.post('/create',(req,res)=>{
    users.push({
        id:Math.random(),
        name:req.body?.name,
        age:req.body?.age
    })
    res.send(users)
})

//read
app.get('/',(req,res)=>{
    res.send(users)
})

//update
app.put('/update/:id',(req,res)=>{
    let {id}=req.params
    users=users.map((val)=>{
        return (val.id!=id)?val:{...val,name:req.body.name}  
    })
    res.send(users)
})

//delete
app.delete('/delete/:id',(req,res)=>{
    let {id}=req.params
    users=users.filter((val)=>{
        return val.id!=id
    })
    res.send(users)
})

app.listen(8000,()=>{
    console.log('server is listening to port : 8000')
})