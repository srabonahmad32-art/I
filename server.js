
import express from 'express';
const app=express();
app.use(express.json());
app.post('/chat',(req,res)=>res.json({reply:'Demo'}));
app.listen(3000);
