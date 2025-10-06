const mongoose=require("mongoose")
async function connectDB()
{
    try{
await mongoose.connect(
    "mongodb+srv://himanijain22:Smile@cluster0.2k0q6.mongodb.net/mydb?retryWrites=true&w=majority&appName=Cluster0"
)
console.log("mongodb connect")
    }
    catch(err)
    {
console.log("db connect failed",err)
    }
}
module.exports = connectDB;
moodule.exports=connectDB;
