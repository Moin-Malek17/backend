const express = require('express')
const app = express()
const {connectDB} = require('./db/database')

app.use('/', (req, res,next) => { 
    console.log("middleware");
    next()
})
app.get('/user',(req,res)=>{
    res.send('user')
})
app.get('/login',(req,res)=>{
    res.send("login success")
})

const startServer = async () => {
    await connectDB()
    app.listen(3000, () => console.log(`Example app listening on port 3000...`))
}

startServer()