const Express=require("express")
const Cors=require("cors")
const Mongoose=require("mongoose")
const Jwt=require("jsonwebtoken")
const Bcrypt=require("bcrypt")

let app= Express()

app.get("/",(req,res)=>{
    res.send("hello")
})

app.listen(3000,()=>{
    console.log("Server started")
})