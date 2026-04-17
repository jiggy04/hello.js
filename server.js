require("dotenv").config()

const express = require("express");
const app = express();

const PORT = process.env.PORT

app.use(express.json());


app.get('/', (req,res) => {
    res.send("My week 2 API")
})


app.post('/user', (req,res) => {
    const {name, email} = req.body;
    if(!name || !email) res.status(400).json({mess: "Required information missing"});
    res.status(200).json(`{name: ${name}, email:${email}, mess: Hello, ${name}}`)
   
})


app.get('/user/:id', (req,res) =>{
    const id = req.params.id;
    res.json({output: `User ${id} profile`})
})

app.use((req,res,next) =>{
    console.log(`${req.method} ${req.url} - ${new Date()}`);
    next();
})


app.listen(3000, () => console.log("API is live on port 3000 "))





// // app.get('/', (req,res) => {
//     res.send("Welcome to user API")
// })

// app.post("/register", (req,res) => {
//     const{name, email,} = req.body
//     console.log("registeration ongoing")
//     if(!name || !email) return res.status(400).json({error: "Missing fields"})
//         res.status(200).json({message: `Registered: ${name} (${email})`})
// })

// app.get('/user/:id', (req,res) => {
//     res.json({id: req.params.id, name: "Sample User"})
// })



