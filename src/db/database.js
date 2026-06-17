const mongoose = require('mongoose')

const connectDB = async ()=>{
    try{
        const conn = await mongoose.connect('mongodb://localhost:27017/devTinder')
        console.log("DB connected succefully");
    }catch(err){
        console.error(err)
    }
}

module.exports={connectDB}