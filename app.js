const path = require('path')
const express = require('express')
const app = express()

app.get('/',(req, res)=>{
    res.sendFile(path.join(__dirname,'./index.html'))
})

app.get('/about',(req,res)=>{
    res.sendFile(path.join(__dirname,'./about.html'))
})


app.get('/contact',(req,res)=>{
    res.sendFile(path.join(__dirname,'./contact-me.html'))
})

app.use((err, res)=>{
    if(err){
        res.sendFile(path.join(__dirname,'./404.html'))
    }
})

const PORT = 3000

app.listen(PORT, (error)=>{
    if(error){
        throw error
    }
    console.log(`Express listening on ${PORT}`)
})