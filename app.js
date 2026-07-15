const Express=require("express")
const Cors=require("cors")
const Mongoose=require("mongoose")
const Jwt=require("jsonwebtoken")
const Bcrypt=require("bcrypt")
const userModel =require("./models/users")

let app= Express()

app.use(Express.json())
app.use(Cors())

Mongoose.connect("mongodb://sajana:2504@ac-ltz4eec-shard-00-00.pdwztor.mongodb.net:27017,ac-ltz4eec-shard-00-01.pdwztor.mongodb.net:27017,ac-ltz4eec-shard-00-02.pdwztor.mongodb.net/blogAppDb?ssl=true&replicaSet=atlas-ptliri-shard-0&authSource=admin&appName=Cluster0")

app.post("/signup",async(req,res)=>{

    let input=req.body
    let hashedPassword = Bcrypt.hashSync(req.body.password,10)
    console.log(hashedPassword)
    req.body.password=hashedPassword
   

     userModel.find({email:req.body.email}).then(
        (items)=>{
            if (items.length>0) {
            res.json({"status":"email id already exits"})
            
        } else {

            let result=new userModel(input)
            result.save()
           res.json({"status":"success"})
            
        }

        }
     ).catch(
        (error)=>{}
     )
    
        
    
        
    
        
    })


app.listen(3000,()=>{
    console.log("Server started")
})