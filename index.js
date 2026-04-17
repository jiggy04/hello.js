
require('dotenv').config()

const express = require('express')
const app = express()
const PORT = process.env.PORT

app.use(express.json());

app.use((req, res, next) => { 
console.log(`${req.method} ${req.url}-${new Date()}`);
next();
});

app.get('/user/:id', (req,res) => {
    const id = req.params.id   // the id is a placeholder for user email
    console.log(id)
    res.send('Hello world!');
});

app.get('/', (req,res) => {       //creates home route
    res.send('Hello');
});

app.get('/search', (req,res) => {      //creates a search route
    const fetch = req.query   // searches for requested data
    console.log(fetch)
    res.send('fetch');
});

app.listen(PORT, () => {
    console.log(`Example app is listening on port ${PORT}`)
});
