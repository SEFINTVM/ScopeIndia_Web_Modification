const express=require('express');
const Router=require('./Router/ScopeRouter')
const cors=require('cors')
require('dotenv').config();
const mongoose=require('mongoose');
const cookieParse=require('cookie-parser')
const multer = require('multer');
const path = require('path');

mongoose.connect(process.env.MONGO_URL).then(()=>{console.log('Mongo Connected')}).catch(err=>console.error(err));


const app=express();
app.use(cors({
    origin: "http://localhost:5173", 
    credentials: true 
}));
app.use(express.urlencoded({extended:true}))
app.use(express.json())
app.use(cookieParse());
app.use('/upload', express.static(path.join(__dirname, 'upload')));

app.use('/api',Router);
app.listen(4000,()=>{
    console.log('Server Running At 4000');
    
})