let http= require("http")

let server = http.createServer((req, res) => {
    res.end("welcome to ws")
})  
server.listen("8000")