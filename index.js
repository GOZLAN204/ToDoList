const express = require('express');
const app=express();//אופייקט מייצג את ההופע שלי 
const port =3601;
app.use(express.json());
const tasks=[];
let nextid=1;
app.get('/',(req,res)=>{
    res.sendFile(__direname+'/index.html');
});
app.get('/t',(req,res)=>{
   res.status(200).json(tasks);
});

app.post('/t',(req,res)=>{
    let id=nextid++;
    let text=req.body.txt;
    let task = {id,text};
    tasks[id]=task;
   res.status(201).json({message:"ok"});
});

app.listen (port,()=>{console.log(`http://localhost:${port}`)});
