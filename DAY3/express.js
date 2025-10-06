const express=require("express")
const app=express()
const users=require('./users')

app.get("/",(req,res)=>{
    res.send(users.users);
})
app.get("/about",(req,res)=>{
    res.send("This is my about page")
})
app.post("/",(req,res)=>{
    res.send("This my post method")
})
app.listen(6005,()=>{
    console.log("Server is Started")
})