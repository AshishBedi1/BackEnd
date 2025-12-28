let express = require("express")

let app = express();
app.use(express.json());

app.get("/", (req,res) => {
    res.send({status:1, msg:"Home page API"})
})

app.get("/news:id", (req, res) => {
    let currentId=req.params.id
    res.send("news Details Api"+currentId)
})

app.get("/about", (req,res)=>{
    res.send("about page")
})

app.post("/login",(req,res)=> {
    console.log(req.body)
    res.send({data:req.body})
})

app.listen("8000")