import express from 'express';
import dotenv from 'dotenv';
import db from './config/db.js';
import authRoutes from './routes/authRoutes.js'
import session from 'express-session';
import cors from 'cors';

dotenv.config();

const app =express();
const port = process.env.PORT;

app.use(session({
    name: "mi",
    secret: "michel123",
    resave: false,
    saveUninitialized: false,
    cookie: {
        secure: false,
        httpOnly: true,
        maxAge: 1000* 60 * 60
    }
}))
app.use(express.json());
app.get('/',(req,res)=>{
    res.status(200).json({
        success:true,
        message:"hellow world!",
    })
})

app.use('/auth', authRoutes);

app.listen(port,()=>{
    console.log("App running on port 5000", port)
}) 