const https =  require('http')
const fs  = require('fs')

const server = https.createServer((req, res)=>{
    console.log('request made')

    let path = './'

    switch(req.url){
        case '/':
            path += 'index.html'
            break;
        case '/about':
            path += 'about.html'
            break;
        case '/contact':
            path += 'contact-me.html'
            break;
        default:
            path += '404.html'
            break;
    }

    fs.readFile(path,(err, data)=>{
        if(err){
            console.log(error)
            res.end()
        }else{
            res.write(data)
            res.end()
        }
    })
})

server.listen(4000,'localhost',()=>{
    console.log('Listening on port 4000')
})

