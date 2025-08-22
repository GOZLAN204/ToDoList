const express = require('express');
const app=express();//אופייקט מייצג את ההופע שלי 
const port =3601;
app.use(express.json());
const tasks=[];

app.get('/',(req,res)=>{
    res.sendFile(__direname+'/index.html');
});
app.get('/t',(req,res)=>{
   res.status(200).json(tasks);
});
app.listen (port,()=>{console.log(`http://localhost:${port}`)});
