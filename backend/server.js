const express = require('express');
const connectDB = require('./db');
const cors = require('cors');
const rout = require('./routes');
const app=express();
connectDB()
app.use(cors());  

app.use(express.json());

app.get('/',(req,res)=>{
    res.send("API is running...");
});
app.use('/api',rout)

app.listen(5000,()=>{
        console.log("Server is running on port 5000");
    });